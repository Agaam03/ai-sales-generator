'use client';

import React, { useCallback, useRef, useState } from 'react';
import { Upload, X, ImageIcon } from 'lucide-react';

interface FileUploadProps {
  onFileSelect: (file: File) => void;
  previewUrl?: string | null;
  onClear?: () => void;
  accept?: string;
  maxSizeMB?: number;
  disabled?: boolean;
}

export function FileUpload({
  onFileSelect,
  previewUrl,
  onClear,
  accept = 'image/*',
  maxSizeMB = 5,
  disabled = false,
}: FileUploadProps) {
  const inputRef = useRef<HTMLInputElement>(null);
  const [dragActive, setDragActive] = useState(false);
  const [error, setError] = useState<string | null>(null);

  const handleFile = useCallback(
    (file: File) => {
      setError(null);
      if (file.size > maxSizeMB * 1024 * 1024) {
        setError(`File too large. Max size is ${maxSizeMB}MB.`);
        return;
      }
      onFileSelect(file);
    },
    [maxSizeMB, onFileSelect]
  );

  const handleDrop = useCallback(
    (e: React.DragEvent) => {
      e.preventDefault();
      setDragActive(false);
      if (disabled) return;
      const file = e.dataTransfer.files[0];
      if (file) handleFile(file);
    },
    [disabled, handleFile]
  );

  return (
    <div className="w-full">
      <label className="block text-sm font-medium text-[#0e1311]/70 mb-1">
        Reference Image (optional)
      </label>

      {previewUrl ? (
        <div className="relative rounded-lg border border-[#C0E1D2] overflow-hidden group">
          <img
            src={previewUrl}
            alt="Reference"
            className="w-full h-40 object-cover"
          />
          {onClear && !disabled && (
            <button
              type="button"
              onClick={onClear}
              className="absolute top-2 right-2 bg-red-500 text-white p-1 rounded-full opacity-0 group-hover:opacity-100 transition-opacity"
            >
              <X className="h-4 w-4" />
            </button>
          )}
        </div>
      ) : (
        <div
          onDragOver={(e) => {
            e.preventDefault();
            if (!disabled) setDragActive(true);
          }}
          onDragLeave={() => setDragActive(false)}
          onDrop={handleDrop}
          onClick={() => !disabled && inputRef.current?.click()}
          className={`border-2 border-dashed rounded-lg p-6 text-center cursor-pointer transition-all ${
            dragActive
              ? 'border-[#7DA78C] bg-[#7DA78C]/10'
              : 'border-[#C0E1D2] hover:border-[#7DA78C]/50 bg-white'
          } ${disabled ? 'opacity-50 cursor-not-allowed' : ''}`}
        >
          <ImageIcon className="mx-auto h-8 w-8 text-[#C0E1D2] mb-2" />
          <p className="text-sm text-[#505050]">
            <span className="font-medium text-[#7DA78C]">Click to upload</span>{' '}
            or drag and drop
          </p>
          <p className="text-xs text-[#505050]/60 mt-1">
            PNG, JPG, WEBP up to {maxSizeMB}MB
          </p>
        </div>
      )}

      {error && <p className="mt-1 text-sm text-red-500">{error}</p>}

      <input
        ref={inputRef}
        type="file"
        accept={accept}
        className="hidden"
        disabled={disabled}
        onChange={(e) => {
          const file = e.target.files?.[0];
          if (file) handleFile(file);
        }}
      />
    </div>
  );
}
