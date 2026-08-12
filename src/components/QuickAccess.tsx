import React from 'react';
import { 
  Building2, 
  GraduationCap, 
  BookOpen, 
  FlaskConical, 
  Calendar, 
  Image as ImageIcon, 
  Shirt, 
  PhoneCall,
  ChevronRight
} from 'lucide-react';

interface QuickAccessProps {
  onSelectTab: (tabId: string) => void;
}

export const QuickAccess: React.FC<QuickAccessProps> = ({ onSelectTab }) => {
  const quickItems = [
    {
      id: 'about',
      title: 'About School',
      desc: 'Our History, Vision & Management',
      icon: Building2,
      color: 'bg-blue-50 text-blue-700 border-blue-200 hover:border-blue-400'
    },
    {
      id: 'admissions',
      title: 'Admissions 2025-26',
      desc: 'Eligibility, Selection & Online Inquiry',
      icon: GraduationCap,
      color: 'bg-amber-50 text-amber-800 border-amber-200 hover:border-amber-400'
    },
    {
      id: 'academics',
      title: 'Academics & CISCE',
      desc: 'ICSE & ISC Syllabus Framework',
      icon: BookOpen,
      color: 'bg-emerald-50 text-emerald-700 border-emerald-200 hover:border-emerald-400'
    },
    {
      id: 'campus',
      title: 'Campus & Facilities',
      desc: 'Science Labs, Library, Security',
      icon: FlaskConical,
      color: 'bg-purple-50 text-purple-700 border-purple-200 hover:border-purple-400'
    },
    {
      id: 'events',
      title: 'Events & Functions',
      desc: 'Decennial Celebration Highlights',
      icon: Calendar,
      color: 'bg-rose-50 text-rose-700 border-rose-200 hover:border-rose-400'
    },
    {
      id: 'gallery',
      title: 'Photo Gallery',
      desc: 'Campus Life & Activities Albums',
      icon: ImageIcon,
      color: 'bg-sky-50 text-sky-700 border-sky-200 hover:border-sky-400'
    },
    {
      id: 'rules-uniform',
      title: 'Rules & Uniform',
      desc: 'Code of Conduct & Dress Code',
      icon: Shirt,
      color: 'bg-indigo-50 text-indigo-700 border-indigo-200 hover:border-indigo-400'
    },
    {
      id: 'contact',
      title: 'Contact & Location',
      desc: 'Phone, Email & Google Directions',
      icon: PhoneCall,
      color: 'bg-teal-50 text-teal-700 border-teal-200 hover:border-teal-400'
    }
  ];

  return (
    <section className="py-12 bg-slate-50 border-b border-slate-200">
      <div className="max-w-7xl mx-auto px-4 sm:px-6">
        <div className="flex flex-col md:flex-row md:items-end justify-between mb-8 gap-4">
          <div>
            <span className="text-xs font-bold uppercase tracking-wider text-sky-800">
              Quick Navigation
            </span>
            <h2 className="text-2xl sm:text-3xl font-bold font-serif text-slate-900 mt-1">
              Explore Little Flower School
            </h2>
          </div>
          <p className="text-xs text-slate-600 max-w-md">
            Direct access to institutional information, admission rules, academic syllabi, campus infrastructure, and event archives.
          </p>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
          {quickItems.map((item) => {
            const Icon = item.icon;
            return (
              <button
                key={item.id}
                onClick={() => onSelectTab(item.id)}
                className={`p-4 rounded-xl border transition duration-300 text-left flex items-start justify-between group shadow-2xs hover:shadow-md bg-white hover:bg-white ${item.color}`}
              >
                <div className="space-y-1">
                  <div className="p-2 rounded-lg inline-block bg-white shadow-xs border border-slate-100 mb-1">
                    <Icon className="w-5 h-5" />
                  </div>
                  <h3 className="font-bold text-slate-900 text-sm group-hover:text-sky-900 transition">
                    {item.title}
                  </h3>
                  <p className="text-xs text-slate-600 line-clamp-1">
                    {item.desc}
                  </p>
                </div>
                <ChevronRight className="w-4 h-4 text-slate-400 group-hover:text-sky-800 group-hover:translate-x-1 transition flex-shrink-0 mt-2" />
              </button>
            );
          })}
        </div>
      </div>
    </section>
  );
};
