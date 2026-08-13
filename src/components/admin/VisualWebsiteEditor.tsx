import React, { useState } from 'react';
import { 
  Monitor, 
  Tablet, 
  Smartphone, 
  Eye, 
  Save, 
  Globe, 
  Type, 
  Image as ImageIcon, 
  Video, 
  Link as LinkIcon, 
  ArrowUp, 
  ArrowDown, 
  EyeOff, 
  Layout, 
  Sparkles, 
  Palette, 
  X,
  CheckCircle,
  RotateCcw
} from 'lucide-react';

import { SectionContent, MediaItem, SiteSettings } from '../../types';
import { MediaUploaderControl } from './MediaUploaderControl';

interface VisualWebsiteEditorProps {
  sectionsData: Record<string, SectionContent>;
  siteSettings: SiteSettings;
  mediaItems: MediaItem[];
  onSaveSections: (updatedSections: Record<string, SectionContent>) => Promise<void>;
  onSaveSettings: (updatedSettings: SiteSettings) => Promise<void>;
  onOpenMediaLibrary?: () => void;
}

export const VisualWebsiteEditor: React.FC<VisualWebsiteEditorProps> = ({
  sectionsData,
  siteSettings,
  mediaItems,
  onSaveSections,
  onSaveSettings,
  onOpenMediaLibrary
}) => {
  const [deviceMode, setDeviceMode] = useState<'desktop' | 'tablet' | 'mobile'>('desktop');
  const [draftSections, setDraftSections] = useState<Record<string, SectionContent>>(sectionsData);
  const [draftSettings, setDraftSettings] = useState<SiteSettings>(siteSettings);
  const [selectedSectionKey, setSelectedSectionKey] = useState<string | null>('hero');
  const [saveStatus, setSaveStatus] = useState<'idle' | 'saving' | 'saved' | 'error'>('idle');
  const [saveMessage, setSaveMessage] = useState('');

  // Default section order definition
  const [sectionOrder, setSectionOrder] = useState<string[]>([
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

  const sectionLabels: Record<string, string> = {
    hero: 'Hero Banner & Video',
    notice: 'Notice Announcement Marquee',
    quick_access: 'Quick Access Links',
    about: 'About School Overview',
    history: 'History & Heritage',
    management: 'Management & Principal Message',
    academics: 'Academics & CISCE Curriculum',
    facilities: 'Campus Infrastructure Facilities',
    library: 'Library & Learning Center',
    student_life: 'Student Life & Houses',
    events: 'Events & Functions',
    gallery: 'Photo Gallery',
    videos: 'Video Gallery',
    admissions: 'Admissions & Fee Rules',
    rules: 'School Rules & Uniform',
    staff: 'Teaching & Administrative Staff',
    contact: 'Contact & Location Map',
    footer: 'Footer & Copyright'
  };

  const selectedSection = draftSections[selectedSectionKey || 'hero'] || { id: selectedSectionKey || 'hero' };

  const updateSelectedSection = (updates: Partial<SectionContent>) => {
    if (!selectedSectionKey) return;
    setDraftSections(prev => ({
      ...prev,
      [selectedSectionKey]: {
        ...(prev[selectedSectionKey] || { id: selectedSectionKey }),
        ...updates
      }
    }));
  };

  const moveSection = (index: number, direction: 'up' | 'down') => {
    const newOrder = [...sectionOrder];
    const targetIndex = direction === 'up' ? index - 1 : index + 1;
    if (targetIndex < 0 || targetIndex >= newOrder.length) return;
    const temp = newOrder[index];
    newOrder[index] = newOrder[targetIndex];
    newOrder[targetIndex] = temp;
    setSectionOrder(newOrder);
  };

  const toggleSectionVisibility = (key: string) => {
    setDraftSections(prev => ({
      ...prev,
      [key]: {
        ...(prev[key] || { id: key }),
        isHidden: !prev[key]?.isHidden
      }
    }));
  };

  const handlePublishAll = async () => {
    setSaveStatus('saving');
    try {
      await onSaveSections(draftSections);
      await onSaveSettings(draftSettings);
      setSaveStatus('saved');
      setSaveMessage('All website edits and section updates published live!');
      setTimeout(() => {
        setSaveStatus('idle');
        setSaveMessage('');
      }, 4000);
    } catch (err: any) {
      setSaveStatus('error');
      setSaveMessage('Failed to publish changes to Firestore database.');
    }
  };

  // Device canvas width styling
  const canvasWidthClass = {
    desktop: 'w-full max-w-6xl',
    tablet: 'w-[768px]',
    mobile: 'w-[375px]'
  }[deviceMode];

  return (
    <div className="bg-slate-950 border border-slate-800 rounded-2xl overflow-hidden shadow-2xl flex flex-col h-[calc(100vh-120px)]">
      {/* Top Controls Toolbar */}
      <div className="bg-slate-900 border-b border-slate-800 px-6 py-3 flex flex-wrap items-center justify-between gap-4">
        <div className="flex items-center gap-3">
          <div className="flex items-center gap-2 bg-amber-500/10 text-amber-400 border border-amber-500/30 px-3 py-1.5 rounded-xl font-bold text-xs">
            <Sparkles className="w-4 h-4 text-amber-400 animate-pulse" />
            <span>Visual Canvas Builder</span>
          </div>

          {/* Device Screen Switcher */}
          <div className="flex items-center bg-slate-950 p-1 rounded-xl border border-slate-800">
            <button
              onClick={() => setDeviceMode('desktop')}
              className={`px-3 py-1.5 rounded-lg text-xs font-semibold transition flex items-center gap-1.5 ${
                deviceMode === 'desktop' ? 'bg-amber-500 text-slate-950 font-bold' : 'text-slate-400 hover:text-slate-200'
              }`}
              title="Desktop View"
            >
              <Monitor className="w-3.5 h-3.5" /> Desktop
            </button>
            <button
              onClick={() => setDeviceMode('tablet')}
              className={`px-3 py-1.5 rounded-lg text-xs font-semibold transition flex items-center gap-1.5 ${
                deviceMode === 'tablet' ? 'bg-amber-500 text-slate-950 font-bold' : 'text-slate-400 hover:text-slate-200'
              }`}
              title="Tablet View (768px)"
            >
              <Tablet className="w-3.5 h-3.5" /> Tablet
            </button>
            <button
              onClick={() => setDeviceMode('mobile')}
              className={`px-3 py-1.5 rounded-lg text-xs font-semibold transition flex items-center gap-1.5 ${
                deviceMode === 'mobile' ? 'bg-amber-500 text-slate-950 font-bold' : 'text-slate-400 hover:text-slate-200'
              }`}
              title="Mobile View (375px)"
            >
              <Smartphone className="w-3.5 h-3.5" /> Mobile
            </button>
          </div>
        </div>

        <div className="flex items-center gap-3">
          {saveMessage && (
            <span className={`text-xs font-semibold flex items-center gap-1 px-3 py-1.5 rounded-xl ${
              saveStatus === 'saved' ? 'bg-emerald-950/80 text-emerald-400 border border-emerald-800' : 'bg-rose-950/80 text-rose-400 border border-rose-800'
            }`}>
              <CheckCircle className="w-3.5 h-3.5" /> {saveMessage}
            </span>
          )}

          <button
            onClick={handlePublishAll}
            disabled={saveStatus === 'saving'}
            className="bg-gradient-to-r from-amber-500 to-amber-400 hover:from-amber-400 hover:to-amber-300 text-slate-950 font-extrabold text-xs px-5 py-2.5 rounded-xl transition shadow-lg active:scale-95 flex items-center gap-2"
          >
            <Globe className="w-4 h-4" />
            <span>{saveStatus === 'saving' ? 'Publishing...' : 'Publish All Changes Live'}</span>
          </button>
        </div>
      </div>

      {/* Main Builder Split Workspace */}
      <div className="flex-1 flex overflow-hidden">
        {/* Left Side: Section Navigator & Order */}
        <div className="w-64 bg-slate-900 border-r border-slate-800 p-4 space-y-3 overflow-y-auto">
          <h3 className="text-xs font-extrabold text-slate-300 uppercase tracking-wider flex items-center gap-1.5">
            <Layout className="w-4 h-4 text-amber-400" />
            <span>Website Sections</span>
          </h3>

          <div className="space-y-1.5">
            {sectionOrder.map((key, idx) => {
              const isSelected = selectedSectionKey === key;
              const isHidden = draftSections[key]?.isHidden;

              return (
                <div
                  key={key}
                  onClick={() => setSelectedSectionKey(key)}
                  className={`group flex items-center justify-between p-2.5 rounded-xl border text-xs cursor-pointer transition ${
                    isSelected
                      ? 'bg-amber-500/10 border-amber-500/60 text-amber-300 font-bold'
                      : 'bg-slate-950/60 border-slate-800/80 text-slate-400 hover:text-slate-200 hover:border-slate-700'
                  } ${isHidden ? 'opacity-50' : ''}`}
                >
                  <span className="truncate pr-1">{sectionLabels[key] || key}</span>

                  <div className="flex items-center gap-1 opacity-80 group-hover:opacity-100">
                    <button
                      type="button"
                      onClick={(e) => {
                        e.stopPropagation();
                        toggleSectionVisibility(key);
                      }}
                      className="p-1 hover:bg-slate-800 rounded text-slate-400 hover:text-amber-400"
                      title={isHidden ? 'Show Section' : 'Hide Section'}
                    >
                      <EyeOff className={`w-3.5 h-3.5 ${isHidden ? 'text-rose-400' : 'text-slate-500'}`} />
                    </button>
                    <button
                      type="button"
                      onClick={(e) => {
                        e.stopPropagation();
                        moveSection(idx, 'up');
                      }}
                      disabled={idx === 0}
                      className="p-1 hover:bg-slate-800 rounded text-slate-400 disabled:opacity-30"
                      title="Move Up"
                    >
                      <ArrowUp className="w-3.5 h-3.5" />
                    </button>
                    <button
                      type="button"
                      onClick={(e) => {
                        e.stopPropagation();
                        moveSection(idx, 'down');
                      }}
                      disabled={idx === sectionOrder.length - 1}
                      className="p-1 hover:bg-slate-800 rounded text-slate-400 disabled:opacity-30"
                      title="Move Down"
                    >
                      <ArrowDown className="w-3.5 h-3.5" />
                    </button>
                  </div>
                </div>
              );
            })}
          </div>
        </div>

        {/* Center: Live Interactive Canvas */}
        <div className="flex-1 bg-slate-950 p-6 overflow-y-auto flex justify-center items-start">
          <div className={`${canvasWidthClass} bg-white text-slate-900 rounded-xl shadow-2xl transition-all duration-300 overflow-hidden border border-slate-700`}>
            {/* Live Visual Canvas Header */}
            <div className="bg-slate-900 text-slate-200 p-3 text-xs flex justify-between items-center border-b border-slate-800">
              <span className="font-bold flex items-center gap-1.5 text-amber-400">
                <Eye className="w-4 h-4" /> Editing Live Canvas: {sectionLabels[selectedSectionKey || 'hero']}
              </span>
              <span className="text-[10px] bg-slate-800 text-slate-400 font-mono px-2 py-0.5 rounded">
                Click any element to edit
              </span>
            </div>

            {/* Editable Canvas Rendering Block */}
            <div className="p-6 space-y-6">
              {/* Section Preview Card */}
              <div className="border-2 border-dashed border-sky-400/80 rounded-2xl p-6 bg-slate-50 space-y-4 relative group">
                <div className="flex justify-between items-start">
                  <span className="bg-sky-600 text-white text-[10px] font-extrabold px-2.5 py-1 rounded-full uppercase tracking-wider">
                    {selectedSectionKey} section
                  </span>
                </div>

                {/* Editable Heading */}
                <div className="space-y-1">
                  <label className="text-[10px] font-bold text-slate-500 uppercase tracking-wider block">Heading</label>
                  <input
                    type="text"
                    value={selectedSection.heading || ''}
                    onChange={(e) => updateSelectedSection({ heading: e.target.value })}
                    placeholder="Enter Section Heading..."
                    className="w-full text-2xl font-extrabold text-slate-900 bg-transparent border-b-2 border-slate-300 focus:border-amber-500 focus:outline-none py-1"
                  />
                </div>

                {/* Editable Subheading */}
                <div className="space-y-1">
                  <label className="text-[10px] font-bold text-slate-500 uppercase tracking-wider block">Subheading / Badge</label>
                  <input
                    type="text"
                    value={selectedSection.subheading || ''}
                    onChange={(e) => updateSelectedSection({ subheading: e.target.value })}
                    placeholder="Enter Subheading..."
                    className="w-full text-sm font-semibold text-sky-800 bg-transparent border-b border-slate-300 focus:border-amber-500 focus:outline-none py-1"
                  />
                </div>

                {/* Editable Content Paragraph */}
                <div className="space-y-1">
                  <label className="text-[10px] font-bold text-slate-500 uppercase tracking-wider block">Content Body Text</label>
                  <textarea
                    rows={4}
                    value={selectedSection.content || ''}
                    onChange={(e) => updateSelectedSection({ content: e.target.value })}
                    placeholder="Enter main text paragraph content..."
                    className="w-full text-sm text-slate-700 bg-white border border-slate-300 rounded-xl p-3 focus:ring-2 focus:ring-amber-500 focus:outline-none"
                  />
                </div>

                {/* Buttons Config */}
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-3 pt-2">
                  <div className="bg-white p-3 rounded-xl border border-slate-200 space-y-2">
                    <span className="text-xs font-bold text-slate-700 block">Primary Button</span>
                    <input
                      type="text"
                      value={selectedSection.btn1Text || ''}
                      onChange={(e) => updateSelectedSection({ btn1Text: e.target.value })}
                      placeholder="Button Text"
                      className="w-full text-xs border border-slate-300 rounded px-2 py-1 text-slate-900"
                    />
                    <input
                      type="text"
                      value={selectedSection.btn1Url || ''}
                      onChange={(e) => updateSelectedSection({ btn1Url: e.target.value })}
                      placeholder="Button Link URL"
                      className="w-full text-xs border border-slate-300 rounded px-2 py-1 text-slate-900 font-mono"
                    />
                  </div>

                  <div className="bg-white p-3 rounded-xl border border-slate-200 space-y-2">
                    <span className="text-xs font-bold text-slate-700 block">Secondary Button</span>
                    <input
                      type="text"
                      value={selectedSection.btn2Text || ''}
                      onChange={(e) => updateSelectedSection({ btn2Text: e.target.value })}
                      placeholder="Button Text"
                      className="w-full text-xs border border-slate-300 rounded px-2 py-1 text-slate-900"
                    />
                    <input
                      type="text"
                      value={selectedSection.btn2Url || ''}
                      onChange={(e) => updateSelectedSection({ btn2Url: e.target.value })}
                      placeholder="Button Link URL"
                      className="w-full text-xs border border-slate-300 rounded px-2 py-1 text-slate-900 font-mono"
                    />
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>

        {/* Right Side: Media & Style Inspector */}
        <div className="w-80 bg-slate-900 border-l border-slate-800 p-4 space-y-4 overflow-y-auto">
          <h3 className="text-xs font-extrabold text-slate-300 uppercase tracking-wider flex items-center gap-1.5 pb-2 border-b border-slate-800">
            <Palette className="w-4 h-4 text-amber-400" />
            <span>Inspector & Media Controls</span>
          </h3>

          {/* Section Main Image / Video Uploader */}
          <MediaUploaderControl
            label="Section Main Image / Banner"
            currentUrl={selectedSection.mainImage}
            onUrlChange={(url) => updateSelectedSection({ mainImage: url })}
            mediaType="image"
            folder={`website/sections/${selectedSectionKey}`}
            onSelectFromLibrary={onOpenMediaLibrary}
          />

          {/* Section Background Image / Video Uploader */}
          <MediaUploaderControl
            label="Section Background Image"
            currentUrl={selectedSection.bgImage}
            onUrlChange={(url) => updateSelectedSection({ bgImage: url })}
            mediaType="image"
            folder={`website/backgrounds/${selectedSectionKey}`}
            showOverlaySlider={true}
            overlayOpacity={selectedSection.bgOverlay ?? 0.5}
            onOverlayChange={(opacity) => updateSelectedSection({ bgOverlay: opacity })}
            onSelectFromLibrary={onOpenMediaLibrary}
          />

          {/* Background Video URL */}
          <MediaUploaderControl
            label="Section Background Video (MP4 / YouTube)"
            currentUrl={selectedSection.bgVideoUrl}
            onUrlChange={(url) => updateSelectedSection({ bgVideoUrl: url })}
            mediaType="video"
            folder={`website/videos/${selectedSectionKey}`}
            onSelectFromLibrary={onOpenMediaLibrary}
          />

          {/* Section Typography & Alignment */}
          <div className="bg-slate-950 p-4 rounded-xl border border-slate-800 space-y-3">
            <h4 className="text-xs font-bold text-slate-200">Typography & Spacing</h4>

            <div className="space-y-2">
              <label className="text-[11px] text-slate-400 block font-semibold">Alignment</label>
              <div className="grid grid-cols-3 gap-1">
                {(['left', 'center', 'right'] as const).map(align => (
                  <button
                    key={align}
                    type="button"
                    onClick={() => updateSelectedSection({ alignment: align })}
                    className={`py-1 rounded text-xs capitalize font-bold ${
                      selectedSection.alignment === align ? 'bg-amber-500 text-slate-950' : 'bg-slate-900 text-slate-400'
                    }`}
                  >
                    {align}
                  </button>
                ))}
              </div>
            </div>

            <div className="space-y-2">
              <label className="text-[11px] text-slate-400 block font-semibold">Vertical Padding</label>
              <select
                value={selectedSection.paddingY || 'py-12'}
                onChange={(e) => updateSelectedSection({ paddingY: e.target.value as any })}
                className="w-full bg-slate-900 border border-slate-800 rounded-lg p-2 text-xs text-slate-200"
              >
                <option value="py-4">Compact (py-4)</option>
                <option value="py-8">Standard (py-8)</option>
                <option value="py-12">Medium (py-12)</option>
                <option value="py-16">Spacious (py-16)</option>
                <option value="py-24">Extra Large (py-24)</option>
              </select>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};
