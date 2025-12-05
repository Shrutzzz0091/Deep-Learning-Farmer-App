// src/services/ttsService.ts

export const speakText = (text: string, language: string = 'mr-IN'): void => {
    const utterance = new SpeechSynthesisUtterance(text);
    utterance.lang = language;  // Language code for Marathi (mr-IN)
    utterance.rate = 1; // Speech rate (1 is normal)
    utterance.pitch = 1; // Speech pitch (1 is normal)
  
    // Start speaking the text
    window.speechSynthesis.speak(utterance);
  };
  