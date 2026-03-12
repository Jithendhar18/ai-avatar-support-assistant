'use client';

import React, { Suspense, useEffect, useRef, useState } from 'react';
import { Canvas, useFrame } from '@react-three/fiber';
import { OrbitControls, useGLTF } from '@react-three/drei';
import { Card } from '@/components/ui/card';
import { Loader2 } from 'lucide-react';
import * as THREE from 'three';

interface AvatarModelProps {
  url: string;
  isSpeaking: boolean;
  emotion: Emotion;
}

type Emotion = 'neutral' | 'happy' | 'thinking' | 'explaining';

// Avatar model component with audio-driven speaking animation
function AvatarModel({ url, isSpeaking, emotion }: AvatarModelProps) {
  const modelRef = useRef<THREE.Group>(null);
  const headMeshRef = useRef<THREE.Mesh | null>(null);
  const morphIndexRef = useRef<Record<string, number>>({});
  const nextBlinkAtRef = useRef(2.5);
  const blinkEndAtRef = useRef(0);
  const baseY = -1.2;

  // Audio analysis refs
  const audioContextRef = useRef<AudioContext | null>(null);
  const analyserRef = useRef<AnalyserNode | null>(null);
  const frequencyDataRef = useRef<Uint8Array | null>(null);
  const smoothedAmplitudeRef = useRef(0);
  const mediaStreamRef = useRef<MediaStream | null>(null);

  try {
    const { scene } = useGLTF(url);

    useEffect(() => {
      let headMesh = (scene.getObjectByName('Wolf3D_Head') ||
        scene.getObjectByName('Wolf3D_Teeth')) as THREE.Mesh | null;
      if (!headMesh) {
        scene.traverse((obj: THREE.Object3D) => {
          if ((obj as THREE.Mesh).morphTargetInfluences && !headMesh) {
            headMesh = obj as THREE.Mesh;
          }
        });
      }

      if (headMesh && headMesh.morphTargetInfluences) {
        headMeshRef.current = headMesh;
        const dict = (headMesh.morphTargetDictionary || {}) as Record<
          string,
          number
        >;
        console.log('Morph targets found:', dict);
        morphIndexRef.current = {
          jawOpen: dict.jawOpen ?? -1,
          eyeBlinkLeft: dict.eyeBlinkLeft ?? -1,
          eyeBlinkRight: dict.eyeBlinkRight ?? -1,
          browInnerUp: dict.browInnerUp ?? -1,
          mouthSmileLeft: dict.mouthSmileLeft ?? -1,
          mouthSmileRight: dict.mouthSmileRight ?? -1
        };
      } else {
        console.warn('Avatar mesh with morph targets not found');
      }
    }, [scene]);

    // Setup audio analysis when speaking starts
    useEffect(() => {
      if (!isSpeaking) {
        // Clean up audio resources when not speaking
        if (analyserRef.current) {
          analyserRef.current = null;
        }
        if (mediaStreamRef.current) {
          mediaStreamRef.current.getTracks().forEach((track) => track.stop());
          mediaStreamRef.current = null;
        }
        smoothedAmplitudeRef.current = 0;
        return;
      }

      // Initialize audio context and request microphone access
      const initAudioAnalysis = async () => {
        try {
          // Create audio context if needed
          if (!audioContextRef.current) {
            audioContextRef.current = new (window.AudioContext ||
              (window as any).webkitAudioContext)();
          }

          // Request microphone access to analyze ambient sound
          const stream = await navigator.mediaDevices.getUserMedia({
            audio: { echoCancellation: false, noiseSuppression: false },
            video: false
          });

          mediaStreamRef.current = stream;

          // Create analyser node
          if (!analyserRef.current) {
            const analyser = audioContextRef.current.createAnalyser();
            analyser.fftSize = 256;
            analyser.smoothingTimeConstant = 0.8;
            analyserRef.current = analyser;

            // Connect microphone stream to analyser
            const source =
              audioContextRef.current.createMediaStreamSource(stream);
            source.connect(analyser);
          }

          // Initialize frequency data array
          if (analyserRef.current) {
            frequencyDataRef.current = new Uint8Array(
              analyserRef.current.frequencyBinCount
            );
          }

          console.log('Audio analysis initialized');
        } catch (error) {
          // Gracefully handle if user denies microphone permission
          console.warn(
            'Microphone access denied, using text-based mouth animation:',
            error
          );
          frequencyDataRef.current = new Uint8Array(128);
        }
      };

      initAudioAnalysis();

      return () => {
        // Cleanup
        if (mediaStreamRef.current) {
          mediaStreamRef.current.getTracks().forEach((track) => track.stop());
          mediaStreamRef.current = null;
        }
      };
    }, [isSpeaking]);

    // Animate the model when speaking
    useFrame((state) => {
      if (!modelRef.current) return;
      const headMesh = headMeshRef.current;
      const morph = headMesh?.morphTargetInfluences;
      const indices = morphIndexRef.current;
      const time = state.clock.getElapsedTime();

      const setMorph = (index: number, value: number) => {
        if (!morph || index < 0 || index >= morph.length) return;
        morph[index] = value;
      };

      const smileBase =
        emotion === 'happy'
          ? 0.35
          : emotion === 'thinking'
            ? 0.1
            : emotion === 'explaining'
              ? 0.2
              : 0.15;
      const browBase =
        emotion === 'happy'
          ? 0.05
          : emotion === 'thinking'
            ? 0.4
            : emotion === 'explaining'
              ? 0.2
              : 0.1;
      const jawScale =
        emotion === 'explaining' ? 0.7 : emotion === 'happy' ? 0.6 : 0.5;

      modelRef.current.position.y = baseY;
      modelRef.current.rotation.z = emotion === 'thinking' ? -0.04 : 0;

      if (morph) {
        // Blinking: trigger when nextBlinkAtRef time is reached
        if (time >= nextBlinkAtRef.current) {
          blinkEndAtRef.current = time + 0.15;
          nextBlinkAtRef.current = time + (2 + Math.random() * 3);
        }

        // Set blink morphs
        const isBlinking = time <= blinkEndAtRef.current;
        setMorph(indices.eyeBlinkLeft, isBlinking ? 1 : 0);
        setMorph(indices.eyeBlinkRight, isBlinking ? 1 : 0);

        // Eyebrow animation
        const browWiggle = isSpeaking
          ? Math.abs(Math.sin(Date.now() * 0.004)) * 0.4
          : 0.1;
        setMorph(indices.browInnerUp, Math.min(1, browBase + browWiggle));

        // Smile expressions
        setMorph(indices.mouthSmileLeft, smileBase);
        setMorph(indices.mouthSmileRight, smileBase);

        // Real audio-driven mouth animation
        if (isSpeaking) {
          let mouthOpen = 0;

          // Get amplitude from audio analyser if available
          if (analyserRef.current && frequencyDataRef.current) {
            analyserRef.current.getByteFrequencyData(
              frequencyDataRef.current as any
            );

            // Calculate average amplitude from frequency data
            let sum = 0;
            for (let i = 0; i < frequencyDataRef.current.length; i++) {
              sum += frequencyDataRef.current[i];
            }
            const averageAmplitude = sum / frequencyDataRef.current.length;

            // Normalize to 0-1 range with sensitivity boost for quieter sounds
            mouthOpen = Math.pow(averageAmplitude / 255, 0.8);
          } else {
            // Fallback: Use pseudo-random variation with slight pattern
            // This creates natural variation when microphone is not available
            const randomVariation = Math.sin(Date.now() * 0.008) * 0.5 + 0.5;
            const timeVariation = (Math.sin(Date.now() * 0.012) + 1) / 2;
            mouthOpen = (randomVariation * 0.6 + timeVariation * 0.4) * 0.8;
          }

          // Apply smoothing to avoid jitter
          smoothedAmplitudeRef.current =
            smoothedAmplitudeRef.current * 0.7 + mouthOpen * 0.3;

          // Apply to jaw with emotion-based scale
          setMorph(
            indices.jawOpen,
            Math.min(1, smoothedAmplitudeRef.current * jawScale)
          );
        } else {
          // Reset jaw when not speaking
          smoothedAmplitudeRef.current = 0;
          setMorph(indices.jawOpen, 0);
        }
      }
    });

    return (
      <group ref={modelRef} position={[0, baseY, 0]}>
        <primitive object={scene} scale={2} position={[0, 0, 0]} />
      </group>
    );
  } catch (error) {
    console.error('Failed to load avatar model:', error);
    return null;
  }
}

