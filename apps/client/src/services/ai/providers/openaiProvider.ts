import { AIProvider, ChatMessage } from './types';

/**
 * OpenAI/ChatGPT Compatible Provider
 * Calls OpenAI API or any compatible endpoint
 * Requires API key and endpoint configuration
 */

export interface OpenAIConfig {
  apiKey: string;
  model: string;
  endpoint: string;
  maxTokens?: number;
}

export class OpenAIProvider implements AIProvider {
  private config: OpenAIConfig;

  constructor(config: OpenAIConfig) {
    this.config = config;
  }

  async ask(question: string, history?: ChatMessage[]): Promise<string> {
    // Build message history for context
    const messages: Array<{ role: string; content: string }> = [];

    // Add conversation history
    if (history && history.length > 0) {
      messages.push(
        ...history.map((msg) => ({
          role: msg.role,
          content: msg.content
        }))
      );
    }

    // Add current question
    messages.push({
      role: 'user',
      content: question
    });

    try {
      const response = await fetch(this.config.endpoint, {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
          Authorization: `Bearer ${this.config.apiKey}`
        },
        body: JSON.stringify({
          model: this.config.model,
          messages: messages,
          max_tokens: this.config.maxTokens || 500
        })
      });

      if (!response.ok) {
        throw new Error(`OpenAI API error: ${response.statusText}`);
      }

      const data = await response.json();

      // Extract response text from OpenAI format
      const firstChoice = data.choices?.[0];
      if (!firstChoice) {
        throw new Error('No response from OpenAI API');
      }

      return firstChoice.message?.content || 'No response generated';
    } catch (error) {
      const errorMessage =
        error instanceof Error ? error.message : 'Unknown error';
      throw new Error(`Failed to get response from OpenAI: ${errorMessage}`);
    }
  }

  async isAvailable(): Promise<boolean> {
    if (!this.config.apiKey) {
      console.warn('OpenAI API key not configured');
      return false;
    }
    return true;
  }
}
