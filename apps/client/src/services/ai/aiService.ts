import { AIProvider, ChatMessage } from './providers/types';
import { MockProvider } from './providers/mockProvider';
import { GroqProvider } from './providers/groqProvider';
import { OpenAIProvider } from './providers/openaiProvider';
import { LocalLLMProvider } from './providers/localProvider';
import { getAIConfig } from '@/config/aiConfig';

/**
 * AI Service - Unified interface for all AI providers
 * Automatically selects the appropriate provider based on configuration
 * Can be switched at runtime by changing config
 */

let currentProvider: AIProvider | null = null;

/**
 * Initialize the AI provider based on current config
 */
function initializeProvider(): AIProvider {
  const config = getAIConfig();

  switch (config.provider) {
    case 'groq':
      if (!config.apiKey) {
        console.warn(
          'Groq API key not configured, falling back to mock provider'
        );
        return new MockProvider();
      }
      return new GroqProvider({
        apiKey: config.apiKey,
        model: config.model || 'llama-3.1-8b-instant',
        maxTokens: config.maxTokens || 500
      });

    case 'openai':
      if (!config.apiKey) {
        console.warn(
          'OpenAI API key not configured, falling back to mock provider'
        );
        return new MockProvider();
      }
      return new OpenAIProvider({
        apiKey: config.apiKey,
        model: config.model || 'gpt-3.5-turbo',
        endpoint:
          config.endpoint || 'https://api.openai.com/v1/chat/completions',
        maxTokens: config.maxTokens || 500
      });

    case 'local':
      if (!config.endpoint) {
        console.warn(
          'Local LLM endpoint not configured, falling back to mock provider'
        );
        return new MockProvider();
      }
      return new LocalLLMProvider({
        endpoint: config.endpoint,
        model: config.model,
        maxTokens: config.maxTokens || 500
      });

    case 'mock':
    default:
      return new MockProvider();
  }
}

/**
 * Get the current AI provider
 */
function getProvider(): AIProvider {
  if (!currentProvider) {
    currentProvider = initializeProvider();
  }
  return currentProvider;
}

/**
 * Reset the provider (useful for switching providers at runtime)
 */
export function resetProvider(): void {
  currentProvider = null;
}

/**
 * Ask a question to the AI
 * @param question - The user's question
 * @param history - Optional chat history for context
 * @returns AI response text
 */
export async function ask(
  question: string,
  history?: ChatMessage[]
): Promise<string> {
  const provider = getProvider();
  return provider.ask(question, history);
}

/**
 * Check if the current provider is available
 */
export async function isProviderAvailable(): Promise<boolean> {
  const provider = getProvider();
  return provider.isAvailable?.() ?? true;
}

/**
 * Get the name of the current provider
 */
export function getCurrentProviderName(): string {
  const config = getAIConfig();
  return config.provider;
}
