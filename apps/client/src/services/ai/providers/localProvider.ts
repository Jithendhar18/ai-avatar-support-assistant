import { AIProvider, ChatMessage } from './types';

/**
 * Local LLM Provider
 * Calls a local language model server (e.g., Ollama, LM Studio, LLaMA.cpp)
 * Requires a local endpoint to be running
 */

export interface LocalLLMConfig {
  endpoint: string;
  model?: string;
  maxTokens?: number;
}

export class LocalLLMProvider implements AIProvider {
  private config: LocalLLMConfig;

  constructor(config: LocalLLMConfig) {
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
      const response = await fetch(`${this.config.endpoint}/api/chat`, {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json'
        },
        body: JSON.stringify({
          model: this.config.model || 'default',
          messages: messages,
          stream: false
        })
      });

      if (!response.ok) {
        throw new Error(`Local LLM error: ${response.statusText}`);
      }

      const data = await response.json();

      if (data.message?.content) {
        return data.message.content;
      }

      throw new Error('Invalid response format from local LLM');
    } catch (error) {
      const errorMessage =
        error instanceof Error ? error.message : 'Unknown error';
      throw new Error(`Failed to get response from local LLM: ${errorMessage}`);
    }
  }

  async isAvailable(): Promise<boolean> {
    try {
      const response = await fetch(`${this.config.endpoint}/api/tags`, {
        method: 'GET'
      });
      return response.ok;
    } catch (error) {
      console.warn('Local LLM not available:', error);
      return false;
    }
  }
}
