import React, { useState } from 'react';
import { Image as ImageIcon, Sparkles, X, ChevronLeft, ChevronRight, Info } from 'lucide-react';
import { GalleryImage } from '../types';

interface GallerySectionProps {
  images: GalleryImage[];
}

export const GallerySection: React.FC<GallerySectionProps> = ({ images }) => {
  const [selectedCategory, setSelectedCategory] = useState<string>('All');
  const [activeLightboxIndex, setActiveLightboxIndex] = useState<number | null>(null);

  const categories = ['All', 'Campus', 'Science Labs', 'Cultural', 'Events', 'Faculty', 'Student Life'];

  const filteredImages = selectedCategory === 'All'
    ? images
    : images.filter(img => img.category.toLowerCase() === selectedCategory.toLowerCase());

  const currentLightboxImg = activeLightboxIndex !== null ? filteredImages[activeLightboxIndex] : null;

  return (
    <section className="py-16 bg-white" id="gallery">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 space-y-12">
        
        <div className="text-center max-w-3xl mx-auto space-y-3">
          <span className="text-xs font-bold uppercase tracking-widest text-sky-800 bg-sky-50 px-3 py-1 rounded-full border border-sky-100">
            Visual Gallery
          </span>
          <h2 className="text-3xl sm:text-4xl font-extrabold font-serif text-slate-900">
            School Photo Gallery & Campus Life
          </h2>
          <div className="w-16 h-1 bg-amber-500 mx-auto rounded-full"></div>
          <p className="text-sm text-slate-600">
            A curated visual archive documenting Little Flower School building, laboratories, cultural performances, and celebrations.
          </p>
        </div>

        {/* Filter Bar */}
        <div className="flex flex-wrap items-center justify-center gap-2">
          {categories.map((cat) => (
            <button
              key={cat}
              onClick={() => setSelectedCategory(cat)}
              className={`px-4 py-2 rounded-xl text-xs font-bold transition-all ${
                selectedCategory === cat
                  ? 'bg-sky-900 text-white shadow-md'
                  : 'bg-slate-100 text-slate-700 hover:bg-slate-200'
              }`}
            >
              {cat}
            </button>
          ))}
        </div>

        {/* Photo Grid */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
          {filteredImages.map((img, idx) => (
            <div
              key={img.id}
              className="bg-slate-50 border border-slate-200 rounded-2xl overflow-hidden shadow-2xs hover:shadow-lg transition duration-300 cursor-pointer group flex flex-col justify-between"
              onClick={() => setActiveLightboxIndex(idx)}
            >
              <div className="relative h-60 overflow-hidden">
                <img 
                  src={img.imageUrl} 
                  alt={img.altText || img.title} 
                  className="w-full h-full object-cover group-hover:scale-105 transition duration-500"
                  referrerPolicy="no-referrer"
                />
                <div className="absolute top-3 left-3 bg-slate-950/80 backdrop-blur-xs text-amber-300 text-[10px] font-bold px-2.5 py-1 rounded-md">
                  {img.category}
                </div>
              </div>

              <div className="p-4 space-y-1">
                <h3 className="font-bold text-slate-900 text-sm font-serif group-hover:text-sky-900 transition">
                  {img.title}
                </h3>
                <p className="text-xs text-slate-600 line-clamp-2">
                  {img.caption}
                </p>
                <div className="pt-2 flex items-center justify-between text-[11px] text-sky-800 font-semibold border-t border-slate-200/60 mt-2">
                  <span>Suggested: {img.suggestedSection}</span>
                  <Info className="w-3.5 h-3.5 text-amber-600" />
                </div>
              </div>
            </div>
          ))}
        </div>

        {/* Lightbox Modal */}
        {activeLightboxIndex !== null && currentLightboxImg && (
          <div className="fixed inset-0 z-50 bg-slate-950/90 backdrop-blur-md flex items-center justify-center p-4">
            <button
              onClick={() => setActiveLightboxIndex(null)}
              className="absolute top-4 right-4 text-white hover:text-amber-400 p-2 rounded-full bg-slate-900/80 transition"
            >
              <X className="w-8 h-8" />
            </button>

            <button
              onClick={() => setActiveLightboxIndex((activeLightboxIndex - 1 + filteredImages.length) % filteredImages.length)}
              className="absolute left-4 top-1/2 -translate-y-1/2 text-white hover:text-amber-400 p-2 rounded-full bg-slate-900/80 transition"
            >
              <ChevronLeft className="w-8 h-8" />
            </button>

            <button
              onClick={() => setActiveLightboxIndex((activeLightboxIndex + 1) % filteredImages.length)}
              className="absolute right-4 top-1/2 -translate-y-1/2 text-white hover:text-amber-400 p-2 rounded-full bg-slate-900/80 transition"
            >
              <ChevronRight className="w-8 h-8" />
            </button>

            <div className="max-w-4xl w-full space-y-4 text-white text-center">
              <div className="max-h-[70vh] flex items-center justify-center overflow-hidden rounded-xl border border-slate-800">
                <img 
                  src={currentLightboxImg.imageUrl} 
                  alt={currentLightboxImg.title} 
                  className="max-h-[70vh] w-auto object-contain"
                  referrerPolicy="no-referrer"
                />
              </div>

              <div className="space-y-1 bg-slate-900/80 p-4 rounded-xl border border-slate-800 text-left max-w-2xl mx-auto">
                <div className="flex items-center justify-between">
                  <span className="text-xs font-bold text-amber-400 uppercase">{currentLightboxImg.category}</span>
                  <span className="text-xs text-slate-400">Image {activeLightboxIndex + 1} of {filteredImages.length}</span>
                </div>
                <h3 className="text-lg font-bold font-serif">{currentLightboxImg.title}</h3>
                <p className="text-xs text-slate-300">{currentLightboxImg.caption}</p>
                <p className="text-[11px] text-sky-300 pt-1 font-medium">
                  <strong>Selection Rationale:</strong> {currentLightboxImg.selectionReason}
                </p>
              </div>
            </div>
          </div>
        )}

      </div>
    </section>
  );
};
