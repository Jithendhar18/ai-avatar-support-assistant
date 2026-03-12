'use client';

import { useState, useRef, useEffect } from 'react';
import { Card } from './ui/card';
import { Input } from './ui/input';
import { Button } from './ui/button';
import { ask } from '@/services/ai/aiService';

// Format time consistently for server and client
function formatTime(date: Date): string {
  return date.toLocaleTimeString('en-US', {
    hour: '2-digit',
    minute: '2-digit',
    second: '2-digit',
    hour12: false
  });
}

interface Message {
  id: string;
  role: 'user' | 'assistant';
  content: string;
  timestamp: Date;
}

interface ChatPanelProps {
  onSourcesUpdate: (sources: string[]) => void;
  externalInput?: string;
  onExternalInputProcessed?: () => void;
  onAIResponse?: (responseText: string) => void;
  onStop?: () => void;
  isSpeaking?: boolean;
}

export default function ChatPanel({
  onSourcesUpdate,
  externalInput,
  onExternalInputProcessed,
  onAIResponse,
  onStop,
  isSpeaking = false
}: ChatPanelProps) {
  const [messages, setMessages] = useState<Message[]>([
    {
      id: 'welcome',
      role: 'assistant',
      content:
        "Hello! I'm your AI support assistant. How can I help you today?",
      timestamp: new Date()
    }
  ]);
  const [input, setInput] = useState('');
  const [isLoading, setIsLoading] = useState(false);
  const [typingMessageId, setTypingMessageId] = useState<string | null>(null);
  const messagesEndRef = useRef<HTMLDivElement>(null);
  const formRef = useRef<HTMLFormElement>(null);
  const typingIntervalRef = useRef<NodeJS.Timeout | null>(null);

  const scrollToBottom = () => {
    messagesEndRef.current?.scrollIntoView({
      behavior: 'smooth',
      block: 'nearest'
    });
  };

  useEffect(() => {
    scrollToBottom();
  }, [messages]);

  // Cleanup typing interval on unmount
  useEffect(() => {
    return () => {
      if (typingIntervalRef.current) {
        clearInterval(typingIntervalRef.current);
      }
    };
  }, []);

  // Handle external input from voice - auto-submit after a brief delay
  useEffect(() => {
    if (externalInput && externalInput.trim() && !isLoading) {
      setInput(externalInput);
      onExternalInputProcessed?.();

      // Auto-submit after a very brief delay to ensure state is updated
      const timer = setTimeout(() => {
        formRef.current?.dispatchEvent(
          new Event('submit', { bubbles: true, cancelable: true })
        );
      }, 100);

      return () => clearTimeout(timer);
    }
  }, [externalInput, onExternalInputProcessed, isLoading]);

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();

    if (!input.trim() || isLoading) return;

    const userMessage: Message = {
      id: Date.now().toString(),
      role: 'user',
      content: input.trim(),
      timestamp: new Date()
    };

    setMessages((prev) => [...prev, userMessage]);
    setInput('');
    setIsLoading(true);

    try {
      const answer = await ask(userMessage.content);

      const aiMessageId = (Date.now() + 1).toString();
      const aiMessage: Message = {
        id: aiMessageId,
        role: 'assistant',
        content: '', // Start with empty content for typing effect
        timestamp: new Date()
      };

      setMessages((prev) => [...prev, aiMessage]);
      setTypingMessageId(aiMessageId);
      onSourcesUpdate([]);

      // Immediately trigger speech synthesis with full text
      onAIResponse?.(answer);

      // Calculate typing speed to match approximate speech duration
      // Average speech rate: ~150 words per minute = ~3 characters per 100ms
      // Total time for text = (length / 3) * 100, distributed across all characters
      const estimatedSpeakingTime = Math.max(3000, (answer.length / 3) * 100);
      const delayPerChar = Math.max(30, estimatedSpeakingTime / answer.length);

      console.log(
        `Text length: ${answer.length}, Estimated speech time: ${estimatedSpeakingTime}ms, Delay per char: ${delayPerChar.toFixed(1)}ms`
      );

      // Animate typing effect
      let charIndex = 0;
      let currentText = '';

      if (typingIntervalRef.current) {
        clearInterval(typingIntervalRef.current);
      }

      const typeNextChar = () => {
        if (charIndex < answer.length) {
          currentText += answer[charIndex];
          charIndex++;

          setMessages((prev) =>
            prev.map((msg) =>
              msg.id === aiMessageId ? { ...msg, content: currentText } : msg
            )
          );

          // Variable speeds: spaces and punctuation slightly faster
          let nextDelay = delayPerChar;
          const nextChar = answer[charIndex];
          if (nextChar === ' ' || nextChar === '.' || nextChar === ',') {
            nextDelay *= 0.8;
          }

          typingIntervalRef.current = setTimeout(typeNextChar, nextDelay);
        } else {
          setTypingMessageId(null);
          if (typingIntervalRef.current) {
            clearInterval(typingIntervalRef.current);
          }
        }
      };

      typeNextChar();
    } catch (error) {
      console.error('Error getting AI response:', error);

      const errorMessage: Message = {
        id: (Date.now() + 1).toString(),
        role: 'assistant',
        content: 'I apologize, but I encountered an error. Please try again.',
        timestamp: new Date()
      };

      setMessages((prev) => [...prev, errorMessage]);
    } finally {
      setIsLoading(false);
    }
  };

  return (
    <Card className="flex h-full flex-col">
      {/* Chat messages */}
      <div className="flex-1 space-y-4 overflow-y-auto p-4">
        {messages.map((message) => (
          <div
            key={message.id}
            className={`flex ${
              message.role === 'user' ? 'justify-end' : 'justify-start'
            }`}
          >
            <div
              className={`max-w-[80%] rounded-lg px-4 py-2 ${
                message.role === 'user'
                  ? 'bg-blue-600 text-white'
                  : 'bg-gray-100 text-gray-900 dark:bg-gray-800 dark:text-gray-100'
              }`}
            >
              <p className="whitespace-pre-wrap">{message.content}</p>
              <span className="mt-1 block text-xs opacity-70">
                {formatTime(message.timestamp)}
              </span>
            </div>
          </div>
        ))}
        {isLoading && (
          <div className="flex justify-start">
            <div className="rounded-lg bg-gray-100 px-4 py-2 dark:bg-gray-800">
              <div className="flex space-x-2">
                <div className="h-2 w-2 animate-bounce rounded-full bg-gray-500" />
                <div className="h-2 w-2 animate-bounce rounded-full bg-gray-500 delay-100" />
                <div className="h-2 w-2 animate-bounce rounded-full bg-gray-500 delay-200" />
              </div>
            </div>
          </div>
        )}
        <div ref={messagesEndRef} />
      </div>

      {/* Input form */}
      <div className="border-t p-4">
        {isSpeaking ? (
          <div className="flex space-x-2">
            <div className="flex flex-1 items-center rounded-lg bg-blue-50 px-4 py-2 dark:bg-blue-900/30">
              <span className="text-sm font-medium text-blue-600 dark:text-blue-300">
                🗣️ Avatar is speaking...
              </span>
            </div>
            <Button
              onClick={onStop}
              variant="destructive"
              className="bg-red-600 text-white hover:bg-red-700"
            >
              Stop
            </Button>
          </div>
        ) : (
          <form
            ref={formRef}
            onSubmit={handleSubmit}
            className="flex space-x-2"
          >
            <Input
              value={input}
              onChange={(e) => setInput(e.target.value)}
              placeholder="Ask a question..."
              disabled={isLoading}
              className="flex-1"
            />
            <Button type="submit" disabled={isLoading || !input.trim()}>
              Send
            </Button>
          </form>
        )}
      </div>
    </Card>
  );
}
