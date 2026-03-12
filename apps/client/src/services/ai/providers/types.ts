/**
 * Base interface for AI providers
 * All AI providers must implement this interface
 */

export interface ChatMessage {
  role: 'user' | 'assistant';
  content: string;
}

export interface AIProvider {
  /**
   * Ask a question and get an AI response
   * @param question - The user's question
   * @param history - Optional chat history for context
   * @returns Promise with the AI response text
   */
  ask(question: string, history?: ChatMessage[]): Promise<string>;

  /**
   * Optional: Check if the provider is available/configured
   */
  isAvailable?(): Promise<boolean>;
}
