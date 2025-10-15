import React, { useCallback } from 'react';
import { useDropzone } from 'react-dropzone';
import { Upload, Image } from 'lucide-react';
import { toast } from 'react-toastify';

const ImageUpload = ({ onImageUpload, isUploading, uploadedImage }) => {
  const onDrop = useCallback((acceptedFiles) => {
    const file = acceptedFiles[0];
    
    if (!file) return;

    // Validate file size (10MB max)
    if (file.size > 10 * 1024 * 1024) {
      toast.error('Image size must be less than 10MB');
      return;
    }

    // Validate file type
    if (!file.type.startsWith('image/')) {
      toast.error('Please upload an image file');
      return;
    }

    onImageUpload(file);
  }, [onImageUpload]);

  const { getRootProps, getInputProps, isDragActive } = useDropzone({
    onDrop,
    accept: {
      'image/*': ['.jpeg', '.jpg', '.png', '.webp']
    },
    multiple: false,
    disabled: isUploading,
  });

  return (
    <div className="upload-section">
      <h2 className="section-title">
        <Image size={24} />
        Upload Your Selfie
      </h2>
      
      <div
        {...getRootProps()}
        className={`dropzone ${isDragActive ? 'active' : ''} ${isUploading ? 'disabled' : ''}`}
      >
        <input {...getInputProps()} />
        
        {uploadedImage ? (
          <div className="uploaded-preview">
            <img src={uploadedImage} alt="Uploaded" />
            <p className="change-image">Click or drag to change image</p>
          </div>
        ) : (
          <div className="dropzone-content">
            <Upload size={48} className="upload-icon" />
            <p className="dropzone-title">
              {isDragActive ? 'Drop your image here' : 'Drag & drop your selfie'}
            </p>
            <p className="dropzone-subtitle">or click to browse</p>
            <p className="dropzone-hint">Supports: JPG, PNG, WEBP (Max 10MB)</p>
          </div>
        )}
        
        {isUploading && (
          <div className="upload-overlay">
            <div className="spinner"></div>
            <p>Uploading...</p>
          </div>
        )}
      </div>
    </div>
  );
};

export default ImageUpload;