// src/pages/Home.tsx
import React, { useState } from 'react';
import OCRProcessor from '../components/OCRProcessor';
import OutputDisplay from '../components/OutputDisplay';
import Translator from '../components/Translator';
import TextToSpeech from '../components/TextToSpeech';

const Home: React.FC = () => {
  const [image, setImage] = useState<File | null>(null);
  const [extractedText, setExtractedText] = useState<string>('');
  const [translatedText, setTranslatedText] = useState<string>('');

  const handleImageUpload = (uploadedImage: File) => {
    setImage(uploadedImage);
  };

  const handleTextExtraction = (text: string) => {
    setExtractedText(text);
  };

  const handleTranslation = async (text: string) => {
    // Your translation logic here
    const translated = `Translated: ${text}`; // This is just a placeholder
    setTranslatedText(translated);
  };

  return (
    <div className="Home">
      <h1>Farmer Aid App</h1>

      {/* Image Uploader Component */}
      {/* You would need to handle image upload and call handleImageUpload */}
      {/* This would be implemented based on the ImageUploader component you created */}
      {/* <ImageUploader onImageUpload={handleImageUpload} /> */}

      {/* OCR Processor Component */}
      {image && (
        <OCRProcessor
          image={image}
          onTextExtracted={handleTextExtraction} // Pass the callback here
        />
      )}

      {/* Translator Component */}
      {extractedText && (
        <Translator
          text={extractedText}
          onTranslatedText={handleTranslation} // Use the correct prop name here
        />
      )}

      {/* Output Display Component */}
      {translatedText && (
        <OutputDisplay text={extractedText} translatedText={translatedText} />
      )}

      {/* Text-to-Speech Component */}
      {translatedText && (
        <TextToSpeech text={translatedText} />
      )}
    </div>
  );
};

export default Home;
