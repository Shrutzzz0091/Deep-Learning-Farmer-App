// src/services/translatorService.ts

export const translateText = async (text: string): Promise<string> => {
  const response = await fetch('https://libretranslate.de/translate', {
    method: 'POST',
    body: JSON.stringify({
      q: text,
      source: 'en',
      target: 'mr', // Marathi language code
      format: 'text',
    }),
    headers: {
      'Content-Type': 'application/json',
    },
  });

  if (!response.ok) {
    throw new Error('Translation failed');
  }

  const data = await response.json();
  return data.translatedText;
};
