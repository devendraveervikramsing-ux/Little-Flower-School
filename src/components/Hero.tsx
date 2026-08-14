import React from 'react';
import { 
  GraduationCap, 
  Award, 
  ShieldCheck, 
  BookOpen, 
  Building2,
  Sparkles,
  Compass
} from 'lucide-react';
import { HERO_BUILDING_URL, OFFICIAL_LOGO_URL } from '../data/schoolData';
import { SectionContent } from '../types';

interface HeroProps {
  onExplore: () => void;
  onApply: () => void;
  content?: SectionContent;
}

export const Hero: React.FC<HeroProps> = ({ onExplore, onApply, content }) => {
  const bgImg = content?.bgImage || HERO_BUILDING_URL;
  const overlayOpacity = content?.bgOverlay ?? 0.5;
  const headingText = content?.heading || 'LITTLE FLOWER SCHOOL';
  const subheadingText = content?.subheading || 'Where Knowledge Meets Character & Spiritual Excellence';
  const paragraphText = content?.content || 'Situated in Kalyan Bhadarsa, Ayodhya, Uttar Pradesh, Little Flower School is a premier Catholic minority educational institution managed by the Little Flower Mission Education Society, Gorakhpur. Providing holistic CISCE education from Kindergarten to Senior Secondary.';
  const btn1 = content?.btn1Text || 'Apply for Admission';
  const btn2 = content?.btn2Text || 'Explore Campus';

  return (
    <div className="relative bg-slate-950 text-white overflow-hidden min-h-[580px] sm:min-h-[640px] flex items-center">
      {/* Background Hero Image with Dynamic Overlay */}
      <div className="absolute inset-0 z-0 overflow-hidden">
        <img 
          src={bgImg} 
          alt="Little Flower School Building Kalyan Bhadarsa Ayodhya" 
          className="w-full h-full object-cover object-[center_35%] transform scale-100 transition duration-700"
          referrerPolicy="no-referrer"
        />
        {/* Multilayer gradient: darkens left side for text readability while preserving the architectural facade and sky */}
        <div 
          className="absolute inset-0 bg-gradient-to-r from-slate-950/90 via-slate-950/70 to-slate-950/40 sm:from-slate-950/85 sm:via-slate-950/60 sm:to-slate-950/20"
          style={{ opacity: overlayOpacity > 0 ? overlayOpacity * 1.5 : 0.65 }}
        />
        <div className="absolute inset-0 bg-radial from-transparent via-transparent to-slate-950/50" />
      </div>

      <div className="relative z-10 w-full max-w-7xl mx-auto px-4 sm:px-6 py-16 sm:py-24 lg:py-28">
        <div className="grid lg:grid-cols-12 gap-8 items-center">
          
          {/* Main Hero Copy */}
          <div className="lg:col-span-8 space-y-6">
            
            <div className="inline-flex flex-wrap items-center gap-2 bg-sky-950/80 backdrop-blur-md border border-sky-500/40 px-3.5 py-1.5 rounded-full text-xs font-semibold text-amber-300 shadow-lg">
              <Sparkles className="w-4 h-4 text-amber-400" />
              <span>Decennial Celebration 2025-26</span>
              <span className="text-sky-400">•</span>
              <span className="text-slate-200">CISCE Affiliated Institution</span>
            </div>

            <h1 className="text-3xl sm:text-5xl lg:text-6xl font-extrabold font-serif tracking-tight text-white leading-none">
              {headingText}
            </h1>

            <p className="text-lg sm:text-2xl font-light text-sky-200 font-sans tracking-wide">
              {subheadingText}
            </p>

            <p className="text-sm sm:text-base text-slate-300 max-w-2xl leading-relaxed">
              {paragraphText}
            </p>

            {/* Badges / Highlights */}
            <div className="grid grid-cols-2 sm:grid-cols-4 gap-3 pt-2">
              <div className="bg-slate-900/80 border border-slate-700/60 backdrop-blur-xs p-2.5 rounded-lg flex items-center gap-2">
                <ShieldCheck className="w-5 h-5 text-amber-400 flex-shrink-0" />
                <div className="text-left">
                  <p className="text-[10px] text-slate-400 uppercase font-semibold">Affiliation</p>
                  <p className="text-xs font-bold text-white">CISCE Board</p>
                </div>
              </div>

              <div className="bg-slate-900/80 border border-slate-700/60 backdrop-blur-xs p-2.5 rounded-lg flex items-center gap-2">
                <Award className="w-5 h-5 text-sky-400 flex-shrink-0" />
                <div className="text-left">
                  <p className="text-[10px] text-slate-400 uppercase font-semibold">Legacy</p>
                  <p className="text-xs font-bold text-white">10+ Decennial</p>
                </div>
              </div>

              <div className="bg-slate-900/80 border border-slate-700/60 backdrop-blur-xs p-2.5 rounded-lg flex items-center gap-2">
                <BookOpen className="w-5 h-5 text-emerald-400 flex-shrink-0" />
                <div className="text-left">
                  <p className="text-[10px] text-slate-400 uppercase font-semibold">Streams</p>
                  <p className="text-xs font-bold text-white">Sci & Commerce</p>
                </div>
              </div>

              <div className="bg-slate-900/80 border border-slate-700/60 backdrop-blur-xs p-2.5 rounded-lg flex items-center gap-2">
                <Building2 className="w-5 h-5 text-purple-400 flex-shrink-0" />
                <div className="text-left">
                  <p className="text-[10px] text-slate-400 uppercase font-semibold">Campus</p>
                  <p className="text-xs font-bold text-white">Green Ayodhya</p>
                </div>
              </div>
            </div>

            {/* CTA Buttons */}
            <div className="pt-4 flex flex-wrap items-center gap-4">
              <button
                onClick={onApply}
                className="bg-amber-500 hover:bg-amber-600 text-slate-950 font-bold px-6 py-3.5 rounded-xl shadow-lg hover:shadow-xl transition transform hover:-translate-y-0.5 flex items-center gap-2 text-sm sm:text-base"
              >
                <GraduationCap className="w-5 h-5" />
                <span>{btn1}</span>
              </button>

              <button
                onClick={onExplore}
                className="bg-sky-900/80 hover:bg-sky-800 text-white font-semibold px-6 py-3.5 rounded-xl border border-sky-500/40 shadow-lg hover:shadow-xl transition flex items-center gap-2 text-sm sm:text-base backdrop-blur-xs"
              >
                <Compass className="w-5 h-5 text-sky-300" />
                <span>{btn2}</span>
              </button>
            </div>

          </div>

          {/* Crest / Insignia Card */}
          <div className="lg:col-span-4 flex justify-center">
            <div className="bg-slate-900/85 backdrop-blur-md border border-slate-700/80 p-6 rounded-3xl shadow-2xl text-center space-y-4 max-w-sm w-full">
              <div className="w-32 h-32 mx-auto flex items-center justify-center">
                <img 
                  src={OFFICIAL_LOGO_URL} 
                  alt="Little Flower School Official Seal" 
                  className="w-full h-full object-contain filter drop-shadow-lg"
                  referrerPolicy="no-referrer"
                />
              </div>
              <div className="space-y-1">
                <h3 className="text-lg font-bold font-serif text-white">Truth & Service</h3>
                <p className="text-xs text-amber-300 font-semibold uppercase tracking-wider">School Motto</p>
              </div>
              <p className="text-xs text-slate-300 italic border-t border-slate-800 pt-3">
                "Virtute et Scientia — Character & Enlightenment for every child."
              </p>
            </div>
          </div>

        </div>
      </div>
    </div>
  );
};
