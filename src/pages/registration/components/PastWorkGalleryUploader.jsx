import React, { useState, useRef } from 'react';
import Icon from '../../../components/AppIcon';
import Image from '../../../components/AppImage';

const PastWorkGalleryUploader = ({ images, onImagesChange, error }) => {
  const [isDragging, setIsDragging] = useState(false);
  const fileInputRef = useRef(null);

  const handleFilesSelect = (files) => {
    if (!files || files?.length === 0) return;

    const validFiles = Array.from(files)?.filter((file) => {
      if (!file?.type?.startsWith('image/')) {
        alert(`${file?.name} is not an image file`);
        return false;
      }
      if (file?.size > 5 * 1024 * 1024) {
        alert(`${file?.name} exceeds 5MB size limit`);
        return false;
      }
      return true;
    });

    if (images?.length + validFiles?.length > 6) {
      alert('Maximum 6 images allowed');
      return;
    }

    const newImages = [];
    let processed = 0;

    validFiles?.forEach((file) => {
      const reader = new FileReader();
      reader.onloadend = () => {
        const base64 = reader?.result;
        newImages?.push({
          // Only keep serializable data; backend will receive Base64 strings
          preview: base64,
          id: Date.now() + Math.random(),
        });
        processed++;
        if (processed === validFiles?.length) {
          onImagesChange([...images, ...newImages]);
        }
      };
      reader?.readAsDataURL(file);
    });
  };

  const handleDrop = (e) => {
    e?.preventDefault();
    setIsDragging(false);
    handleFilesSelect(e?.dataTransfer?.files);
  };

  const handleDragOver = (e) => {
    e?.preventDefault();
    setIsDragging(true);
  };

  const handleDragLeave = () => {
    setIsDragging(false);
  };

  const handleRemove = (id) => {
    onImagesChange(images?.filter((img) => img?.id !== id));
  };

  return (
    <div>
      <label className="block text-sm font-medium text-foreground mb-2">
        Past Work Gallery <span className="text-destructive">*</span>
      </label>
      <p className="text-sm text-muted-foreground font-caption mb-3">
        Upload photos of your completed projects (max 6 images, 5MB each)
      </p>
      {images?.length > 0 && (
        <div className="grid grid-cols-2 md:grid-cols-3 gap-3 md:gap-4 mb-4">
          {images?.map((image) => (
            <div key={image?.id} className="relative group">
              <div className="aspect-square rounded-lg overflow-hidden border-2 border-border">
                <Image
                  src={image?.preview}
                  alt="Past work photo showing completed project"
                  className="w-full h-full object-cover"
                />
              </div>
              <button
                type="button"
                onClick={() => handleRemove(image?.id)}
                className="absolute top-2 right-2 w-8 h-8 bg-destructive text-destructive-foreground rounded-full flex items-center justify-center opacity-0 group-hover:opacity-100 transition-opacity shadow-lg"
                aria-label="Remove image"
              >
                <Icon name="X" size={18} />
              </button>
            </div>
          ))}
        </div>
      )}
      {images?.length < 6 && (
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
            multiple
            onChange={(e) => handleFilesSelect(e?.target?.files)}
            className="hidden"
            id="past-work-input"
          />
          <label
            htmlFor="past-work-input"
            className="cursor-pointer flex flex-col items-center gap-3"
          >
            <div className="w-16 h-16 md:w-20 md:h-20 rounded-full bg-primary/10 flex items-center justify-center">
              <Icon name="ImagePlus" size={32} color="var(--color-primary)" />
            </div>
            <div>
              <p className="font-medium text-foreground mb-1">
                Click to upload or drag and drop
              </p>
              <p className="text-sm text-muted-foreground font-caption">
                PNG, JPG or JPEG (max 5MB each)
              </p>
              <p className="text-xs text-muted-foreground font-caption mt-1">
                {images?.length}/6 images uploaded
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
      {images?.length > 0 && (
        <div className="mt-3 flex items-center gap-2 text-sm text-success">
          <Icon name="CheckCircle" size={18} />
          <span>
            {images?.length} {images?.length === 1 ? 'image' : 'images'} uploaded
          </span>
        </div>
      )}
    </div>
  );
};

export default PastWorkGalleryUploader;