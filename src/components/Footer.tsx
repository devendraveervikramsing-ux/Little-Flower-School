import React from 'react';
import { 
  MapPin, 
  Phone, 
  Mail, 
  ShieldCheck, 
  ChevronRight, 
  Lock, 
  ArrowUp,
  Heart
} from 'lucide-react';
import { OFFICIAL_LOGO_URL, INITIAL_SITE_SETTINGS } from '../data/schoolData';
import { SiteSettings } from '../types';

interface FooterProps {
  onSelectTab: (tabId: string) => void;
  onOpenAdmin: () => void;
  siteSettings?: SiteSettings;
}

export const Footer: React.FC<FooterProps> = ({ onSelectTab, onOpenAdmin, siteSettings }) => {
  const scrollToTop = () => {
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  const logo = siteSettings?.logoUrl || OFFICIAL_LOGO_URL;
  const schoolName = siteSettings?.schoolName || "LITTLE FLOWER SCHOOL";
  const address = siteSettings?.address || INITIAL_SITE_SETTINGS.address;
  const phonePrimary = siteSettings?.phonePrimary || INITIAL_SITE_SETTINGS.phonePrimary;
  const phoneSecondary = siteSettings?.phoneSecondary || INITIAL_SITE_SETTINGS.phoneSecondary;
  const emailPrimary = siteSettings?.emailPrimary || INITIAL_SITE_SETTINGS.emailPrimary;

  return (
    <footer className="bg-sky-950 text-slate-300 border-t border-sky-900">
      
      {/* Main Footer Links */}
      <div className="max-w-7xl mx-auto px-4 sm:px-6 py-12 lg:py-16">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-12 gap-8 lg:gap-12">
          
          {/* Col 1: School Identity */}
          <div className="lg:col-span-5 space-y-4">
            <div className="flex items-center gap-3">
              <div className="w-14 h-14 flex-shrink-0 flex items-center justify-center">
                <img 
                  src={logo} 
                  alt="Little Flower School Official Seal" 
                  className="w-full h-full object-contain filter drop-shadow-md"
                  referrerPolicy="no-referrer"
                />
              </div>
              <div>
                <h3 className="text-xl font-bold font-serif text-white tracking-wide">
                  {schoolName}
                </h3>
                <p className="text-xs text-amber-400 font-semibold">
                  Kalyan Bhadarsa, Ayodhya, Uttar Pradesh
                </p>
              </div>
            </div>

            <p className="text-xs text-slate-300 leading-relaxed max-w-md">
              A premier Catholic minority educational institution affiliated to CISCE (Council for the Indian School Certificate Examinations), New Delhi. Imparting holistic education where knowledge meets character.
            </p>

            <div className="pt-2 flex items-center gap-3 text-xs text-slate-300">
              <span className="bg-sky-900/80 px-3 py-1 rounded border border-sky-800 font-medium">
                Decennial Jubilee 2025-26
              </span>
              <span className="bg-sky-900/80 px-3 py-1 rounded border border-sky-800 font-medium">
                ICSE & ISC Board
              </span>
            </div>
          </div>

          {/* Col 2: Quick Navigation */}
          <div className="lg:col-span-3 space-y-3">
            <h4 className="text-sm font-bold font-serif uppercase tracking-wider text-amber-400 border-b border-sky-900 pb-2">
              Navigation Links
            </h4>
            <ul className="space-y-2 text-xs">
              {[
                { id: 'home', label: 'Home Page' },
                { id: 'about', label: 'About School & Philosophy' },
                { id: 'academics', label: 'Academic Syllabus & CISCE' },
                { id: 'campus', label: 'Campus & Science Labs' },
                { id: 'admissions', label: 'Admissions 2025-26' },
                { id: 'rules-uniform', label: 'Rules & Uniform Matrix' },
                { id: 'events', label: 'Events & Functions' },
                { id: 'contact', label: 'Contact & Map Location' },
              ].map((item) => (
                <li key={item.id}>
                  <button
                    onClick={() => {
                      onSelectTab(item.id);
                      scrollToTop();
                    }}
                    className="hover:text-amber-300 transition flex items-center gap-1.5 text-slate-300"
                  >
                    <ChevronRight className="w-3 h-3 text-sky-500" />
                    <span>{item.label}</span>
                  </button>
                </li>
              ))}
            </ul>
          </div>

          {/* Col 3: Direct Contacts & Address */}
          <div className="lg:col-span-4 space-y-3">
            <h4 className="text-sm font-bold font-serif uppercase tracking-wider text-amber-400 border-b border-sky-900 pb-2">
              Contact Desk
            </h4>

            <div className="space-y-2 text-xs text-slate-300">
              <div className="flex items-start gap-2">
                <MapPin className="w-4 h-4 text-amber-400 flex-shrink-0 mt-0.5" />
                <span>{address}</span>
              </div>

              <div className="flex items-center gap-2">
                <Phone className="w-4 h-4 text-amber-400 flex-shrink-0" />
                <span>+91 {phonePrimary} / {phoneSecondary}</span>
              </div>

              <div className="flex items-center gap-2">
                <Mail className="w-4 h-4 text-amber-400 flex-shrink-0" />
                <span>{emailPrimary}</span>
              </div>
            </div>

            <div className="pt-3">
              <button
                onClick={onOpenAdmin}
                className="w-full bg-amber-500 hover:bg-amber-600 text-slate-950 font-bold text-xs py-2.5 rounded-xl transition flex items-center justify-center gap-1.5 shadow-sm"
              >
                <Lock className="w-3.5 h-3.5" />
                <span>Administration CMS Portal</span>
              </button>
            </div>
          </div>

        </div>
      </div>

      {/* Bottom Copyright & Back To Top */}
      <div className="bg-slate-950 text-slate-400 text-xs py-4 px-4 border-t border-sky-900/60">
        <div className="max-w-7xl mx-auto flex flex-col sm:flex-row items-center justify-between gap-3">
          <p className="text-center sm:text-left">
            © {new Date().getFullYear()} Little Flower School, Kalyan Bhadarsa, Ayodhya, Uttar Pradesh. All Rights Reserved.
          </p>

          <button
            onClick={scrollToTop}
            className="flex items-center gap-1 text-slate-300 hover:text-amber-400 font-semibold transition"
          >
            <span>Back to Top</span>
            <ArrowUp className="w-3.5 h-3.5" />
          </button>
        </div>
      </div>

    </footer>
  );
};
