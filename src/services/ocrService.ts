// src/services/ocrService.ts

import Tesseract from 'tesseract.js';

export const extractTextFromImage = (image: File): Promise<string> => {
  return new Promise((resolve, reject) => {
    Tesseract.recognize(
      image,
      'eng', // You can change this language code for other languages (e.g., 'mar' for Marathi)
      {
        logger: (m: { status: string; progress: number }) => console.log(m.status, m.progress), // Properly typed logger
      }
    )
      .then(({ data: { text } }: { data: { text: string } }) => {
        resolve(text);
      })
      .catch((error: Error) => { // Properly typed error
        reject(`Error processing image: ${error.message}`);
      });
  });
};
