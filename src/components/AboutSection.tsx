import React, { useState } from 'react';
import { 
  Heart, 
  BookOpen, 
  Target, 
  Award, 
  Sparkles, 
  Quote, 
  ChevronDown, 
  ChevronUp, 
  Building2, 
  MapPin, 
  CheckCircle2 
} from 'lucide-react';
import { INITIAL_SITE_SETTINGS, OFFICIAL_LOGO_URL, CULTURAL_EVENT_URL } from '../data/schoolData';
import { SectionContent, SiteSettings } from '../types';

interface AboutSectionProps {
  content?: SectionContent;
  siteSettings?: SiteSettings;
}

export const AboutSection: React.FC<AboutSectionProps> = ({ content, siteSettings }) => {
  const [isExpanded, setIsExpanded] = useState(false);

  const heading = content?.heading || "Welcome to Little Flower School, Ayodhya";
  const subheading = content?.subheading || "About Our Institution";
  const bodyContent = content?.content || "A Catholic Minority Educational Institution established to impart value-based, high-quality CISCE education, fostering academic distinction, character, and spiritual excellence.";
  const mainImg = content?.mainImage || CULTURAL_EVENT_URL;
  const principalMsg = siteSettings?.principalMessage || INITIAL_SITE_SETTINGS.principalMessage;
  const principalName = siteSettings?.principalName || INITIAL_SITE_SETTINGS.principalName;

  return (
    <section className="py-16 bg-white" id="about">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 space-y-16">
        
        {/* Section Header */}
        <div className="text-center max-w-3xl mx-auto space-y-3">
          <span className="text-xs font-bold uppercase tracking-widest text-sky-800 bg-sky-50 px-3 py-1 rounded-full border border-sky-100">
            {subheading}
          </span>
          <h2 className="text-3xl sm:text-4xl font-extrabold font-serif text-slate-900">
            {heading}
          </h2>
          <div className="w-16 h-1 bg-amber-500 mx-auto rounded-full"></div>
          <p className="text-sm sm:text-base text-slate-600 leading-relaxed">
            {bodyContent}
          </p>
        </div>

        {/* Principal's Message & Core Identity Grid */}
        <div className="grid lg:grid-cols-12 gap-8 items-center">
          
          {/* Left Column: Visual & Quote */}
          <div className="lg:col-span-5 space-y-6">
            <div className="relative rounded-2xl overflow-hidden shadow-xl border border-slate-200">
              <img 
                src={mainImg} 
                alt="Little Flower School Cultural Event" 
                className="w-full h-80 object-cover"
                referrerPolicy="no-referrer"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-slate-950/80 via-slate-950/20 to-transparent flex items-end p-6 text-white">
                <div>
                  <span className="text-xs font-bold text-amber-400 uppercase tracking-wider">
                    Our Founding Vision
                  </span>
                  <p className="text-sm font-serif font-semibold mt-1">
                    "To Be Inspired... But To Inspire"
                  </p>
                </div>
              </div>
            </div>

            <div className="bg-sky-50 border border-sky-100 p-6 rounded-2xl space-y-3 relative">
              <Quote className="w-8 h-8 text-sky-300 absolute top-4 right-4" />
              <p className="text-xs sm:text-sm text-slate-700 italic leading-relaxed">
                "{principalMsg}"
              </p>
              <div className="pt-2">
                <p className="font-bold text-slate-900 text-sm">{principalName}</p>
                <p className="text-xs text-sky-800 font-medium">Principal, Little Flower School</p>
              </div>
            </div>
          </div>

          {/* Right Column: Institutional Details */}
          <div className="lg:col-span-7 space-y-6">
            
            <div className="space-y-4">
              <h3 className="text-2xl font-bold font-serif text-slate-900">
                Educational Philosophy & Mission
              </h3>
              <p className="text-sm text-slate-700 leading-relaxed">
                Little Flower School, Kalyan Bhadarsa, Ayodhya, Uttar Pradesh, functions under the management of the <strong>Little Flower Mission Education Society, Gorakhpur</strong>. Founded in 2015, the school has rapidly established itself as a beacon of academic rigor and character formation in the Ayodhya and Faizabad region.
              </p>
              <p className="text-sm text-slate-700 leading-relaxed">
                Named after <strong>St. Thérèse of Lisieux</strong>, affectionately known as 'The Little Flower', the school inspires every child to do simple, ordinary things with extraordinary love and sincerity.
              </p>
            </div>

            {/* Read More / Expandable Content */}
            {isExpanded && (
              <div className="space-y-4 pt-2 border-t border-slate-100 text-sm text-slate-700 leading-relaxed animate-fadeIn">
                <h4 className="font-bold text-slate-900 text-base">Key Educational Objectives</h4>
                <ul className="grid sm:grid-cols-2 gap-3 text-xs">
                  <li className="flex items-start gap-2 bg-slate-50 p-3 rounded-lg border border-slate-100">
                    <CheckCircle2 className="w-4 h-4 text-emerald-600 flex-shrink-0 mt-0.5" />
                    <span><strong>Academic Mastery:</strong> Rigorous CISCE curriculum encouraging critical thinking and problem-solving.</span>
                  </li>
                  <li className="flex items-start gap-2 bg-slate-50 p-3 rounded-lg border border-slate-100">
                    <CheckCircle2 className="w-4 h-4 text-emerald-600 flex-shrink-0 mt-0.5" />
                    <span><strong>Moral Integrity:</strong> Imparting universal ethical values, secular harmony, and discipline.</span>
                  </li>
                  <li className="flex items-start gap-2 bg-slate-50 p-3 rounded-lg border border-slate-100">
                    <CheckCircle2 className="w-4 h-4 text-emerald-600 flex-shrink-0 mt-0.5" />
                    <span><strong>Social Responsibility:</strong> Inculcating compassion, civic duty, and environmental awareness.</span>
                  </li>
                  <li className="flex items-start gap-2 bg-slate-50 p-3 rounded-lg border border-slate-100">
                    <CheckCircle2 className="w-4 h-4 text-emerald-600 flex-shrink-0 mt-0.5" />
                    <span><strong>Physical Fitness:</strong> Promoting sportsmanship, martial arts, and military band drills.</span>
                  </li>
                </ul>
              </div>
            )}

            <button
              onClick={() => setIsExpanded(!isExpanded)}
              className="inline-flex items-center gap-1.5 text-xs font-bold text-sky-900 hover:text-sky-950 bg-sky-50 hover:bg-sky-100 px-4 py-2 rounded-lg transition"
            >
              <span>{isExpanded ? "Show Less" : "Read Full Educational Philosophy"}</span>
              {isExpanded ? <ChevronUp className="w-4 h-4" /> : <ChevronDown className="w-4 h-4" />}
            </button>

            {/* Core Pillars */}
            <div className="grid sm:grid-cols-3 gap-4 pt-4">
              <div className="p-4 rounded-xl bg-slate-50 border border-slate-200/80 space-y-1">
                <Heart className="w-6 h-6 text-rose-600 mb-1" />
                <h4 className="font-bold text-slate-900 text-sm">Love & Compassion</h4>
                <p className="text-xs text-slate-600">Nurturing every child with individual care and spiritual warmth.</p>
              </div>

              <div className="p-4 rounded-xl bg-slate-50 border border-slate-200/80 space-y-1">
                <BookOpen className="w-6 h-6 text-sky-600 mb-1" />
                <h4 className="font-bold text-slate-900 text-sm">Intellectual Truth</h4>
                <p className="text-xs text-slate-600">Fostering curiosity, analytical thinking, and academic honesty.</p>
              </div>

              <div className="p-4 rounded-xl bg-slate-50 border border-slate-200/80 space-y-1">
                <Target className="w-6 h-6 text-amber-600 mb-1" />
                <h4 className="font-bold text-slate-900 text-sm">Selfless Service</h4>
                <p className="text-xs text-slate-600">Encouraging leadership, social duty, and community service.</p>
              </div>
            </div>

          </div>

        </div>

        {/* School At A Glance Fact Cards */}
        <div className="bg-sky-950 text-white rounded-2xl p-8 space-y-6 shadow-xl">
          <div className="flex flex-col sm:flex-row justify-between items-start sm:items-center gap-4 border-b border-sky-800 pb-4">
            <div>
              <span className="text-xs font-bold text-amber-400 uppercase tracking-wider">Fact Sheet</span>
              <h3 className="text-xl font-bold font-serif">Little Flower School At A Glance</h3>
            </div>
            <span className="text-xs text-slate-300 bg-sky-900 px-3 py-1 rounded-full border border-sky-700">
              Verified Institutional Data
            </span>
          </div>

          <div className="grid grid-cols-2 md:grid-cols-4 gap-6 text-center">
            <div className="space-y-1">
              <p className="text-3xl font-extrabold text-amber-400 font-serif">2015</p>
              <p className="text-xs text-slate-300 font-medium">Year Established</p>
            </div>
            <div className="space-y-1">
              <p className="text-3xl font-extrabold text-amber-400 font-serif">CISCE</p>
              <p className="text-xs text-slate-300 font-medium">New Delhi Affiliation</p>
            </div>
            <div className="space-y-1">
              <p className="text-3xl font-extrabold text-amber-400 font-serif">10 Years</p>
              <p className="text-xs text-slate-300 font-medium">Decennial Milestone</p>
            </div>
            <div className="space-y-1">
              <p className="text-3xl font-extrabold text-amber-400 font-serif">Ayodhya</p>
              <p className="text-xs text-slate-300 font-medium">Uttar Pradesh, India</p>
            </div>
          </div>
        </div>

      </div>
    </section>
  );
};
