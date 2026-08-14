import React, { useState } from 'react';
import { Calendar, Tag, Image as ImageIcon, PlayCircle, X, ChevronRight } from 'lucide-react';
import { SchoolEvent } from '../types';

interface EventsSectionProps {
  events: SchoolEvent[];
}

export const EventsSection: React.FC<EventsSectionProps> = ({ events }) => {
  const [selectedCategory, setSelectedCategory] = useState<string>('All');
  const [activeEventModal, setActiveEventModal] = useState<SchoolEvent | null>(null);

  const categories = ['All', 'Celebration', 'Academic', 'Sports', 'Cultural', 'School Function'];

  const filteredEvents = selectedCategory === 'All'
    ? events
    : events.filter(e => e.category.toLowerCase() === selectedCategory.toLowerCase());

  return (
    <section className="py-16 bg-slate-50 border-y border-slate-200" id="events">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 space-y-12">
        
        <div className="text-center max-w-3xl mx-auto space-y-3">
          <span className="text-xs font-bold uppercase tracking-widest text-sky-800 bg-sky-100/70 px-3 py-1 rounded-full border border-sky-200">
            Event Portal
          </span>
          <h2 className="text-3xl sm:text-4xl font-extrabold font-serif text-slate-900">
            School Functions & Events Archive
          </h2>
          <div className="w-16 h-1 bg-amber-500 mx-auto rounded-full"></div>
          <p className="text-sm text-slate-600">
            Capturing landmark celebrations, Decennial Jubilee highlights, sports meets, and academic expos.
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
                  : 'bg-white text-slate-700 border border-slate-200 hover:bg-slate-100'
              }`}
            >
              {cat}
            </button>
          ))}
        </div>

        {/* Events Grid */}
        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
          {filteredEvents.map((evt) => (
            <div
              key={evt.id}
              className="bg-white border border-slate-200 rounded-2xl overflow-hidden shadow-2xs hover:shadow-md transition duration-300 flex flex-col justify-between"
            >
              <div>
                <div className="relative h-48 overflow-hidden">
                  <img 
                    src={evt.coverImage} 
                    alt={evt.title} 
                    className="w-full h-full object-cover hover:scale-105 transition duration-500"
                    referrerPolicy="no-referrer"
                  />
                  <div className="absolute top-3 left-3 bg-sky-950/80 backdrop-blur-xs text-amber-300 text-[10px] font-bold px-2.5 py-1 rounded-md border border-sky-800 flex items-center gap-1">
                    <Tag className="w-3 h-3" />
                    {evt.category}
                  </div>
                  <div className="absolute bottom-3 right-3 bg-slate-950/80 text-white text-[11px] font-semibold px-2.5 py-1 rounded-md flex items-center gap-1">
                    <Calendar className="w-3 h-3 text-amber-400" />
                    {evt.date}
                  </div>
                </div>

                <div className="p-5 space-y-2">
                  <h3 className="text-lg font-bold font-serif text-slate-900 line-clamp-2">
                    {evt.title}
                  </h3>
                  <p className="text-xs text-slate-600 line-clamp-3 leading-relaxed">
                    {evt.description}
                  </p>
                </div>
              </div>

              <div className="p-5 pt-0 border-t border-slate-100 mt-2">
                <button
                  onClick={() => setActiveEventModal(evt)}
                  className="w-full mt-3 bg-sky-50 hover:bg-sky-100 text-sky-900 font-bold text-xs py-2.5 rounded-xl transition flex items-center justify-center gap-1"
                >
                  <span>View Album & Event Details</span>
                  <ChevronRight className="w-4 h-4" />
                </button>
              </div>
            </div>
          ))}
        </div>

        {/* Event Detail Modal */}
        {activeEventModal && (
          <div className="fixed inset-0 z-50 bg-slate-950/80 backdrop-blur-xs flex items-center justify-center p-4">
            <div className="bg-white rounded-2xl max-w-2xl w-full max-h-[90vh] overflow-y-auto p-6 space-y-6 relative shadow-2xl">
              <button
                onClick={() => setActiveEventModal(null)}
                className="absolute top-4 right-4 text-slate-400 hover:text-slate-900 p-2 rounded-full hover:bg-slate-100 transition"
              >
                <X className="w-6 h-6" />
              </button>

              <div className="space-y-2">
                <div className="flex items-center gap-2">
                  <span className="text-xs font-bold text-amber-700 bg-amber-50 px-2.5 py-0.5 rounded border border-amber-200">
                    {activeEventModal.category}
                  </span>
                  <span className="text-xs text-slate-500 font-medium">
                    {activeEventModal.date}
                  </span>
                </div>
                <h3 className="text-2xl font-bold font-serif text-slate-900">
                  {activeEventModal.title}
                </h3>
              </div>

              <div className="rounded-xl overflow-hidden border border-slate-200">
                <img 
                  src={activeEventModal.coverImage} 
                  alt={activeEventModal.title} 
                  className="w-full h-64 object-cover"
                  referrerPolicy="no-referrer"
                />
              </div>

              <p className="text-xs sm:text-sm text-slate-700 leading-relaxed">
                {activeEventModal.description}
              </p>

              {activeEventModal.photoGallery && activeEventModal.photoGallery.length > 0 && (
                <div className="space-y-3 pt-2">
                  <h4 className="font-bold text-slate-900 text-xs uppercase tracking-wider flex items-center gap-1.5">
                    <ImageIcon className="w-4 h-4 text-sky-800" />
                    Event Photo Album:
                  </h4>
                  <div className="grid grid-cols-3 gap-2">
                    {activeEventModal.photoGallery.map((img, i) => (
                      <div key={i} className="rounded-lg overflow-hidden border border-slate-200 h-24">
                        <img 
                          src={img} 
                          alt="Album preview" 
                          className="w-full h-full object-cover"
                          referrerPolicy="no-referrer"
                        />
                      </div>
                    ))}
                  </div>
                </div>
              )}

              {activeEventModal.videoUrl && (
                <div className="pt-2">
                  <a
                    href={activeEventModal.videoUrl}
                    target="_blank"
                    rel="noreferrer"
                    className="inline-flex items-center gap-2 bg-rose-600 hover:bg-rose-700 text-white font-bold text-xs px-4 py-2.5 rounded-xl transition"
                  >
                    <PlayCircle className="w-4 h-4" />
                    <span>Watch Event Recording / Video</span>
                  </a>
                </div>
              )}
            </div>
          </div>
        )}

      </div>
    </section>
  );
};
