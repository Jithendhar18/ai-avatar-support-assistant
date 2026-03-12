import { AIProvider, ChatMessage } from './types';

export interface GroqConfig {
  apiKey: string;
  model?: string;
  maxTokens?: number;
}

/**
 * Groq Provider - Free AI model using Groq's OpenAI-compatible API
 * Supports: Llama3-8B, Llama3-70B, Mixtral-8x7B
 * No rate limits for reasonable usage
 */
export class GroqProvider implements AIProvider {
  private apiKey: string;
  private model: string;
  private maxTokens: number;
  private endpoint = 'https://api.groq.com/openai/v1/chat/completions';

  constructor(config: GroqConfig) {
    this.apiKey = config.apiKey;
    this.model = config.model || 'llama-3.1-8b-instant';
    this.maxTokens = config.maxTokens || 500;
  }

  async ask(question: string, history?: ChatMessage[]): Promise<string> {
    try {
      const messages: ChatMessage[] = [
        ...(history || []),
        { role: 'user', content: question }
      ];

      const response = await fetch(this.endpoint, {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
          Authorization: `Bearer ${this.apiKey}`
        },
        body: JSON.stringify({
          model: this.model,
          messages,
          max_tokens: this.maxTokens,
          temperature: 0.7
        })
      });

      if (!response.ok) {
        const error = await response.json();
        throw new Error(
          error.error?.message || `API request failed: ${response.statusText}`
        );
      }

      const data = await response.json();
      const answer = data.choices?.[0]?.message?.content;

      if (!answer) {
        throw new Error('No response received from Groq API');
      }

      return answer;
    } catch (error) {
      const message =
        error instanceof Error ? error.message : 'Unknown error occurred';
      console.error('Groq API error:', message);
      throw new Error(`Groq API error: ${message}`);
    }
  }

  async isAvailable(): Promise<boolean> {
    if (!this.apiKey) {
      console.warn('Groq API key not configured');
      return false;
    }

    try {
      const response = await fetch(this.endpoint, {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
          Authorization: `Bearer ${this.apiKey}`
        },
        body: JSON.stringify({
          model: this.model,
          messages: [{ role: 'user', content: 'test' }],
          max_tokens: 5
        })
      });

      return response.ok;
    } catch {
      return false;
    }
  }
}
