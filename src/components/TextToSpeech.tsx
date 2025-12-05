// src/components/TextToSpeech.tsx

import React from 'react';

interface TextToSpeechProps {
  text: string;
}

const TextToSpeech: React.FC<TextToSpeechProps> = ({ text }) => {
  const handleTextToSpeech = () => {
    const utterance = new SpeechSynthesisUtterance(text);
    utterance.lang = 'mr-IN'; // Set the language to Marathi (mr-IN)
    window.speechSynthesis.speak(utterance);
  };

  return (
    <div>
      <button onClick={handleTextToSpeech}>Listen in Marathi</button>
    </div>
  );
};

export default TextToSpeech;
