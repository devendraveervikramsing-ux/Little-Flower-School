import { 
  Notice, 
  SchoolEvent, 
  GalleryImage, 
  VideoItem, 
  Facility, 
  StaffMember, 
  AdmissionEligibility, 
  UniformRule, 
  SiteSettings
} from '../types';

import logoImg from '../assets/images/lfs_school_logo_hd.png';
import heroBuildingImg from '../assets/images/lfs_main1_hero.jpg';
import scienceLabImg from '../assets/images/lfs_science_lab_1786296616771.jpg';
import culturalEventImg from '../assets/images/lfs_cultural_event_1786296632301.jpg';

export const OFFICIAL_LOGO_URL = logoImg;
export const OFFICIAL_LOGO_EXTERNAL_URL = "https://lfsfaizabad.in/images/logo.gif";
export const HERO_BUILDING_URL = heroBuildingImg;
export const HERO_BUILDING_EXTERNAL_URL = "https://lfsfaizabad.in/images/main1.jpg";
export const SCIENCE_LAB_URL = scienceLabImg;
export const CULTURAL_EVENT_URL = culturalEventImg;

export const INITIAL_SITE_SETTINGS: SiteSettings = {
  schoolName: "Little Flower School",
  address: "Kalyan Bhadarsa, Ayodhya, Uttar Pradesh - 224209, India",
  phonePrimary: "7007527018",
  phoneSecondary: "05278-222300",
  emailPrimary: "lfsfaizabad@gmail.com",
  affiliationNo: "Affiliated to CISCE (Council for the Indian School Certificate Examinations, New Delhi)",
  boardName: "CISCE (ICSE / ISC)",
  principalName: "Rev. Fr. Principal",
  principalMessage: "Welcome to Little Flower School, Kalyan Bhadarsa, Ayodhya. Our institution is dedicated to holistic education where knowledge meets character. Guided by the values of St. Thérèse of Lisieux, we nurture academic excellence, discipline, moral integrity, and social responsibility in every student.",
  mapEmbedUrl: "https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d3565.34211123!2d82.138!3d26.685!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x0%3A0x0!2zMjbCsDQxJzA2LjAiTiA4MsKwMDgnMTYuOCJF!5e0!3m2!1sen!2sin!4v1650000000000!5m2!1sen!2sin",
  establishedYear: "2015"
};

export const INITIAL_NOTICES: Notice[] = [
  {
    id: "not-01",
    title: "Admissions Open for Academic Year 2025-26 (LKG to Class IX & Class XI)",
    date: "2025-02-15",
    content: "Registration forms for admission to LKG, Class I-IX, and Class XI (Science & Commerce streams) for the academic session 2025-26 are now available at the school administrative counter and online. Parents are requested to review eligibility guidelines before submission.",
    category: "Admission",
    isPinned: true,
    createdAt: Date.now() - 10000
  },
  {
    id: "not-02",
    title: "Decennial Celebration 'The Golden Heart' Highlights & Alumni Meet",
    date: "2025-02-10",
    content: "Little Flower School successfully commemorated 10 years of educational service in Kalyan Bhadarsa, Ayodhya. Photo albums and event recordings of 'The Golden Heart Decennial Celebration' are published in the Gallery section.",
    category: "Event",
    isPinned: true,
    createdAt: Date.now() - 20000
  },
  {
    id: "not-03",
    title: "CISCE ICSE Class X & ISC Class XII Board Examination Schedule",
    date: "2025-02-01",
    content: "Admit cards and instructions for candidates appearing in CISCE Board Examinations have been issued. Practical examinations commence as per the published council date sheet.",
    category: "Exam",
    isPinned: false,
    createdAt: Date.now() - 30000
  },
  {
    id: "not-04",
    title: "Annual Sports Meet & Inter-House Band Competition",
    date: "2025-01-20",
    content: "Congratulations to Red House and Blue House for outstanding performances in the Annual Sports Meet and School Brass Band parade.",
    category: "General",
    isPinned: false,
    createdAt: Date.now() - 40000
  }
];

