import { AIProvider, ChatMessage } from './types';

/**
 * Mock AI Provider
 * Uses a predefined knowledge base for offline development
 * Suitable for hackathons and demos
 */

interface KnowledgeEntry {
  answer: string;
  sources?: string[];
}

const knowledgeBase: Record<string, KnowledgeEntry> = {
  'how do i configure api authentication': {
    answer:
      '1. Generate an API token\n2. Add Authorization header\n3. Use Bearer token in requests\n4. Ensure token is stored securely',
    sources: ['API Authentication Guide', 'Token Setup']
  },
  'how to setup webhooks': {
    answer:
      "1. Go to Settings > Webhooks\n2. Click 'Add Webhook'\n3. Enter your endpoint URL\n4. Select events to subscribe to\n5. Save and test the webhook",
    sources: ['Webhooks Documentation', 'Event Types Reference']
  },
  'rate limits': {
    answer:
      'Standard rate limits:\n- 100 requests per minute\n- 10,000 requests per day\n\nUpgrade to Pro for higher limits.',
    sources: ['Rate Limiting Guide', 'Pricing Plans']
  },
  'error handling': {
    answer:
      'Handle API errors by:\n1. Check HTTP status codes\n2. Parse error messages from response body\n3. Implement retry logic with exponential backoff\n4. Log errors for debugging',
    sources: ['Error Handling Best Practices', 'HTTP Status Codes']
  },
  'how do i reset password': {
    answer:
      "To reset your password:\n1. Click 'Forgot Password' on the login page\n2. Enter your email address\n3. Click the reset link in your email\n4. Create a new password\n5. Log in with your new password",
    sources: ['Account Security', 'Password Reset Guide']
  },
  documentation: {
    answer:
      'Complete API documentation is available at our docs site. Key sections include:\n- Getting Started\n- API Reference\n- Code Examples\n- Best Practices\n- Troubleshooting',
    sources: ['Full Documentation', 'API Reference']
  }
};

const defaultResponse =
  "I'm here to help! Here are some topics I can assist you with:\n\n• API Authentication\n• Webhook Setup\n• Rate Limits\n• Error Handling\n• Password Reset\n• Documentation\n\nPlease ask a specific question and I'll provide detailed guidance.";

export class MockProvider implements AIProvider {
  async ask(question: string, _history?: ChatMessage[]): Promise<string> {
    // Simulate network delay
    await new Promise((resolve) => setTimeout(resolve, 800));

    // Normalize question for matching
    const normalizedQuestion = question.toLowerCase().trim();

    // Try to find a matching response
    for (const [key, entry] of Object.entries(knowledgeBase)) {
      if (normalizedQuestion.includes(key)) {
        return entry.answer;
      }
    }

    // Return default response if no match
    return defaultResponse;
  }

  async isAvailable(): Promise<boolean> {
    return true;
  }
}
