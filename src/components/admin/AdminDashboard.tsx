import React, { useState, useEffect } from 'react';
import { 
  LayoutDashboard, 
  Home,
  Info,
  Clock,
  Building2,
  BookOpen,
  Trees,
  Cpu,
  BookMarked,
  Sparkles,
  Calendar,
  Image as ImageIcon,
  Video,
  GraduationCap,
  CheckSquare,
  ListOrdered,
  FileText,
  Shirt,
  CreditCard,
  Users,
  Trophy,
  Bell,
  PhoneCall,
  LayoutTemplate,
  Search,
  Settings,
  LogOut,
  Plus,
  Trash2,
  Edit3,
  CheckCircle2,
  ArrowLeft,
  ShieldCheck,
  Save,
  Lock,
  UserCheck,
  AlertCircle,
  Eye,
  ChevronRight,
  ShieldAlert
} from 'lucide-react';

import { 
  Notice, 
  SchoolEvent, 
  GalleryImage, 
  VideoItem, 
  StaffMember, 
  Facility,
  Inquiry, 
  SiteSettings,
  SectionContent,
  AdminUser,
  MediaItem
} from '../../types';
import { OFFICIAL_LOGO_URL } from '../../data/schoolData';
import { ImageUploaderControl } from './ImageUploaderControl';
import { MediaUploaderControl } from './MediaUploaderControl';
import { MediaLibrary } from './MediaLibrary';
import { VisualWebsiteEditor } from './VisualWebsiteEditor';
import { SectionBuilder } from './SectionBuilder';
import { 
  auth, 
  reauthenticateWithCredential, 
  EmailAuthProvider, 
  updateEmail, 
  updatePassword,
  saveDocument,
  removeDocument,
  fetchCollection,
  fetchDocument
} from '../../lib/firebase';

interface AdminDashboardProps {
  adminEmail: string;
  notices: Notice[];
  events: SchoolEvent[];
  gallery: GalleryImage[];
  videos: VideoItem[];
  staff: StaffMember[];
  facilities: Facility[];
  inquiries: Inquiry[];
  siteSettings: SiteSettings;
  sectionsData: Record<string, SectionContent>;
  mediaItems?: MediaItem[];
  onRefreshMedia?: () => void;
  onSaveSection: (sectionId: string, data: SectionContent) => Promise<void>;
  onSaveAllSections?: (sections: Record<string, SectionContent>) => Promise<void>;
  onAddNotice: (notice: Partial<Notice>) => void;
  onDeleteNotice: (id: string) => void;
  onAddEvent: (evt: Partial<SchoolEvent>) => void;
  onDeleteEvent: (id: string) => void;
  onAddGalleryImage: (img: Partial<GalleryImage>) => void;
  onDeleteGalleryImage: (id: string) => void;
  onAddVideo: (vid: Partial<VideoItem>) => void;
  onDeleteVideo: (id: string) => void;
  onAddStaff: (member: Partial<StaffMember>) => void;
  onDeleteStaff: (id: string) => void;
  onAddFacility: (fac: Partial<Facility>) => void;
  onDeleteFacility: (id: string) => void;
  onUpdateInquiryStatus: (id: string, status: 'New' | 'Contacted' | 'Resolved') => void;
  onUpdateSiteSettings: (settings: Partial<SiteSettings>) => Promise<void>;
  onLogout: () => void;
  onBackToSite: () => void;
}