export const INITIAL_EVENTS: SchoolEvent[] = [
  {
    id: "evt-01",
    title: "Decennial Celebration 'The Golden Heart 2025-26'",
    date: "2025-01-25",
    category: "Celebration",
    description: "A momentous occasion celebrating 10 glorious years of Little Flower School, Kalyan Bhadarsa, Ayodhya. The decennial event featured lamp lighting by dignitaries, interfaith choir performances, classical dance routines, and felicitation of long-serving staff members.",
    coverImage: CULTURAL_EVENT_URL,
    photoGallery: [
      CULTURAL_EVENT_URL,
      HERO_BUILDING_URL,
      SCIENCE_LAB_URL
    ],
    videoUrl: "https://www.youtube.com/watch?v=dQw4w9WgXcQ",
    isPublished: true,
    createdAt: Date.now() - 50000
  },
  {
    id: "evt-02",
    title: "76th Republic Day Parade & Patriotic Rangoli Exhibition",
    date: "2025-01-26",
    category: "School Function",
    description: "The 76th Republic Day was celebrated with great fervor on campus. Flag hoisting by Rev. Fr. Principal was followed by a disciplined parade by the School Brass Band and colorful tri-color floral rangoli creation by students and teachers.",
    coverImage: "https://images.unsplash.com/photo-1532375810709-75b1da00537c?auto=format&fit=crop&w=1200&q=80",
    isPublished: true,
    createdAt: Date.now() - 60000
  },
  {
    id: "evt-03",
    title: "Investiture Ceremony & Student Council Installation",
    date: "2024-08-15",
    category: "Academic",
    description: "The newly elected Student Council members were officially pinned with sashes and badges by Rev. Fr. Principal. House Captains took the solemn oath to uphold the school motto 'To Be Inspired... But To Inspire'.",
    coverImage: "https://images.unsplash.com/photo-1544717305-2782549b5136?auto=format&fit=crop&w=1200&q=80",
    isPublished: true,
    createdAt: Date.now() - 70000
  },
  {
    id: "evt-04",
    title: "Annual Science & Innovation Exhibition",
    date: "2024-11-10",
    category: "Academic",
    description: "Students showcased working models in Physics, Chemistry, Biology, and Robotics. Experiments conducted live in science laboratories received accolades from visiting education inspectors.",
    coverImage: SCIENCE_LAB_URL,
    isPublished: true,
    createdAt: Date.now() - 80000
  }
];

export const INITIAL_GALLERY: GalleryImage[] = [
  {
    id: "gal-01",
    title: "Grand School Elevation & Campus Drive",
    imageUrl: HERO_BUILDING_URL,
    category: "Campus",
    caption: "The majestic main building of Little Flower School in Kalyan Bhadarsa, Ayodhya, U.P.",
    altText: "Exterior view of Little Flower School building with school buses",
    createdAt: Date.now() - 1000
  },
  {
    id: "gal-02",
    title: "Chemistry & Biology Practical Session",
    imageUrl: SCIENCE_LAB_URL,
    category: "Science Labs",
    caption: "Senior secondary students conducting chemical analysis in white lab coats",
    altText: "Students working in school chemistry laboratory",
    createdAt: Date.now() - 2000
  },
  {
    id: "gal-03",
    title: "Classical Dance Performance",
    imageUrl: CULTURAL_EVENT_URL,
    category: "Cultural",
    caption: "Students performing Bharatanatyam during the Annual Day Celebration",
    altText: "Classical dancers performing on auditorium stage",
    createdAt: Date.now() - 3000
  },
  {
    id: "gal-04",
    title: "School Band Ceremonial March",
    imageUrl: "https://images.unsplash.com/photo-1514525253161-7a46d19cd819?auto=format&fit=crop&w=1200&q=80",
    category: "Student Life",
    caption: "The Little Flower School Brass Band in ceremonial uniform",
    altText: "School brass band marching with instruments",
    createdAt: Date.now() - 4000
  },
  {
    id: "gal-05",
    title: "Campus Reception & Visitor Lounge",
    imageUrl: "https://images.unsplash.com/photo-1497366216548-37526070297c?auto=format&fit=crop&w=1200&q=80",
    category: "Campus",
    caption: "Welcoming reception lobby and St. Thérèse bulletin section",
    altText: "School administrative reception and seating hall",
    createdAt: Date.now() - 5000
  },
  {
    id: "gal-06",
    title: "Teaching Faculty Group Photo",
    imageUrl: "https://images.unsplash.com/photo-1577896851231-70ef18881754?auto=format&fit=crop&w=1200&q=80",
    category: "Faculty",
    caption: "Rev. Fr. Principal with teaching staff members on Independence Day",
    altText: "School principal and teachers group photograph",
    createdAt: Date.now() - 6000
  }
];

