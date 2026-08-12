export interface Notice {
  id: string;
  title: string;
  date: string;
  content: string;
  category: 'General' | 'Admission' | 'Exam' | 'Event' | 'Holiday';
  isPinned?: boolean;
  linkUrl?: string;
  createdAt: number;
}

export interface SchoolEvent {
  id: string;
  title: string;
  date: string;
  category: 'Academic' | 'Sports' | 'Cultural' | 'Celebration' | 'School Function';
  description: string;
  coverImage: string;
  photoGallery?: string[];
  videoUrl?: string;
  isPublished: boolean;
  createdAt: number;
}

export interface GalleryImage {
  id: string;
  title: string;
  imageUrl: string;
  category: 'Campus' | 'Events' | 'Sports' | 'Science Labs' | 'Cultural' | 'Faculty' | 'Student Life';
  caption: string;
  altText: string;
  order?: number;
  createdAt: number;
}

export interface VideoItem {
  id: string;
  title: string;
  videoUrl: string;
  thumbnailUrl?: string;
  category: string;
  description: string;
  createdAt: number;
}

export interface Facility {
  id: string;
  name: string;
  category: string;
  description: string;
  imageUrl: string;
  features: string[];
  isHidden?: boolean;
  order?: number;
}

export interface StaffMember {
  id: string;
  name: string;
  designation: string;
  department: string;
  qualification: string;
  description?: string;
  imageUrl?: string;
  type: 'Teaching' | 'Non-Teaching' | 'Management';
  order?: number;
}

export interface AdmissionEligibility {
  className: string;
  minAge: string;
  maxAge: string;
  requirements: string;
}

export interface UniformRule {
  classCategory: string;
  season: 'Summer' | 'Winter' | 'P.T. / House';
  gender: 'Boys' | 'Girls' | 'All';
  description: string;
}

export interface Inquiry {
  id: string;
  parentName: string;
  childName: string;
  seekingClass: string;
  phone: string;
  email: string;
  message: string;
  status: 'New' | 'Contacted' | 'Resolved';
  createdAt: number;
}

export interface AdminUser {
  id: string;
  email: string;
  role: 'OWNER' | 'ADMIN' | 'EDITOR';
  name: string;
  isDisabled?: boolean;
  createdAt?: number;
  lastLogin?: string;
}

export interface SiteSettings {
  schoolName: string;
  address: string;
  phonePrimary: string;
  phoneSecondary: string;
  emailPrimary: string;
  affiliationNo: string;
  boardName: string;
  principalName: string;
  principalMessage: string;
  mapEmbedUrl: string;
  googleMapsUrl?: string;
  whatsappNumber?: string;
  establishedYear: string;
  facebookUrl?: string;
  instagramUrl?: string;
  youtubeUrl?: string;
  twitterUrl?: string;
  footerText?: string;
  metaTitle?: string;
  metaDescription?: string;
  metaKeywords?: string;
  ogImageUrl?: string;
}

export interface SectionContent {
  id: string;
  heading?: string;
  subheading?: string;
  content?: string;
  bgImage?: string;
  bgOverlay?: number; // Opacity 0 to 1
  mainImage?: string;
  btn1Text?: string;
  btn1Url?: string;
  btn2Text?: string;
  btn2Url?: string;
  extraData?: Record<string, any>;
}
