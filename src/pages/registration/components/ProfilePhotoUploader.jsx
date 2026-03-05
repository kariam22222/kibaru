import React, { useState, useRef } from 'react';
import Icon from '../../../components/AppIcon';
import Image from '../../../components/AppImage';

const ProfilePhotoUploader = ({ photo, onPhotoChange, error }) => {
  const [preview, setPreview] = useState(null);
  const [isDragging, setIsDragging] = useState(false);
  const fileInputRef = useRef(null);

  const handleFileSelect = (file) => {
    if (!file) return;

    if (!file?.type?.startsWith('image/')) {
      alert('Please select an image file');
      return;
    }

    if (file?.size > 5 * 1024 * 1024) {
      alert('Image size must be less than 5MB');
      return;
    }

    const reader = new FileReader();
    reader.onloadend = () => {
      const base64 = reader?.result;
      setPreview(base64);
      // Store Base64 string in parent form state so it can be sent to the backend
      onPhotoChange(base64);
    };
    reader?.readAsDataURL(file);
  };

  const handleDrop = (e) => {
    e?.preventDefault();
    setIsDragging(false);
    const file = e?.dataTransfer?.files?.[0];
    handleFileSelect(file);
  };

  const handleDragOver = (e) => {
    e?.preventDefault();
    setIsDragging(true);
  };

  const handleDragLeave = () => {
    setIsDragging(false);
  };

  const handleRemove = () => {
    setPreview(null);
    onPhotoChange(null);
    if (fileInputRef?.current) {
      fileInputRef.current.value = '';
    }
  };

  return (
    <div>
      <label className="block text-sm font-medium text-foreground mb-2">
        Profile Photo <span className="text-destructive">*</span>
      </label>
      <p className="text-sm text-muted-foreground font-caption mb-3">
        Upload a clear photo of yourself (max 5MB)
      </p>
      {preview ? (
        <div className="relative w-full max-w-xs mx-auto">
          <div className="aspect-square rounded-lg overflow-hidden border-2 border-border">
            <Image
              src={preview}
              alt="Profile photo preview showing uploaded image"
              className="w-full h-full object-cover"
            />
          </div>
          <button
            type="button"
            onClick={handleRemove}
            className="absolute top-2 right-2 w-8 h-8 bg-destructive text-destructive-foreground rounded-full flex items-center justify-center hover:bg-destructive/90 transition-colors shadow-lg"
            aria-label="Remove photo"
          >
            <Icon name="X" size={18} />
          </button>
          <div className="mt-3 flex items-center justify-center gap-2 text-sm text-success">
            <Icon name="CheckCircle" size={18} />
            <span>Photo uploaded successfully</span>
          </div>
        </div>
      ) : (
        <div
          onDrop={handleDrop}
          onDragOver={handleDragOver}
          onDragLeave={handleDragLeave}
          className={`border-2 border-dashed rounded-lg p-6 md:p-8 text-center transition-colors ${
            isDragging
              ? 'border-primary bg-primary/5'
              : error
              ? 'border-destructive bg-destructive/5' :'border-border bg-muted/30 hover:border-primary/50'
          }`}
        >
          <input
            ref={fileInputRef}
            type="file"
            accept="image/*"
            onChange={(e) => handleFileSelect(e?.target?.files?.[0])}
            className="hidden"
            id="profile-photo-input"
          />
          <label
            htmlFor="profile-photo-input"
            className="cursor-pointer flex flex-col items-center gap-3"
          >
            <div className="w-16 h-16 md:w-20 md:h-20 rounded-full bg-primary/10 flex items-center justify-center">
              <Icon name="Camera" size={32} color="var(--color-primary)" />
            </div>
            <div>
              <p className="font-medium text-foreground mb-1">
                Click to upload or drag and drop
              </p>
              <p className="text-sm text-muted-foreground font-caption">
                PNG, JPG or JPEG (max 5MB)
              </p>
            </div>
          </label>
        </div>
      )}
      {error && (
        <p className="text-sm text-destructive mt-2 flex items-center gap-2">
          <Icon name="AlertCircle" size={16} />
          {error}
        </p>
      )}
    </div>
  );
};

export default ProfilePhotoUploader;