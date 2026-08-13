import React, { useState } from 'react';
import { 
  FolderOpen, 
  Upload, 
  Search, 
  Image as ImageIcon, 
  Video, 
  Trash2, 
  Copy, 
  Check, 
  Eye, 
  Filter, 
  RefreshCw,
  Plus
} from 'lucide-react';
import { MediaItem } from '../../types';
import { uploadFileWithProgress, deleteStorageFile } from '../../lib/firebase';

interface MediaLibraryProps {
  mediaItems: MediaItem[];
  onMediaSelect?: (media: MediaItem) => void;
  onRefreshMedia?: () => void;
  isModal?: boolean;
  onCloseModal?: () => void;
}

export const MediaLibrary: React.FC<MediaLibraryProps> = ({
  mediaItems,
  onMediaSelect,
  onRefreshMedia,
  isModal = false,
  onCloseModal
}) => {
  const [filterType, setFilterType] = useState<'all' | 'image' | 'video'>('all');
  const [searchQuery, setSearchQuery] = useState('');
  const [isUploading, setIsUploading] = useState(false);
  const [uploadPercent, setUploadPercent] = useState(0);
  const [copiedId, setCopiedId] = useState<string | null>(null);
  const [errorMsg, setErrorMsg] = useState('');
  const [previewMedia, setPreviewMedia] = useState<MediaItem | null>(null);

  const filteredItems = mediaItems.filter(item => {
    const matchesType = filterType === 'all' || item.type === filterType;
    const matchesSearch = item.title.toLowerCase().includes(searchQuery.toLowerCase()) || 
                          (item.category && item.category.toLowerCase().includes(searchQuery.toLowerCase()));
    return matchesType && matchesSearch;
  });

  const handleFileUpload = async (e: React.ChangeEvent<HTMLInputElement>) => {
    const files = e.target.files;
    if (!files || files.length === 0) return;

    setIsUploading(true);
    setUploadPercent(0);
    setErrorMsg('');

    try {
      for (let i = 0; i < files.length; i++) {
        const file = files[i];
        await uploadFileWithProgress(file, 'website/library', (pct) => {
          setUploadPercent(pct);
        });
      }
      if (onRefreshMedia) onRefreshMedia();
    } catch (err: any) {
      console.error('Library upload error:', err);
      setErrorMsg(err.message || 'Failed to upload file to media library.');
    } finally {
      setIsUploading(false);
    }
  };

  const handleDelete = async (item: MediaItem) => {
    if (!window.confirm(`Are you sure you want to delete "${item.title}" from the media library?`)) return;
    try {
      await deleteStorageFile(item.storagePath || '', item.id);
      if (onRefreshMedia) onRefreshMedia();
    } catch (err: any) {
      setErrorMsg('Failed to delete media item.');
    }
  };

  const handleCopyLink = (url: string, id: string) => {
    navigator.clipboard.writeText(url);
    setCopiedId(id);
    setTimeout(() => setCopiedId(null), 2000);
  };

  const formatFileSize = (bytes: number) => {
    if (!bytes || bytes === 0) return 'Unknown size';
    const k = 1024;
    const sizes = ['Bytes', 'KB', 'MB', 'GB'];
    const i = Math.floor(Math.log(bytes) / Math.log(k));
    return parseFloat((bytes / Math.pow(k, i)).toFixed(1)) + ' ' + sizes[i];
  };

  return (
    <div className={`bg-slate-900 border border-slate-800 rounded-2xl p-6 ${isModal ? 'max-w-4xl mx-auto shadow-2xl' : 'space-y-6'}`}>
      {/* Header Bar */}
      <div className="flex flex-wrap items-center justify-between gap-4 pb-4 border-b border-slate-800">
        <div>
          <h2 className="text-xl font-bold text-slate-100 flex items-center gap-2">
            <FolderOpen className="w-6 h-6 text-amber-400" />
            <span>Media Library</span>
            <span className="text-xs bg-slate-800 text-amber-400 font-mono px-2.5 py-1 rounded-full font-bold border border-slate-700">
              {mediaItems.length} Assets
            </span>
          </h2>
          <p className="text-xs text-slate-400 mt-0.5">
            Manage all uploaded images, logos, videos, and backgrounds stored in Firebase
          </p>
        </div>

        <div className="flex items-center gap-3">
          <label className="cursor-pointer bg-amber-500 hover:bg-amber-400 text-slate-950 font-bold text-xs px-4 py-2.5 rounded-xl transition flex items-center gap-2 shadow-lg active:scale-95">
            <Upload className="w-4 h-4" />
            <span>Upload New Files</span>
            <input 
              type="file" 
              multiple 
              accept="image/*,video/*" 
              onChange={handleFileUpload} 
              disabled={isUploading}
              className="hidden" 
            />
          </label>

          {isModal && onCloseModal && (
            <button 
              onClick={onCloseModal}
              className="bg-slate-800 hover:bg-slate-700 text-slate-300 px-3 py-2 rounded-xl text-xs font-semibold"
            >
              Close
            </button>
          )}
        </div>
      </div>

      {/* Progress Bar */}
      {isUploading && (
        <div className="bg-slate-950 p-4 rounded-xl border border-sky-800/80 space-y-2">
          <div className="flex justify-between items-center text-xs">
            <span className="text-sky-300 font-semibold flex items-center gap-2">
              <RefreshCw className="w-4 h-4 animate-spin" /> Uploading to Firebase Storage...
            </span>
            <span className="font-mono text-amber-400 font-bold">{uploadPercent}%</span>
          </div>
          <div className="w-full bg-slate-800 rounded-full h-2.5 overflow-hidden">
            <div 
              className="bg-gradient-to-r from-sky-500 via-amber-400 to-emerald-400 h-2.5 transition-all duration-200 rounded-full" 
              style={{ width: `${uploadPercent}%` }}
            />
          </div>
        </div>
      )}

      {errorMsg && (
        <div className="p-3 bg-rose-950/80 border border-rose-800 text-rose-300 text-xs rounded-xl">
          {errorMsg}
        </div>
      )}

      {/* Filter & Search Bar */}
      <div className="flex flex-wrap items-center justify-between gap-3 bg-slate-950 p-3 rounded-xl border border-slate-800">
        <div className="flex items-center gap-2">
          <button
            onClick={() => setFilterType('all')}
            className={`px-3 py-1.5 rounded-lg text-xs font-bold transition flex items-center gap-1.5 ${
              filterType === 'all' 
                ? 'bg-amber-500 text-slate-950 shadow-xs' 
                : 'bg-slate-900 text-slate-400 hover:text-slate-200 border border-slate-800'
            }`}
          >
            <Filter className="w-3.5 h-3.5" /> All Assets ({mediaItems.length})
          </button>
          <button
            onClick={() => setFilterType('image')}
            className={`px-3 py-1.5 rounded-lg text-xs font-bold transition flex items-center gap-1.5 ${
              filterType === 'image' 
                ? 'bg-amber-500 text-slate-950 shadow-xs' 
                : 'bg-slate-900 text-slate-400 hover:text-slate-200 border border-slate-800'
            }`}
          >
            <ImageIcon className="w-3.5 h-3.5 text-amber-400" /> Images ({mediaItems.filter(m => m.type === 'image').length})
          </button>
          <button
            onClick={() => setFilterType('video')}
            className={`px-3 py-1.5 rounded-lg text-xs font-bold transition flex items-center gap-1.5 ${
              filterType === 'video' 
                ? 'bg-amber-500 text-slate-950 shadow-xs' 
                : 'bg-slate-900 text-slate-400 hover:text-slate-200 border border-slate-800'
            }`}
          >
            <Video className="w-3.5 h-3.5 text-purple-400" /> Videos ({mediaItems.filter(m => m.type === 'video').length})
          </button>
        </div>

        <div className="relative flex-1 max-w-xs">
          <Search className="w-4 h-4 text-slate-500 absolute left-3 top-2.5" />
          <input
            type="text"
            placeholder="Search media by title..."
            value={searchQuery}
            onChange={(e) => setSearchQuery(e.target.value)}
            className="w-full bg-slate-900 border border-slate-800 rounded-lg pl-9 pr-3 py-1.5 text-xs text-slate-200 placeholder-slate-500 focus:outline-none focus:ring-1 focus:ring-amber-500"
          />
        </div>
      </div>

      {/* Media Grid */}
      {filteredItems.length === 0 ? (
        <div className="text-center py-12 bg-slate-950/50 rounded-2xl border-2 border-dashed border-slate-800 space-y-3">
          <FolderOpen className="w-12 h-12 text-slate-600 mx-auto" />
          <p className="text-sm font-bold text-slate-300">No media assets found</p>
          <p className="text-xs text-slate-500 max-w-sm mx-auto">
            Upload images or videos directly from your computer using the button above to start populating your media library.
          </p>
        </div>
      ) : (
        <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-4 lg:grid-cols-5 gap-4">
          {filteredItems.map((item) => (
            <div 
              key={item.id} 
              className="group bg-slate-950 border border-slate-800 hover:border-amber-500/80 rounded-xl overflow-hidden transition-all duration-200 flex flex-col justify-between"
            >
              <div className="relative aspect-square bg-black overflow-hidden flex items-center justify-center">
                {item.type === 'video' ? (
                  <div className="w-full h-full flex flex-col items-center justify-center bg-slate-900 p-2 text-center">
                    <Video className="w-8 h-8 text-purple-400 mb-1" />
                    <span className="text-[10px] text-purple-300 font-semibold line-clamp-2">{item.title}</span>
                  </div>
                ) : (
                  <img
                    src={item.url}
                    alt={item.title}
                    className="w-full h-full object-cover object-center group-hover:scale-105 transition-transform duration-300"
                    referrerPolicy="no-referrer"
                  />
                )}

                {/* Overlay Action Buttons */}
                <div className="absolute inset-0 bg-slate-950/80 opacity-0 group-hover:opacity-100 transition-opacity p-2 flex flex-col justify-between items-center text-center">
                  <span className="text-[10px] font-mono text-slate-300 line-clamp-2 px-1 pt-1">
                    {item.title}
                  </span>

                  <div className="flex flex-col gap-1.5 w-full">
                    {onMediaSelect && (
                      <button
                        type="button"
                        onClick={() => onMediaSelect(item)}
                        className="w-full bg-amber-500 hover:bg-amber-400 text-slate-950 text-[11px] font-extrabold py-1.5 rounded-lg transition shadow-md flex items-center justify-center gap-1"
                      >
                        <Plus className="w-3.5 h-3.5" /> Use This Asset
                      </button>
                    )}

                    <div className="flex items-center justify-center gap-1">
                      <button
                        type="button"
                        onClick={() => setPreviewMedia(item)}
                        title="Preview"
                        className="p-1.5 bg-slate-800 hover:bg-slate-700 text-slate-200 rounded-lg text-xs"
                      >
                        <Eye className="w-3.5 h-3.5" />
                      </button>

                      <button
                        type="button"
                        onClick={() => handleCopyLink(item.url, item.id)}
                        title="Copy URL"
                        className="p-1.5 bg-slate-800 hover:bg-slate-700 text-slate-200 rounded-lg text-xs"
                      >
                        {copiedId === item.id ? <Check className="w-3.5 h-3.5 text-emerald-400" /> : <Copy className="w-3.5 h-3.5" />}
                      </button>

                      <button
                        type="button"
                        onClick={() => handleDelete(item)}
                        title="Delete"
                        className="p-1.5 bg-rose-950/80 hover:bg-rose-900 text-rose-300 rounded-lg text-xs border border-rose-800/50"
                      >
                        <Trash2 className="w-3.5 h-3.5" />
                      </button>
                    </div>
                  </div>
                </div>
              </div>

              {/* Bottom Info Bar */}
              <div className="p-2.5 border-t border-slate-800/80 text-[10px] text-slate-400 space-y-0.5">
                <p className="font-semibold text-slate-200 truncate">{item.title}</p>
                <div className="flex justify-between items-center text-[9px] text-slate-500">
                  <span>{formatFileSize(item.size)}</span>
                  <span className="uppercase font-mono text-amber-400/80 font-bold">{item.type}</span>
                </div>
              </div>
            </div>
          ))}
        </div>
      )}

      {/* Preview Modal */}
      {previewMedia && (
        <div className="fixed inset-0 z-50 bg-black/80 backdrop-blur-sm flex items-center justify-center p-4">
          <div className="bg-slate-900 border border-slate-800 rounded-2xl p-5 max-w-2xl w-full space-y-4 shadow-2xl">
            <div className="flex justify-between items-center pb-2 border-b border-slate-800">
              <h3 className="font-bold text-slate-100 text-sm truncate">{previewMedia.title}</h3>
              <button
                onClick={() => setPreviewMedia(null)}
                className="text-slate-400 hover:text-slate-100 font-bold text-lg"
              >
                ✕
              </button>
            </div>

            <div className="bg-black rounded-xl overflow-hidden flex items-center justify-center max-h-96">
              {previewMedia.type === 'video' ? (
                <video src={previewMedia.url} controls className="w-full max-h-96 object-contain" />
              ) : (
                <img src={previewMedia.url} alt={previewMedia.title} className="w-full max-h-96 object-contain" referrerPolicy="no-referrer" />
              )}
            </div>

            <div className="text-xs text-slate-400 space-y-1">
              <p><strong className="text-slate-200">File Size:</strong> {formatFileSize(previewMedia.size)}</p>
              <p><strong className="text-slate-200">URL:</strong> <span className="font-mono text-[10px] text-sky-400 break-all">{previewMedia.url}</span></p>
            </div>

            <div className="flex justify-end gap-2 pt-2">
              {onMediaSelect && (
                <button
                  onClick={() => {
                    onMediaSelect(previewMedia);
                    setPreviewMedia(null);
                  }}
                  className="bg-amber-500 hover:bg-amber-400 text-slate-950 font-bold text-xs px-4 py-2 rounded-xl"
                >
                  Select This Asset
                </button>
              )}
              <button
                onClick={() => setPreviewMedia(null)}
                className="bg-slate-800 hover:bg-slate-700 text-slate-200 font-bold text-xs px-4 py-2 rounded-xl"
              >
                Close Preview
              </button>
            </div>
          </div>
        </div>
      )}
    </div>
  );
};
