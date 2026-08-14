import React, { useState, useEffect } from 'react';
import { Header } from './components/Header';
import { NoticeMarquee } from './components/NoticeMarquee';
import { Hero } from './components/Hero';
import { QuickAccess } from './components/QuickAccess';
import { AboutSection } from './components/AboutSection';
import { HistorySection } from './components/HistorySection';
import { ManagementSection } from './components/ManagementSection';
import { AcademicsSection } from './components/AcademicsSection';
import { CampusFacilitiesSection } from './components/CampusFacilitiesSection';
import { LibrarySection } from './components/LibrarySection';
import { StudentLifeSection } from './components/StudentLifeSection';
import { EventsSection } from './components/EventsSection';
import { GallerySection } from './components/GallerySection';
import { VideoGallerySection } from './components/VideoGallerySection';
import { AdmissionsSection } from './components/AdmissionsSection';
import { RulesUniformSection } from './components/RulesUniformSection';
import { StaffSection } from './components/StaffSection';
import { ContactSection } from './components/ContactSection';
import { Footer } from './components/Footer';

import { AdminLogin } from './components/admin/AdminLogin';
import { AdminDashboard } from './components/admin/AdminDashboard';

import { 
  INITIAL_NOTICES, 
  INITIAL_EVENTS, 
  INITIAL_GALLERY, 
  INITIAL_VIDEOS, 
  INITIAL_STAFF, 
  INITIAL_SITE_SETTINGS,
  INITIAL_FACILITIES
} from './data/schoolData';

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
  MediaItem
} from './types';
import { 
  fetchCollection, 
  fetchDocument, 
  createDocument, 
  saveDocument, 
  removeDocument, 
  auth, 
  onAuthStateChanged, 
  signOut 
} from './lib/firebase';

