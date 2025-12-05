// src/components/OCRProcessor.tsx
import React, { useState, useEffect } from 'react';
import Tesseract from 'tesseract.js';

interface OCRProcessorProps {
  image: File;
  onTextExtracted: (extractedText: string) => void; // Add this line
}

const OCRProcessor: React.FC<OCRProcessorProps> = ({ image, onTextExtracted }) => {
  const [isProcessing, setIsProcessing] = useState<boolean>(false);

  useEffect(() => {
    if (image) {
      setIsProcessing(true);
      Tesseract.recognize(
        image,
        'eng', // Use 'eng' for English, or you can add more language files like 'mar'
        {
          logger: (m) => console.log(m), // Optional: logs the progress
        }
      ).then(({ data: { text } }) => {
        onTextExtracted(text); // Call the callback when text is extracted
        setIsProcessing(false);
      });
    }
  }, [image, onTextExtracted]);

  return (
    <div>
      {isProcessing ? <p>Processing...</p> : <p>Text extraction complete!</p>}
    </div>
  );
};

export default OCRProcessor;