// Loading fallback
function LoadingFallback() {
  return (
    <div className="flex h-full items-center justify-center">
      <div className="text-center">
        <Loader2 className="mx-auto h-8 w-8 animate-spin text-blue-500" />
        <p className="mt-2 text-sm text-gray-500">Loading avatar...</p>
      </div>
    </div>
  );
}

interface Avatar3DProps {
  className?: string;
  isSpeaking?: boolean;
  emotion?: Emotion;
}

const Avatar3D: React.FC<Avatar3DProps> = ({
  className = '',
  isSpeaking = false,
  emotion = 'neutral'
}) => {
  const avatarUrl = '/avatars/avatar1.glb';

  return (
    <Card
      className={`overflow-hidden ${className}`}
      style={{ height: '400px' }}
    >
      <Canvas camera={{ position: [-1, 2, 3], fov: 50 }}>
        {/* Lighting */}
        <ambientLight intensity={1} />
        <directionalLight position={[2, 2, 2]} intensity={1.2} />
        <directionalLight position={[-2, 1, 1]} intensity={0.5} />

        {/* Avatar with Suspense for loading state */}
        <Suspense fallback={null}>
          <AvatarModel
            url={avatarUrl}
            isSpeaking={isSpeaking}
            emotion={emotion}
          />
        </Suspense>

        {/* Controls */}
        <OrbitControls
          enablePan={false}
          enableZoom={false}
          enableRotate={false}
          target={[0, 1.2, 0]}
        />
      </Canvas>
    </Card>
  );
};

// Preload the avatar for better performance
useGLTF.preload('/avatars/avatar1.glb');

export default Avatar3D;