export function App() {
  const [activeTab, setActiveTab] = useState<string>('home');
  const [isAdminOpen, setIsAdminOpen] = useState<boolean>(false);
  const [adminEmail, setAdminEmail] = useState<string | null>(null);

  // Core CMS States
  const [notices, setNotices] = useState<Notice[]>(INITIAL_NOTICES);
  const [events, setEvents] = useState<SchoolEvent[]>(INITIAL_EVENTS);
  const [gallery, setGallery] = useState<GalleryImage[]>(INITIAL_GALLERY);
  const [videos, setVideos] = useState<VideoItem[]>(INITIAL_VIDEOS);
  const [staff, setStaff] = useState<StaffMember[]>(INITIAL_STAFF);
  const [facilities, setFacilities] = useState<Facility[]>(INITIAL_FACILITIES);
  const [inquiries, setInquiries] = useState<Inquiry[]>([]);
  const [siteSettings, setSiteSettings] = useState<SiteSettings>(INITIAL_SITE_SETTINGS);
  const [sectionsData, setSectionsData] = useState<Record<string, SectionContent>>({});
  const [mediaItems, setMediaItems] = useState<MediaItem[]>([]);

  const [selectedNoticeModal, setSelectedNoticeModal] = useState<Notice | null>(null);

  const fetchMediaAssets = async () => {
    try {
      const items = await fetchCollection<MediaItem>('media');
      setMediaItems(items);
    } catch (e) {
      console.log('Error fetching media library assets:', e);
    }
  };

  // Handle initial /admin path in URL and browser history
  useEffect(() => {
    if (typeof window !== 'undefined') {
      const path = window.location.pathname;
      if (path.startsWith('/admin') || window.location.hash === '#admin') {
        setIsAdminOpen(true);
      }

      const handlePopState = () => {
        if (window.location.pathname.startsWith('/admin') || window.location.hash === '#admin') {
          setIsAdminOpen(true);
        } else {
          setIsAdminOpen(false);
        }
      };

      window.addEventListener('popstate', handlePopState);
      return () => window.removeEventListener('popstate', handlePopState);
    }
  }, []);

  // Listen to Firebase Auth state as the single source of truth
  useEffect(() => {
    const unsubscribe = onAuthStateChanged(auth, (user) => {
      if (user) {
        setAdminEmail(user.email || 'Admin');
      } else {
        setAdminEmail(null);
      }
    });

    return () => unsubscribe();
  }, []);

  // Load from Firestore or Fallback to Seed Data
  useEffect(() => {
    const loadFirestoreData = async () => {
      try {
        const firestoreNotices = await fetchCollection<Notice>('notices');
        if (firestoreNotices.length > 0) setNotices(firestoreNotices);

        const firestoreEvents = await fetchCollection<SchoolEvent>('events');
        if (firestoreEvents.length > 0) setEvents(firestoreEvents);

        const firestoreGallery = await fetchCollection<GalleryImage>('gallery');
        if (firestoreGallery.length > 0) setGallery(firestoreGallery);

        const firestoreVideos = await fetchCollection<VideoItem>('videos');
        if (firestoreVideos.length > 0) setVideos(firestoreVideos);

        const firestoreStaff = await fetchCollection<StaffMember>('staff');
        if (firestoreStaff.length > 0) setStaff(firestoreStaff);

        const firestoreFacilities = await fetchCollection<Facility>('facilities');
        if (firestoreFacilities.length > 0) setFacilities(firestoreFacilities);

        const firestoreInquiries = await fetchCollection<Inquiry>('inquiries');
        if (firestoreInquiries.length > 0) setInquiries(firestoreInquiries);

        const firestoreSections = await fetchCollection<SectionContent>('sections');
        if (firestoreSections.length > 0) {
          const map: Record<string, SectionContent> = {};
          firestoreSections.forEach(s => {
            if (s.id) map[s.id] = s;
          });
          setSectionsData(map);
        }

        const firestoreSettings = await fetchDocument<SiteSettings>('siteSettings', 'main');
        if (firestoreSettings) {
          setSiteSettings(firestoreSettings);
        }

        await fetchMediaAssets();
      } catch (err) {
        console.log('Running with initial offline/seeded state.');
      }
    };
    loadFirestoreData();
  }, []);

  // Section Save Callback
  const handleSaveSection = async (sectionId: string, data: SectionContent) => {
    await saveDocument('sections', sectionId, data);
    setSectionsData(prev => ({ ...prev, [sectionId]: data }));
  };

  const handleSaveAllSections = async (updatedMap: Record<string, SectionContent>) => {
    for (const key of Object.keys(updatedMap)) {
      await saveDocument('sections', key, updatedMap[key]);
    }
    setSectionsData(updatedMap);
  };

  // Handlers for Collections
  const handleAddNotice = async (noticeData: Partial<Notice>) => {
    const newNotice: Notice = {
      id: `not-${Date.now()}`,
      title: noticeData.title || '',
      content: noticeData.content || '',
      category: noticeData.category || 'General',
      date: noticeData.date || new Date().toISOString().split('T')[0],
      isPinned: true,
      createdAt: Date.now()
    };
    const docId = await createDocument('notices', newNotice);
    if (docId) {
      newNotice.id = docId;
    }
    setNotices([newNotice, ...notices]);
  };

  const handleDeleteNotice = async (id: string) => {
    await removeDocument('notices', id);
    setNotices(notices.filter(n => n.id !== id));
  };

  const handleAddEvent = async (evtData: Partial<SchoolEvent>) => {
    const newEvt: SchoolEvent = {
      id: `evt-${Date.now()}`,
      title: evtData.title || '',
      date: evtData.date || new Date().toISOString().split('T')[0],
      category: evtData.category || 'Celebration',
      description: evtData.description || '',
      coverImage: evtData.coverImage || 'https://images.unsplash.com/photo-1523580494863-6f3031224c94?auto=format&fit=crop&w=1200&q=80',
      isPublished: true,
      createdAt: Date.now()
    };
    const docId = await createDocument('events', newEvt);
    if (docId) {
      newEvt.id = docId;
    }
    setEvents([newEvt, ...events]);
  };

  const handleDeleteEvent = async (id: string) => {
    await removeDocument('events', id);
    setEvents(events.filter(e => e.id !== id));
  };

  const handleAddGalleryImage = async (imgData: Partial<GalleryImage>) => {
    const newImg: GalleryImage = {
      id: `gal-${Date.now()}`,
      title: imgData.title || '',
      imageUrl: imgData.imageUrl || '',
      category: imgData.category || 'Campus',
      caption: imgData.caption || '',
      altText: imgData.title || 'School photo',
      createdAt: Date.now()
    };
    const docId = await createDocument('gallery', newImg);
    if (docId) {
      newImg.id = docId;
    }
    setGallery([newImg, ...gallery]);
  };

  const handleDeleteGalleryImage = async (id: string) => {
    await removeDocument('gallery', id);
    setGallery(gallery.filter(g => g.id !== id));
  };

  const handleAddVideo = async (vidData: Partial<VideoItem>) => {
    const newVid: VideoItem = {
      id: `vid-${Date.now()}`,
      title: vidData.title || '',
      videoUrl: vidData.videoUrl || '',
      category: vidData.category || 'School Function',
      description: vidData.description || '',
      createdAt: Date.now()
    };
    const docId = await createDocument('videos', newVid);
    if (docId) {
      newVid.id = docId;
    }
    setVideos([newVid, ...videos]);
  };

  const handleDeleteVideo = async (id: string) => {
    await removeDocument('videos', id);
    setVideos(videos.filter(v => v.id !== id));
  };

  const handleAddStaff = async (staffData: Partial<StaffMember>) => {
    const newMember: StaffMember = {
      id: `stf-${Date.now()}`,
      name: staffData.name || '',
      designation: staffData.designation || 'Teacher',
      department: staffData.department || 'Academics',
      qualification: staffData.qualification || '',
      imageUrl: staffData.imageUrl || '',
      type: staffData.type || 'Teaching'
    };
    const docId = await createDocument('staff', newMember);
    if (docId) {
      newMember.id = docId;
    }
    setStaff([newMember, ...staff]);
  };

  const handleDeleteStaff = async (id: string) => {
    await removeDocument('staff', id);
    setStaff(staff.filter(s => s.id !== id));
  };

  const handleAddFacility = async (facData: Partial<Facility>) => {
    const newFac: Facility = {
      id: `fac-${Date.now()}`,
      name: facData.name || '',
      category: facData.category || 'Infrastructure',
      description: facData.description || '',
      imageUrl: facData.imageUrl || '',
      features: facData.features || [],
      isHidden: false
    };
    const docId = await createDocument('facilities', newFac);
    if (docId) {
      newFac.id = docId;
    }
    setFacilities([newFac, ...facilities]);
  };

  const handleDeleteFacility = async (id: string) => {
    await removeDocument('facilities', id);
    setFacilities(facilities.filter(f => f.id !== id));
  };

  const handleUpdateInquiryStatus = async (id: string, status: 'New' | 'Contacted' | 'Resolved') => {
    await saveDocument('inquiries', id, { status });
    setInquiries(inquiries.map(inq => inq.id === id ? { ...inq, status } : inq));
  };

  const handleUpdateSiteSettings = async (newSettings: Partial<SiteSettings>) => {
    const updated = { ...siteSettings, ...newSettings };
    await saveDocument('siteSettings', 'main', updated);
    setSiteSettings(updated);
  };

  const handleLogout = async () => {
    try {
      await signOut(auth);
    } catch (e) {
      console.error('Sign out error:', e);
    }
    setAdminEmail(null);
    setIsAdminOpen(false);
  };

  // If Admin Portal is active
  if (isAdminOpen) {
    if (!adminEmail) {
      return (
        <AdminLogin 
          onLoginSuccess={(email) => setAdminEmail(email)}
          onBackToSite={() => setIsAdminOpen(false)}
        />
      );
    }

    return (
      <AdminDashboard 
        adminEmail={adminEmail}
        notices={notices}
        events={events}
        gallery={gallery}
        videos={videos}
        staff={staff}
        facilities={facilities}
        inquiries={inquiries}
        siteSettings={siteSettings}
        sectionsData={sectionsData}
        mediaItems={mediaItems}
        onRefreshMedia={fetchMediaAssets}
        onSaveSection={handleSaveSection}
        onSaveAllSections={handleSaveAllSections}
        onAddNotice={handleAddNotice}
        onDeleteNotice={handleDeleteNotice}
        onAddEvent={handleAddEvent}
        onDeleteEvent={handleDeleteEvent}
        onAddGalleryImage={handleAddGalleryImage}
        onDeleteGalleryImage={handleDeleteGalleryImage}
        onAddVideo={handleAddVideo}
        onDeleteVideo={handleDeleteVideo}
        onAddStaff={handleAddStaff}
        onDeleteStaff={handleDeleteStaff}
        onAddFacility={handleAddFacility}
        onDeleteFacility={handleDeleteFacility}
        onUpdateInquiryStatus={handleUpdateInquiryStatus}
        onUpdateSiteSettings={handleUpdateSiteSettings}
        onLogout={handleLogout}
        onBackToSite={() => setIsAdminOpen(false)}
      />
    );
  }

  return (
    <div className="min-h-screen bg-white text-slate-900 font-sans flex flex-col selection:bg-amber-400 selection:text-slate-950">
      
      {/* Header */}
      <Header 
        activeTab={activeTab}
        setActiveTab={setActiveTab}
        onOpenAdmin={() => setIsAdminOpen(true)}
        siteSettings={siteSettings}
      />

      {/* Notice Marquee Banner */}
      <NoticeMarquee 
        notices={notices}
        onSelectNotice={(n) => setSelectedNoticeModal(n)}
        onViewAllNotices={() => {
          setActiveTab('home');
          const noticeEl = document.getElementById('notices-anchor');
          if (noticeEl) noticeEl.scrollIntoView({ behavior: 'smooth' });
        }}
      />

      {/* Tab Pages */}
      <main className="flex-1">
        {activeTab === 'home' && (
          <>
            <Hero 
              content={sectionsData.homepage || sectionsData.hero}
              onExplore={() => {
                const el = document.getElementById('quick-nav');
                if (el) el.scrollIntoView({ behavior: 'smooth' });
                else setActiveTab('campus');
              }}
              onApply={() => setActiveTab('admissions')}
            />

            <div id="quick-nav">
              <QuickAccess onSelectTab={setActiveTab} />
            </div>

            <AboutSection content={sectionsData.about} siteSettings={siteSettings} />
            <HistorySection content={sectionsData.history} />
            <ManagementSection content={sectionsData.management} siteSettings={siteSettings} />
            <AcademicsSection content={sectionsData.academics} />
            <CampusFacilitiesSection facilities={facilities} content={sectionsData.facilities || sectionsData.campus} />
            <LibrarySection content={sectionsData.library} />
            <StudentLifeSection content={sectionsData.studentLife || sectionsData.student_life} />
            <EventsSection events={events} />
            <GallerySection images={gallery} />
            <VideoGallerySection videos={videos} />
            <AdmissionsSection content={sectionsData.admissions} />
            <RulesUniformSection content={sectionsData.rules || sectionsData.uniform} />
            <StaffSection staff={staff} />
            <ContactSection content={sectionsData.contact} siteSettings={siteSettings} />
          </>
        )}

        {activeTab === 'about' && (
          <div className="pt-4">
            <AboutSection content={sectionsData.about} siteSettings={siteSettings} />
            <HistorySection content={sectionsData.history} />
            <ManagementSection content={sectionsData.management} siteSettings={siteSettings} />
          </div>
        )}

        {activeTab === 'academics' && (
          <div className="pt-4">
            <AcademicsSection content={sectionsData.academics} />
            <LibrarySection content={sectionsData.library} />
          </div>
        )}

        {activeTab === 'campus' && (
          <div className="pt-4">
            <CampusFacilitiesSection facilities={facilities} content={sectionsData.facilities || sectionsData.campus} />
            <LibrarySection content={sectionsData.library} />
          </div>
        )}

        {activeTab === 'student-life' && (
          <div className="pt-4">
            <StudentLifeSection content={sectionsData.studentLife || sectionsData.student_life} />
            <VideoGallerySection videos={videos} />
          </div>
        )}

        {activeTab === 'events' && (
          <div className="pt-4">
            <EventsSection events={events} />
            <VideoGallerySection videos={videos} />
          </div>
        )}

        {activeTab === 'gallery' && (
          <div className="pt-4">
            <GallerySection images={gallery} />
          </div>
        )}

        {activeTab === 'admissions' && (
          <div className="pt-4">
            <AdmissionsSection content={sectionsData.admissions} />
          </div>
        )}

        {activeTab === 'rules-uniform' && (
          <div className="pt-4">
            <RulesUniformSection content={sectionsData.rules || sectionsData.uniform} />
          </div>
        )}

        {activeTab === 'contact' && (
          <div className="pt-4">
            <ContactSection content={sectionsData.contact} siteSettings={siteSettings} />
            <StaffSection staff={staff} />
          </div>
        )}
      </main>

      {/* Footer */}
      <Footer 
        onSelectTab={setActiveTab}
        onOpenAdmin={() => setIsAdminOpen(true)}
        siteSettings={siteSettings}
      />

      {/* Notice Detail Modal */}
      {selectedNoticeModal && (
        <div className="fixed inset-0 z-50 bg-slate-950/80 backdrop-blur-xs flex items-center justify-center p-4">
          <div className="bg-white rounded-2xl max-w-md w-full p-6 space-y-4 shadow-2xl relative">
            <span className="text-[10px] font-bold uppercase tracking-wider bg-amber-100 text-amber-900 px-2.5 py-1 rounded">
              {selectedNoticeModal.category} • {selectedNoticeModal.date}
            </span>

            <h3 className="text-xl font-bold font-serif text-slate-900">
              {selectedNoticeModal.title}
            </h3>

            <p className="text-xs text-slate-700 leading-relaxed">
              {selectedNoticeModal.content}
            </p>

            <button
              onClick={() => setSelectedNoticeModal(null)}
              className="w-full bg-sky-900 hover:bg-sky-950 text-white font-bold text-xs py-2.5 rounded-xl transition"
            >
              Close Announcement
            </button>
          </div>
        </div>
      )}

    </div>
  );
}

export default App;
