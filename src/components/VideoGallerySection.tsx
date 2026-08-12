import React from 'react';
import { Play, Film } from 'lucide-react';
import { VideoItem } from '../types';

interface VideoGallerySectionProps {
  videos: VideoItem[];
}

export const VideoGallerySection: React.FC<VideoGallerySectionProps> = ({ videos }) => {
  return (
    <section className="py-16 bg-slate-50 border-y border-slate-200" id="videos">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 space-y-12">
        
        <div className="text-center max-w-3xl mx-auto space-y-3">
          <span className="text-xs font-bold uppercase tracking-widest text-sky-800 bg-sky-100/70 px-3 py-1 rounded-full border border-sky-200">
            Video Archives
          </span>
          <h2 className="text-3xl sm:text-4xl font-extrabold font-serif text-slate-900">
            Video Recordings & Event Streams
          </h2>
          <div className="w-16 h-1 bg-amber-500 mx-auto rounded-full"></div>
          <p className="text-sm text-slate-600">
            Watch event highlights, choir performances, brass band marches, and annual day stage productions.
          </p>
        </div>

        <div className="grid md:grid-cols-2 gap-8">
          {videos.map((vid) => (
            <div key={vid.id} className="bg-white border border-slate-200 rounded-2xl overflow-hidden shadow-sm space-y-4 p-4">
              <div className="relative aspect-video rounded-xl overflow-hidden bg-slate-950 border border-slate-800">
                <iframe 
                  src={vid.videoUrl} 
                  title={vid.title} 
                  className="w-full h-full"
                  allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture" 
                  allowFullScreen
                ></iframe>
              </div>

              <div className="space-y-1 px-1">
                <span className="text-[10px] font-bold text-amber-700 uppercase bg-amber-50 px-2 py-0.5 rounded border border-amber-200">
                  {vid.category}
                </span>
                <h3 className="text-base font-bold font-serif text-slate-900 mt-1">
                  {vid.title}
                </h3>
                <p className="text-xs text-slate-600 leading-relaxed">
                  {vid.description}
                </p>
              </div>
            </div>
          ))}
        </div>

      </div>
    </section>
  );
};
