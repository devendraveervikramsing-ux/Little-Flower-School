import React from 'react';
import { BookOpen, BookCheck, Clock, ShieldAlert, Award, FileText } from 'lucide-react';
import { SectionContent } from '../types';

interface LibrarySectionProps {
  content?: SectionContent;
}

export const LibrarySection: React.FC<LibrarySectionProps> = ({ content }) => {
  const headingText = content?.heading || 'Central Library & Reading Resource Center';
  const subheadingText = content?.subheading || 'Knowledge Hub';
  const descText = content?.content || 'A quiet sanctuary fostering independent study, research, literature appreciation, and board exam preparation.';
  const libraryImg = content?.mainImage || 'https://images.unsplash.com/photo-1521587760476-6c12a4b040da?auto=format&fit=crop&w=1200&q=80';

  const libraryRules = [
    'Silence and decorum must be strictly maintained in the library reading hall at all times.',
    'Students may borrow up to 2 books at a time for a period of 7 days.',
    'Reference encyclopedias, CISCE board question banks, and rare periodicals are for in-library reading only.',
    'Any damaged or lost library book must be reported immediately and replaced by the borrower.'
  ];

  return (
    <section className="py-16 bg-slate-50 border-y border-slate-200" id="library">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 space-y-12">
        
        <div className="text-center max-w-3xl mx-auto space-y-3">
          <span className="text-xs font-bold uppercase tracking-widest text-sky-800 bg-sky-100/70 px-3 py-1 rounded-full border border-sky-200">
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

        <div className="grid lg:grid-cols-12 gap-8 items-center">
          
          <div className="lg:col-span-5 rounded-2xl overflow-hidden shadow-md border border-slate-200">
            <img 
              src={libraryImg} 
              alt="Little Flower School Library" 
              className="w-full h-80 object-cover"
              referrerPolicy="no-referrer"
            />
          </div>

          <div className="lg:col-span-7 space-y-6">
            <div className="grid grid-cols-2 sm:grid-cols-3 gap-4">
              <div className="bg-white p-4 rounded-xl border border-slate-200 text-center shadow-2xs">
                <p className="text-2xl font-bold font-serif text-sky-900">5,000+</p>
                <p className="text-xs text-slate-600 font-medium mt-1">Books & Volumes</p>
              </div>

              <div className="bg-white p-4 rounded-xl border border-slate-200 text-center shadow-2xs">
                <p className="text-2xl font-bold font-serif text-sky-900">12+</p>
                <p className="text-xs text-slate-600 font-medium mt-1">Subscribed Journals</p>
              </div>

              <div className="bg-white p-4 rounded-xl border border-slate-200 text-center shadow-2xs col-span-2 sm:col-span-1">
                <p className="text-2xl font-bold font-serif text-sky-900">100%</p>
                <p className="text-xs text-slate-600 font-medium mt-1">CISCE Question Bank</p>
              </div>
            </div>

            <div className="space-y-3">
              <h3 className="text-xl font-bold font-serif text-slate-900">
                Resource Highlights & Collection
              </h3>
              <p className="text-xs sm:text-sm text-slate-700 leading-relaxed">
                The library features comprehensive sections for English Literature, Hindi Classics, CISCE Board Reference Guides (Physics, Chemistry, Biology, Math, Commerce), Science Encyclopedias, World History, Biographies, and Children's Fiction.
              </p>
            </div>

            <div className="bg-sky-50 border border-sky-100 p-5 rounded-xl space-y-3">
              <h4 className="font-bold text-slate-900 text-xs uppercase tracking-wider flex items-center gap-2">
                <ShieldAlert className="w-4 h-4 text-sky-800" />
                Library Rules & Decorum
              </h4>
              <ul className="space-y-2 text-xs text-slate-700">
                {libraryRules.map((r, i) => (
                  <li key={i} className="flex items-start gap-2">
                    <span className="w-1.5 h-1.5 rounded-full bg-amber-500 mt-1.5 flex-shrink-0"></span>
                    <span>{r}</span>
                  </li>
                ))}
              </ul>
            </div>
          </div>

        </div>

      </div>
    </section>
  );
};
