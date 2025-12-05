// src/App.tsx
import React, { useState } from 'react';
import ImageUploader from './components/ImageUploader';
import OCRProcessor from './components/OCRProcessor';
import OutputDisplay from './components/OutputDisplay';
import TextToSpeech from './components/TextToSpeech';
import Translator from './components/Translator';

const App: React.FC = () => {
  const [image, setImage] = useState<File | null>(null);
  const [text, setText] = useState<string>('');
  const [translatedText, setTranslatedText] = useState<string>('');

  // Handle image upload
  const handleImageUpload = (uploadedImage: File) => {
    setImage(uploadedImage);
  };

  return (
    <div className="App">
      <h1>Farmer Aid App</h1>

      {/* Image Uploader Component */}
      <ImageUploader onImageUpload={handleImageUpload} />

      {/* OCR Processor Component */}
      {image && (
        <OCRProcessor
          image={image}
          onTextExtracted={(extractedText: string) => setText(extractedText)}
        />
      )}

      {/* Translator Component */}
      {text && (
        <Translator
          text={text}
          onTranslatedText={(translated: string) => setTranslatedText(translated)}
        />
      )}

      {/* Output Display Component */}
      {text && (
        <OutputDisplay text={text} translatedText={translatedText} />
      )}

      {/* Text-to-Speech Component */}
      {translatedText && (
        <TextToSpeech text={translatedText} />
      )}
    </div>
  );
};

export default App;
