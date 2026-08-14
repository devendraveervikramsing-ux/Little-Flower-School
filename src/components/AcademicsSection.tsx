import React, { useState } from 'react';
import { 
  BookOpen, 
  GraduationCap, 
  Award, 
  CheckCircle2, 
  Layers, 
  FlaskConical, 
  Calculator, 
  Globe2, 
  FileCheck2 
} from 'lucide-react';
import { SectionContent } from '../types';

interface AcademicsSectionProps {
  content?: SectionContent;
}

export const AcademicsSection: React.FC<AcademicsSectionProps> = ({ content }) => {
  const [activeWing, setActiveWing] = useState<'kindergarten' | 'primary' | 'middle' | 'secondary' | 'senior'>('kindergarten');

  const heading = content?.heading || "Curriculum & Academic Structure";
  const subheading = content?.subheading || "Academic Excellence";
  const bodyDesc = content?.content || "Affiliated to the Council for the Indian School Certificate Examinations (CISCE), New Delhi (ICSE / ISC).";

  const wings = [
    {
      id: 'kindergarten',
      title: 'Kindergarten (LKG & UKG)',
      badge: 'Foundation Years',
      desc: 'Play-way, child-centric learning environment nurturing cognitive, motor, and linguistic skills with gentle care.',
      subjects: ['English Phonics & Rhymes', 'Number Work & Basic Math', 'Environmental Awareness', 'Art & Craft', 'Value Education', 'Storytelling & Music']
    },
    {
      id: 'primary',
      title: 'Primary Wing (Class I - V)',
      badge: 'Core Literacy & Numeracy',
      desc: 'Building strong conceptual foundations in languages, mathematics, science, social studies, and ethical values.',
      subjects: ['English Language & Literature', 'Hindi', 'Mathematics', 'Environmental Studies (EVS)', 'Computer Science', 'General Knowledge & SUPW']
    },
    {
      id: 'middle',
      title: 'Middle Wing (Class VI - VIII)',
      badge: 'Analytical Discovery',
      desc: 'Transitioning to specialized disciplines in Physics, Chemistry, Biology, History, Geography, and languages.',
      subjects: ['English I & II', 'Hindi', 'Sanskrit (3rd Lang.)', 'Mathematics', 'Physics, Chemistry & Biology', 'History & Civics, Geography', 'Computer Applications']
    },
    {
      id: 'secondary',
      title: 'Secondary Wing (Class IX - X)',
      badge: 'CISCE ICSE Board',
      desc: 'Rigorous preparation for the ICSE Board Examination prescribed by CISCE, New Delhi, focusing on conceptual mastery and lab practicals.',
      subjects: ['English Language & Literature', 'Second Language (Hindi)', 'History, Civics & Geography', 'Mathematics', 'Physics, Chemistry & Biology', 'Computer Applications / Economic Applications', 'SUPW & Community Service']
    },
    {
      id: 'senior',
      title: 'Senior Secondary (Class XI - XII)',
      badge: 'CISCE ISC Board',
      desc: 'Specialized Science and Commerce streams tailored for competitive exams (JEE, NEET, CUET) and university higher education.',
      subjects: [
        'Science Stream: Physics, Chemistry, Mathematics / Biology, English, Computer Science',
        'Commerce Stream: Accounts, Economics, Business Studies, Mathematics / English, Physical Education'
      ]
    }
  ];

  const currentWingData = wings.find(w => w.id === activeWing)!;

  return (
    <section className="py-16 bg-slate-50 border-y border-slate-200" id="academics">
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

        {/* Board Affiliation Highlight Banner */}
        <div className="bg-white border border-slate-200 rounded-2xl p-6 shadow-sm flex flex-col md:flex-row items-center justify-between gap-6">
          <div className="flex items-center gap-4">
            <div className="w-14 h-14 rounded-2xl bg-sky-900 text-amber-400 flex items-center justify-center font-bold flex-shrink-0 shadow-md">
              <Award className="w-7 h-7" />
            </div>
            <div>
              <span className="text-xs font-bold text-amber-700 bg-amber-50 px-2.5 py-0.5 rounded border border-amber-200">
                Council Code: CISCE New Delhi
              </span>
              <h3 className="text-lg font-bold font-serif text-slate-900 mt-1">
                ICSE (Class X) & ISC (Class XII Science & Commerce)
              </h3>
              <p className="text-xs text-slate-600">
                Comprehensive curriculum emphasizing English medium instruction, practical laboratory assessments, and continuous internal evaluation.
              </p>
            </div>
          </div>

          <div className="flex items-center gap-3 text-xs font-bold text-sky-900">
            <span className="bg-sky-50 px-3 py-2 rounded-lg border border-sky-100">100% Board Pass Result</span>
            <span className="bg-sky-50 px-3 py-2 rounded-lg border border-sky-100">National Standard</span>
          </div>
        </div>

        {/* Wing Navigation Tabs */}
        <div className="flex flex-wrap items-center justify-center gap-2">
          {wings.map((w) => {
            const isActive = activeWing === w.id;
            return (
              <button
                key={w.id}
                onClick={() => setActiveWing(w.id as any)}
                className={`px-4 py-2.5 rounded-xl text-xs font-bold transition-all shadow-2xs ${
                  isActive
                    ? 'bg-sky-900 text-white border-sky-950 shadow-md'
                    : 'bg-white text-slate-700 border border-slate-200 hover:bg-slate-100'
                }`}
              >
                {w.title}
              </button>
            );
          })}
        </div>

        {/* Active Wing Card Detail */}
        <div className="bg-white border border-slate-200 rounded-2xl p-6 sm:p-8 shadow-sm space-y-6">
          <div className="flex flex-col sm:flex-row justify-between items-start sm:items-center gap-4 border-b border-slate-100 pb-4">
            <div>
              <span className="text-xs font-bold text-sky-800 uppercase tracking-wider bg-sky-50 px-2.5 py-1 rounded border border-sky-100">
                {currentWingData.badge}
              </span>
              <h3 className="text-2xl font-bold font-serif text-slate-900 mt-2">
                {currentWingData.title}
              </h3>
            </div>
            <p className="text-xs text-slate-500 font-medium">
              Medium of Instruction: English
            </p>
          </div>

          <p className="text-sm text-slate-700 leading-relaxed max-w-3xl">
            {currentWingData.desc}
          </p>

          <div className="space-y-3">
            <h4 className="font-bold text-slate-900 text-sm flex items-center gap-2">
              <BookOpen className="w-4 h-4 text-sky-800" />
              Prescribed Subject Disciplines & Curriculum:
            </h4>

            <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-3">
              {currentWingData.subjects.map((sub, idx) => (
                <div key={idx} className="bg-slate-50 border border-slate-200/80 p-3.5 rounded-xl flex items-center gap-3">
                  <CheckCircle2 className="w-4 h-4 text-emerald-600 flex-shrink-0" />
                  <span className="text-xs font-semibold text-slate-800">{sub}</span>
                </div>
              ))}
            </div>
          </div>

          <div className="pt-4 border-t border-slate-100 grid sm:grid-cols-3 gap-4 text-xs text-slate-600">
            <div className="flex items-center gap-2">
              <FileCheck2 className="w-4 h-4 text-sky-700" />
              <span>Continuous Assessment & Unit Tests</span>
            </div>
            <div className="flex items-center gap-2">
              <FlaskConical className="w-4 h-4 text-sky-700" />
              <span>Mandatory Practical Assessments</span>
            </div>
            <div className="flex items-center gap-2">
              <Award className="w-4 h-4 text-sky-700" />
              <span>SUPW & Socially Useful Service</span>
            </div>
          </div>
        </div>

      </div>
    </section>
  );
};