export const AdminDashboard: React.FC<AdminDashboardProps> = ({
  adminEmail,
  notices,
  events,
  gallery,
  videos,
  staff,
  facilities,
  inquiries,
  siteSettings,
  sectionsData,
  mediaItems = [],
  onRefreshMedia,
  onSaveSection,
  onSaveAllSections,
  onAddNotice,
  onDeleteNotice,
  onAddEvent,
  onDeleteEvent,
  onAddGalleryImage,
  onDeleteGalleryImage,
  onAddVideo,
  onDeleteVideo,
  onAddStaff,
  onDeleteStaff,
  onAddFacility,
  onDeleteFacility,
  onUpdateInquiryStatus,
  onUpdateSiteSettings,
  onLogout,
  onBackToSite
}) => {
  const [activeTab, setActiveTab] = useState<string>('overview');
  const [saveSuccessMsg, setSaveSuccessMsg] = useState<string>('');
  const [saveErrorMsg, setSaveErrorMsg] = useState<string>('');

  // Local draft states for sections being edited
  const [draftSections, setDraftSections] = useState<Record<string, SectionContent>>(sectionsData);
  const [draftSettings, setDraftSettings] = useState<SiteSettings>(siteSettings);

  // Admin user role state
  const [currentRole, setCurrentRole] = useState<'OWNER' | 'ADMIN' | 'EDITOR'>('OWNER');
  const [adminUsers, setAdminUsers] = useState<AdminUser[]>([]);

  // Security Form States (Change Email / Password)
  const [currPasswordForEmail, setCurrPasswordForEmail] = useState('');
  const [newEmail, setNewEmail] = useState('');
  const [confirmNewEmail, setConfirmNewEmail] = useState('');

  const [currPasswordForPass, setCurrPasswordForPass] = useState('');
  const [newPassword, setNewPassword] = useState('');
  const [confirmNewPassword, setConfirmNewPassword] = useState('');

  const [securityStatusMsg, setSecurityStatusMsg] = useState<{ type: 'success' | 'error'; text: string } | null>(null);

  // New Admin Form States (OWNER only)
  const [newAdminEmail, setNewAdminEmail] = useState('');
  const [newAdminName, setNewAdminName] = useState('');
  const [newAdminRole, setNewAdminRole] = useState<'OWNER' | 'ADMIN' | 'EDITOR'>('ADMIN');

  // Upload states for new items
  const [newFacilityImg, setNewFacilityImg] = useState('');
  const [newEventImg, setNewEventImg] = useState('');
  const [newGalleryImg, setNewGalleryImg] = useState('');
  const [newStaffImg, setNewStaffImg] = useState('');

  // Load Admin user profile & admin list
  useEffect(() => {
    setDraftSections(sectionsData);
  }, [sectionsData]);

  useEffect(() => {
    setDraftSettings(siteSettings);
  }, [siteSettings]);

  useEffect(() => {
    const fetchAdminDetails = async () => {
      if (auth.currentUser) {
        const adminDoc = await fetchDocument<AdminUser>('admins', auth.currentUser.uid);
        if (adminDoc) {
          setCurrentRole(adminDoc.role || 'OWNER');
        }
      }
      const allAdmins = await fetchCollection<AdminUser>('admins');
      setAdminUsers(allAdmins);
    };
    fetchAdminDetails();
  }, [adminEmail]);

  // Helper to trigger save feedback
  const triggerSaveNotification = (msg: string = 'Changes saved to Firestore successfully!') => {
    setSaveSuccessMsg(msg);
    setTimeout(() => setSaveSuccessMsg(''), 4000);
  };

  // Generic section updater
  const updateDraftSection = (sectionId: string, updates: Partial<SectionContent>) => {
    setDraftSections(prev => ({
      ...prev,
      [sectionId]: {
        ...(prev[sectionId] || { id: sectionId }),
        ...updates
      }
    }));
  };

  const handleSaveSectionClick = async (sectionId: string) => {
    setSaveErrorMsg('');
    try {
      const dataToSave = draftSections[sectionId] || { id: sectionId };
      await onSaveSection(sectionId, dataToSave);
      triggerSaveNotification(`Section "${sectionId.toUpperCase()}" updated on live website!`);
    } catch (err: any) {
      setSaveErrorMsg(`Failed to save section: ${err.message || 'Firestore write error'}`);
    }
  };

  const handleSaveGlobalSettings = async (e: React.FormEvent) => {
    e.preventDefault();
    setSaveErrorMsg('');
    try {
      await onUpdateSiteSettings(draftSettings);
      triggerSaveNotification('Institutional Site Settings updated on live website!');
    } catch (err: any) {
      setSaveErrorMsg(`Failed to save settings: ${err.message}`);
    }
  };

  // Change Email Action
  const handleChangeEmail = async (e: React.FormEvent) => {
    e.preventDefault();
    setSecurityStatusMsg(null);

    if (!newEmail || newEmail !== confirmNewEmail) {
      setSecurityStatusMsg({ type: 'error', text: 'New Email and Confirmation Email do not match.' });
      return;
    }

    if (!currPasswordForEmail) {
      setSecurityStatusMsg({ type: 'error', text: 'Current password is required to change email.' });
      return;
    }

    try {
      const user = auth.currentUser;
      if (!user || !user.email) {
        throw new Error('No authenticated user session found. Please re-login.');
      }
      const credential = EmailAuthProvider.credential(user.email, currPasswordForEmail);
      await reauthenticateWithCredential(user, credential);
      await updateEmail(user, newEmail.trim());
      await saveDocument('admins', user.uid, { email: newEmail.trim(), updatedAt: new Date().toISOString() });

      setSecurityStatusMsg({ type: 'success', text: `Email updated successfully to ${newEmail}!` });
      setCurrPasswordForEmail('');
      setNewEmail('');
      setConfirmNewEmail('');
    } catch (err: any) {
      console.error('Change email error:', err);
      setSecurityStatusMsg({ type: 'error', text: `Failed to change email: ${err.message || 'Authentication error'}` });
    }
  };

  // Change Password Action
  const handleChangePassword = async (e: React.FormEvent) => {
    e.preventDefault();
    setSecurityStatusMsg(null);

    if (newPassword.length < 8) {
      setSecurityStatusMsg({ type: 'error', text: 'New password must be at least 8 characters long.' });
      return;
    }

    if (newPassword !== confirmNewPassword) {
      setSecurityStatusMsg({ type: 'error', text: 'New Password and Confirm Password do not match.' });
      return;
    }

    if (!currPasswordForPass) {
      setSecurityStatusMsg({ type: 'error', text: 'Current password is required.' });
      return;
    }

    try {
      const user = auth.currentUser;
      if (!user || !user.email) {
        throw new Error('No authenticated user session found. Please re-login.');
      }
      const credential = EmailAuthProvider.credential(user.email, currPasswordForPass);
      await reauthenticateWithCredential(user, credential);
      await updatePassword(user, newPassword);

      setSecurityStatusMsg({ type: 'success', text: 'Password updated successfully in Firebase Auth.' });
      setCurrPasswordForPass('');
      setNewPassword('');
      setConfirmNewPassword('');
    } catch (err: any) {
      console.error('Change password error:', err);
      setSecurityStatusMsg({ type: 'error', text: `Failed to update password: ${err.message || 'Authentication error'}` });
    }
  };

  // Manage Admins (OWNER only)
  const handleAddAdminUser = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!newAdminEmail) return;

    try {
      const newAdminId = `admin_${Date.now()}`;
      const newAdmin: AdminUser = {
        id: newAdminId,
        email: newAdminEmail,
        name: newAdminName || newAdminEmail.split('@')[0],
        role: newAdminRole,
        isDisabled: false,
        createdAt: Date.now()
      };

      await saveDocument('admins', newAdminId, newAdmin);
      setAdminUsers([...adminUsers, newAdmin]);
      setNewAdminEmail('');
      setNewAdminName('');
      triggerSaveNotification(`Administrator ${newAdminEmail} added successfully.`);
    } catch (err: any) {
      setSaveErrorMsg(`Error adding admin: ${err.message}`);
    }
  };

  const handleToggleDisableAdmin = async (id: string, currentStatus: boolean) => {
    try {
      await saveDocument('admins', id, { isDisabled: !currentStatus });
      setAdminUsers(adminUsers.map(u => u.id === id ? { ...u, isDisabled: !currentStatus } : u));
      triggerSaveNotification('Admin status updated.');
    } catch (err: any) {}
  };

  const handleDeleteAdmin = async (id: string) => {
    try {
      await removeDocument('admins', id);
      setAdminUsers(adminUsers.filter(u => u.id !== id));
      triggerSaveNotification('Admin account removed.');
    } catch (err: any) {}
  };

  // Sidebar Menu Config - All Required CMS Sections
  const navCategories = [
    { id: 'overview', label: 'Dashboard Overview', icon: LayoutDashboard },
    { id: 'visual_builder', label: 'Visual Website Builder', icon: Sparkles },
    { id: 'section_builder', label: 'Drag & Reorder Sections', icon: LayoutTemplate },
    { id: 'media_library', label: 'Media Assets Library', icon: ImageIcon, count: mediaItems?.length || 0 },
    { id: 'homepage', label: 'Homepage Hero & Stats', icon: Home },
    { id: 'about', label: 'About & Vision', icon: Info },
    { id: 'history', label: 'History & Timeline', icon: Clock },
    { id: 'management', label: 'Management & Board', icon: Building2 },
    { id: 'academics', label: 'Academics & Streams', icon: BookOpen },
    { id: 'campus', label: 'Campus & Location', icon: Trees },
    { id: 'facilities', label: 'Facilities Manager', icon: Cpu, count: facilities.length },
    { id: 'library', label: 'Library & Digital', icon: BookMarked },
    { id: 'studentLife', label: 'Student Life & Clubs', icon: Sparkles },
    { id: 'events', label: 'Events & Functions', icon: Calendar, count: events.length },
    { id: 'gallery', label: 'Photo Gallery', icon: ImageIcon, count: gallery.length },
    { id: 'videos', label: 'Video Archives', icon: Video, count: videos.length },
    { id: 'admissions', label: 'Admissions Info', icon: GraduationCap },
    { id: 'eligibility', label: 'Eligibility Requirements', icon: CheckSquare },
    { id: 'selectionProcess', label: 'Selection Process', icon: ListOrdered },
    { id: 'rules', label: 'Rules & Regulations', icon: FileText },
    { id: 'uniform', label: 'Uniform Regulations', icon: Shirt },
    { id: 'fees', label: 'Fees & Payment Rules', icon: CreditCard },
    { id: 'staff', label: 'Staff & Faculty', icon: Users, count: staff.length },
    { id: 'achievements', label: 'Achievements & Awards', icon: Trophy },
    { id: 'announcements', label: 'Notice Marquee', icon: Bell, count: notices.length },
    { id: 'contact', label: 'Contact Info & Maps', icon: PhoneCall },
    { id: 'footer', label: 'Footer & Links', icon: LayoutTemplate },
    { id: 'seo', label: 'SEO & Metadata', icon: Search },
    { id: 'settings', label: 'Admin Settings & Security', icon: Settings },
  ];

  return (
    <div className="min-h-screen bg-slate-900 text-slate-100 flex flex-col font-sans selection:bg-amber-400 selection:text-slate-950">
      
      {/* Top CMS Header */}
      <header className="bg-slate-950 border-b border-slate-800 py-3 px-4 sm:px-6 flex items-center justify-between sticky top-0 z-40 shadow-xl">
        <div className="flex items-center gap-3">
          <img 
            src={OFFICIAL_LOGO_URL} 
            alt="Little Flower School Crest" 
            className="w-10 h-10 object-contain rounded-full bg-white p-0.5 border border-slate-700 shadow-sm"
            referrerPolicy="no-referrer"
          />
          <div>
            <h1 className="text-base font-bold font-serif text-white flex items-center gap-2">
              LFS CMS Dashboard
              <span className="text-[10px] bg-amber-500 text-slate-950 px-2 py-0.5 rounded font-bold uppercase tracking-wider">
                {currentRole}
              </span>
            </h1>
            <p className="text-xs text-slate-400">
              Authenticated: <strong className="text-sky-400 font-mono">{adminEmail}</strong>
            </p>
          </div>
        </div>

        <div className="flex items-center gap-2.5">
          <button
            onClick={onBackToSite}
            className="flex items-center gap-1.5 text-xs font-semibold bg-slate-800 hover:bg-slate-700 text-slate-200 px-3 py-2 rounded-xl transition shadow-xs"
          >
            <ArrowLeft className="w-4 h-4" />
            <span className="hidden sm:inline">Return to Website</span>
          </button>

          <button
            onClick={onLogout}
            className="flex items-center gap-1.5 text-xs font-semibold bg-rose-900/60 hover:bg-rose-800 text-rose-200 px-3 py-2 rounded-xl transition border border-rose-700/50 shadow-xs"
          >
            <LogOut className="w-4 h-4" />
            <span className="hidden sm:inline">Sign Out</span>
          </button>
        </div>
      </header>

      {/* Global Toast Success / Error Notifications */}
      {saveSuccessMsg && (
        <div className="bg-emerald-600 text-white px-6 py-2.5 text-xs font-bold flex items-center justify-between shadow-lg animate-fade-in">
          <div className="flex items-center gap-2 max-w-7xl mx-auto w-full">
            <CheckCircle2 className="w-4 h-4 text-emerald-200 flex-shrink-0" />
            <span>{saveSuccessMsg}</span>
          </div>
        </div>
      )}

      {saveErrorMsg && (
        <div className="bg-rose-600 text-white px-6 py-2.5 text-xs font-bold flex items-center justify-between shadow-lg">
          <div className="flex items-center gap-2 max-w-7xl mx-auto w-full">
            <AlertCircle className="w-4 h-4 text-rose-200 flex-shrink-0" />
            <span>{saveErrorMsg}</span>
          </div>
        </div>
      )}

      {/* Main CMS Workspace Container */}
      <div className="flex-1 flex flex-col md:flex-row">
        
        {/* Sidebar Navigation */}
        <aside className="w-full md:w-64 bg-slate-950/90 border-r border-slate-800 p-3 space-y-1 max-h-[calc(100vh-60px)] overflow-y-auto">
          <p className="text-[10px] font-bold uppercase tracking-wider text-slate-500 px-3 py-2">
            CMS Content Sections
          </p>

          {navCategories.map((item) => {
            const Icon = item.icon;
            const isActive = activeTab === item.id;
            return (
              <button
                key={item.id}
                onClick={() => setActiveTab(item.id)}
                className={`w-full flex items-center justify-between px-3 py-2.5 rounded-xl text-xs font-semibold transition ${
                  isActive
                    ? 'bg-sky-800 text-white font-bold shadow-sm'
                    : 'text-slate-400 hover:text-white hover:bg-slate-900'
                }`}
              >
                <div className="flex items-center gap-2.5 truncate">
                  <Icon className={`w-4 h-4 flex-shrink-0 ${isActive ? 'text-amber-300' : 'text-slate-500'}`} />
                  <span className="truncate">{item.label}</span>
                </div>
                {item.count !== undefined && (
                  <span className="bg-slate-800 text-slate-300 text-[10px] font-bold px-2 py-0.5 rounded-full ml-1">
                    {item.count}
                  </span>
                )}
              </button>
            );
          })}
        </aside>

        {/* Main Content Workspace */}
        <main className="flex-1 p-4 sm:p-6 lg:p-8 space-y-6 bg-slate-900 overflow-y-auto max-h-[calc(100vh-60px)]">
          
          {/* OVERVIEW TAB */}
          {activeTab === 'overview' && (
            <div className="space-y-6">
              <div className="flex items-center justify-between">
                <div>
                  <h2 className="text-2xl font-bold font-serif text-white">Administration Dashboard</h2>
                  <p className="text-xs text-slate-400">Little Flower School Content Management System</p>
                </div>
              </div>

              {/* Admin Profile Box */}
              <div className="bg-slate-800 border border-slate-700/80 p-6 rounded-2xl flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4">
                <div className="flex items-center gap-4">
                  <div className="w-14 h-14 rounded-2xl bg-sky-900/80 border border-sky-700 flex items-center justify-center text-amber-300 font-bold text-xl font-serif">
                    {adminEmail.charAt(0).toUpperCase()}
                  </div>
                  <div className="space-y-1">
                    <div className="flex items-center gap-2">
                      <h3 className="font-bold text-white text-base">{adminEmail}</h3>
                      <span className="bg-amber-500 text-slate-950 font-bold text-[10px] px-2 py-0.5 rounded uppercase">
                        {currentRole}
                      </span>
                    </div>
                    <p className="text-xs text-slate-400">Firebase Authenticated Administrator</p>
                  </div>
                </div>

                <div className="flex items-center gap-2">
                  <button
                    onClick={() => setActiveTab('visual_builder')}
                    className="bg-amber-500 hover:bg-amber-400 text-slate-950 font-bold text-xs px-4 py-2.5 rounded-xl transition flex items-center gap-2 shadow-lg"
                  >
                    <Sparkles className="w-4 h-4" />
                    <span>Visual Website Builder</span>
                  </button>

                  <button
                    onClick={() => setActiveTab('settings')}
                    className="bg-slate-700 hover:bg-slate-600 text-white font-bold text-xs px-4 py-2.5 rounded-xl transition flex items-center gap-2"
                  >
                    <Lock className="w-4 h-4 text-amber-300" />
                    <span>Account Security</span>
                  </button>
                </div>
              </div>

              {/* Quick Metrics */}
              <div className="grid grid-cols-2 lg:grid-cols-4 gap-4">
                <div className="bg-slate-800 border border-slate-700/80 p-5 rounded-2xl space-y-1">
                  <Bell className="w-6 h-6 text-amber-400" />
                  <p className="text-2xl font-bold text-white">{notices.length}</p>
                  <p className="text-xs text-slate-400">Marquee Notices</p>
                </div>

                <div className="bg-slate-800 border border-slate-700/80 p-5 rounded-2xl space-y-1">
                  <Calendar className="w-6 h-6 text-sky-400" />
                  <p className="text-2xl font-bold text-white">{events.length}</p>
                  <p className="text-xs text-slate-400">School Events</p>
                </div>

                <div className="bg-slate-800 border border-slate-700/80 p-5 rounded-2xl space-y-1">
                  <ImageIcon className="w-6 h-6 text-emerald-400" />
                  <p className="text-2xl font-bold text-white">{gallery.length}</p>
                  <p className="text-xs text-slate-400">Gallery Photos</p>
                </div>

                <div className="bg-slate-800 border border-slate-700/80 p-5 rounded-2xl space-y-1">
                  <Users className="w-6 h-6 text-purple-400" />
                  <p className="text-2xl font-bold text-white">{staff.length}</p>
                  <p className="text-xs text-slate-400">Faculty Members</p>
                </div>
              </div>

              {/* System Connection Card */}
              <div className="bg-slate-800 border border-slate-700 rounded-2xl p-6 space-y-3">
                <h3 className="font-bold text-white text-sm font-serif flex items-center gap-2">
                  <ShieldCheck className="w-5 h-5 text-emerald-400" />
                  Backend System Status
                </h3>
                <div className="grid sm:grid-cols-3 gap-3 text-xs text-slate-300">
                  <div className="bg-slate-900 p-3 rounded-xl border border-slate-800 space-y-1">
                    <p className="font-bold text-emerald-400">Firestore Database</p>
                    <p className="text-slate-400">Synchronized & Connected</p>
                  </div>
                  <div className="bg-slate-900 p-3 rounded-xl border border-slate-800 space-y-1">
                    <p className="font-bold text-emerald-400">Firebase Storage</p>
                    <p className="text-slate-400">Image Asset Cloud Ready</p>
                  </div>
                  <div className="bg-slate-900 p-3 rounded-xl border border-slate-800 space-y-1">
                    <p className="font-bold text-emerald-400">Security Rules</p>
                    <p className="text-slate-400">Auth Writable / Public Readable</p>
                  </div>
                </div>
              </div>
            </div>
          )}

          {/* VISUAL WEBSITE BUILDER TAB */}
          {activeTab === 'visual_builder' && (
            <VisualWebsiteEditor
              sectionsData={sectionsData}
              siteSettings={draftSettings}
              mediaItems={mediaItems || []}
              onSaveSections={async (updated) => {
                if (onSaveAllSections) {
                  await onSaveAllSections(updated);
                } else {
                  for (const k of Object.keys(updated)) {
                    await onSaveSection(k, updated[k]);
                  }
                }
              }}
              onSaveSettings={onUpdateSiteSettings}
              onOpenMediaLibrary={() => setActiveTab('media_library')}
            />
          )}

          {/* SECTION BUILDER TAB */}
          {activeTab === 'section_builder' && (
            <SectionBuilder
              sectionsData={sectionsData}
              onSaveSections={async (updated) => {
                if (onSaveAllSections) {
                  await onSaveAllSections(updated);
                } else {
                  for (const k of Object.keys(updated)) {
                    await onSaveSection(k, updated[k]);
                  }
                }
              }}
            />
          )}

          {/* MEDIA ASSETS LIBRARY TAB */}
          {activeTab === 'media_library' && (
            <MediaLibrary
              mediaItems={mediaItems || []}
              onRefreshMedia={onRefreshMedia}
            />
          )}

          {/* HOMEPAGE HERO & STATS TAB */}
          {activeTab === 'homepage' && (
            <div className="space-y-6">
              <div className="flex items-center justify-between border-b border-slate-800 pb-4">
                <div>
                  <h2 className="text-xl font-bold font-serif text-white">Homepage Content & Hero Banner</h2>
                  <p className="text-xs text-slate-400">Edit hero title, subtitles, CTA buttons, and hero background image</p>
                </div>
                <button
                  type="button"
                  onClick={() => handleSaveSectionClick('homepage')}
                  className="bg-amber-500 hover:bg-amber-600 text-slate-950 font-bold text-xs px-5 py-2.5 rounded-xl transition flex items-center gap-1.5 shadow-md"
                >
                  <Save className="w-4 h-4" />
                  <span>SAVE CHANGES</span>
                </button>
              </div>

              <div className="bg-slate-800 border border-slate-700 p-6 rounded-2xl space-y-4 text-xs">
                <div className="space-y-1">
                  <label className="font-semibold text-slate-200">Hero Main Heading</label>
                  <input 
                    type="text" 
                    value={draftSections.homepage?.heading || 'Welcome to Little Flower School'}
                    onChange={(e) => updateDraftSection('homepage', { heading: e.target.value })}
                    className="w-full p-3 rounded-xl bg-slate-900 border border-slate-700 text-white focus:outline-none focus:ring-1 focus:ring-sky-500"
                  />
                </div>

                <div className="space-y-1">
                  <label className="font-semibold text-slate-200">Hero Subtitle / Tagline</label>
                  <textarea 
                    rows={3}
                    value={draftSections.homepage?.subheading || 'Nurturing Academic Excellence, Moral Integrity & Character Development since 2015'}
                    onChange={(e) => updateDraftSection('homepage', { subheading: e.target.value })}
                    className="w-full p-3 rounded-xl bg-slate-900 border border-slate-700 text-white focus:outline-none focus:ring-1 focus:ring-sky-500"
                  ></textarea>
                </div>

                <div className="grid sm:grid-cols-2 gap-4">
                  <div className="space-y-1">
                    <label className="font-semibold text-slate-200">Button 1 Text</label>
                    <input 
                      type="text" 
                      value={draftSections.homepage?.btn1Text || 'Explore Campus'}
                      onChange={(e) => updateDraftSection('homepage', { btn1Text: e.target.value })}
                      className="w-full p-2.5 rounded-xl bg-slate-900 border border-slate-700 text-white"
                    />
                  </div>

                  <div className="space-y-1">
                    <label className="font-semibold text-slate-200">Button 1 Action Target / Link</label>
                    <input 
                      type="text" 
                      value={draftSections.homepage?.btn1Url || 'campus'}
                      onChange={(e) => updateDraftSection('homepage', { btn1Url: e.target.value })}
                      className="w-full p-2.5 rounded-xl bg-slate-900 border border-slate-700 text-white"
                    />
                  </div>
                </div>

                <div className="grid sm:grid-cols-2 gap-4">
                  <div className="space-y-1">
                    <label className="font-semibold text-slate-200">Button 2 Text</label>
                    <input 
                      type="text" 
                      value={draftSections.homepage?.btn2Text || 'Apply for Admission'}
                      onChange={(e) => updateDraftSection('homepage', { btn2Text: e.target.value })}
                      className="w-full p-2.5 rounded-xl bg-slate-900 border border-slate-700 text-white"
                    />
                  </div>

                  <div className="space-y-1">
                    <label className="font-semibold text-slate-200">Button 2 Action Target / Link</label>
                    <input 
                      type="text" 
                      value={draftSections.homepage?.btn2Url || 'admissions'}
                      onChange={(e) => updateDraftSection('homepage', { btn2Url: e.target.value })}
                      className="w-full p-2.5 rounded-xl bg-slate-900 border border-slate-700 text-white"
                    />
                  </div>
                </div>

                {/* Hero Background Image Editor with Overlay Control */}
                <ImageUploaderControl 
                  label="Hero Background Image"
                  currentUrl={draftSections.homepage?.bgImage || ''}
                  onUrlChange={(url) => updateDraftSection('homepage', { bgImage: url })}
                  folder="hero_backgrounds"
                  aspectRatioHint="16:9 Wide Header Image"
                  showOverlaySlider={true}
                  overlayOpacity={draftSections.homepage?.bgOverlay ?? 0.5}
                  onOverlayChange={(val) => updateDraftSection('homepage', { bgOverlay: val })}
                />
              </div>
            </div>
          )}

          {/* ABOUT SECTION TAB */}
          {activeTab === 'about' && (
            <div className="space-y-6">
              <div className="flex items-center justify-between border-b border-slate-800 pb-4">
                <div>
                  <h2 className="text-xl font-bold font-serif text-white">About School & Vision</h2>
                  <p className="text-xs text-slate-400">Edit institutional overview, vision, mission, and principal's message</p>
                </div>
                <button
                  type="button"
                  onClick={() => handleSaveSectionClick('about')}
                  className="bg-amber-500 hover:bg-amber-600 text-slate-950 font-bold text-xs px-5 py-2.5 rounded-xl transition flex items-center gap-1.5 shadow-md"
                >
                  <Save className="w-4 h-4" />
                  <span>SAVE CHANGES</span>
                </button>
              </div>

              <div className="bg-slate-800 border border-slate-700 p-6 rounded-2xl space-y-4 text-xs">
                <div className="space-y-1">
                  <label className="font-semibold text-slate-200">Section Title</label>
                  <input 
                    type="text" 
                    value={draftSections.about?.heading || 'About Little Flower School'}
                    onChange={(e) => updateDraftSection('about', { heading: e.target.value })}
                    className="w-full p-3 rounded-xl bg-slate-900 border border-slate-700 text-white"
                  />
                </div>

                <div className="space-y-1">
                  <label className="font-semibold text-slate-200">Main Description Paragraphs</label>
                  <textarea 
                    rows={4}
                    value={draftSections.about?.content || 'Little Flower School, Kalyan Bhadarsa, Ayodhya is a premiere educational institution affiliated with CISCE, New Delhi. Established with the vision of promoting excellence in education...'}
                    onChange={(e) => updateDraftSection('about', { content: e.target.value })}
                    className="w-full p-3 rounded-xl bg-slate-900 border border-slate-700 text-white"
                  ></textarea>
                </div>

                {/* About Main Image Upload */}
                <ImageUploaderControl 
                  label="About Section Showcase Photo"
                  currentUrl={draftSections.about?.mainImage || ''}
                  onUrlChange={(url) => updateDraftSection('about', { mainImage: url })}
                  folder="about_images"
                />
              </div>
            </div>
          )}

          {/* HISTORY SECTION TAB */}
          {activeTab === 'history' && (
            <div className="space-y-6">
              <div className="flex items-center justify-between border-b border-slate-800 pb-4">
                <div>
                  <h2 className="text-xl font-bold font-serif text-white">School History & Milestones</h2>
                  <p className="text-xs text-slate-400">Edit institutional founding history and milestone timeline</p>
                </div>
                <button
                  type="button"
                  onClick={() => handleSaveSectionClick('history')}
                  className="bg-amber-500 hover:bg-amber-600 text-slate-950 font-bold text-xs px-5 py-2.5 rounded-xl transition flex items-center gap-1.5 shadow-md"
                >
                  <Save className="w-4 h-4" />
                  <span>SAVE CHANGES</span>
                </button>
              </div>

              <div className="bg-slate-800 border border-slate-700 p-6 rounded-2xl space-y-4 text-xs">
                <div className="space-y-1">
                  <label className="font-semibold text-slate-200">History Section Heading</label>
                  <input 
                    type="text" 
                    value={draftSections.history?.heading || 'A Legacy of Educational Service'}
                    onChange={(e) => updateDraftSection('history', { heading: e.target.value })}
                    className="w-full p-3 rounded-xl bg-slate-900 border border-slate-700 text-white"
                  />
                </div>

                <div className="space-y-1">
                  <label className="font-semibold text-slate-200">History Writeup</label>
                  <textarea 
                    rows={4}
                    value={draftSections.history?.content || 'Founded in 2015 by the Little Flower Mission, the school has grown from humble beginnings into one of Ayodhya district premier CISCE affiliated schools...'}
                    onChange={(e) => updateDraftSection('history', { content: e.target.value })}
                    className="w-full p-3 rounded-xl bg-slate-900 border border-slate-700 text-white"
                  ></textarea>
                </div>
              </div>
            </div>
          )}

          {/* MANAGEMENT & LEADERSHIP TAB */}
          {activeTab === 'management' && (
            <div className="space-y-6">
              <div className="flex items-center justify-between border-b border-slate-800 pb-4">
                <div>
                  <h2 className="text-xl font-bold font-serif text-white">Management & Leadership Messages</h2>
                  <p className="text-xs text-slate-400">Update Principal Message, Manager Message, and official photos</p>
                </div>
                <button
                  type="button"
                  onClick={async () => {
                    await handleSaveSectionClick('management');
                    await onUpdateSiteSettings(draftSettings);
                  }}
                  className="bg-amber-500 hover:bg-amber-600 text-slate-950 font-bold text-xs px-5 py-2.5 rounded-xl transition flex items-center gap-1.5 shadow-md"
                >
                  <Save className="w-4 h-4" />
                  <span>SAVE CHANGES</span>
                </button>
              </div>

              <div className="grid lg:grid-cols-2 gap-6 text-xs">
                {/* Principal Message & Photo */}
                <div className="bg-slate-800 border border-slate-700 p-6 rounded-2xl space-y-4">
                  <h3 className="text-sm font-bold text-white font-serif border-b border-slate-700 pb-2">
                    Principal Message & Portrait
                  </h3>

                  <div className="space-y-1">
                    <label className="font-semibold text-slate-200">Principal's Name</label>
                    <input 
                      type="text" 
                      value={draftSettings.principalName || 'Fr. Stephen Mathew'}
                      onChange={(e) => setDraftSettings({ ...draftSettings, principalName: e.target.value })}
                      className="w-full p-2.5 rounded-xl bg-slate-900 border border-slate-700 text-white"
                    />
                  </div>

                  <ImageUploaderControl 
                    label="Principal Portrait Photo"
                    currentUrl={draftSettings.principalPhoto || ''}
                    onUrlChange={(url) => setDraftSettings({ ...draftSettings, principalPhoto: url })}
                    folder="management"
                  />

                  <div className="space-y-1">
                    <label className="font-semibold text-slate-200">Principal's Address / Message</label>
                    <textarea 
                      rows={5}
                      value={draftSettings.principalMessage || ''}
                      onChange={(e) => setDraftSettings({ ...draftSettings, principalMessage: e.target.value })}
                      className="w-full p-3 rounded-xl bg-slate-900 border border-slate-700 text-white"
                      placeholder="Principal's message to students and parents..."
                    ></textarea>
                  </div>
                </div>

                {/* Manager Message & Photo */}
                <div className="bg-slate-800 border border-slate-700 p-6 rounded-2xl space-y-4">
                  <h3 className="text-sm font-bold text-white font-serif border-b border-slate-700 pb-2">
                    Manager Message & Portrait
                  </h3>

                  <div className="space-y-1">
                    <label className="font-semibold text-slate-200">Manager's Name</label>
                    <input 
                      type="text" 
                      value={draftSettings.managerName || 'Fr. George Varghese'}
                      onChange={(e) => setDraftSettings({ ...draftSettings, managerName: e.target.value })}
                      className="w-full p-2.5 rounded-xl bg-slate-900 border border-slate-700 text-white"
                    />
                  </div>

                  <ImageUploaderControl 
                    label="Manager Portrait Photo"
                    currentUrl={draftSettings.managerPhoto || ''}
                    onUrlChange={(url) => setDraftSettings({ ...draftSettings, managerPhoto: url })}
                    folder="management"
                  />

                  <div className="space-y-1">
                    <label className="font-semibold text-slate-200">Manager's Address / Message</label>
                    <textarea 
                      rows={5}
                      value={draftSettings.managerMessage || ''}
                      onChange={(e) => setDraftSettings({ ...draftSettings, managerMessage: e.target.value })}
                      className="w-full p-3 rounded-xl bg-slate-900 border border-slate-700 text-white"
                      placeholder="Manager's message to the school community..."
                    ></textarea>
                  </div>
                </div>
              </div>
            </div>
          )}

          {/* ACADEMICS SECTION TAB */}
          {activeTab === 'academics' && (
            <div className="space-y-6">
              <div className="flex items-center justify-between border-b border-slate-800 pb-4">
                <div>
                  <h2 className="text-xl font-bold font-serif text-white">Academics & Curriculum</h2>
                  <p className="text-xs text-slate-400">Edit curriculum framework, CISCE board details, and examination methodology</p>
                </div>
                <button
                  type="button"
                  onClick={() => handleSaveSectionClick('academics')}
                  className="bg-amber-500 hover:bg-amber-600 text-slate-950 font-bold text-xs px-5 py-2.5 rounded-xl transition flex items-center gap-1.5 shadow-md"
                >
                  <Save className="w-4 h-4" />
                  <span>SAVE CHANGES</span>
                </button>
              </div>

              <div className="bg-slate-800 border border-slate-700 p-6 rounded-2xl space-y-4 text-xs">
                <div className="space-y-1">
                  <label className="font-semibold text-slate-200">Academics Heading</label>
                  <input 
                    type="text" 
                    value={draftSections.academics?.heading || 'Academic Excellence & CISCE Curriculum'}
                    onChange={(e) => updateDraftSection('academics', { heading: e.target.value })}
                    className="w-full p-3 rounded-xl bg-slate-900 border border-slate-700 text-white"
                  />
                </div>

                <div className="space-y-1">
                  <label className="font-semibold text-slate-200">Curriculum Description</label>
                  <textarea 
                    rows={4}
                    value={draftSections.academics?.content || 'Affiliated to the Council for the Indian School Certificate Examinations (CISCE), New Delhi (School Code: UP446).'}
                    onChange={(e) => updateDraftSection('academics', { content: e.target.value })}
                    className="w-full p-3 rounded-xl bg-slate-900 border border-slate-700 text-white"
                  ></textarea>
                </div>
              </div>
            </div>
          )}

          {/* LIBRARY SECTION TAB */}
          {activeTab === 'library' && (
            <div className="space-y-6">
              <div className="flex items-center justify-between border-b border-slate-800 pb-4">
                <div>
                  <h2 className="text-xl font-bold font-serif text-white">Library & Knowledge Center</h2>
                  <p className="text-xs text-slate-400">Edit library photo, reading resource center description, and borrowing guidelines</p>
                </div>
                <button
                  type="button"
                  onClick={() => handleSaveSectionClick('library')}
                  className="bg-amber-500 hover:bg-amber-600 text-slate-950 font-bold text-xs px-5 py-2.5 rounded-xl transition flex items-center gap-1.5 shadow-md"
                >
                  <Save className="w-4 h-4" />
                  <span>SAVE CHANGES</span>
                </button>
              </div>

              <div className="bg-slate-800 border border-slate-700 p-6 rounded-2xl space-y-4 text-xs">
                <div className="space-y-1">
                  <label className="font-semibold text-slate-200">Library Section Heading</label>
                  <input 
                    type="text" 
                    value={draftSections.library?.heading || 'Central Library & Reading Resource Center'}
                    onChange={(e) => updateDraftSection('library', { heading: e.target.value })}
                    className="w-full p-3 rounded-xl bg-slate-900 border border-slate-700 text-white"
                  />
                </div>

                <ImageUploaderControl 
                  label="Library Showcase Photo"
                  currentUrl={draftSections.library?.mainImage || ''}
                  onUrlChange={(url) => updateDraftSection('library', { mainImage: url })}
                  folder="library"
                />

                <div className="space-y-1">
                  <label className="font-semibold text-slate-200">Library Description</label>
                  <textarea 
                    rows={4}
                    value={draftSections.library?.content || 'A quiet sanctuary fostering independent study, research, literature appreciation, and board exam preparation.'}
                    onChange={(e) => updateDraftSection('library', { content: e.target.value })}
                    className="w-full p-3 rounded-xl bg-slate-900 border border-slate-700 text-white"
                  ></textarea>
                </div>
              </div>
            </div>
          )}

          {/* STUDENT LIFE TAB */}
          {activeTab === 'studentLife' && (
            <div className="space-y-6">
              <div className="flex items-center justify-between border-b border-slate-800 pb-4">
                <div>
                  <h2 className="text-xl font-bold font-serif text-white">Student Life & Co-Curricular Clubs</h2>
                  <p className="text-xs text-slate-400">Edit brass band, cultural events, house councils, and athletic sports</p>
                </div>
                <button
                  type="button"
                  onClick={() => handleSaveSectionClick('studentLife')}
                  className="bg-amber-500 hover:bg-amber-600 text-slate-950 font-bold text-xs px-5 py-2.5 rounded-xl transition flex items-center gap-1.5 shadow-md"
                >
                  <Save className="w-4 h-4" />
                  <span>SAVE CHANGES</span>
                </button>
              </div>

              <div className="bg-slate-800 border border-slate-700 p-6 rounded-2xl space-y-4 text-xs">
                <div className="space-y-1">
                  <label className="font-semibold text-slate-200">Student Life Heading</label>
                  <input 
                    type="text" 
                    value={draftSections.studentLife?.heading || 'Student Life & Character Development'}
                    onChange={(e) => updateDraftSection('studentLife', { heading: e.target.value })}
                    className="w-full p-3 rounded-xl bg-slate-900 border border-slate-700 text-white"
                  />
                </div>

                <div className="space-y-1">
                  <label className="font-semibold text-slate-200">Student Life Description</label>
                  <textarea 
                    rows={4}
                    value={draftSections.studentLife?.content || 'Beyond textbooks: cultivating artistic expression, musical rhythm, athletic stamina, and leadership discipline.'}
                    onChange={(e) => updateDraftSection('studentLife', { content: e.target.value })}
                    className="w-full p-3 rounded-xl bg-slate-900 border border-slate-700 text-white"
                  ></textarea>
                </div>
              </div>
            </div>
          )}

          {/* FACILITIES MANAGER TAB */}
          {activeTab === 'facilities' && (
            <div className="space-y-6">
              <div>
                <h2 className="text-xl font-bold font-serif text-white">Campus Facilities Management</h2>
                <p className="text-xs text-slate-400">Add, edit, reorder, or hide smart classrooms, labs, sports grounds, and buses</p>
              </div>

              <div className="bg-slate-800 border border-slate-700 p-5 rounded-2xl space-y-4">
                <h3 className="font-bold text-white text-sm flex items-center gap-2">
                  <Plus className="w-4 h-4 text-amber-400" />
                  Add New Facility Item
                </h3>

                <form onSubmit={(e) => {
                  e.preventDefault();
                  const form = e.target as HTMLFormElement;
                  const name = (form.elements.namedItem('facName') as HTMLInputElement).value;
                  const cat = (form.elements.namedItem('facCat') as HTMLInputElement).value;
                  const desc = (form.elements.namedItem('facDesc') as HTMLTextAreaElement).value;

                  if (!name || !desc) return;
                  onAddFacility({
                    name,
                    category: cat || 'Infrastructure',
                    description: desc,
                    imageUrl: newFacilityImg || 'https://images.unsplash.com/photo-1562774053-701939374585?auto=format&fit=crop&w=1200&q=80',
                    features: ['Modern Amenities', 'Student Safety First'],
                    isHidden: false
                  });
                  form.reset();
                  setNewFacilityImg('');
                  triggerSaveNotification(`Facility "${name}" added!`);
                }} className="space-y-3 text-xs">
                  <div className="grid sm:grid-cols-2 gap-3">
                    <input 
                      name="facName"
                      type="text" 
                      placeholder="Facility Name (e.g. Robotics Lab)" 
                      className="p-2.5 rounded-xl bg-slate-900 border border-slate-700 text-white"
                      required 
                    />
                    <input 
                      name="facCat"
                      type="text" 
                      placeholder="Category (e.g. Science & Tech)" 
                      className="p-2.5 rounded-xl bg-slate-900 border border-slate-700 text-white" 
                    />
                  </div>

                  <ImageUploaderControl 
                    label="Facility Image"
                    currentUrl={newFacilityImg}
                    onUrlChange={setNewFacilityImg}
                    folder="facilities"
                  />

                  <textarea 
                    name="facDesc"
                    rows={2} 
                    placeholder="Facility description..." 
                    className="w-full p-2.5 rounded-xl bg-slate-900 border border-slate-700 text-white"
                    required
                  ></textarea>

                  <button 
                    type="submit"
                    className="bg-amber-500 hover:bg-amber-600 text-slate-950 font-bold px-4 py-2 rounded-xl"
                  >
                    Add Facility
                  </button>
                </form>
              </div>

              <div className="grid md:grid-cols-2 gap-4">
                {facilities.map((fac) => (
                  <div key={fac.id} className="bg-slate-800 border border-slate-700 p-4 rounded-xl flex items-start gap-4 text-xs">
                    <img src={fac.imageUrl} alt={fac.name} className="w-20 h-20 object-cover rounded-lg flex-shrink-0" referrerPolicy="no-referrer" />
                    <div className="flex-1 space-y-1">
                      <span className="text-[10px] font-bold text-amber-300 bg-sky-950 px-2 py-0.5 rounded">{fac.category}</span>
                      <h4 className="font-bold text-white text-sm">{fac.name}</h4>
                      <p className="text-slate-400 line-clamp-2">{fac.description}</p>
                    </div>
                    <button onClick={() => onDeleteFacility(fac.id)} className="text-rose-400 hover:text-rose-300 p-1.5">
                      <Trash2 className="w-4 h-4" />
                    </button>
                  </div>
                ))}
              </div>
            </div>
          )}

          {/* EVENTS TAB */}
          {activeTab === 'events' && (
            <div className="space-y-6">
              <div>
                <h2 className="text-xl font-bold font-serif text-white">Event Archives Management</h2>
                <p className="text-xs text-slate-400">Publish school functions, celebrations, sports meets, and photo albums</p>
              </div>

              <div className="bg-slate-800 border border-slate-700 p-5 rounded-2xl space-y-4">
                <h3 className="font-bold text-white text-sm flex items-center gap-2">
                  <Plus className="w-4 h-4 text-amber-400" />
                  Add New Event Item
                </h3>

                <form onSubmit={(e) => {
                  e.preventDefault();
                  const form = e.target as HTMLFormElement;
                  const title = (form.elements.namedItem('evTitle') as HTMLInputElement).value;
                  const date = (form.elements.namedItem('evDate') as HTMLInputElement).value;
                  const cat = (form.elements.namedItem('evCat') as HTMLInputElement).value;
                  const desc = (form.elements.namedItem('evDesc') as HTMLTextAreaElement).value;

                  if (!title || !desc) return;
                  onAddEvent({
                    title,
                    date: date || new Date().toISOString().split('T')[0],
                    category: cat || 'Celebration',
                    description: desc,
                    coverImage: newEventImg || 'https://images.unsplash.com/photo-1511578314322-379afb476865?auto=format&fit=crop&w=1200&q=80',
                    isHighlight: true
                  });
                  form.reset();
                  setNewEventImg('');
                  triggerSaveNotification(`Event "${title}" published!`);
                }} className="space-y-3 text-xs">
                  <div className="grid sm:grid-cols-3 gap-3">
                    <input 
                      name="evTitle" 
                      type="text" 
                      placeholder="Event Title" 
                      className="p-2.5 rounded-xl bg-slate-900 border border-slate-700 text-white sm:col-span-2" 
                      required 
                    />
                    <input 
                      name="evDate" 
                      type="date" 
                      className="p-2.5 rounded-xl bg-slate-900 border border-slate-700 text-white" 
                    />
                  </div>

                  <input 
                    name="evCat" 
                    type="text" 
                    placeholder="Event Category (e.g. Annual Day, Sports Gala, Decennial Celebration)" 
                    className="w-full p-2.5 rounded-xl bg-slate-900 border border-slate-700 text-white" 
                  />

                  <ImageUploaderControl 
                    label="Event Cover Image"
                    currentUrl={newEventImg}
                    onUrlChange={setNewEventImg}
                    folder="events"
                  />

                  <textarea 
                    name="evDesc"
                    rows={2} 
                    placeholder="Event description and highlights..." 
                    className="w-full p-2.5 rounded-xl bg-slate-900 border border-slate-700 text-white"
                    required
                  ></textarea>

                  <button 
                    type="submit"
                    className="bg-amber-500 hover:bg-amber-600 text-slate-950 font-bold px-4 py-2 rounded-xl"
                  >
                    Publish Event
                  </button>
                </form>
              </div>

              <div className="grid md:grid-cols-2 gap-4">
                {events.map((e) => (
                  <div key={e.id} className="bg-slate-800 border border-slate-700 p-4 rounded-xl flex items-start gap-4 text-xs">
                    <img src={e.coverImage} alt={e.title} className="w-20 h-20 object-cover rounded-lg flex-shrink-0" referrerPolicy="no-referrer" />
                    <div className="flex-1 space-y-1">
                      <span className="text-[10px] font-bold text-amber-300 bg-sky-950 px-2 py-0.5 rounded">{e.category} • {e.date}</span>
                      <h4 className="font-bold text-white text-sm">{e.title}</h4>
                      <p className="text-slate-400 line-clamp-2">{e.description}</p>
                    </div>
                    <button onClick={() => onDeleteEvent(e.id)} className="text-rose-400 hover:text-rose-300 p-1.5">
                      <Trash2 className="w-4 h-4" />
                    </button>
                  </div>
                ))}
              </div>
            </div>
          )}

          {/* GALLERY TAB */}
          {activeTab === 'gallery' && (
            <div className="space-y-6">
              <div>
                <h2 className="text-xl font-bold font-serif text-white">Photo Gallery Management</h2>
                <p className="text-xs text-slate-400">Upload multiple showcase photos to Firebase Storage and manage website gallery</p>
              </div>

              {/* Add Gallery Photo Box */}
              <div className="bg-slate-800 border border-slate-700 p-5 rounded-2xl space-y-4">
                <h3 className="font-bold text-white text-sm flex items-center gap-2">
                  <Plus className="w-4 h-4 text-amber-400" />
                  Upload Gallery Image
                </h3>

                <form onSubmit={(e) => {
                  e.preventDefault();
                  const form = e.target as HTMLFormElement;
                  const title = (form.elements.namedItem('imgTitle') as HTMLInputElement).value;
                  const cat = (form.elements.namedItem('imgCat') as HTMLSelectElement).value;
                  const caption = (form.elements.namedItem('imgCap') as HTMLInputElement).value;

                  if (!title || !newGalleryImg) {
                    setSaveErrorMsg('Please provide a title and select/upload an image.');
                    return;
                  }
                  onAddGalleryImage({
                    title,
                    imageUrl: newGalleryImg,
                    category: cat as any,
                    caption,
                    altText: title,
                    suggestedSection: cat,
                    selectionReason: 'Added via CMS'
                  });
                  form.reset();
                  setNewGalleryImg('');
                  triggerSaveNotification(`Photo "${title}" added to Gallery!`);
                }} className="space-y-3 text-xs">
                  <div className="grid sm:grid-cols-2 gap-3">
                    <input 
                      name="imgTitle" 
                      type="text" 
                      placeholder="Photo Title" 
                      className="p-2.5 rounded-xl bg-slate-900 border border-slate-700 text-white" 
                      required 
                    />
                    <select 
                      name="imgCat" 
                      className="p-2.5 rounded-xl bg-slate-900 border border-slate-700 text-white"
                    >
                      <option value="Campus">Campus</option>
                      <option value="Events">Events</option>
                      <option value="Sports">Sports</option>
                      <option value="Science Labs">Science Labs</option>
                      <option value="Cultural">Cultural</option>
                      <option value="Faculty">Faculty</option>
                      <option value="Student Life">Student Life</option>
                    </select>
                  </div>

                  <ImageUploaderControl 
                    label="Gallery Image (Select from Laptop or Media Library)"
                    currentUrl={newGalleryImg}
                    onUrlChange={setNewGalleryImg}
                    folder="gallery"
                  />

                  <input 
                    name="imgCap" 
                    type="text" 
                    placeholder="Optional Caption" 
                    className="w-full p-2.5 rounded-xl bg-slate-900 border border-slate-700 text-white" 
                  />

                  <button 
                    type="submit" 
                    className="bg-amber-500 hover:bg-amber-600 text-slate-950 font-bold px-4 py-2 rounded-xl"
                  >
                    Add to Gallery
                  </button>
                </form>
              </div>

              {/* Gallery Grid Display */}
              <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-4 gap-4">
                {gallery.map((g) => (
                  <div key={g.id} className="bg-slate-800 border border-slate-700 rounded-xl overflow-hidden text-xs relative group">
                    <img src={g.imageUrl} alt={g.title} className="w-full h-32 object-cover" referrerPolicy="no-referrer" />
                    <div className="p-2.5 space-y-1">
                      <span className="text-[10px] font-bold text-amber-300 bg-sky-950 px-2 py-0.5 rounded">{g.category}</span>
                      <h4 className="font-bold text-white truncate">{g.title}</h4>
                    </div>
                    <button 
                      onClick={() => onDeleteGalleryImage(g.id)}
                      className="absolute top-2 right-2 bg-rose-900/80 hover:bg-rose-800 text-white p-1.5 rounded-lg opacity-0 group-hover:opacity-100 transition"
                      title="Delete Image"
                    >
                      <Trash2 className="w-3.5 h-3.5" />
                    </button>
                  </div>
                ))}
              </div>
            </div>
          )}

          {/* STAFF & FACULTY TAB */}
          {activeTab === 'staff' && (
            <div className="space-y-6">
              <div>
                <h2 className="text-xl font-bold font-serif text-white">Staff & Faculty Directory</h2>
                <p className="text-xs text-slate-400">Add, edit, or remove teaching staff, non-teaching staff, and management profiles</p>
              </div>

              <div className="bg-slate-800 border border-slate-700 p-5 rounded-2xl space-y-4">
                <h3 className="font-bold text-white text-sm flex items-center gap-2">
                  <Plus className="w-4 h-4 text-amber-400" />
                  Add Faculty Member
                </h3>

                <form onSubmit={(e) => {
                  e.preventDefault();
                  const form = e.target as HTMLFormElement;
                  const name = (form.elements.namedItem('stName') as HTMLInputElement).value;
                  const desig = (form.elements.namedItem('stDesig') as HTMLInputElement).value;
                  const dept = (form.elements.namedItem('stDept') as HTMLInputElement).value;
                  const qual = (form.elements.namedItem('stQual') as HTMLInputElement).value;
                  const type = (form.elements.namedItem('stType') as HTMLSelectElement).value;

                  if (!name) return;
                  onAddStaff({
                    name,
                    designation: desig || 'Teacher',
                    department: dept || 'Academics',
                    qualification: qual || 'M.A., B.Ed.',
                    type: type as any,
                    imageUrl: newStaffImg || 'https://images.unsplash.com/photo-1544717305-2782549b5136?auto=format&fit=crop&w=800&q=80'
                  });
                  form.reset();
                  setNewStaffImg('');
                  triggerSaveNotification(`Faculty member "${name}" added!`);
                }} className="space-y-3 text-xs">
                  <div className="grid sm:grid-cols-2 gap-3">
                    <input name="stName" type="text" placeholder="Full Name" className="p-2.5 rounded-xl bg-slate-900 border border-slate-700 text-white" required />
                    <input name="stDesig" type="text" placeholder="Designation (e.g. PGT Physics)" className="p-2.5 rounded-xl bg-slate-900 border border-slate-700 text-white" />
                  </div>

                  <div className="grid sm:grid-cols-3 gap-3">
                    <input name="stDept" type="text" placeholder="Department" className="p-2.5 rounded-xl bg-slate-900 border border-slate-700 text-white" />
                    <input name="stQual" type="text" placeholder="Qualification" className="p-2.5 rounded-xl bg-slate-900 border border-slate-700 text-white" />
                    <select name="stType" className="p-2.5 rounded-xl bg-slate-900 border border-slate-700 text-white">
                      <option value="Teaching">Teaching Staff</option>
                      <option value="Non-Teaching">Non-Teaching Staff</option>
                      <option value="Management">Management</option>
                    </select>
                  </div>

                  <ImageUploaderControl 
                    label="Faculty Photo (Laptop Upload or URL)"
                    currentUrl={newStaffImg}
                    onUrlChange={setNewStaffImg}
                    folder="staff"
                  />

                  <button type="submit" className="bg-amber-500 hover:bg-amber-600 text-slate-950 font-bold px-4 py-2 rounded-xl">
                    Add Faculty Member
                  </button>
                </form>
              </div>

              <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-4">
                {staff.map((s) => (
                  <div key={s.id} className="bg-slate-800 border border-slate-700 p-4 rounded-xl flex items-center gap-3 text-xs">
                    <img src={s.imageUrl || 'https://images.unsplash.com/photo-1544717305-2782549b5136?auto=format&fit=crop&w=800&q=80'} alt={s.name} className="w-12 h-12 rounded-full object-cover flex-shrink-0" referrerPolicy="no-referrer" />
                    <div className="flex-1 space-y-0.5 truncate">
                      <h4 className="font-bold text-white text-sm truncate">{s.name}</h4>
                      <p className="text-amber-400 font-semibold text-[11px] truncate">{s.designation}</p>
                      <p className="text-slate-400 text-[10px]">{s.qualification}</p>
                    </div>
                    <button onClick={() => onDeleteStaff(s.id)} className="text-rose-400 p-1.5 hover:bg-slate-700 rounded-lg">
                      <Trash2 className="w-4 h-4" />
                    </button>
                  </div>
                ))}
              </div>
            </div>
          )}

          {/* CONTACT INFO TAB */}
          {activeTab === 'contact' && (
            <div className="space-y-6">
              <div className="flex items-center justify-between border-b border-slate-800 pb-4">
                <div>
                  <h2 className="text-xl font-bold font-serif text-white">Contact Information & Maps</h2>
                  <p className="text-xs text-slate-400">Edit institutional phone lines, official emails, location address, and Google Maps embed</p>
                </div>
                <button
                  type="button"
                  onClick={handleSaveGlobalSettings}
                  className="bg-amber-500 hover:bg-amber-600 text-slate-950 font-bold text-xs px-5 py-2.5 rounded-xl transition flex items-center gap-1.5 shadow-md"
                >
                  <Save className="w-4 h-4" />
                  <span>SAVE SETTINGS</span>
                </button>
              </div>

              <div className="bg-slate-800 border border-slate-700 p-6 rounded-2xl space-y-4 text-xs">
                <div className="grid sm:grid-cols-2 gap-4">
                  <div className="space-y-1">
                    <label className="font-semibold text-slate-200">Primary Phone Number</label>
                    <input 
                      type="text" 
                      value={draftSettings.phonePrimary}
                      onChange={(e) => setDraftSettings({ ...draftSettings, phonePrimary: e.target.value })}
                      className="w-full p-2.5 rounded-xl bg-slate-900 border border-slate-700 text-white font-mono"
                    />
                  </div>

                  <div className="space-y-1">
                    <label className="font-semibold text-slate-200">Secondary Phone Number</label>
                    <input 
                      type="text" 
                      value={draftSettings.phoneSecondary}
                      onChange={(e) => setDraftSettings({ ...draftSettings, phoneSecondary: e.target.value })}
                      className="w-full p-2.5 rounded-xl bg-slate-900 border border-slate-700 text-white font-mono"
                    />
                  </div>
                </div>

                <div className="space-y-1">
                  <label className="font-semibold text-slate-200">Primary Official Email</label>
                  <input 
                    type="email" 
                    value={draftSettings.emailPrimary}
                    onChange={(e) => setDraftSettings({ ...draftSettings, emailPrimary: e.target.value })}
                    className="w-full p-2.5 rounded-xl bg-slate-900 border border-slate-700 text-white font-mono"
                  />
                </div>

                <div className="space-y-1">
                  <label className="font-semibold text-slate-200">School Location Address</label>
                  <textarea 
                    rows={2}
                    value={draftSettings.address}
                    onChange={(e) => setDraftSettings({ ...draftSettings, address: e.target.value })}
                    className="w-full p-2.5 rounded-xl bg-slate-900 border border-slate-700 text-white"
                  ></textarea>
                </div>

                <div className="space-y-1">
                  <label className="font-semibold text-slate-200">Google Maps Embed URL (iframe src)</label>
                  <input 
                    type="url" 
                    value={draftSettings.mapEmbedUrl}
                    onChange={(e) => setDraftSettings({ ...draftSettings, mapEmbedUrl: e.target.value })}
                    className="w-full p-2.5 rounded-xl bg-slate-900 border border-slate-700 text-white font-mono text-[11px]"
                  />
                </div>
              </div>
            </div>
          )}

          {/* ADMIN SETTINGS & ACCOUNT SECURITY TAB */}
          {activeTab === 'settings' && (
            <div className="space-y-8">
              <div>
                <h2 className="text-xl font-bold font-serif text-white">Admin Settings & Security</h2>
                <p className="text-xs text-slate-400">Manage login credentials, change password, change email, and administrator access roles</p>
              </div>

              {/* Status Banner */}
              {securityStatusMsg && (
                <div className={`p-4 rounded-xl text-xs flex items-center gap-2 font-semibold ${
                  securityStatusMsg.type === 'success' 
                    ? 'bg-emerald-950/80 border border-emerald-700 text-emerald-200' 
                    : 'bg-rose-950/80 border border-rose-700 text-rose-200'
                }`}>
                  {securityStatusMsg.type === 'success' ? (
                    <CheckCircle2 className="w-4 h-4 text-emerald-400 flex-shrink-0" />
                  ) : (
                    <AlertCircle className="w-4 h-4 text-rose-400 flex-shrink-0" />
                  )}
                  <span>{securityStatusMsg.text}</span>
                </div>
              )}

              {/* Account Security Cards */}
              <div className="grid lg:grid-cols-2 gap-6">
                
                {/* Change Email Card */}
                <div className="bg-slate-800 border border-slate-700 p-6 rounded-2xl space-y-4 text-xs">
                  <div className="flex items-center gap-2 border-b border-slate-700 pb-3">
                    <UserCheck className="w-5 h-5 text-sky-400" />
                    <h3 className="font-bold text-white text-base font-serif">Change Account Email</h3>
                  </div>

                  <p className="text-slate-400">
                    Current account: <strong className="text-amber-300 font-mono">{adminEmail}</strong>
                  </p>

                  <form onSubmit={handleChangeEmail} className="space-y-3">
                    <div className="space-y-1">
                      <label className="font-semibold text-slate-300">Current Password</label>
                      <input 
                        type="password" 
                        value={currPasswordForEmail}
                        onChange={(e) => setCurrPasswordForEmail(e.target.value)}
                        placeholder="Re-authentication required"
                        className="w-full p-2.5 rounded-xl bg-slate-900 border border-slate-700 text-white"
                        required
                      />
                    </div>

                    <div className="space-y-1">
                      <label className="font-semibold text-slate-300">New Email Address</label>
                      <input 
                        type="email" 
                        value={newEmail}
                        onChange={(e) => setNewEmail(e.target.value)}
                        className="w-full p-2.5 rounded-xl bg-slate-900 border border-slate-700 text-white"
                        required
                      />
                    </div>

                    <div className="space-y-1">
                      <label className="font-semibold text-slate-300">Confirm New Email</label>
                      <input 
                        type="email" 
                        value={confirmNewEmail}
                        onChange={(e) => setConfirmNewEmail(e.target.value)}
                        className="w-full p-2.5 rounded-xl bg-slate-900 border border-slate-700 text-white"
                        required
                      />
                    </div>

                    <button
                      type="submit"
                      className="w-full bg-sky-800 hover:bg-sky-700 text-white font-bold py-3 rounded-xl transition shadow-xs"
                    >
                      UPDATE EMAIL
                    </button>
                  </form>
                </div>

                {/* Change Password Card */}
                <div className="bg-slate-800 border border-slate-700 p-6 rounded-2xl space-y-4 text-xs">
                  <div className="flex items-center gap-2 border-b border-slate-700 pb-3">
                    <Lock className="w-5 h-5 text-amber-400" />
                    <h3 className="font-bold text-white text-base font-serif">Change Password</h3>
                  </div>

                  <p className="text-slate-400">
                    Password must be at least 8 characters long and re-authenticated with Firebase.
                  </p>

                  <form onSubmit={handleChangePassword} className="space-y-3">
                    <div className="space-y-1">
                      <label className="font-semibold text-slate-300">Current Password</label>
                      <input 
                        type="password" 
                        value={currPasswordForPass}
                        onChange={(e) => setCurrPasswordForPass(e.target.value)}
                        placeholder="Current password"
                        className="w-full p-2.5 rounded-xl bg-slate-900 border border-slate-700 text-white"
                        required
                      />
                    </div>

                    <div className="space-y-1">
                      <label className="font-semibold text-slate-300">New Password</label>
                      <input 
                        type="password" 
                        value={newPassword}
                        onChange={(e) => setNewPassword(e.target.value)}
                        placeholder="Min 8 characters"
                        className="w-full p-2.5 rounded-xl bg-slate-900 border border-slate-700 text-white"
                        required
                      />
                    </div>

                    <div className="space-y-1">
                      <label className="font-semibold text-slate-300">Confirm New Password</label>
                      <input 
                        type="password" 
                        value={confirmNewPassword}
                        onChange={(e) => setConfirmNewPassword(e.target.value)}
                        placeholder="Confirm password"
                        className="w-full p-2.5 rounded-xl bg-slate-900 border border-slate-700 text-white"
                        required
                      />
                    </div>

                    <button
                      type="submit"
                      className="w-full bg-amber-500 hover:bg-amber-600 text-slate-950 font-bold py-3 rounded-xl transition shadow-xs"
                    >
                      UPDATE PASSWORD
                    </button>
                  </form>
                </div>

              </div>

              {/* Administrators Management Section (OWNER role requirement) */}
              <div className="bg-slate-800 border border-slate-700 p-6 rounded-2xl space-y-4 text-xs">
                <div className="flex items-center justify-between border-b border-slate-700 pb-3">
                  <div className="flex items-center gap-2">
                    <Users className="w-5 h-5 text-emerald-400" />
                    <h3 className="font-bold text-white text-base font-serif">Administrators Management</h3>
                  </div>
                  <span className="text-[10px] bg-slate-900 text-slate-300 px-2.5 py-1 rounded-full font-bold">
                    Role: {currentRole}
                  </span>
                </div>

                {currentRole === 'OWNER' ? (
                  <div className="space-y-4">
                    {/* Add Admin Form */}
                    <form onSubmit={handleAddAdminUser} className="bg-slate-900 p-4 rounded-xl space-y-3 border border-slate-700">
                      <h4 className="font-bold text-white flex items-center gap-1.5">
                        <Plus className="w-4 h-4 text-amber-400" /> Add New Administrator
                      </h4>

                      <div className="grid sm:grid-cols-3 gap-3">
                        <input 
                          type="email" 
                          value={newAdminEmail}
                          onChange={(e) => setNewAdminEmail(e.target.value)}
                          placeholder="Admin Email"
                          className="p-2.5 rounded-xl bg-slate-950 border border-slate-700 text-white"
                          required
                        />

                        <input 
                          type="text" 
                          value={newAdminName}
                          onChange={(e) => setNewAdminName(e.target.value)}
                          placeholder="Admin Full Name"
                          className="p-2.5 rounded-xl bg-slate-950 border border-slate-700 text-white"
                        />

                        <select 
                          value={newAdminRole}
                          onChange={(e) => setNewAdminRole(e.target.value as any)}
                          className="p-2.5 rounded-xl bg-slate-950 border border-slate-700 text-white font-bold"
                        >
                          <option value="ADMIN">ADMIN (Full CMS Content)</option>
                          <option value="EDITOR">EDITOR (Events, Gallery, Notices)</option>
                          <option value="OWNER">OWNER (Full Access)</option>
                        </select>
                      </div>

                      <button
                        type="submit"
                        className="bg-emerald-600 hover:bg-emerald-700 text-white font-bold px-4 py-2 rounded-xl transition"
                      >
                        Grant Administrator Privileges
                      </button>
                    </form>

                    {/* Admin List */}
                    <div className="space-y-2">
                      <p className="font-bold text-slate-300">Registered Administrators:</p>
                      {adminUsers.length === 0 ? (
                        <p className="text-slate-400 italic">No additional administrator accounts registered.</p>
                      ) : (
                        adminUsers.map((u) => (
                          <div key={u.id} className="bg-slate-900 p-3 rounded-xl border border-slate-700 flex items-center justify-between gap-3">
                            <div>
                              <p className="font-bold text-white">{u.email}</p>
                              <p className="text-[10px] text-slate-400">Name: {u.name || 'Admin'} • Role: <strong className="text-amber-400">{u.role}</strong></p>
                            </div>

                            <div className="flex items-center gap-2">
                              <button
                                onClick={() => handleToggleDisableAdmin(u.id, !!u.isDisabled)}
                                className={`px-2.5 py-1 rounded text-[10px] font-bold ${
                                  u.isDisabled ? 'bg-amber-900/60 text-amber-200' : 'bg-slate-800 text-slate-300'
                                }`}
                              >
                                {u.isDisabled ? 'Disabled' : 'Active'}
                              </button>

                              {u.email !== adminEmail && (
                                <button
                                  onClick={() => handleDeleteAdmin(u.id)}
                                  className="text-rose-400 p-1.5 hover:bg-slate-800 rounded-lg"
                                >
                                  <Trash2 className="w-4 h-4" />
                                </button>
                              )}
                            </div>
                          </div>
                        ))
                      )}
                    </div>
                  </div>
                ) : (
                  <div className="bg-slate-900/80 p-4 rounded-xl border border-slate-800 flex items-center gap-3 text-slate-400">
                    <ShieldAlert className="w-5 h-5 text-amber-500 flex-shrink-0" />
                    <span>Administrator account management is restricted strictly to accounts with the OWNER role.</span>
                  </div>
                )}
              </div>

            </div>
          )}

          {/* FALLBACK FOR OTHER SECTIONS (Admissions, Rules, Uniform, Fees, SEO, etc.) */}
          {['admissions', 'eligibility', 'selectionProcess', 'rules', 'uniform', 'fees', 'academics', 'campus', 'library', 'studentLife', 'videos', 'achievements', 'announcements', 'footer', 'seo'].includes(activeTab) && (
            <div className="space-y-6">
              <div className="flex items-center justify-between border-b border-slate-800 pb-4">
                <div>
                  <h2 className="text-xl font-bold font-serif text-white uppercase">{activeTab} Section Editor</h2>
                  <p className="text-xs text-slate-400">Edit content, headings, and details for {activeTab}</p>
                </div>
                <button
                  type="button"
                  onClick={() => handleSaveSectionClick(activeTab)}
                  className="bg-amber-500 hover:bg-amber-600 text-slate-950 font-bold text-xs px-5 py-2.5 rounded-xl transition flex items-center gap-1.5 shadow-md"
                >
                  <Save className="w-4 h-4" />
                  <span>SAVE CHANGES</span>
                </button>
              </div>

              <div className="bg-slate-800 border border-slate-700 p-6 rounded-2xl space-y-4 text-xs">
                <div className="space-y-1">
                  <label className="font-semibold text-slate-200">Section Title / Heading</label>
                  <input 
                    type="text" 
                    value={draftSections[activeTab]?.heading || ''}
                    onChange={(e) => updateDraftSection(activeTab, { heading: e.target.value })}
                    placeholder={`Enter ${activeTab} section heading...`}
                    className="w-full p-3 rounded-xl bg-slate-900 border border-slate-700 text-white"
                  />
                </div>

                <div className="space-y-1">
                  <label className="font-semibold text-slate-200">Subheading / Introduction</label>
                  <input 
                    type="text" 
                    value={draftSections[activeTab]?.subheading || ''}
                    onChange={(e) => updateDraftSection(activeTab, { subheading: e.target.value })}
                    placeholder="Short subtitle..."
                    className="w-full p-3 rounded-xl bg-slate-900 border border-slate-700 text-white"
                  />
                </div>

                <div className="space-y-1">
                  <label className="font-semibold text-slate-200">Main Section Content Body</label>
                  <textarea 
                    rows={6}
                    value={draftSections[activeTab]?.content || ''}
                    onChange={(e) => updateDraftSection(activeTab, { content: e.target.value })}
                    placeholder="Full detailed section content..."
                    className="w-full p-3 rounded-xl bg-slate-900 border border-slate-700 text-white font-sans leading-relaxed"
                  ></textarea>
                </div>

                {/* Section Image Editor */}
                <ImageUploaderControl 
                  label={`${activeTab.toUpperCase()} Section Photo / Cover`}
                  currentUrl={draftSections[activeTab]?.mainImage || ''}
                  onUrlChange={(url) => updateDraftSection(activeTab, { mainImage: url })}
                  folder="section_images"
                />

                {/* Background Image Editor */}
                <ImageUploaderControl 
                  label={`${activeTab.toUpperCase()} Section Background Image`}
                  currentUrl={draftSections[activeTab]?.bgImage || ''}
                  onUrlChange={(url) => updateDraftSection(activeTab, { bgImage: url })}
                  folder="section_backgrounds"
                  showOverlaySlider={true}
                  overlayOpacity={draftSections[activeTab]?.bgOverlay ?? 0.5}
                  onOverlayChange={(val) => updateDraftSection(activeTab, { bgOverlay: val })}
                />
              </div>
            </div>
          )}

        </main>

      </div>
    </div>
  );
};
