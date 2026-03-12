/**
 * AI Model Configuration
 *
 * Change the provider to switch AI backends:
 * - "groq": Free Groq API with Llama3/Mixtral (recommended - free, no rate limits)
 * - "mock": Offline knowledge base (for development without API)
 * - "openai": OpenAI GPT API (paid)
 * - "local": Local LLM endpoint (Ollama, LM Studio, etc.)
 */

export type AIProvider = 'groq' | 'openai' | 'local' | 'mock';

export interface AIConfig {
  provider: AIProvider;
  model?: string;
  apiKey?: string;
  endpoint?: string;
  maxTokens?: number;
}

const defaultConfig: AIConfig = {
  provider: 'groq',
  model: 'llama-3.1-8b-instant',
  endpoint:
    process.env.NEXT_PUBLIC_AI_ENDPOINT ||
    'https://api.groq.com/openai/v1/chat/completions'
};

export const AI_CONFIG: AIConfig = {
  ...defaultConfig,
  apiKey: process.env.NEXT_PUBLIC_GROQ_API_KEY
};

export function setAIProvider(provider: AIProvider) {
  AI_CONFIG.provider = provider;
}

export function getAIConfig(): AIConfig {
  return AI_CONFIG;
}
