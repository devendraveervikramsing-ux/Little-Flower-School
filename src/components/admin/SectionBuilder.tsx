import React, { useState } from 'react';
import { 
  ListOrdered, 
  Eye, 
  EyeOff, 
  ArrowUp, 
  ArrowDown, 
  Save, 
  Edit3, 
  Plus, 
  Trash2, 
  CheckCircle, 
  Sparkles,
  LayoutTemplate
} from 'lucide-react';
import { SectionContent } from '../../types';

interface SectionBuilderProps {
  sectionsData: Record<string, SectionContent>;
  onSaveSections: (updatedSections: Record<string, SectionContent>) => Promise<void>;
}

export const SectionBuilder: React.FC<SectionBuilderProps> = ({
  sectionsData,
  onSaveSections
}) => {
  const [draftSections, setDraftSections] = useState<Record<string, SectionContent>>(sectionsData);
  const [statusMsg, setStatusMsg] = useState('');

  const [order, setOrder] = useState<string[]>([
    'hero',
    'notice',
    'quick_access',
    'about',
    'history',
    'management',
    'academics',
    'facilities',
    'library',
    'student_life',
    'events',
    'gallery',
    'videos',
    'admissions',
    'rules',
    'staff',
    'contact',
    'footer'
  ]);

  const sectionNames: Record<string, string> = {
    hero: 'Hero Banner & Video',
    notice: 'Notice Announcement Marquee',
    quick_access: 'Quick Access Links',
    about: 'About School Overview',
    history: 'History & Heritage',
    management: 'Management & Principal Message',
    academics: 'Academics & CISCE Curriculum',
    facilities: 'Campus Infrastructure Facilities',
    library: 'Library & Resource Center',
    student_life: 'Student Life & Houses',
    events: 'School Events & Calendar',
    gallery: 'Photo Gallery',
    videos: 'Video Gallery',
    admissions: 'Admissions & Fee Structure',
    rules: 'School Rules & Uniform Policy',
    staff: 'Teaching & Administrative Staff',
    contact: 'Contact & Location Map',
    footer: 'Footer & Copyright'
  };

  const moveSection = (index: number, direction: 'up' | 'down') => {
    const newOrder = [...order];
    const targetIdx = direction === 'up' ? index - 1 : index + 1;
    if (targetIdx < 0 || targetIdx >= newOrder.length) return;
    const temp = newOrder[index];
    newOrder[index] = newOrder[targetIdx];
    newOrder[targetIdx] = temp;
    setOrder(newOrder);
  };

  const toggleVisibility = (key: string) => {
    setDraftSections(prev => ({
      ...prev,
      [key]: {
        ...(prev[key] || { id: key }),
        isHidden: !prev[key]?.isHidden
      }
    }));
  };

  const handleSave = async () => {
    try {
      await onSaveSections(draftSections);
      setStatusMsg('Section ordering and visibility saved successfully!');
      setTimeout(() => setStatusMsg(''), 4000);
    } catch (err) {
      setStatusMsg('Failed to save section changes.');
    }
  };

  return (
    <div className="bg-slate-900 border border-slate-800 rounded-2xl p-6 space-y-6">
      <div className="flex flex-wrap justify-between items-center gap-4 pb-4 border-b border-slate-800">
        <div>
          <h2 className="text-xl font-bold text-slate-100 flex items-center gap-2">
            <LayoutTemplate className="w-6 h-6 text-amber-400" />
            <span>Drag & Reorder Website Sections</span>
          </h2>
          <p className="text-xs text-slate-400 mt-0.5">
            Reorder website sections up/down or hide specific sections from public view
          </p>
        </div>

        <button
          onClick={handleSave}
          className="bg-amber-500 hover:bg-amber-400 text-slate-950 font-bold text-xs px-5 py-2.5 rounded-xl transition shadow-lg flex items-center gap-2 active:scale-95"
        >
          <Save className="w-4 h-4" /> Save Section Order
        </button>
      </div>

      {statusMsg && (
        <div className="p-3 bg-emerald-950/80 border border-emerald-800 text-emerald-400 text-xs rounded-xl flex items-center gap-2 font-medium">
          <CheckCircle className="w-4 h-4" /> {statusMsg}
        </div>
      )}

      <div className="space-y-3">
        {order.map((key, idx) => {
          const section = draftSections[key] || { id: key };
          const isHidden = section.isHidden;

          return (
            <div
              key={key}
              className={`flex items-center justify-between p-4 bg-slate-950 border rounded-xl transition ${
                isHidden ? 'border-rose-950/60 opacity-60' : 'border-slate-800 hover:border-slate-700'
              }`}
            >
              <div className="flex items-center gap-3">
                <span className="w-7 h-7 rounded-lg bg-slate-900 border border-slate-800 font-mono text-xs font-bold text-amber-400 flex items-center justify-center">
                  {idx + 1}
                </span>

                <div>
                  <h3 className="text-sm font-bold text-slate-200">
                    {sectionNames[key] || key}
                  </h3>
                  <p className="text-[11px] text-slate-500 font-mono">ID: {key}</p>
                </div>
              </div>

              <div className="flex items-center gap-2">
                <button
                  type="button"
                  onClick={() => toggleVisibility(key)}
                  className={`px-3 py-1.5 rounded-lg text-xs font-semibold transition flex items-center gap-1.5 ${
                    isHidden
                      ? 'bg-rose-950/80 text-rose-300 border border-rose-800/80'
                      : 'bg-emerald-950/80 text-emerald-300 border border-emerald-800/80'
                  }`}
                >
                  {isHidden ? <EyeOff className="w-3.5 h-3.5" /> : <Eye className="w-3.5 h-3.5" />}
                  <span>{isHidden ? 'Hidden' : 'Visible'}</span>
                </button>

                <button
                  type="button"
                  onClick={() => moveSection(idx, 'up')}
                  disabled={idx === 0}
                  className="p-2 bg-slate-900 hover:bg-slate-800 text-slate-300 rounded-lg border border-slate-800 disabled:opacity-30"
                  title="Move Up"
                >
                  <ArrowUp className="w-4 h-4" />
                </button>

                <button
                  type="button"
                  onClick={() => moveSection(idx, 'down')}
                  disabled={idx === order.length - 1}
                  className="p-2 bg-slate-900 hover:bg-slate-800 text-slate-300 rounded-lg border border-slate-800 disabled:opacity-30"
                  title="Move Down"
                >
                  <ArrowDown className="w-4 h-4" />
                </button>
              </div>
            </div>
          );
        })}
      </div>
    </div>
  );
};
