'use client';

import { useState } from 'react';
import AvatarPanel from '@/components/AvatarPanel';
import ChatPanel from '@/components/ChatPanel';
import VoiceInput from '@/components/VoiceInput';
import SourcesPanel from '@/components/SourcesPanel';
import { speak, stopSpeech } from '@/lib/speech';

export default function Home() {
  const [sources, setSources] = useState<string[]>([]);
  const [voiceTranscript, setVoiceTranscript] = useState('');
  const [speaking, setSpeaking] = useState(false);
  const [emotion, setEmotion] = useState<
    'neutral' | 'happy' | 'thinking' | 'explaining'
  >('neutral');

  const handleSourcesUpdate = (newSources: string[]) => {
    setSources(newSources);
  };

  const handleVoiceTranscript = (transcript: string) => {
    setVoiceTranscript(transcript);
  };

  const handleTranscriptProcessed = () => {
    setVoiceTranscript('');
  };

  const handleAIResponse = (answer: string) => {
    setEmotion('explaining');
    speak(
      answer,
      () => setSpeaking(true),
      () => {
        setSpeaking(false);
        setEmotion('happy');
        // Reset to neutral after a delay
        setTimeout(() => setEmotion('neutral'), 1500);
      }
    );
  };

  const handleStopSpeaking = () => {
    stopSpeech();
    setSpeaking(false);
    setEmotion('neutral');
  };

  return (
    <div className="min-h-screen bg-linear-to-br from-gray-50 to-gray-100 dark:from-gray-900 dark:to-gray-950">
      {/* Header */}
      <header className="border-b border-gray-200 bg-white shadow-sm dark:border-gray-700 dark:bg-gray-800">
        <div className="container mx-auto px-4 py-6">
          <h1 className="text-3xl font-bold text-gray-900 dark:text-white">
            🤖 AI Support Avatar
          </h1>
          <p className="mt-1 text-gray-600 dark:text-gray-400">
            Your intelligent customer support assistant
          </p>
        </div>
      </header>

      {/* Main Content */}
      <main className="container mx-auto px-4 py-8">
        <div className="mb-6 grid grid-cols-1 gap-6 lg:grid-cols-2">
          {/* Avatar Panel */}
          <div className="h-[500px]">
            <AvatarPanel speaking={speaking} emotion={emotion} />
          </div>

          {/* Chat Panel */}
          <div className="h-[500px]">
            <ChatPanel
              onSourcesUpdate={handleSourcesUpdate}
              externalInput={voiceTranscript}
              onExternalInputProcessed={handleTranscriptProcessed}
              onAIResponse={handleAIResponse}
              onStop={handleStopSpeaking}
              isSpeaking={speaking}
            />
          </div>
        </div>

        {/* Voice Input */}
        <div className="mb-6">
          <VoiceInput onTranscript={handleVoiceTranscript} />
        </div>

        {/* Documentation Sources */}
        <div>
          <SourcesPanel sources={sources} />
        </div>
      </main>

      {/* Footer */}
      <footer className="mt-12 border-t border-gray-200 bg-white dark:border-gray-700 dark:bg-gray-800">
        <div className="container mx-auto px-4 py-6 text-center text-sm text-gray-600 dark:text-gray-400">
          <p>Powered by Next.js • Built for Hackathon Demo</p>
        </div>
      </footer>
    </div>
  );
}