export const INITIAL_VIDEOS: VideoItem[] = [
  {
    id: "vid-01",
    title: "Decennial Celebration 2025-26 - 'The Golden Heart' Cultural Highlights",
    videoUrl: "https://www.youtube.com/embed/dQw4w9WgXcQ",
    thumbnailUrl: CULTURAL_EVENT_URL,
    category: "Events",
    description: "Glimpses of the 10th anniversary celebrations, stage plays, and choir performances at Little Flower School, Ayodhya.",
    createdAt: Date.now() - 1000
  },
  {
    id: "vid-02",
    title: "School Brass Band Performance at Annual Sports Meet",
    videoUrl: "https://www.youtube.com/embed/dQw4w9WgXcQ",
    thumbnailUrl: "https://images.unsplash.com/photo-1514525253161-7a46d19cd819?auto=format&fit=crop&w=1200&q=80",
    category: "Sports & Band",
    description: "Watch the synchronized march past and musical tunes presented by the school brass band.",
    createdAt: Date.now() - 2000
  }
];

export const INITIAL_FACILITIES: Facility[] = [
  {
    id: "fac-01",
    name: "Modern Science Laboratories",
    category: "Academics & Practical Learning",
    description: "Fully equipped Physics, Chemistry, and Biology laboratories designed as per CISCE norms. Students perform individual practical experiments under teacher guidance.",
    imageUrl: SCIENCE_LAB_URL,
    features: [
      "Separate Physics, Chemistry & Biology Workstations",
      "Chemical safety hoods, sinks & gas burners",
      "High-precision compound microscopes & apparatus",
      "Strict safety protocols and protective lab coats"
    ]
  },
  {
    id: "fac-02",
    name: "Computer Science Laboratory",
    category: "Technology",
    description: "State-of-the-art computer lab with high-speed internet connectivity, LED monitors, modern programming tools (Java, Python, C++), and UPS power backup.",
    imageUrl: "https://images.unsplash.com/photo-1516321318423-f06f85e504b3?auto=format&fit=crop&w=1200&q=80",
    features: [
      "1:1 Student to Computer Ratio during practicals",
      "High-speed fiber-optic broadbrand connection",
      "CISCE Java & ICT curriculum software tools",
      "Air-conditioned environment with power redundancy"
    ]
  },
  {
    id: "fac-03",
    name: "Central Library & Resource Center",
    category: "Knowledge Center",
    description: "A serene reading environment stocked with thousands of reference books, encyclopedias, CISCE board preparation guides, storybooks, and national daily newspapers.",
    imageUrl: "https://images.unsplash.com/photo-1521587760476-6c12a4b040da?auto=format&fit=crop&w=1200&q=80",
    features: [
      "Over 5,000+ curated volumes & reference sets",
      "Subscribed educational periodicals & newspapers",
      "Dedicated reading tables for quiet study",
      "Digital library cataloging system"
    ]
  },
  {
    id: "fac-04",
    name: "School Brass Band & Music Studio",
    category: "Co-Curricular",
    description: "Our renowned school band unit trains students in brass trumpets, trombones, drums, keyboards, and traditional instruments for state and ceremonial events.",
    imageUrl: "https://images.unsplash.com/photo-1514525253161-7a46d19cd819?auto=format&fit=crop&w=1200&q=80",
    features: [
      "Professional band instructor & brass instruments",
      "School band parade marching drills",
      "Keyboard, Conga drums & choir vocal training",
      "Inter-house cultural music competitions"
    ]
  },
  {
    id: "fac-05",
    name: "Playground & Sports Infrastructure",
    category: "Physical Education",
    description: "Spacious outdoor sports ground facilitating football, cricket, volleyball, athletics track, badminton, and outdoor physical drills under expert PE teachers.",
    imageUrl: "https://images.unsplash.com/photo-1526232761682-d26e03ac148e?auto=format&fit=crop&w=1200&q=80",
    features: [
      "Volleyball court & Cricket pitch",
      "Outdoor athletics field & march past track",
      "Indoor games (Table Tennis, Chess, Carrom)",
      "Annual sports day and house trophies"
    ]
  },
  {
    id: "fac-06",
    name: "Safety, CCTV & Transport Fleet",
    category: "Security & Transport",
    description: "Comprehensive campus surveillance with 24x7 CCTV cameras, filtered RO drinking water, power generator backup, and fleet of safe yellow school buses covering Ayodhya and Faizabad routes.",
    imageUrl: HERO_BUILDING_URL,
    features: [
      "GPS-enabled school buses with trained drivers & conductors",
      "CCTV camera coverage across hallways & perimeter",
      "RO purified chilled drinking water systems",
      "First aid room with attending health assistant"
    ]
  }
];

