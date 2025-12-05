// src/components/Translator.tsx
import React, { useState } from 'react';

interface TranslatorProps {
  text: string;
  onTranslatedText: (translatedText: string) => void; // Change from 'onTranslated' to 'onTranslatedText'
}

const Translator: React.FC<TranslatorProps> = ({ text, onTranslatedText }) => {
  const [isTranslating, setIsTranslating] = useState<boolean>(false);

  const translateText = (text: string) => {
    setIsTranslating(true);
    // Simulating a translation process. Replace this with your actual translation logic.
    setTimeout(() => {
      const translatedText = `Translated: ${text}`; // Placeholder for translation
      onTranslatedText(translatedText); // Pass translated text back
      setIsTranslating(false);
    }, 1000);
  };

  React.useEffect(() => {
    if (text) {
      translateText(text);
    }
  }, [text]);

  return <div>{isTranslating ? <p>Translating...</p> : <p>Translation complete!</p>}</div>;
};

export default Translator;
