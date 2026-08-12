import React, { useState } from 'react';
import { Upload, Trash2, Image as ImageIcon, Link as LinkIcon, RefreshCw, Eye } from 'lucide-react';
import { uploadImageToStorage } from '../../lib/firebase';

interface ImageUploaderControlProps {
  label: string;
  currentUrl?: string;
  onUrlChange: (url: string) => void;
  folder?: string;
  aspectRatioHint?: string;
  showOverlaySlider?: boolean;
  overlayOpacity?: number;
  onOverlayChange?: (opacity: number) => void;
}

export const ImageUploaderControl: React.FC<ImageUploaderControlProps> = ({
  label,
  currentUrl = '',
  onUrlChange,
  folder = 'cms_images',
  aspectRatioHint,
  showOverlaySlider = false,
  overlayOpacity = 0.5,
  onOverlayChange
}) => {
  const [isUploading, setIsUploading] = useState(false);
  const [uploadError, setUploadError] = useState('');
  const [urlInput, setUrlInput] = useState(currentUrl);
  const [showInput, setShowInput] = useState(false);

  const handleFileUpload = async (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (!file) return;

    // File type validation
    const validTypes = ['image/jpeg', 'image/png', 'image/webp', 'image/jpg', 'image/gif'];
    if (!validTypes.includes(file.type.toLowerCase())) {
      setUploadError('Invalid image type. Only JPG, PNG, and WEBP formats are supported.');
      return;
    }

    // File size validation (10MB)
    if (file.size > 10 * 1024 * 1024) {
      setUploadError('File is too large. Maximum allowed image size is 10MB.');
      return;
    }

    setIsUploading(true);
    setUploadError('');

    try {
      const downloadUrl = await uploadImageToStorage(file, folder);
      onUrlChange(downloadUrl);
      setUrlInput(downloadUrl);
    } catch (err: any) {
      console.error('Failed to upload image:', err);
      setUploadError(err.message || 'Firebase Storage upload failed.');
    } finally {
      setIsUploading(false);
    }
  };

  const handleManualUrlSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    onUrlChange(urlInput);
    setShowInput(false);
  };

  const handleRemoveImage = () => {
    onUrlChange('');
    setUrlInput('');
  };

  return (
    <div className="bg-slate-900 border border-slate-700/80 p-4 rounded-xl space-y-3">
      <div className="flex items-center justify-between">
        <label className="text-xs font-bold text-slate-200 flex items-center gap-1.5">
          <ImageIcon className="w-4 h-4 text-amber-400" />
          <span>{label}</span>
          {aspectRatioHint && (
            <span className="text-[10px] text-slate-400 font-normal">({aspectRatioHint})</span>
          )}
        </label>

        {currentUrl && (
          <button
            type="button"
            onClick={handleRemoveImage}
            className="text-[11px] font-semibold text-rose-400 hover:text-rose-300 flex items-center gap-1 px-2 py-1 rounded bg-rose-950/40 border border-rose-800/50 transition"
          >
            <Trash2 className="w-3 h-3" />
            <span>REMOVE IMAGE</span>
          </button>
        )}
      </div>

      {/* Image Preview Window */}
      {currentUrl ? (
        <div className="relative rounded-lg overflow-hidden border border-slate-700 bg-slate-950 max-h-48 group">
          <img 
            src={currentUrl} 
            alt={label} 
            className="w-full h-36 object-cover object-center"
            referrerPolicy="no-referrer"
          />

          {showOverlaySlider && onOverlayChange && (
            <div 
              className="absolute inset-0 bg-black pointer-events-none transition-opacity"
              style={{ opacity: overlayOpacity }}
            />
          )}

          <div className="absolute inset-0 bg-slate-950/60 opacity-0 group-hover:opacity-100 transition-opacity flex items-center justify-center gap-2 p-2">
            <a 
              href={currentUrl} 
              target="_blank" 
              rel="noreferrer"
              className="bg-slate-800 text-slate-200 px-2.5 py-1.5 rounded text-xs font-semibold flex items-center gap-1 hover:bg-slate-700"
            >
              <Eye className="w-3.5 h-3.5" /> View
            </a>
          </div>
        </div>
      ) : (
        <div className="border-2 border-dashed border-slate-700 rounded-lg p-4 text-center bg-slate-950/50 space-y-2">
          <ImageIcon className="w-8 h-8 text-slate-600 mx-auto" />
          <p className="text-xs text-slate-400">No image currently selected</p>
        </div>
      )}

      {/* Upload Controls */}
      <div className="flex flex-wrap items-center gap-2 pt-1">
        <label className="cursor-pointer bg-sky-800 hover:bg-sky-700 text-white text-xs font-bold px-3 py-2 rounded-lg transition flex items-center gap-1.5 shadow-xs">
          {isUploading ? (
            <RefreshCw className="w-3.5 h-3.5 animate-spin text-amber-300" />
          ) : (
            <Upload className="w-3.5 h-3.5 text-amber-300" />
          )}
          <span>{isUploading ? "Uploading..." : "UPLOAD NEW IMAGE"}</span>
          <input 
            type="file" 
            accept="image/*" 
            onChange={handleFileUpload} 
            disabled={isUploading}
            className="hidden" 
          />
        </label>

        <button
          type="button"
          onClick={() => setShowInput(!showInput)}
          className="bg-slate-800 hover:bg-slate-700 text-slate-300 text-xs font-semibold px-3 py-2 rounded-lg border border-slate-700 transition flex items-center gap-1.5"
        >
          <LinkIcon className="w-3.5 h-3.5 text-sky-400" />
          <span>{showInput ? "Hide Direct Link" : "Paste Image URL"}</span>
        </button>
      </div>

      {showInput && (
        <form onSubmit={handleManualUrlSubmit} className="flex gap-2 text-xs">
          <input 
            type="url" 
            value={urlInput}
            onChange={(e) => setUrlInput(e.target.value)}
            placeholder="https://images.unsplash.com/photo-..."
            className="flex-1 bg-slate-950 border border-slate-700 rounded-lg px-3 py-1.5 text-slate-100 text-xs focus:outline-none focus:ring-1 focus:ring-sky-500"
          />
          <button 
            type="submit"
            className="bg-amber-500 hover:bg-amber-600 text-slate-950 font-bold px-3 py-1.5 rounded-lg text-xs"
          >
            Apply URL
          </button>
        </form>
      )}

      {/* Background Overlay Control Slider */}
      {showOverlaySlider && onOverlayChange && (
        <div className="bg-slate-950 p-3 rounded-lg border border-slate-800 space-y-1.5">
          <div className="flex justify-between items-center text-xs">
            <span className="text-slate-300 font-semibold">Background Dark Overlay Opacity:</span>
            <span className="font-mono text-amber-400 font-bold">{Math.round(overlayOpacity * 100)}%</span>
          </div>
          <input 
            type="range" 
            min="0" 
            max="1" 
            step="0.05"
            value={overlayOpacity}
            onChange={(e) => onOverlayChange(parseFloat(e.target.value))}
            className="w-full accent-amber-500 cursor-pointer h-1.5 bg-slate-800 rounded-lg"
          />
        </div>
      )}

      {uploadError && (
        <p className="text-[11px] text-rose-400 font-medium">{uploadError}</p>
      )}
    </div>
  );
};
