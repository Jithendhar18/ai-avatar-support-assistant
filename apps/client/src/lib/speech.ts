/**
 * Speech synthesis utility for avatar speaking
 */

let currentUtterance: SpeechSynthesisUtterance | null = null;

/**
 * Speaks the provided text using browser's SpeechSynthesis API
 * @param text - The text to speak
 * @param onStart - Callback when speech starts
 * @param onEnd - Callback when speech ends
 * @param onError - Callback on error
 */
export function speak(
  text: string,
  onStart?: () => void,
  onEnd?: () => void,
  onError?: (error: Error) => void
): void {
  // Stop any ongoing speech
  stopSpeech();

  if (!text || text.trim().length === 0) {
    console.warn('No text provided to speak');
    return;
  }

  // Check if SpeechSynthesis is available
  if (typeof window === 'undefined' || !window.speechSynthesis) {
    console.error('SpeechSynthesis API not available');
    onError?.(new Error('SpeechSynthesis not supported'));
    onEnd?.();
    return;
  }

  try {
    // Create utterance
    const utterance = new SpeechSynthesisUtterance(text);

    // Configure utterance
    utterance.rate = 1.0; // Normal speed
    utterance.pitch = 1.0; // Normal pitch
    utterance.volume = 1.0; // Full volume
    utterance.lang = 'en-US'; // English language

    // Set up event handlers
    utterance.onstart = () => {
      console.log('Speech started');
      onStart?.();
    };

    utterance.onend = () => {
      console.log('Speech ended');
      currentUtterance = null;
      onEnd?.();
    };

    utterance.onerror = (event: SpeechSynthesisErrorEvent) => {
      const message = event?.error || 'Speech synthesis error';
      console.warn('Speech error:', message, event);
      currentUtterance = null;
      // Ensure downstream UI resets speaking state even on error
      onEnd?.();
      onError?.(new Error(message));
    };

    // Store reference to current utterance
    currentUtterance = utterance;

    // Speak
    window.speechSynthesis.speak(utterance);
  } catch (error) {
    console.error('Failed to initialize speech:', error);
    onError?.(error as Error);
  }
}

/**
 * Stops any ongoing speech
 */
export function stopSpeech(): void {
  if (typeof window !== 'undefined' && window.speechSynthesis) {
    window.speechSynthesis.cancel();
    currentUtterance = null;
  }
}

/**
 * Checks if speech is currently playing
 */
export function isSpeaking(): boolean {
  if (typeof window !== 'undefined' && window.speechSynthesis) {
    return window.speechSynthesis.speaking;
  }
  return false;
}

/**
 * Pauses ongoing speech
 */
export function pauseSpeech(): void {
  if (typeof window !== 'undefined' && window.speechSynthesis) {
    window.speechSynthesis.pause();
  }
}

/**
 * Resumes paused speech
 */
export function resumeSpeech(): void {
  if (typeof window !== 'undefined' && window.speechSynthesis) {
    window.speechSynthesis.resume();
  }
}
