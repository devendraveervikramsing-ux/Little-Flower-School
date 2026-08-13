import React, { useState } from 'react';
import { Upload, Trash2, Image as ImageIcon, Video, Link as LinkIcon, RefreshCw, Eye, FolderOpen, CheckCircle } from 'lucide-react';
import { uploadFileWithProgress } from '../../lib/firebase';
import { MediaItem } from '../../types';

interface MediaUploaderControlProps {
  label: string;
  currentUrl?: string;
  onUrlChange: (url: string) => void;
  mediaType?: 'image' | 'video' | 'any';
  folder?: string;
  aspectRatioHint?: string;
  showOverlaySlider?: boolean;
  overlayOpacity?: number;
  onOverlayChange?: (opacity: number) => void;
  mediaLibraryList?: MediaItem[];
  onSelectFromLibrary?: () => void;
}

export const MediaUploaderControl: React.FC<MediaUploaderControlProps> = ({
  label,
  currentUrl = '',
  onUrlChange,
  mediaType = 'any',
  folder = 'website/cms',
  aspectRatioHint,
  showOverlaySlider = false,
  overlayOpacity = 0.5,
  onOverlayChange,
  onSelectFromLibrary
}) => {
  const [isUploading, setIsUploading] = useState(false);
  const [progressPercent, setProgressPercent] = useState(0);
  const [uploadError, setUploadError] = useState('');
  const [uploadSuccess, setUploadSuccess] = useState('');
  const [urlInput, setUrlInput] = useState(currentUrl);
  const [showInput, setShowInput] = useState(false);

  const isVideoUrl = mediaType === 'video' || currentUrl.match(/\.(mp4|webm|ogg|mov)$/i) || currentUrl.includes('youtube') || currentUrl.includes('vimeo');

  const handleFileUpload = async (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (!file) return;

    // File validation
    const fileIsVideo = file.type.startsWith('video/');
    const fileIsImage = file.type.startsWith('image/');

    if (mediaType === 'image' && !fileIsImage) {
      setUploadError('Invalid file type. Please select an image file (JPG, PNG, WEBP, SVG).');
      return;
    }

    if (mediaType === 'video' && !fileIsVideo) {
      setUploadError('Invalid file type. Please select a video file (MP4, WEBM, MOV).');
      return;
    }

    // Size limit: 150MB for video, 25MB for image
    const maxSize = fileIsVideo ? 150 * 1024 * 1024 : 25 * 1024 * 1024;
    if (file.size > maxSize) {
      setUploadError(`File is too large. Maximum size allowed is ${fileIsVideo ? '150MB' : '25MB'}.`);
      return;
    }

    setIsUploading(true);
    setProgressPercent(0);
    setUploadError('');
    setUploadSuccess('');

    try {
      const { url } = await uploadFileWithProgress(file, folder, (percent) => {
        setProgressPercent(percent);
      });

      onUrlChange(url);
      setUrlInput(url);
      setUploadSuccess('File uploaded successfully from computer!');
      setTimeout(() => setUploadSuccess(''), 4000);
    } catch (err: any) {
      console.error('Failed to upload media file:', err);
      setUploadError(err.message || 'File upload failed. Please try again.');
    } finally {
      setIsUploading(false);
    }
  };

  const handleManualUrlSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!urlInput.trim()) return;
    onUrlChange(urlInput.trim());
    setShowInput(false);
  };

  const handleRemove = () => {
    onUrlChange('');
    setUrlInput('');
    setUploadError('');
    setUploadSuccess('');
  };

  return (
    <div className="bg-slate-900 border border-slate-700/80 p-4 rounded-xl space-y-3">
      <div className="flex items-center justify-between">
        <label className="text-xs font-bold text-slate-200 flex items-center gap-1.5">
          {mediaType === 'video' ? (
            <Video className="w-4 h-4 text-purple-400" />
          ) : (
            <ImageIcon className="w-4 h-4 text-amber-400" />
          )}
          <span>{label}</span>
          {aspectRatioHint && (
            <span className="text-[10px] text-slate-400 font-normal">({aspectRatioHint})</span>
          )}
        </label>

        {currentUrl && (
          <button
            type="button"
            onClick={handleRemove}
            className="text-[11px] font-semibold text-rose-400 hover:text-rose-300 flex items-center gap-1 px-2 py-1 rounded bg-rose-950/40 border border-rose-800/50 transition"
          >
            <Trash2 className="w-3 h-3" />
            <span>REMOVE</span>
          </button>
        )}
      </div>

      {/* Media Preview Window */}
      {currentUrl ? (
        <div className="relative rounded-lg overflow-hidden border border-slate-700 bg-slate-950 group">
          {isVideoUrl ? (
            <div className="aspect-video bg-black flex items-center justify-center">
              {currentUrl.includes('youtube.com') || currentUrl.includes('youtu.be') ? (
                <iframe
                  src={currentUrl.replace('watch?v=', 'embed/')}
                  title={label}
                  className="w-full h-44 border-0"
                  allowFullScreen
                />
              ) : (
                <video
                  src={currentUrl}
                  controls
                  className="w-full h-44 object-contain bg-black"
                />
              )}
            </div>
          ) : (
            <div className="relative">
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
            </div>
          )}

          <div className="absolute top-2 right-2 opacity-0 group-hover:opacity-100 transition-opacity flex items-center gap-1.5 z-10">
            <a
              href={currentUrl}
              target="_blank"
              rel="noreferrer"
              className="bg-slate-900/90 text-slate-200 px-2 py-1 rounded text-[11px] font-semibold flex items-center gap-1 border border-slate-700 hover:bg-slate-800"
            >
              <Eye className="w-3.5 h-3.5 text-sky-400" /> Open Link
            </a>
          </div>
        </div>
      ) : (
        <div className="border-2 border-dashed border-slate-700 rounded-lg p-5 text-center bg-slate-950/50 space-y-2">
          {mediaType === 'video' ? (
            <Video className="w-8 h-8 text-purple-400/60 mx-auto" />
          ) : (
            <ImageIcon className="w-8 h-8 text-amber-400/60 mx-auto" />
          )}
          <p className="text-xs text-slate-400 font-medium">No media file currently attached</p>
          <p className="text-[11px] text-slate-500">Pick a local file from your computer or select from library</p>
        </div>
      )}

      {/* Progress Bar */}
      {isUploading && (
        <div className="space-y-1.5 bg-slate-950 p-3 rounded-lg border border-sky-800/60">
          <div className="flex justify-between items-center text-xs">
            <span className="text-sky-300 font-semibold flex items-center gap-1.5">
              <RefreshCw className="w-3.5 h-3.5 animate-spin" /> Uploading from computer...
            </span>
            <span className="font-mono text-amber-400 font-bold">{progressPercent}%</span>
          </div>
          <div className="w-full bg-slate-800 rounded-full h-2 overflow-hidden">
            <div
              className="bg-gradient-to-r from-sky-500 via-amber-400 to-emerald-400 h-2 transition-all duration-200 rounded-full"
              style={{ width: `${progressPercent}%` }}
            />
          </div>
        </div>
      )}

      {/* Controls */}
      <div className="flex flex-wrap items-center gap-2 pt-1">
        <label className="cursor-pointer bg-sky-600 hover:bg-sky-500 text-white text-xs font-bold px-3 py-2 rounded-lg transition flex items-center gap-1.5 shadow-md active:scale-95">
          <Upload className="w-3.5 h-3.5 text-amber-300" />
          <span>{mediaType === 'video' ? "UPLOAD VIDEO FROM PC" : "UPLOAD IMAGE FROM PC"}</span>
          <input
            type="file"
            accept={mediaType === 'video' ? 'video/*' : mediaType === 'image' ? 'image/*' : 'image/*,video/*'}
            onChange={handleFileUpload}
            disabled={isUploading}
            className="hidden"
          />
        </label>

        {onSelectFromLibrary && (
          <button
            type="button"
            onClick={onSelectFromLibrary}
            className="bg-purple-900/60 hover:bg-purple-800/80 text-purple-200 border border-purple-700/80 text-xs font-semibold px-3 py-2 rounded-lg transition flex items-center gap-1.5"
          >
            <FolderOpen className="w-3.5 h-3.5 text-purple-300" />
            <span>Media Library</span>
          </button>
        )}

        <button
          type="button"
          onClick={() => setShowInput(!showInput)}
          className="bg-slate-800 hover:bg-slate-700 text-slate-300 text-xs font-semibold px-3 py-2 rounded-lg border border-slate-700 transition flex items-center gap-1.5"
        >
          <LinkIcon className="w-3.5 h-3.5 text-sky-400" />
          <span>{showInput ? "Hide Link Input" : "Paste URL"}</span>
        </button>
      </div>

      {showInput && (
        <form onSubmit={handleManualUrlSubmit} className="flex gap-2 text-xs pt-1">
          <input
            type="url"
            value={urlInput}
            onChange={(e) => setUrlInput(e.target.value)}
            placeholder={mediaType === 'video' ? "https://www.youtube.com/watch?v=... or .mp4 link" : "https://images.unsplash.com/photo-..."}
            className="flex-1 bg-slate-950 border border-slate-700 rounded-lg px-3 py-1.5 text-slate-100 text-xs focus:outline-none focus:ring-1 focus:ring-sky-500"
          />
          <button
            type="submit"
            className="bg-amber-500 hover:bg-amber-600 text-slate-950 font-bold px-3 py-1.5 rounded-lg text-xs"
          >
            Apply
          </button>
        </form>
      )}

      {/* Dark Overlay Slider for Background Images */}
      {showOverlaySlider && onOverlayChange && currentUrl && !isVideoUrl && (
        <div className="bg-slate-950 p-3 rounded-lg border border-slate-800 space-y-1.5 mt-2">
          <div className="flex justify-between items-center text-xs">
            <span className="text-slate-300 font-semibold">Background Overlay Darkness:</span>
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

      {uploadSuccess && (
        <p className="text-[11px] text-emerald-400 font-medium flex items-center gap-1">
          <CheckCircle className="w-3.5 h-3.5" /> {uploadSuccess}
        </p>
      )}

      {uploadError && (
        <p className="text-[11px] text-rose-400 font-medium">{uploadError}</p>
      )}
    </div>
  );
};
