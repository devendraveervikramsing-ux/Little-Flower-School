import React, { useState } from 'react';
import { Shirt, ShieldAlert, CheckCircle2, FileText, UserCheck } from 'lucide-react';
import { UNIFORM_RULES } from '../data/schoolData';
import { SectionContent } from '../types';

interface RulesUniformSectionProps {
  content?: SectionContent;
}

export const RulesUniformSection: React.FC<RulesUniformSectionProps> = ({ content }) => {
  const [seasonFilter, setSeasonFilter] = useState<'All' | 'Summer' | 'Winter' | 'P.T. / House'>('All');

  const headingText = content?.heading || 'Rules of Discipline & School Uniform Code';
  const subheadingText = content?.subheading || 'Student & Parent Corner';
  const descText = content?.content || 'Fostering character, personal hygiene, orderliness, and mutual respect across Little Flower School.';

  const filteredUniforms = seasonFilter === 'All'
    ? UNIFORM_RULES
    : UNIFORM_RULES.filter(u => u.season === seasonFilter);

  const disciplineRules = [
    'Punctuality is strictly enforced. Students must arrive on campus before the morning assembly bell.',
    'Students must wear complete, clean, ironed school uniform with polished shoes every day.',
    'Care for school property, lab apparatus, and greenery is mandatory. Any damage will be penalized.',
    'Use of mobile phones, smartwatches, or non-academic electronic devices is forbidden on campus.',
    'Courtesy, polite speech, and reverence toward teachers, staff, and fellow students are expected.',
    '75% minimum attendance is compulsory for eligibility in annual and CISCE board examinations.'
  ];

  const parentGuidelines = [
    'Regularly inspect the student school diary for homework, teacher notes, and exam circulars.',
    'Ensure your child attends all Parent-Teacher Meetings (PTM) held after each term examination.',
    'Prior permission in writing from the Principal is required for long medical leave or family emergencies.',
    'Inform the school office immediately in case of change of address, mobile number, or transport route.'
  ];

  return (
    <section className="py-16 bg-slate-50 border-y border-slate-200" id="rules-uniform">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 space-y-16">
        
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

        {/* Rules & Parent Recommendations Grid */}
        <div className="grid md:grid-cols-2 gap-8">
          
          <div className="bg-white border border-slate-200 p-6 sm:p-8 rounded-2xl shadow-xs space-y-4">
            <div className="flex items-center gap-2 text-sky-900 border-b border-slate-100 pb-3">
              <ShieldAlert className="w-5 h-5 text-amber-600" />
              <h3 className="text-xl font-bold font-serif text-slate-900">
                Code of Discipline for Students
              </h3>
            </div>
            <ul className="space-y-3 text-xs text-slate-700">
              {disciplineRules.map((rule, idx) => (
                <li key={idx} className="flex items-start gap-2.5">
                  <CheckCircle2 className="w-4 h-4 text-emerald-600 flex-shrink-0 mt-0.5" />
                  <span className="leading-relaxed">{rule}</span>
                </li>
              ))}
            </ul>
          </div>

          <div className="bg-white border border-slate-200 p-6 sm:p-8 rounded-2xl shadow-xs space-y-4">
            <div className="flex items-center gap-2 text-sky-900 border-b border-slate-100 pb-3">
              <UserCheck className="w-5 h-5 text-amber-600" />
              <h3 className="text-xl font-bold font-serif text-slate-900">
                Recommendations to Parents & Guardians
              </h3>
            </div>
            <ul className="space-y-3 text-xs text-slate-700">
              {parentGuidelines.map((guide, idx) => (
                <li key={idx} className="flex items-start gap-2.5">
                  <CheckCircle2 className="w-4 h-4 text-emerald-600 flex-shrink-0 mt-0.5" />
                  <span className="leading-relaxed">{guide}</span>
                </li>
              ))}
            </ul>
          </div>

        </div>

        {/* Detailed Uniform Matrix */}
        <div className="bg-white border border-slate-200 rounded-2xl p-6 sm:p-8 shadow-sm space-y-6">
          <div className="flex flex-col sm:flex-row justify-between items-start sm:items-center gap-4 border-b border-slate-100 pb-4">
            <div>
              <div className="flex items-center gap-2">
                <Shirt className="w-5 h-5 text-sky-800" />
                <h3 className="text-xl font-bold font-serif text-slate-900">
                  Prescribed School Uniform Specifications
                </h3>
              </div>
              <p className="text-xs text-slate-600 mt-1">
                Class-wise dress code guidelines for Summer, Winter, and House P.T. Days.
              </p>
            </div>

            <div className="flex items-center gap-2">
              {(['All', 'Summer', 'Winter', 'P.T. / House'] as const).map((s) => (
                <button
                  key={s}
                  onClick={() => setSeasonFilter(s)}
                  className={`px-3 py-1.5 rounded-lg text-xs font-bold transition ${
                    seasonFilter === s
                      ? 'bg-sky-900 text-white'
                      : 'bg-slate-100 text-slate-700 hover:bg-slate-200'
                  }`}
                >
                  {s}
                </button>
              ))}
            </div>
          </div>

          <div className="grid md:grid-cols-2 gap-4">
            {filteredUniforms.map((u, idx) => (
              <div key={idx} className="bg-slate-50 border border-slate-200 p-4 rounded-xl space-y-2">
                <div className="flex items-center justify-between border-b border-slate-200 pb-2">
                  <span className="font-bold text-slate-900 text-xs font-serif">{u.classCategory}</span>
                  <div className="flex items-center gap-2">
                    <span className="text-[10px] font-bold text-sky-900 bg-sky-100 px-2 py-0.5 rounded">
                      {u.season}
                    </span>
                    <span className="text-[10px] font-semibold text-slate-600 bg-slate-200 px-2 py-0.5 rounded">
                      {u.gender}
                    </span>
                  </div>
                </div>
                <p className="text-xs text-slate-700 leading-relaxed">
                  {u.description}
                </p>
              </div>
            ))}
          </div>
        </div>

      </div>
    </section>
  );
};
