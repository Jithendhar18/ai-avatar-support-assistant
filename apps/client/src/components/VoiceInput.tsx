'use client';

import { useState, useEffect, useRef } from 'react';
import { Card } from './ui/card';
import { Button } from './ui/button';

interface VoiceInputProps {
  onTranscript: (text: string) => void;
}

export default function VoiceInput({ onTranscript }: VoiceInputProps) {
  const [isListening, setIsListening] = useState(false);
  const [transcript, setTranscript] = useState('');
  const [isSupported, setIsSupported] = useState(true);
  const recognitionRef = useRef<any>(null);
  const transcriptRef = useRef<string>('');

  useEffect(() => {
    // Check if browser supports Web Speech API
    if (typeof window !== 'undefined') {
      const SpeechRecognition =
        (window as any).SpeechRecognition ||
        (window as any).webkitSpeechRecognition;

      if (!SpeechRecognition) {
        setIsSupported(false);
        return;
      }

      // Initialize speech recognition
      const recognition = new SpeechRecognition();
      recognition.continuous = false;
      recognition.interimResults = true;
      recognition.lang = 'en-US';

      let finalTranscriptRef = '';

      recognition.onresult = (event: any) => {
        const current = event.resultIndex;
        const transcriptResult = event.results[current][0].transcript;
        setTranscript(transcriptResult);
        transcriptRef.current = transcriptResult;

        // Store final result to send when user stops speaking
        if (event.results[current].isFinal) {
          finalTranscriptRef = transcriptResult;
        }
      };

      recognition.onerror = (event: any) => {
        console.error('Speech recognition error:', event.error);
        setIsListening(false);
      };

      recognition.onend = () => {
        setIsListening(false);
        // Auto-send when user stops speaking
        if (transcriptRef.current.trim()) {
          console.log('Auto-sending voice message:', transcriptRef.current);
          onTranscript(transcriptRef.current);
          setTranscript('');
          transcriptRef.current = '';
        }
      };

      recognitionRef.current = recognition;
    }

    return () => {
      if (recognitionRef.current) {
        recognitionRef.current.stop();
      }
    };
  }, [onTranscript]);

  const toggleListening = () => {
    if (!recognitionRef.current) return;

    if (isListening) {
      recognitionRef.current.stop();
      setIsListening(false);
    } else {
      setTranscript('');
      recognitionRef.current.start();
      setIsListening(true);
    }
  };

  if (!isSupported) {
    return (
      <Card className="p-6">
        <div className="text-center">
          <p className="text-sm text-gray-500 dark:text-gray-400">
            Voice input is not supported in your browser. Please use Chrome,
            Edge, or Safari.
          </p>
        </div>
      </Card>
    );
  }

  return (
    <Card className="p-6">
      <div className="flex flex-col items-center space-y-4">
        <h3 className="text-lg font-semibold">Voice Input</h3>

        <Button
          onClick={toggleListening}
          className={`h-16 w-16 rounded-full ${
            isListening
              ? 'animate-pulse bg-red-500 hover:bg-red-600'
              : 'bg-blue-600 hover:bg-blue-700'
          }`}
          aria-label={isListening ? 'Stop listening' : 'Start listening'}
        >
          {isListening ? (
            <svg
              className="h-8 w-8 text-white"
              fill="currentColor"
              viewBox="0 0 24 24"
            >
              <rect x="6" y="6" width="12" height="12" rx="2" />
            </svg>
          ) : (
            <svg
              className="h-8 w-8 text-white"
              fill="currentColor"
              viewBox="0 0 24 24"
            >
              <path d="M12 14c1.66 0 3-1.34 3-3V5c0-1.66-1.34-3-3-3S9 3.34 9 5v6c0 1.66 1.34 3 3 3z" />
              <path d="M17 11c0 2.76-2.24 5-5 5s-5-2.24-5-5H5c0 3.53 2.61 6.43 6 6.92V21h2v-3.08c3.39-.49 6-3.39 6-6.92h-2z" />
            </svg>
          )}
        </Button>

        <div className="min-h-[60px] text-center">
          {isListening && (
            <div className="space-y-2">
              <p className="animate-pulse text-sm text-gray-500 dark:text-gray-400">
                Listening...
              </p>
              {transcript && (
                <p className="text-sm text-gray-700 italic dark:text-gray-300">
                  &quot;{transcript}&quot;
                </p>
              )}
            </div>
          )}
          {!isListening && !transcript && (
            <p className="text-sm text-gray-500 dark:text-gray-400">
              Click the microphone to start
            </p>
          )}
        </div>
      </div>
    </Card>
  );
}
