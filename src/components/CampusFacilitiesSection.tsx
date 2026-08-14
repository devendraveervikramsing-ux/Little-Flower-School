import React, { useState } from 'react';
import { 
  FlaskConical, 
  Monitor, 
  BookOpen, 
  Music, 
  Trophy, 
  Bus, 
  CheckCircle2, 
  Sparkles, 
  Layers 
} from 'lucide-react';
import { INITIAL_FACILITIES } from '../data/schoolData';
import { Facility, SectionContent } from '../types';

interface CampusFacilitiesSectionProps {
  facilities?: Facility[];
  content?: SectionContent;
}

export const CampusFacilitiesSection: React.FC<CampusFacilitiesSectionProps> = ({ 
  facilities, 
  content 
}) => {
  const facilityList = facilities && facilities.length > 0 ? facilities : INITIAL_FACILITIES;
  const [selectedFacility, setSelectedFacility] = useState<Facility | null>(facilityList[0] || null);

  const headingText = content?.heading || 'Campus Facilities & Infrastructure';
  const subheadingText = content?.subheading || 'Infrastructure & Environment';
  const descText = content?.content || 'Designed to support holistic learning, practical scientific discovery, digital literacy, and student safety.';

  return (
    <section className="py-16 bg-white" id="campus">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 space-y-12">
        
        <div className="text-center max-w-3xl mx-auto space-y-3">
          <span className="text-xs font-bold uppercase tracking-widest text-sky-800 bg-sky-50 px-3 py-1 rounded-full border border-sky-100">
            {subheadingText}
          </span>
          <h2 className="text-3xl sm:text-4xl font-extrabold font-serif text-slate-900">
            {headingText}
          </h2>
          <div className="w-16 h-1 bg-amber-500 mx-auto rounded-full"></div>
          <p className="text-sm text-slate-600">
            {descText}
          </p>
        </div>

        {/* Facilities Grid */}
        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
          {facilityList.map((facility) => (
            <div
              key={facility.id}
              className={`bg-white border rounded-2xl overflow-hidden shadow-xs hover:shadow-md transition duration-300 flex flex-col justify-between cursor-pointer ${
                selectedFacility?.id === facility.id ? 'border-sky-800 ring-2 ring-sky-800/20' : 'border-slate-200'
              }`}
              onClick={() => setSelectedFacility(facility)}
            >
              <div>
                <div className="relative h-48 overflow-hidden bg-slate-100">
                  <img 
                    src={facility.imageUrl} 
                    alt={facility.name} 
                    className="w-full h-full object-cover hover:scale-105 transition duration-500"
                    referrerPolicy="no-referrer"
                  />
                  <div className="absolute top-3 left-3 bg-slate-950/80 backdrop-blur-xs text-amber-400 text-[10px] font-bold px-2.5 py-1 rounded-md border border-slate-800">
                    {facility.category}
                  </div>
                </div>

                <div className="p-5 space-y-3">
                  <h3 className="text-lg font-bold font-serif text-slate-900">
                    {facility.name}
                  </h3>
                  <p className="text-xs text-slate-600 line-clamp-3 leading-relaxed">
                    {facility.description}
                  </p>
                </div>
              </div>

              <div className="p-5 pt-0 border-t border-slate-100 mt-2">
                <div className="space-y-1.5 pt-3">
                  {facility.features?.slice(0, 2).map((feat, idx) => (
                    <div key={idx} className="flex items-center gap-2 text-[11px] text-slate-700 font-medium">
                      <CheckCircle2 className="w-3.5 h-3.5 text-emerald-600 flex-shrink-0" />
                      <span className="truncate">{feat}</span>
                    </div>
                  ))}
                </div>
              </div>
            </div>
          ))}
        </div>

        {/* Selected Facility Spotlight Modal / Detail Banner */}
        {selectedFacility && (
          <div className="bg-sky-950 text-white rounded-2xl p-6 sm:p-8 shadow-xl grid lg:grid-cols-12 gap-8 items-center border border-sky-800">
            <div className="lg:col-span-5 rounded-xl overflow-hidden border border-sky-700 shadow-md">
              <img 
                src={selectedFacility.imageUrl} 
                alt={selectedFacility.name} 
                className="w-full h-64 object-cover"
                referrerPolicy="no-referrer"
              />
            </div>

            <div className="lg:col-span-7 space-y-4">
              <span className="text-xs font-bold text-amber-400 bg-sky-900 px-3 py-1 rounded-full border border-sky-800">
                Facility Spotlight: {selectedFacility.category}
              </span>
              <h3 className="text-2xl font-bold font-serif text-white">
                {selectedFacility.name}
              </h3>
              <p className="text-xs sm:text-sm text-slate-200 leading-relaxed">
                {selectedFacility.description}
              </p>

              <div className="grid sm:grid-cols-2 gap-2 pt-2">
                {selectedFacility.features?.map((feat, idx) => (
                  <div key={idx} className="flex items-center gap-2 text-xs text-sky-200">
                    <Sparkles className="w-3.5 h-3.5 text-amber-400 flex-shrink-0" />
                    <span>{feat}</span>
                  </div>
                ))}
              </div>
            </div>
          </div>
        )}

      </div>
    </section>
  );
};
