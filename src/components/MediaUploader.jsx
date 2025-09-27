import React, { useState } from 'react';
import { Upload, Image, Video, Music, X, File } from 'lucide-react';

export function MediaUploader({ uploadedAssets, onAssetsChange }) {
  const [dragOver, setDragOver] = useState(false);

  const handleDragOver = (e) => {
    e.preventDefault();
    setDragOver(true);
  };

  const handleDragLeave = (e) => {
    e.preventDefault();
    setDragOver(false);
  };

  const handleDrop = (e) => {
    e.preventDefault();
    setDragOver(false);
    
    const files = Array.from(e.dataTransfer.files);
    handleFiles(files);
  };

  const handleFileInput = (e) => {
    const files = Array.from(e.target.files);
    handleFiles(files);
  };

  const handleFiles = (files) => {
    const newAssets = files.map((file) => ({
      id: Math.random().toString(36).substr(2, 9),
      name: file.name,
      type: file.type.startsWith('image/') ? 'image' : 
            file.type.startsWith('video/') ? 'video' : 
            file.type.startsWith('audio/') ? 'audio' : 'file',
      size: file.size,
      url: URL.createObjectURL(file),
      file
    }));

    onAssetsChange([...uploadedAssets, ...newAssets]);
  };

  const removeAsset = (id) => {
    onAssetsChange(uploadedAssets.filter(asset => asset.id !== id));
  };

  const formatFileSize = (bytes) => {
    if (bytes === 0) return '0 Bytes';
    const k = 1024;
    const sizes = ['Bytes', 'KB', 'MB', 'GB'];
    const i = Math.floor(Math.log(bytes) / Math.log(k));
    return parseFloat((bytes / Math.pow(k, i)).toFixed(2)) + ' ' + sizes[i];
  };

  const getAssetIcon = (type) => {
    switch (type) {
      case 'image': return Image;
      case 'video': return Video;
      case 'audio': return Music;
      default: return File;
    }
  };

  return (
    <div className="space-y-6">
      {/* Upload Area */}
      <div
        className={`border-2 border-dashed rounded-lg p-8 text-center transition-all duration-300 ${
          dragOver
            ? 'border-cyan-400 bg-cyan-400/10'
            : 'border-dark-border hover:border-cyan-400/50'
        }`}
        onDragOver={handleDragOver}
        onDragLeave={handleDragLeave}
        onDrop={handleDrop}
      >
        <Upload className="w-12 h-12 text-cyan-400 mx-auto mb-4" />
        <h3 className="text-lg font-medium text-dark-text mb-2">
          Drag and drop your media files
        </h3>
        <p className="text-dark-text-secondary mb-4">
          Support for images, videos, and audio files up to 100MB
        </p>
        <label className="btn-primary cursor-pointer inline-flex items-center space-x-2">
          <Upload className="w-5 h-5" />
          <span>Choose Files</span>
          <input
            type="file"
            multiple
            accept="image/*,video/*,audio/*"
            onChange={handleFileInput}
            className="hidden"
          />
        </label>
      </div>

      {/* Uploaded Assets */}
      {uploadedAssets.length > 0 && (
        <div>
          <h3 className="text-lg font-medium text-dark-text mb-4">
            Uploaded Assets ({uploadedAssets.length})
          </h3>
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4">
            {uploadedAssets.map((asset) => {
              const IconComponent = getAssetIcon(asset.type);
              return (
                <div
                  key={asset.id}
                  className="bg-dark-surface border border-dark-border rounded-lg overflow-hidden hover:border-cyan-400/50 transition-colors"
                >
                  {/* Preview */}
                  <div className="aspect-video bg-dark-bg flex items-center justify-center">
                    {asset.type === 'image' ? (
                      <img
                        src={asset.url}
                        alt={asset.name}
                        className="w-full h-full object-cover"
                      />
                    ) : (
                      <IconComponent className="w-12 h-12 text-cyan-400" />
                    )}
                  </div>

                  {/* Asset Info */}
                  <div className="p-3">
                    <div className="flex items-start justify-between">
                      <div className="min-w-0 flex-1">
                        <h4 className="text-sm font-medium text-dark-text truncate">
                          {asset.name}
                        </h4>
                        <p className="text-xs text-dark-text-secondary">
                          {formatFileSize(asset.size)}
                        </p>
                      </div>
                      <button
                        onClick={() => removeAsset(asset.id)}
                        className="ml-2 text-red-400 hover:text-red-300 transition-colors"
                      >
                        <X className="w-4 h-4" />
                      </button>
                    </div>
                  </div>
                </div>
              );
            })}
          </div>
        </div>
      )}

      {/* Asset Library */}
      <div>
        <h3 className="text-lg font-medium text-dark-text mb-4">
          Or choose from our library
        </h3>
        <div className="grid grid-cols-2 sm:grid-cols-4 lg:grid-cols-6 gap-4">
          {[
            { name: 'Stock Photos', icon: Image, count: '10K+' },
            { name: 'Video Clips', icon: Video, count: '5K+' },
            { name: 'Music Tracks', icon: Music, count: '2K+' },
          ].map((category) => {
            const IconComponent = category.icon;
            return (
              <div
                key={category.name}
                className="bg-dark-surface border border-dark-border rounded-lg p-4 text-center hover:border-cyan-400/50 cursor-pointer transition-colors"
              >
                <IconComponent className="w-8 h-8 text-cyan-400 mx-auto mb-2" />
                <h4 className="text-sm font-medium text-dark-text">{category.name}</h4>
                <p className="text-xs text-dark-text-secondary">{category.count}</p>
              </div>
            );
          })}
        </div>
      </div>
    </div>
  );
}