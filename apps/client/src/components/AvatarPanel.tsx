'use client';

import { useState, useEffect } from 'react';
import { Card } from './ui/card';
import { Button } from './ui/button';
import Avatar3D from './Avatar3D';

interface AvatarPanelProps {
  speaking?: boolean;
  emotion?: 'neutral' | 'happy' | 'thinking' | 'explaining';
}

export default function AvatarPanel({
  speaking = false,
  emotion = 'neutral'
}: AvatarPanelProps) {
  const [animationState, setAnimationState] = useState(0);
  const [use3DAvatar, setUse3DAvatar] = useState(false);

  // Drive mouth animation frames while speaking
  useEffect(() => {
    if (speaking) {
      const interval = setInterval(() => {
        setAnimationState((prev) => (prev + 1) % 3);
      }, 200);
      return () => clearInterval(interval);
    }
  }, [speaking]);

  // Toggle button
  const toggleAvatarMode = () => {
    setUse3DAvatar((prev) => !prev);
  };

  // Render 3D avatar
  if (use3DAvatar) {
    return (
      <div className="relative h-full">
        <Avatar3D className="h-full" isSpeaking={speaking} emotion={emotion} />

        {/* Toggle button */}
        <Button
          onClick={toggleAvatarMode}
          variant="outline"
          size="sm"
          className="absolute top-4 right-4 z-20 bg-white/90 backdrop-blur-sm dark:bg-gray-800/90"
        >
          Switch to 2D
        </Button>
      </div>
    );
  }

  // Render simple 2D animated avatar
  return (
    <Card className="relative flex h-full flex-col items-center justify-center bg-linear-to-br from-blue-50 to-indigo-50 dark:from-gray-900 dark:to-gray-800">
      {/* Toggle button */}
      <Button
        onClick={toggleAvatarMode}
        variant="outline"
        size="sm"
        className="absolute top-4 right-4 z-20"
      >
        Switch to 3D
      </Button>

      <div className="flex h-full w-full items-center justify-center p-6">
        <div className="relative aspect-square w-full max-w-md">
          <div className="absolute inset-0 flex items-center justify-center">
            {/* Animated avatar with talking animation */}
            <div className="relative">
              {/* Outer ring that pulses when talking */}
              <div
                className={`absolute inset-0 h-48 w-48 rounded-full bg-blue-400/30 ${
                  speaking ? 'animate-ping' : ''
                }`}
              />

              {/* Main avatar circle */}
              <div className="relative flex h-48 w-48 items-center justify-center rounded-full bg-linear-to-br from-blue-400 to-indigo-600 shadow-2xl">
                <div className="flex h-40 w-40 flex-col items-center justify-center rounded-full bg-white/20">
                  {/* Avatar face */}
                  <div className="relative">
                    {/* Eyes */}
                    <div className="mb-4 flex gap-4">
                      <div className="h-3 w-3 rounded-full bg-white" />
                      <div className="h-3 w-3 rounded-full bg-white" />
                    </div>

                    {/* Mouth - animates when talking */}
                    <div className="flex justify-center">
                      {speaking ? (
                        <svg
                          className="h-8 w-16 text-white transition-all duration-200"
                          viewBox="0 0 64 32"
                          fill="currentColor"
                        >
                          {/* Talking mouth animation - varies based on state */}
                          {animationState === 0 && (
                            <ellipse cx="32" cy="16" rx="24" ry="12" />
                          )}
                          {animationState === 1 && (
                            <ellipse cx="32" cy="16" rx="20" ry="8" />
                          )}
                          {animationState === 2 && (
                            <ellipse cx="32" cy="16" rx="22" ry="10" />
                          )}
                        </svg>
                      ) : (
                        <div className="h-1 w-12 rounded-full bg-white" />
                      )}
                    </div>
                  </div>
                </div>
              </div>

              {/* Sound waves when talking */}
              {speaking && (
                <>
                  <div className="absolute top-1/2 left-0 -translate-x-8 -translate-y-1/2">
                    <div className="flex gap-1">
                      {[0, 1, 2].map((i) => (
                        <div
                          key={i}
                          className="w-1 animate-pulse rounded-full bg-blue-400"
                          style={{
                            height: `${20 + Math.sin(animationState + i) * 10}px`,
                            animationDelay: `${i * 100}ms`
                          }}
                        />
                      ))}
                    </div>
                  </div>
                  <div className="absolute top-1/2 right-0 translate-x-8 -translate-y-1/2">
                    <div className="flex gap-1">
                      {[0, 1, 2].map((i) => (
                        <div
                          key={i}
                          className="w-1 animate-pulse rounded-full bg-blue-400"
                          style={{
                            height: `${20 + Math.sin(animationState + i) * 10}px`,
                            animationDelay: `${i * 100}ms`
                          }}
                        />
                      ))}
                    </div>
                  </div>
                </>
              )}
            </div>
          </div>
        </div>
      </div>

      <div className="pb-6 text-center">
        <p className="text-sm text-gray-500 dark:text-gray-400">
          {speaking ? '🗣️ AI is speaking...' : '🤖 AI Support Avatar Ready'}
        </p>
        <p className="mt-2 text-xs text-gray-400 dark:text-gray-500">
          Click &quot;Switch to 3D&quot; for realistic avatar
        </p>
      </div>
    </Card>
  );
}
