// src/components/OutputDisplay.tsx
import React from 'react';

interface OutputDisplayProps {
  text: string;
  translatedText: string; // Add this line
}

const OutputDisplay: React.FC<OutputDisplayProps> = ({ text, translatedText }) => {
  return (
    <div>
      <h3>Original Text</h3>
      <p>{text}</p>
      <h3>Translated Text</h3>
      <p>{translatedText}</p>
    </div>
  );
};

export default OutputDisplay;
