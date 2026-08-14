import React from 'react';
import { Shield, Building, UserCheck, HeartHandshake } from 'lucide-react';
import { INITIAL_SITE_SETTINGS } from '../data/schoolData';
import { SectionContent, SiteSettings } from '../types';

interface ManagementSectionProps {
  content?: SectionContent;
  siteSettings?: SiteSettings;
}

export const ManagementSection: React.FC<ManagementSectionProps> = ({ content, siteSettings }) => {
  const principalName = siteSettings?.principalName || INITIAL_SITE_SETTINGS.principalName;
  const heading = content?.heading || "Management & Governance";
  const subheading = content?.subheading || "Institutional Leadership";
  const bodyDesc = content?.content || "Guided by the visionary leadership of Little Flower Mission Education Society, Gorakhpur.";

  const managementBodies = [
    {
      title: 'Governing Society',
      name: 'Little Flower Mission Education Society',
      location: 'Gorakhpur, Uttar Pradesh',
      desc: 'A registered Catholic minority educational society managing premier educational institutions across North India dedicated to holistic child development.',
      icon: Building
    },
    {
      title: 'Local Administration',
      name: 'Managerial Board & Fr. Director',
      location: 'Little Flower School, Ayodhya',
      desc: 'Oversees infrastructural expansion, financial stewardship, ethical standards, and community welfare initiatives.',
      icon: Shield
    },
    {
      title: 'Academic Leadership',
      name: principalName,
      location: 'Kalyan Bhadarsa Campus',
      desc: 'Directs day-to-day academic discipline, CISCE council coordination, teacher mentorship, and student character formation.',
      icon: UserCheck
    }
  ];

  return (
    <section className="py-16 bg-white" id="management">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 space-y-12">
        
        <div className="text-center max-w-3xl mx-auto space-y-3">
          <span className="text-xs font-bold uppercase tracking-widest text-sky-800 bg-sky-50 px-3 py-1 rounded-full border border-sky-100">
            {subheading}
          </span>
          <h2 className="text-3xl sm:text-4xl font-extrabold font-serif text-slate-900">
            {heading}
          </h2>
          <div className="w-16 h-1 bg-amber-500 mx-auto rounded-full"></div>
          <p className="text-sm text-slate-600">
            {bodyDesc}
          </p>
        </div>

        <div className="grid md:grid-cols-3 gap-6">
          {managementBodies.map((body, idx) => {
            const Icon = body.icon;
            return (
              <div 
                key={idx}
                className="bg-slate-50 border border-slate-200 rounded-2xl p-6 space-y-4 hover:shadow-lg transition duration-300 relative group"
              >
                <div className="w-12 h-12 rounded-xl bg-sky-900 text-amber-400 flex items-center justify-center font-bold shadow-md">
                  <Icon className="w-6 h-6" />
                </div>

                <div>
                  <span className="text-[11px] font-bold text-sky-800 uppercase tracking-wider">
                    {body.title}
                  </span>
                  <h3 className="text-lg font-bold text-slate-900 font-serif mt-1">
                    {body.name}
                  </h3>
                  <p className="text-xs text-slate-500 font-medium">
                    {body.location}
                  </p>
                </div>

                <p className="text-xs text-slate-600 leading-relaxed border-t border-slate-200/80 pt-3">
                  {body.desc}
                </p>
              </div>
            );
          })}
        </div>

        <div className="bg-sky-50 border border-sky-100 rounded-2xl p-6 sm:p-8 flex flex-col md:flex-row items-center justify-between gap-6">
          <div className="space-y-2 text-center md:text-left">
            <div className="flex items-center gap-2 justify-center md:justify-start">
              <HeartHandshake className="w-5 h-5 text-amber-600" />
              <span className="text-xs font-bold text-sky-900 uppercase tracking-wider">Catholic Minority Institution</span>
            </div>
            <h4 className="text-xl font-bold text-slate-900 font-serif">
              Dedicated to Education Without Distinction of Caste, Creed or Status
            </h4>
            <p className="text-xs text-slate-600 max-w-2xl">
              While established primarily for the educational upliftment of Catholic minority children, Little Flower School admits students of all faiths and backgrounds, fostering mutual respect, national integration, and universal brotherhood.
            </p>
          </div>

          <div className="flex-shrink-0">
            <span className="inline-block bg-sky-900 text-amber-300 font-bold text-xs px-4 py-2.5 rounded-xl border border-sky-800 shadow-xs">
              Affiliated to CISCE New Delhi
            </span>
          </div>
        </div>

      </div>
    </section>
  );
};
