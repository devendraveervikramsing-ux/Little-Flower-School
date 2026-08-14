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
  externalUrl?: string;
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

export interface MediaItem {
  id: string;
  title: string;
  type: 'image' | 'video';
  url: string;
  storagePath?: string;
  size: number; // in bytes
  fileType: string; // mime type e.g. image/png, video/mp4
  category?: string;
  altText?: string;
  createdAt: number;
}

export interface ThemeSettings {
  primaryColor: string;
  secondaryColor: string;
  accentColor: string;
  bgColor: string;
  textColor: string;
  headingFont: string;
  bodyFont: string;
  borderRadius: 'none' | 'sm' | 'md' | 'lg' | 'full';
  headerStyle: 'standard' | 'floating' | 'centered';
  enableAnimations: boolean;
}

export interface NavigationItem {
  id: string;
  label: string;
  href: string;
  order: number;
  isVisible: boolean;
  isExternal?: boolean;
}

export interface SEOConfig {
  metaTitle: string;
  metaDescription: string;
  metaKeywords: string;
  ogImageUrl: string;
  faviconUrl?: string;
  canonicalUrl?: string;
}

export interface SiteSettings {
  schoolName: string;
  logoUrl?: string;
  footerLogoUrl?: string;
  faviconUrl?: string;
  address: string;
  phonePrimary: string;
  phoneSecondary: string;
  emailPrimary: string;
  affiliationNo: string;
  boardName: string;
  principalName: string;
  principalMessage: string;
  principalPhotoUrl?: string;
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
  name?: string;
  isHidden?: boolean;
  order?: number;
  heading?: string;
  subheading?: string;
  content?: string;
  bgImage?: string;
  bgVideoUrl?: string;
  bgOverlay?: number; // Opacity 0 to 1
  bgColor?: string;
  textColor?: string;
  mainImage?: string;
  mainVideoUrl?: string;
  btn1Text?: string;
  btn1Url?: string;
  btn2Text?: string;
  btn2Url?: string;
  fontSize?: string; // e.g. 'text-base', 'text-lg', 'text-xl'
  fontWeight?: string; // e.g. 'font-normal', 'font-semibold', 'font-bold'
  alignment?: 'left' | 'center' | 'right';
  paddingY?: 'py-4' | 'py-8' | 'py-12' | 'py-16' | 'py-24';
  extraData?: Record<string, any>;
}

