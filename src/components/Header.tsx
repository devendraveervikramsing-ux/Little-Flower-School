import React, { useState, useEffect } from 'react';
import { 
  Menu, 
  X, 
  Phone, 
  Mail, 
  MapPin, 
  ShieldCheck, 
  GraduationCap, 
  ChevronRight,
  Sparkles,
  Lock,
  UserCheck
} from 'lucide-react';
import { OFFICIAL_LOGO_URL } from '../data/schoolData';
import { SiteSettings } from '../types';

interface HeaderProps {
  activeTab: string;
  setActiveTab: (tab: string) => void;
  onOpenAdmin: () => void;
  siteSettings?: SiteSettings;
}

export const Header: React.FC<HeaderProps> = ({
  activeTab,
  setActiveTab,
  onOpenAdmin,
  siteSettings
}) => {
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);
  const [isScrolled, setIsScrolled] = useState(false);

  const schoolName = siteSettings?.schoolName || "LITTLE FLOWER SCHOOL";
  const logo = siteSettings?.logoUrl || OFFICIAL_LOGO_URL;
  const phone = siteSettings?.phonePrimary || "7007527018";
  const email = siteSettings?.emailPrimary || "lfsfaizabad@gmail.com";
  const address = siteSettings?.address || "Kalyan Bhadarsa, Ayodhya, Uttar Pradesh - 224209";

  useEffect(() => {
    const handleScroll = () => {
      if (window.scrollY > 40) {
        setIsScrolled(true);
      } else {
        setIsScrolled(false);
      }
    };
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  const navItems = [
    { id: 'home', label: 'Home' },
    { id: 'about', label: 'About Us' },
    { id: 'academics', label: 'Academics' },
    { id: 'campus', label: 'Campus & Facilities' },
    { id: 'student-life', label: 'Student Life' },
    { id: 'events', label: 'Events' },
    { id: 'gallery', label: 'Gallery' },
    { id: 'admissions', label: 'Admissions' },
    { id: 'rules-uniform', label: 'Rules & Uniform' },
    { id: 'contact', label: 'Contact Us' },
  ];

  const handleNavClick = (id: string) => {
    setActiveTab(id);
    setIsMobileMenuOpen(false);
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  return (
    <header className="sticky top-0 z-50 bg-white transition-all duration-300 shadow-xs border-b border-slate-100">
      {/* Top Bar with School Info & Direct Contacts */}
      <div className="bg-sky-950 text-slate-100 text-xs py-2 px-4 border-b border-sky-900">
        <div className="max-w-7xl mx-auto flex flex-col md:flex-row justify-between items-center gap-2">
          <div className="flex flex-wrap items-center gap-4 text-slate-300">
            <span className="flex items-center gap-1.5 font-medium text-amber-300">
              <ShieldCheck className="w-3.5 h-3.5" />
              {siteSettings?.affiliationNo || 'CISCE Affiliated | Decennial Celebration'}
            </span>
            <span className="hidden sm:inline-block text-slate-600">•</span>
            <a href={`tel:${phone}`} className="flex items-center gap-1.5 hover:text-white transition">
              <Phone className="w-3 h-3 text-sky-400" />
              +91 {phone}
            </a>
            <span className="hidden sm:inline-block text-slate-600">•</span>
            <a href={`mailto:${email}`} className="flex items-center gap-1.5 hover:text-white transition">
              <Mail className="w-3 h-3 text-sky-400" />
              {email}
            </a>
          </div>

          <div className="flex items-center gap-3">
            {/* Subtle, Professional Public ADMIN Button */}
            <button
              onClick={onOpenAdmin}
              className="flex items-center gap-1.5 text-[11px] bg-amber-500 hover:bg-amber-400 text-slate-950 font-extrabold px-3 py-1 rounded-md transition shadow-xs cursor-pointer active:scale-95"
              title="Open Administrator CMS Portal"
            >
              <Lock className="w-3 h-3 text-slate-950" />
              <span>ADMIN</span>
            </button>
          </div>
        </div>
      </div>

      {/* Main Header Area */}
      <div className={`max-w-7xl mx-auto px-4 sm:px-6 transition-all duration-300 ${isScrolled ? 'py-2.5' : 'py-3.5'}`}>
        <div className="flex items-center justify-between gap-4">
          
          {/* Logo & School Identity */}
          <div 
            onClick={() => handleNavClick('home')}
            className="flex items-center gap-3 cursor-pointer group"
          >
            <div className="relative w-12 h-12 sm:w-14 sm:h-14 flex-shrink-0 bg-white p-0.5 rounded-full border border-slate-200 shadow-xs group-hover:scale-105 transition duration-300">
              <img 
                src={logo} 
                alt={`${schoolName} Crest Logo`} 
                className="w-full h-full object-contain rounded-full"
                referrerPolicy="no-referrer"
              />
            </div>

            <div>
              <h1 className="text-lg sm:text-2xl font-bold tracking-tight text-slate-900 font-serif leading-tight group-hover:text-sky-800 transition uppercase">
                {schoolName}
              </h1>
              <p className="text-xs sm:text-sm font-medium text-sky-800 tracking-wide flex items-center gap-1 truncate max-w-md">
                <MapPin className="w-3 h-3 text-amber-600 flex-shrink-0" />
                {address}
              </p>
            </div>
          </div>

          {/* Desktop Navigation */}
          <nav className="hidden lg:flex items-center gap-1 xl:gap-2">
            {navItems.map((item) => {
              const isActive = activeTab === item.id;
              return (
                <button
                  key={item.id}
                  onClick={() => handleNavClick(item.id)}
                  className={`px-3 py-2 rounded-lg text-xs font-semibold transition-all ${
                    isActive
                      ? 'bg-sky-50 text-sky-900 border-b-2 border-sky-800'
                      : 'text-slate-700 hover:text-sky-900 hover:bg-slate-50'
                  }`}
                >
                  {item.label}
                </button>
              );
            })}

            <button
              onClick={() => handleNavClick('admissions')}
              className="ml-2 bg-sky-900 hover:bg-sky-950 text-white font-semibold text-xs px-4 py-2.5 rounded-lg shadow-xs hover:shadow transition flex items-center gap-1.5"
            >
              <GraduationCap className="w-4 h-4 text-amber-300" />
              Admissions
            </button>
          </nav>

          {/* Mobile Menu Button */}
          <div className="flex items-center lg:hidden gap-2">
            <button
              onClick={onOpenAdmin}
              className="bg-amber-500 text-slate-950 font-bold text-xs px-2.5 py-1.5 rounded-lg"
            >
              ADMIN
            </button>
            <button
              onClick={() => setIsMobileMenuOpen(!isMobileMenuOpen)}
              className="p-2 text-slate-700 hover:text-slate-900 hover:bg-slate-100 rounded-lg transition"
              aria-label="Toggle Navigation"
            >
              {isMobileMenuOpen ? <X className="w-6 h-6" /> : <Menu className="w-6 h-6" />}
            </button>
          </div>

        </div>
      </div>

      {/* Mobile Navigation Drawer */}
      {isMobileMenuOpen && (
        <div className="lg:hidden bg-white border-t border-slate-100 shadow-xl px-4 pt-3 pb-6 space-y-1">
          <div className="py-2 px-3 bg-sky-50 rounded-lg text-xs font-medium text-sky-950 flex items-center justify-between mb-2">
            <span>{schoolName}</span>
            <span className="text-amber-700 font-bold">Ayodhya</span>
          </div>

          {navItems.map((item) => {
            const isActive = activeTab === item.id;
            return (
              <button
                key={item.id}
                onClick={() => handleNavClick(item.id)}
                className={`w-full text-left px-3 py-2.5 rounded-lg text-sm font-medium flex items-center justify-between transition ${
                  isActive
                    ? 'bg-sky-900 text-white font-bold'
                    : 'text-slate-800 hover:bg-slate-100'
                }`}
              >
                <span>{item.label}</span>
                <ChevronRight className={`w-4 h-4 ${isActive ? 'text-amber-300' : 'text-slate-400'}`} />
              </button>
            );
          })}

          <div className="pt-3 flex flex-col gap-2 border-t border-slate-100 mt-2">
            <button
              onClick={onOpenAdmin}
              className="w-full bg-amber-500 hover:bg-amber-400 text-slate-950 font-bold text-xs py-2.5 rounded-lg flex items-center justify-center gap-1.5"
            >
              <Lock className="w-3.5 h-3.5" />
              CMS Admin Portal
            </button>
          </div>
        </div>
      )}
    </header>
  );
};

