import React, { useState } from 'react';
import { Upload, X, Music, AlertCircle } from 'lucide-react';
import { useRemixStore } from '../store/remixStore';

export function UploadModal({ onClose }) {
  const [dragActive, setDragActive] = useState(false);
  const [uploading, setUploading] = useState(false);
  const { addUserSample } = useRemixStore();

  const handleDrag = (e) => {
    e.preventDefault();
    e.stopPropagation();
    if (e.type === "dragenter" || e.type === "dragover") {
      setDragActive(true);
    } else if (e.type === "dragleave") {
      setDragActive(false);
    }
  };

  const handleDrop = (e) => {
    e.preventDefault();
    e.stopPropagation();
    setDragActive(false);
    
    if (e.dataTransfer.files && e.dataTransfer.files[0]) {
      handleFile(e.dataTransfer.files[0]);
    }
  };

  const handleFileInput = (e) => {
    if (e.target.files && e.target.files[0]) {
      handleFile(e.target.files[0]);
    }
  };

  const handleFile = async (file) => {
    if (!file.type.startsWith('audio/')) {
      alert('Please upload an audio file');
      return;
    }

    setUploading(true);
    
    try {
      // Simulate upload process
      await new Promise(resolve => setTimeout(resolve, 2000));
      
      // Create a mock URL for the uploaded file
      const mockUrl = URL.createObjectURL(file);
      
      addUserSample({
        id: Date.now(),
        name: file.name.replace(/\.[^/.]+$/, ""),
        url: mockUrl,
        size: file.size,
        uploadedAt: new Date().toISOString()
      });
      
      onClose();
    } catch (error) {
      console.error('Upload failed:', error);
    } finally {
      setUploading(false);
    }
  };

  return (
    <div className="fixed inset-0 bg-black/50 flex items-center justify-center p-4 z-50">
      <div className="bg-surface rounded-lg p-6 w-full max-w-md space-y-4">
        <div className="flex items-center justify-between">
          <h3 className="text-lg font-semibold">Upload Audio Sample</h3>
          <button
            onClick={onClose}
            className="p-1 rounded-full hover:bg-surface-light transition-colors"
          >
            <X className="w-5 h-5" />
          </button>
        </div>

        {/* Upload Area */}
        <div
          className={`border-2 border-dashed rounded-lg p-8 text-center transition-all duration-200 ${
            dragActive
              ? 'border-accent bg-accent/10'
              : 'border-surface-light hover:border-accent/50'
          }`}
          onDragEnter={handleDrag}
          onDragLeave={handleDrag}
          onDragOver={handleDrag}
          onDrop={handleDrop}
        >
          {uploading ? (
            <div className="space-y-3">
              <div className="w-12 h-12 mx-auto border-4 border-accent/30 border-t-accent rounded-full animate-spin" />
              <p className="text-sm">Uploading your sample...</p>
            </div>
          ) : (
            <>
              <Upload className="w-12 h-12 mx-auto text-muted mb-3" />
              <p className="text-sm mb-2">Drag and drop your audio file here</p>
              <p className="text-xs text-muted mb-4">or click to browse</p>
              
              <input
                type="file"
                accept="audio/*"
                onChange={handleFileInput}
                className="hidden"
                id="file-upload"
              />
              <label
                htmlFor="file-upload"
                className="inline-block py-2 px-4 bg-gradient-to-r from-accent to-primary rounded-lg cursor-pointer hover:shadow-glow transition-all duration-200"
              >
                Browse Files
              </label>
            </>
          )}
        </div>

        {/* File Requirements */}
        <div className="bg-surface-light rounded-lg p-3 space-y-2">
          <div className="flex items-center gap-2 text-sm">
            <Music className="w-4 h-4 text-accent" />
            <span>Supported formats: MP3, WAV, AAC, OGG</span>
          </div>
          <div className="flex items-center gap-2 text-sm">
            <AlertCircle className="w-4 h-4 text-muted" />
            <span>Max file size: 10MB</span>
          </div>
        </div>

        {/* Tips */}
        <div className="text-xs text-muted space-y-1">
          <p>• Upload high-quality samples for best results</p>
          <p>• Shorter clips (under 30s) work best for remixing</p>
          <p>• Ensure you have rights to use the audio</p>
        </div>
      </div>
    </div>
  );
}