export const INITIAL_STAFF: StaffMember[] = [
  {
    id: "stf-01",
    name: "Rev. Fr. Principal",
    designation: "Principal & Head of Institution",
    department: "Administration",
    qualification: "M.A., M.Ed., Ph.D. (Educ.)",
    type: "Management"
  },
  {
    id: "stf-02",
    name: "Sister Vice-Principal",
    designation: "Vice-Principal & Academic Coordinator",
    department: "Administration",
    qualification: "M.Sc., B.Ed.",
    type: "Management"
  },
  {
    id: "stf-03",
    name: "Senior Physics Faculty",
    designation: "PGT Physics (Class XI-XII)",
    department: "Science Department",
    qualification: "M.Sc. Physics, B.Ed.",
    type: "Teaching"
  },
  {
    id: "stf-04",
    name: "Senior Chemistry Faculty",
    designation: "PGT Chemistry (Class XI-XII)",
    department: "Science Department",
    qualification: "M.Sc. Chemistry, B.Ed.",
    type: "Teaching"
  },
  {
    id: "stf-05",
    name: "Mathematics Faculty",
    designation: "TGT Mathematics (Class VI-X)",
    department: "Mathematics",
    qualification: "M.Sc. Mathematics, B.Ed.",
    type: "Teaching"
  },
  {
    id: "stf-06",
    name: "English Language Faculty",
    designation: "TGT English Literature",
    department: "Languages",
    qualification: "M.A. English, B.Ed.",
    type: "Teaching"
  }
];

export const ELIGIBILITY_CRITERIA: AdmissionEligibility[] = [
  {
    className: "L.K.G. (Lower Kindergarten)",
    minAge: "3 Years 6 Months",
    maxAge: "4 Years 6 Months",
    requirements: "Original Birth Certificate from Municipal Corporation / Gram Panchayat, Passport photos, Parent interview."
  },
  {
    className: "U.K.G. (Upper Kindergarten)",
    minAge: "4 Years 6 Months",
    maxAge: "5 Years 6 Months",
    requirements: "Transfer Certificate / Previous Nursery Report Card, Birth Certificate copy, 4 Passport photos."
  },
  {
    className: "Class I",
    minAge: "5 Years 6 Months",
    maxAge: "6 Years 6 Months",
    requirements: "Original Transfer Certificate from recognized school, Marksheet, Aadhar Card copy, Medical fitness form."
  },
  {
    className: "Class II to Class V",
    minAge: "6 Years 6 Months+",
    maxAge: "As per CISCE Norms",
    requirements: "Written Entrance Test in English & Mathematics, TC counter-signed by Education Officer."
  },
  {
    className: "Class VI to Class IX",
    minAge: "As per Board Norms",
    maxAge: "As per Board Norms",
    requirements: "Admission Test in English, Mathematics & Science, Original TC, Character Certificate, Previous Report Card."
  },
  {
    className: "Class XI (Science / Commerce)",
    minAge: "Post ICSE / Class X Pass",
    maxAge: "As per CISCE Norms",
    requirements: "ICSE / Class X Board Marksheet, Transfer Certificate, Migration Certificate (for non-ICSE boards), Conduct Certificate."
  }
];

export const UNIFORM_RULES: UniformRule[] = [
  {
    classCategory: "LKG & UKG",
    season: "Summer",
    gender: "Boys",
    description: "Light blue short-sleeved shirt with school crest badge, navy blue shorts, black leather shoes, navy blue socks with sky blue stripes, school tie and belt."
  },
  {
    classCategory: "LKG & UKG",
    season: "Summer",
    gender: "Girls",
    description: "Light blue short-sleeved shirt, navy blue tunic with school crest, black leather shoes, white ribbons/hairband, navy blue socks with sky blue stripes."
  },
  {
    classCategory: "Classes I to X",
    season: "Summer",
    gender: "Boys",
    description: "White shirt with short sleeves and school emblem, navy blue trousers (Class VI onwards) / shorts (Class I-V), black shoes, navy socks, school tie & belt."
  },
  {
    classCategory: "Classes I to X",
    season: "Summer",
    gender: "Girls",
    description: "White shirt with short sleeves, navy blue pleated skirt / tunic, navy blue hairband, black leather shoes, navy socks, school tie & belt."
  },
  {
    classCategory: "Classes I to XII",
    season: "Winter",
    gender: "All",
    description: "Full-sleeved shirt, navy blue blazer with school crest badge (Class VI-XII) / navy blue sweater (Class I-V), navy trousers/skirt, warm socks, school tie."
  },
  {
    classCategory: "Classes I to XII",
    season: "P.T. / House",
    gender: "All",
    description: "House color T-shirt (Red / Blue / Green / Yellow) with school crest, white trousers / white skirt, white canvas shoes, white socks on Wednesdays & Saturdays."
  }
];
