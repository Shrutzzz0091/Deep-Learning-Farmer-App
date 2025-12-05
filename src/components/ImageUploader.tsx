// src/components/ImageUploader.tsx

import React, { useState } from 'react';

interface ImageUploaderProps {
  onImageUpload: (image: File) => void;  // Callback to pass the uploaded image to parent
}

const ImageUploader: React.FC<ImageUploaderProps> = ({ onImageUpload }) => {
  const [image, setImage] = useState<File | null>(null);
  const [previewUrl, setPreviewUrl] = useState<string | null>(null);

  const handleImageChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files ? e.target.files[0] : null;
    if (file) {
      setImage(file);
      setPreviewUrl(URL.createObjectURL(file));
      onImageUpload(file);  // Pass image to parent component
    }
  };

  return (
    <div className="image-uploader">
      <h3>Upload an Image</h3>
      <input 
        type="file" 
        accept="image/*" 
        onChange={handleImageChange} 
        className="image-input"
      />
      {previewUrl && (
        <div>
          <h4>Preview:</h4>
          <img src={previewUrl} alt="Image Preview" style={{ width: '200px', height: 'auto' }} />
        </div>
      )}
    </div>
  );
};

export default ImageUploader;
