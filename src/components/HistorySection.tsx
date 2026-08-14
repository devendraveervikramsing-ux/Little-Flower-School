import React from 'react';
import { Calendar, Award, Sparkles, Building2, ShieldCheck } from 'lucide-react';
import { CULTURAL_EVENT_URL } from '../data/schoolData';
import { SectionContent } from '../types';

interface HistorySectionProps {
  content?: SectionContent;
}

export const HistorySection: React.FC<HistorySectionProps> = ({ content }) => {
  const heading = content?.heading || "History of Little Flower School";
  const subheading = content?.subheading || "Our Journey & Legacy";
  const bodyDesc = content?.content || "Tracing 10 years of dedication, growth, and academic leadership in Kalyan Bhadarsa, Ayodhya.";
  const mainImg = content?.mainImage || CULTURAL_EVENT_URL;

  const milestones = [
    {
      year: '2015',
      title: 'Founding & Inception',
      desc: 'Little Flower School was established in Kalyan Bhadarsa, Ayodhya, Uttar Pradesh, under the leadership of Little Flower Mission Education Society, Gorakhpur, to fulfill the need for high-quality Catholic minority education.'
    },
    {
      year: '2017',
      title: 'Infrastructure Expansion',
      desc: 'Construction of the grand primary and middle wing buildings, setting up of high-tech Physics, Chemistry, and Biology laboratories, and establishment of the central library.'
    },
    {
      year: '2020',
      title: 'CISCE Board Affiliation',
      desc: 'Granted official affiliation to the Council for the Indian School Certificate Examinations (CISCE), New Delhi, for ICSE (Class X) examinations.'
    },
    {
      year: '2022',
      title: 'Senior Secondary (ISC) & School Brass Band',
      desc: 'Upgraded to Senior Secondary ISC (Science & Commerce streams). Formation of the renowned Little Flower School Ceremonial Brass Band and Student Council.'
    },
    {
      year: '2025-26',
      title: 'Decennial Celebration "The Golden Heart"',
      desc: 'Commemorating 10 glorious years of educational excellence, moral formation, 100% board results, and community service in Ayodhya district.'
    }
  ];

  return (
    <section className="py-16 bg-slate-50 border-y border-slate-200" id="history">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 space-y-12">
        
        <div className="text-center max-w-3xl mx-auto space-y-3">
          <span className="text-xs font-bold uppercase tracking-widest text-sky-800 bg-sky-100/70 px-3 py-1 rounded-full border border-sky-200">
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

        {/* Timeline Grid */}
        <div className="grid lg:grid-cols-12 gap-8 items-start">
          
          <div className="lg:col-span-5 space-y-6">
            <div className="bg-white rounded-2xl p-6 border border-slate-200 shadow-sm space-y-4">
              <div className="inline-flex items-center gap-2 text-xs font-bold text-amber-700 bg-amber-50 px-3 py-1 rounded-full border border-amber-200">
                <Sparkles className="w-3.5 h-3.5 text-amber-600" />
                Decennial Milestone 2025-26
              </div>

              <h3 className="text-xl font-bold font-serif text-slate-900">
                "The Golden Heart" Decennial Jubilee
              </h3>

              <p className="text-xs sm:text-sm text-slate-700 leading-relaxed">
                The school recently celebrated its 10th anniversary ('Decennial Celebration 2025-26') under the grand theme <strong>"The Golden Heart"</strong>. The event highlighted the institution's commitment to forming upright citizens and leaders with compassionate hearts.
              </p>

              <div className="rounded-xl overflow-hidden border border-slate-200 shadow-2xs">
                <img 
                  src={mainImg} 
                  alt="Decennial Stage Event" 
                  className="w-full h-52 object-cover hover:scale-105 transition duration-500"
                  referrerPolicy="no-referrer"
                />
              </div>

              <div className="p-3.5 bg-slate-50 rounded-xl border border-slate-200 text-xs text-slate-600 space-y-1">
                <p className="font-semibold text-slate-800 flex items-center gap-1.5">
                  <Award className="w-4 h-4 text-amber-600" />
                  10 Years of Educational Service (2015 – 2025)
                </p>
                <p className="text-slate-500">
                  Empowering rural and semi-urban learners through holistic Catholic education, world-class infrastructure, and dedicated faculty.
                </p>
              </div>
            </div>
          </div>

          <div className="lg:col-span-7 space-y-6">
            <div className="relative border-l-2 border-sky-800 pl-6 space-y-8 ml-4 sm:ml-6">
              {milestones.map((m, idx) => (
                <div key={idx} className="relative group">
                  {/* Timeline Dot */}
                  <div className="absolute -left-[31px] top-1 w-5 h-5 rounded-full bg-amber-500 border-4 border-white shadow-xs group-hover:scale-125 transition"></div>

                  <div className="bg-white p-5 rounded-xl border border-slate-200 shadow-2xs hover:shadow-md transition space-y-2">
                    <span className="text-xs font-bold text-sky-900 bg-sky-50 px-2.5 py-0.5 rounded border border-sky-100">
                      {m.year}
                    </span>
                    <h4 className="text-base font-bold text-slate-900 font-serif">
                      {m.title}
                    </h4>
                    <p className="text-xs text-slate-600 leading-relaxed">
                      {m.desc}
                    </p>
                  </div>
                </div>
              ))}
            </div>
          </div>

        </div>

      </div>
    </section>
  );
};
