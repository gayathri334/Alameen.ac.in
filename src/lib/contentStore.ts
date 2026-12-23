import { COLLEGE_INFO, DEPARTMENTS } from "@/data/collegeData";

export interface AuditLogEntry {
  id: string;
  timestamp: string;
  author: string;
  section: string;
  details: string;
}

export interface NoticeItem {
  id: string;
  title: string;
  category: "Graduation" | "Academic" | "Exam" | "General" | "Placement" | string;
  date: string;
  isNew: boolean;
  link?: string;
  priority: number;
  status: "published" | "draft" | "archived";
}

export interface DisclosureDocument {
  id: string;
  title: string;
  category: string;
  url: string;
  fileSize?: string;
  uploadDate?: string;
  priority: number;
  status: "published" | "draft" | "archived";
}

export interface GalleryAlbum {
  id: string;
  title: string;
  category: "Graduation" | "Academics" | "Sports" | "Cultural" | "NSS" | "Campus Infrastructure" | string;
  coverImage: string;
  description: string;
  photoCount: number;
  photos: string[];
  showOnHomepage: boolean;
  priority: number;
  status: "published" | "draft" | "archived";
  date?: string;
}

export interface CoePortalEntry {
  id: string;
  title: string;
  url: string;
  category?: string;
  priority: number;
  status: "published" | "draft" | "archived";
}

export interface LeadershipContent {
  correspondentName: string;
  correspondentTitle: string;
  correspondentPhoto: string;
  correspondentQuote: string;
  principalName: string;
  principalTitle: string;
  principalPhoto: string;
  principalQuote: string;
  visionText: string;
  missionPoints: string[];
  status: "published" | "draft" | "archived";
  lastUpdated: string;
}

export interface PopupStatItem {
  icon: "award" | "trending-up" | "building" | "graduation-cap";
  value: string;
  label: string;
}

export interface PopupSettings {
  status: "published" | "hidden";
  imageUrl: string;
  captionBadge: string;
  imageHeadline: string;
  eyebrow: string;
  headline: string;
  subHeadline: string;
  description: string;
  bulletPoints: string[];
  primaryCtaText: string;
  primaryCtaLink: string;
  dismissText: string;
  stats: PopupStatItem[];
  lastUpdated: string;
}

export interface QuickLinksBarContent {
  status: "published" | "hidden";
  nptel2526Url: string;
  nptel2425Url: string;
  nirf2526Url: string;
  conferenceTitle: string;
  conferenceUrl: string;
  lastUpdated: string;
}

export interface NptelCertificateRecord {
  id: string;
  name: string;
  courseTitle: string;
  score: number;
  institute: string;
  duration: string;
  badgeType: string;
  rollNo: string;
  imageUrl: string;
  yearBatch: string;
}

export interface ImportantDateItem {
  id: string;
  label: string;
  date: string;
}

export interface ConferenceContactPerson {
  id: string;
  name: string;
  role: string;
  phone: string;
}

export interface ConferenceDetails {
  title: string;
  edition: string;
  subtitle: string;
  importantDates: ImportantDateItem[];
  contacts: ConferenceContactPerson[];
  email: string;
  registrationUrl: string;
  brochurePdfUrl: string;
  mediaPartner?: {
    enabled: boolean;
    name: string;
    logoUrl: string;
    tagline: string;
    supportUrl: string;
  };
  lastUpdated: string;
}

export interface PlacementTeamMember {
  id: string;
  name: string;
  designation: string;
  department: string;
  joiningDate: string;
  qualification: string;
  association: "Regular" | "Guest" | "Visiting" | string;
  photoUrl?: string;
  email?: string;
  phone?: string;
  priority: number;
  status: "published" | "draft" | "archived";
}

export interface SiteContent {
  homepage: {
    heroTitle: string;
    heroSubtitle: string;
    counselingCodeText: string;
    academicYear: string;
    statsYears: string;
    statsIntake: string;
    statsPlacementRate: string;
    lastUpdated: string;
  };
  admissions: {
    normsSubtext: string;
    scholarshipsIntro: string;
    brochureSubtitle: string;
    brochurePdfUrl: string;
    lastUpdated: string;
  };
  departments: Array<{
    id: string;
    name: string;
    code: string;
    intake: number;
  }>;
  placements: {
    placementPercentage: string;
    topRecruitersCount: string;
    highestPackage: string;
    lastUpdated: string;
  };
  contactInfo: {
    phone: string;
    altPhone: string;
    email: string;
    address: string;
    counselingCode: string;
    lastUpdated: string;
  };
  notices: NoticeItem[];
  disclosures: DisclosureDocument[];
  disclosureCategories: string[];
  galleryAlbums: GalleryAlbum[];
  coePortals: CoePortalEntry[];
  leadership: LeadershipContent;
  popupSettings: PopupSettings;
  quickLinksBar: QuickLinksBarContent;
  nptelCertificates: NptelCertificateRecord[];
  conferenceDetails: ConferenceDetails;
  placementTeam: PlacementTeamMember[];
  auditLogs: AuditLogEntry[];
}



export const INITIAL_NOTICES: NoticeItem[] = [
  {
    id: "not-1",
    title: "13th Graduation Day Invitation & Guidelines for Degree Recipients",
    date: "2026-07-15",
    category: "Graduation",
    isNew: true,
    link: "/wp-content/uploads/2026/07/13th-Graduation-Day-Invitation.pdf",
    priority: 1,
    status: "published",
  },
  {
    id: "not-2",
    title: "Anna University Autonomous Affiliation Renewal Order 2025-2026",
    date: "2026-05-10",
    category: "Academic",
    isNew: true,
    link: "/wp-content/uploads/2026/05/AU-Order-2025-2026.pdf",
    priority: 2,
    status: "published",
  },
  {
    id: "not-3",
    title: "International Conference on Advanced Computing & Smart Systems (ICACSS 2025)",
    date: "2026-04-20",
    category: "General",
    isNew: false,
    link: "/international-conference-2025/",
    priority: 3,
    status: "published",
  },
  {
    id: "not-4",
    title: "TNEA 2026 Anna University Single Window Counseling Code 2652 Allotment Guidelines",
    date: "2026-04-02",
    category: "Academic",
    isNew: false,
    link: "/admissions/",
    priority: 4,
    status: "published",
  },
  {
    id: "not-5",
    title: "End Semester Autonomous Examination Time Table - April / May 2026",
    date: "2026-03-15",
    category: "Exam",
    isNew: false,
    link: "/coe/",
    priority: 5,
    status: "published",
  },
];

export const INITIAL_DISCLOSURES: DisclosureDocument[] = [
  {
    id: "disc-1",
    title: "NAAC Self Study Report (SSR)",
    category: "Accreditation",
    url: "/wp-content/uploads/2023/12/ALAMEENENGINEERINGCOLLEGESSR2017.pdf",
    fileSize: "4.8 MB",
    uploadDate: "2023-12-15",
    priority: 1,
    status: "published",
  },
  {
    id: "disc-2",
    title: "AICTE Mandatory Disclosure",
    category: "Statutory",
    url: "/wp-content/uploads/2024/04/AICTE_Mandatory-Disclosure-AEC.pdf",
    fileSize: "2.1 MB",
    uploadDate: "2024-04-10",
    priority: 2,
    status: "published",
  },
  {
    id: "disc-3",
    title: "HR Policy Handbook 2024-2025",
    category: "HR & Policies",
    url: "/wp-content/uploads/2024/09/AEC_HR-Policy-Handbook-Final-29.08.2024-1.pdf",
    fileSize: "3.5 MB",
    uploadDate: "2024-09-01",
    priority: 3,
    status: "published",
  },
  {
    id: "disc-4",
    title: "RTI Act Mandatory Disclosure",
    category: "Statutory",
    url: "/wp-content/uploads/2024/06/22.-RTI-Act-Website-Scan-AEC.pdf",
    fileSize: "1.6 MB",
    uploadDate: "2024-06-20",
    priority: 4,
    status: "published",
  },
  {
    id: "disc-5",
    title: "Best Practices of the Institution",
    category: "Quality Assurance",
    url: "/wp-content/uploads/2025/03/Best-Practices-of-the-institution-1.pdf",
    fileSize: "1.2 MB",
    uploadDate: "2025-03-12",
    priority: 5,
    status: "published",
  },
  {
    id: "disc-6",
    title: "Grievance Redressal Committee",
    category: "Governance",
    url: "/wp-content/uploads/2024/09/Grievance-Redressal-Committee-Members.pdf",
    fileSize: "850 KB",
    uploadDate: "2024-09-15",
    priority: 6,
    status: "published",
  },
];

export const INITIAL_GALLERY: GalleryAlbum[] = [
  {
    id: "alb-1",
    title: "13th Graduation Day Ceremony 2026",
    category: "Graduation",
    coverImage: "/images/gallery/graduation-group.jpg",
    description: "Degree conferral ceremony for the graduating batch across all engineering & management streams.",
    photoCount: 45,
    photos: [
      "/images/gallery/graduation-group.jpg",
      "/images/gallery/campus-activities.jpg",
    ],
    showOnHomepage: true,
    priority: 1,
    status: "published",
    date: "2026-07-15",
  },
  {
    id: "alb-2",
    title: "NVIDIA AI & High-Performance Computing Lab",
    category: "Academics",
    coverImage: "/images/gallery/lab-cseit.jpg",
    description: "State-of-the-art computational infrastructure, GPU servers, and deep learning research suites.",
    photoCount: 30,
    photos: [
      "/images/gallery/lab-cseit.jpg",
      "/images/gallery/event-exhibition.jpg",
    ],
    showOnHomepage: true,
    priority: 2,
    status: "published",
    date: "2026-05-20",
  },
  {
    id: "alb-3",
    title: "Annual Sports & Athletic Meet 2026",
    category: "Sports",
    coverImage: "/images/gallery/sports.jpg",
    description: "Inter-collegiate sports tournaments, athletics ground events, and championship trophies.",
    photoCount: 60,
    photos: [
      "/images/gallery/sports.jpg",
    ],
    showOnHomepage: true,
    priority: 3,
    status: "published",
    date: "2026-03-10",
  },
  {
    id: "alb-4",
    title: "Onam & Cultural Festival Celebrations",
    category: "Cultural",
    coverImage: "/images/gallery/cultural-celebration-2.jpg",
    description: "Vibrant campus cultural fests, music performances, traditional dances, and student celebrations.",
    photoCount: 50,
    photos: [
      "/images/gallery/cultural-celebration-2.jpg",
    ],
    showOnHomepage: true,
    priority: 4,
    status: "published",
    date: "2026-04-14",
  },
  {
    id: "alb-5",
    title: "NSS Rural Outreach & Health Camp",
    category: "NSS",
    coverImage: "/images/gallery/nss-community.jpg",
    description: "Social service initiatives, rural health camps, blood donation drives, and tree plantation.",
    photoCount: 25,
    photos: [
      "/images/gallery/nss-community.jpg",
    ],
    showOnHomepage: true,
    priority: 5,
    status: "published",
    date: "2026-02-18",
  },
  {
    id: "alb-6",
    title: "Main Administrative & Academic Complex",
    category: "Campus Infrastructure",
    coverImage: "/images/gallery/campus-building.jpg",
    description: "Aerial and panoramic views of our autonomous campus, digital library, and lecture halls.",
    photoCount: 40,
    photos: [
      "/images/gallery/campus-building.jpg",
    ],
    showOnHomepage: true,
    priority: 6,
    status: "published",
    date: "2026-01-05",
  },
];

export const INITIAL_COE_PORTALS: CoePortalEntry[] = [
  {
    id: "coe-p1",
    title: "Anna University Autonomous Affiliation Order 2025-2026",
    url: "/wp-content/uploads/2026/05/AU-Order-2025-2026.pdf",
    category: "Orders",
    priority: 1,
    status: "published",
  },
  {
    id: "coe-p2",
    title: "Autonomous Academic Regulations (R2024 / R2021)",
    url: "/wp-content/uploads/2024/04/AICTE_Mandatory-Disclosure-AEC.pdf",
    category: "Regulations",
    priority: 2,
    status: "published",
  },
  {
    id: "coe-p3",
    title: "End Semester Autonomous Examination Results Portal",
    url: "/coe/results",
    category: "Results",
    priority: 3,
    status: "published",
  },
  {
    id: "coe-p4",
    title: "Curriculum & Syllabi (Choice Based Credit System)",
    url: "/departments",
    category: "Curriculum",
    priority: 4,
    status: "published",
  },
];

export const INITIAL_LEADERSHIP: LeadershipContent = {
  correspondentName: COLLEGE_INFO.correspondent,
  correspondentTitle: "Correspondent & Managing Trustee",
  correspondentPhoto: "/images/logo-seal.png",
  correspondentQuote:
    "Our institution stands on 41+ years of educational excellence. We remain committed to supporting talented young minds with state-of-the-art laboratories, experienced faculty, and generous scholarship schemes.",
  principalName: COLLEGE_INFO.principal,
  principalTitle: "Principal & Academic Head",
  principalPhoto: "/images/logo-seal.png",
  principalQuote:
    "As an Autonomous Institution, our outcome-based education model emphasizes hands-on laboratory experience, industry internships, and 100% placement readiness for every student.",
  visionText:
    "To create a center of academic excellence in engineering education and research, fostering technical competence, innovation, and ethical leadership to serve the global society.",
  missionPoints: [
    "Provide state-of-the-art infrastructure and value-added technical education.",
    "Promote industry-institute interactions and multidisciplinary research projects.",
    "Instill ethical values, social responsibility, and lifelong learning principles.",
  ],
  status: "published",
  lastUpdated: new Date().toISOString(),
};

export const INITIAL_POPUP_SETTINGS: PopupSettings = {
  status: "published",
  imageUrl: "/images/gallery/campus-overview.jpg",
  captionBadge: "CAMPUS INFRASTRUCTURE",
  imageHeadline: "Main Academic & Innovation Campus",
  eyebrow: "Al-Ameen Engineering College",
  headline: "Admissions Open for",
  subHeadline: "Academic Year 2026–27",
  description: "Empowering the next generation of engineers with industry-aligned autonomous curricula, modern AI research labs, and top-tier placements.",
  bulletPoints: [
    "AICTE Approved & Anna University Affiliated",
    "NAAC 'A' Grade & NBA Accredited Programs",
    "100+ Tier-1 Corporate Recruiting Partners",
  ],
  primaryCtaText: "Explore Admissions 2026",
  primaryCtaLink: "/admissions",
  dismissText: "Dismiss",
  stats: [
    { icon: "award", value: "NAAC 'A'", label: "Grade Accredited" },
    { icon: "trending-up", value: "96%", label: "Placement Record" },
    { icon: "building", value: "100+", label: "Recruiting Companies" },
    { icon: "graduation-cap", value: "Code 2652", label: "TNEA Counseling" },
  ],
  lastUpdated: new Date().toISOString(),
};

export const INITIAL_NPTEL_CERTIFICATES: NptelCertificateRecord[] = [
  // ---------------- NPTEL 2025-26 BATCH ----------------
  {
    id: "nptel-25-1",
    name: "Mohideen Batcha M",
    courseTitle: "Electric Vehicle Technology for Academia",
    score: 89,
    institute: "NITTTR Chennai",
    duration: "Jul-Dec 2025 (12 week course)",
    badgeType: "Elite",
    rollNo: "NPTEL25CS89S1156",
    imageUrl: "/images/nptel/nirmala-p.jpg",
    yearBatch: "2025-26",
  },
  {
    id: "nptel-25-2",
    name: "Vaishnavi M",
    courseTitle: "Artificial Intelligence Using Prolog Programming",
    score: 70,
    institute: "CSVTU / SWAYAM",
    duration: "Issued Jul 2025",
    badgeType: "Elite",
    rollNo: "NPTEL25CS70S1157",
    imageUrl: "/images/nptel/sundareswari-k.jpg",
    yearBatch: "2025-26",
  },
  {
    id: "nptel-25-3",
    name: "Mohammed Ibrahim S",
    courseTitle: "NPTEL Discipline Star Recognition (CSE Department)",
    score: 95,
    institute: "NPTEL SWAYAM Central",
    duration: "Jul-Dec 2025 Session",
    badgeType: "Discipline Star",
    rollNo: "NPTEL25STAR01",
    imageUrl: "/images/nptel/syed-jamesha.jpg",
    yearBatch: "2025-26",
  },
  {
    id: "nptel-25-4",
    name: "Nithya P",
    courseTitle: "Introduction to Internet of Things (NPTEL-AICTE FDP)",
    score: 70,
    institute: "IIT Madras",
    duration: "Jul-Oct 2025 (12 week course)",
    badgeType: "Successfully Completed",
    rollNo: "NPTEL25CS34S356001140",
    imageUrl: "/images/nptel/nirmala-p.jpg",
    yearBatch: "2025-26",
  },
  {
    id: "nptel-25-5",
    name: "Lidiya",
    courseTitle: "Introduction to Internet of Things",
    score: 66,
    institute: "IIT Kharagpur",
    duration: "Jul-Oct 2025 (12 week course)",
    badgeType: "Elite",
    rollNo: "NPTEL25CS34S156001002",
    imageUrl: "/images/nptel/karthi-g.jpg",
    yearBatch: "2025-26",
  },
  {
    id: "nptel-25-6",
    name: "Vasuki M",
    courseTitle: "Introduction to Machine Learning",
    score: 49,
    institute: "IIT Madras",
    duration: "Jul-Oct 2025 (12 week course)",
    badgeType: "Successfully Completed",
    rollNo: "NPTEL25CS49S156001",
    imageUrl: "/images/nptel/sathik-basha.jpg",
    yearBatch: "2025-26",
  },

  // ---------------- NPTEL 2024-25 BATCH ----------------
  {
    id: "nptel-24-1",
    name: "Lidiya",
    courseTitle: "Accreditation and Outcome Based Learning",
    score: 81,
    institute: "IIT Kharagpur",
    duration: "Aug-Oct 2024 (8 week course)",
    badgeType: "Elite",
    rollNo: "NPTEL24GE66S951000913",
    imageUrl: "/images/nptel/karthi-g.jpg",
    yearBatch: "2024-25",
  },
  {
    id: "nptel-24-2",
    name: "M Santhose",
    courseTitle: "Technical Communication for Engineers",
    score: 68,
    institute: "IIT Roorkee",
    duration: "Jul-Aug 2024 (8 week course)",
    badgeType: "Successfully Completed",
    rollNo: "NPTEL24HS12S1156",
    imageUrl: "/images/nptel/sathik-basha.jpg",
    yearBatch: "2024-25",
  },
  {
    id: "nptel-24-3",
    name: "Mohammed Musthaq",
    courseTitle: "Technical Communication for Engineers",
    score: 72,
    institute: "IIT Roorkee",
    duration: "Jul-Aug 2024 (8 week course)",
    badgeType: "Elite",
    rollNo: "NPTEL24HS12S1157",
    imageUrl: "/images/nptel/syed-jamesha.jpg",
    yearBatch: "2024-25",
  },
  {
    id: "nptel-24-4",
    name: "Mohideen Batcha M",
    courseTitle: "Technical Communication for Engineers",
    score: 74,
    institute: "IIT Roorkee",
    duration: "Jul-Aug 2024 (8 week course)",
    badgeType: "Elite",
    rollNo: "NPTEL24HS12S1158",
    imageUrl: "/images/nptel/nirmala-p.jpg",
    yearBatch: "2024-25",
  },
  {
    id: "nptel-24-5",
    name: "J S Javith Saleem",
    courseTitle: "Technical Communication for Engineers",
    score: 70,
    institute: "IIT Roorkee",
    duration: "Jul-Aug 2024 (8 week course)",
    badgeType: "Elite",
    rollNo: "NPTEL24HS12S1159",
    imageUrl: "/images/nptel/sundareswari-k.jpg",
    yearBatch: "2024-25",
  },
  {
    id: "nptel-24-6",
    name: "Jessy Nirmala F",
    courseTitle: "Accreditation and Outcome Based Learning",
    score: 75,
    institute: "IIT Kharagpur",
    duration: "Aug-Oct 2024 (8 week course)",
    badgeType: "Elite",
    rollNo: "NPTEL24GE66S951000800",
    imageUrl: "/images/nptel/sundareswari-k.jpg",
    yearBatch: "2024-25",
  },
  {
    id: "nptel-24-7",
    name: "Nirmala P",
    courseTitle: "Accreditation and Outcome Based Learning",
    score: 85,
    institute: "IIT Kharagpur",
    duration: "Aug-Oct 2024 (8 week course)",
    badgeType: "Elite",
    rollNo: "NPTEL24GE66S951000801",
    imageUrl: "/images/nptel/nirmala-p.jpg",
    yearBatch: "2024-25",
  },
  {
    id: "nptel-24-8",
    name: "Saravana Moorthy K",
    courseTitle: "Accreditation and Outcome Based Learning",
    score: 76,
    institute: "IIT Kharagpur",
    duration: "Aug-Oct 2024 (8 week course)",
    badgeType: "Elite",
    rollNo: "NPTEL24GE66S951000802",
    imageUrl: "/images/nptel/syed-jamesha.jpg",
    yearBatch: "2024-25",
  },
  {
    id: "nptel-24-9",
    name: "Aafiya Thahaseen A",
    courseTitle: "Research Methodology",
    score: 58,
    institute: "IIT Madras",
    duration: "Jul-Sep 2024 (8 week course)",
    badgeType: "Successfully Completed",
    rollNo: "NPTEL24GE58S95100012",
    imageUrl: "/images/nptel/sundareswari-k.jpg",
    yearBatch: "2024-25",
  },
  {
    id: "nptel-24-10",
    name: "Sahana Parveen A",
    courseTitle: "Accreditation and Outcome Based Learning",
    score: 56,
    institute: "IIT Kharagpur",
    duration: "Aug-Oct 2024 (8 week course)",
    badgeType: "Successfully Completed",
    rollNo: "NPTEL24GE66S951000913",
    imageUrl: "/images/nptel/sahana-parveen-2024.jpg",
    yearBatch: "2024-25",
  },
  {
    id: "nptel-24-11",
    name: "Syed Jamesha S N",
    courseTitle: "Accreditation and Outcome Based Learning",
    score: 78,
    institute: "IIT Kharagpur",
    duration: "Aug-Oct 2024 (8 week course)",
    badgeType: "Elite",
    rollNo: "NPTEL24GE66S951000625",
    imageUrl: "/images/nptel/syed-jamesha-2024.jpg",
    yearBatch: "2024-25",
  },
  {
    id: "nptel-24-12",
    name: "A Sathik Basha",
    courseTitle: "Accreditation and Outcome Based Learning",
    score: 62,
    institute: "IIT Kharagpur",
    duration: "Aug-Oct 2024 (8 week course)",
    badgeType: "Elite",
    rollNo: "NPTEL24GE66S951000941",
    imageUrl: "/images/nptel/sathik-basha-2024.jpg",
    yearBatch: "2024-25",
  },
  {
    id: "nptel-24-13",
    name: "Shruthi Selvam",
    courseTitle: "Accreditation and Outcome Based Learning",
    score: 69,
    institute: "IIT Kharagpur",
    duration: "Aug-Oct 2024 (8 week course)",
    badgeType: "Elite",
    rollNo: "NPTEL24GE66S1051001100",
    imageUrl: "/images/nptel/shruthi-selvam-2024.jpg",
    yearBatch: "2024-25",
  },
  {
    id: "nptel-24-14",
    name: "Manimekalai J",
    courseTitle: "Accreditation and Outcome Based Learning",
    score: 64,
    institute: "IIT Kharagpur",
    duration: "Aug-Oct 2024 (8 week course)",
    badgeType: "Elite",
    rollNo: "NPTEL24GE66S951001125",
    imageUrl: "/images/nptel/manimekalai-2024.jpg",
    yearBatch: "2024-25",
  },
];

export const INITIAL_CONFERENCE_DETAILS: ConferenceDetails = {
  title: "13th International Conference on Advanced Science and Engineering Research",
  edition: "ICAER 2025",
  subtitle: "Organized by Al-Ameen Engineering College (Autonomous), Erode, Tamil Nadu in association with International Academic Research Bodies.",
  importantDates: [
    {
      id: "d1",
      label: "Deadline for Paper Submission",
      date: "April 15, 2025",
    },
    {
      id: "d2",
      label: "Acceptance Notification through E-Mail",
      date: "April 25, 2025",
    },
    {
      id: "d3",
      label: "Conference Date",
      date: "May 10-11, 2025",
    },
  ],
  contacts: [
    {
      id: "c1",
      name: "Dr. A. Sathik Basha",
      role: "Conference Convener",
      phone: "+91 96777 61786",
    },
    {
      id: "c2",
      name: "Prof. G. Karthi",
      role: "Organizing Secretary",
      phone: "+91 98427 24888",
    },
  ],
  email: "icaer2025@alameen.ac.in",
  registrationUrl: "https://forms.gle/alameen-icaer-2025",
  brochurePdfUrl: "https://alameen.ac.in/wp-content/uploads/2026/04/AL-Ameen-Engineering-College20260415-1-3.pdf",
  mediaPartner: {
    enabled: true,
    name: "All Conference Alert",
    logoUrl: "/images/logo-seal.png",
    tagline: "Academic Conference Directory & Media Partner",
    supportUrl: "https://allconferencealert.net/india.php",
  },
  lastUpdated: new Date().toISOString(),
};

export const INITIAL_PLACEMENT_TEAM: PlacementTeamMember[] = [
  {
    id: "ptm-1",
    name: "Mr. R. Shahul Hameed",
    designation: "Head, Corporate Training and Placements",
    department: "Training and Placement Cell",
    joiningDate: "01/07/2010",
    qualification: "M.E.",
    association: "Regular",
    email: "placement@alameen.ac.in",
    phone: "+91 98427 26520",
    priority: 1,
    status: "published",
  },
  {
    id: "ptm-2",
    name: "Ms. S. Sangavi",
    designation: "Placement Trainer",
    department: "Training and Placement Cell",
    joiningDate: "05/02/2024",
    qualification: "B.E.",
    association: "Regular",
    email: "sangavi.placement@alameen.ac.in",
    phone: "+91 98427 26521",
    priority: 2,
    status: "published",
  },
];

export const INITIAL_QUICK_LINKS_BAR: QuickLinksBarContent = {
  status: "published",
  nptel2526Url: "/nptel-2",
  nptel2425Url: "/nptel-24-25",
  nirf2526Url: "https://alameen.ac.in/wp-content/uploads/2026/04/AL-Ameen-Engineering-College20260415-1-3.pdf",
  conferenceTitle: "International Conference 2025",
  conferenceUrl: "/international-conference-2025/",
  lastUpdated: new Date().toISOString(),
};

let CURRENT_CONTENT: SiteContent = {
  homepage: {
    heroTitle: "AL-AMEEN ENGINEERING COLLEGE",
    heroSubtitle: "Empowering Students Through Quality Technical Education & Cutting-Edge Research in Erode, Tamil Nadu.",
    counselingCodeText: "TNEA Counseling Code: 2652 • Direct Management Quota Admissions Open",
    academicYear: "Academic Session 2026 - 2027",
    statsYears: "41+",
    statsIntake: "600+",
    statsPlacementRate: "95%+",
    lastUpdated: new Date().toISOString(),
  },
  admissions: {
    normsSubtext: "Eligibility criteria for B.E. / B.Tech. degree admissions at Al-Ameen Engineering College, as per Anna University and Tamil Nadu Government norms.",
    scholarshipsIntro: "The following scholarships are available to eligible students admitted through TNEA Anna University counselling. Amounts and eligibility are subject to Tamil Nadu Government and National Scholarship norms and may be revised annually.",
    brochureSubtitle: "Explore our official college brochure — degree programs, accreditations, affiliations, scholarship options, and admission guidelines.",
    brochurePdfUrl: "/documents/al-ameen-e-brochure-2026.pdf",
    lastUpdated: new Date().toISOString(),
  },
  departments: DEPARTMENTS.map((d) => ({
    id: d.id,
    name: d.name,
    code: d.code,
    intake: d.intake,
  })),
  placements: {
    placementPercentage: "95.4%",
    topRecruitersCount: "45+",
    highestPackage: "₹12.5 LPA",
    lastUpdated: new Date().toISOString(),
  },
  contactInfo: {
    phone: COLLEGE_INFO.phone,
    altPhone: "+91 96777 61786",
    email: COLLEGE_INFO.email,
    address: COLLEGE_INFO.location,
    counselingCode: COLLEGE_INFO.counselingCode,
    lastUpdated: new Date().toISOString(),
  },
  notices: [...INITIAL_NOTICES],
  disclosures: [...INITIAL_DISCLOSURES],
  disclosureCategories: ["Accreditation", "Statutory", "HR & Policies", "Quality Assurance", "Governance"],
  galleryAlbums: [...INITIAL_GALLERY],
  coePortals: [...INITIAL_COE_PORTALS],
  leadership: { ...INITIAL_LEADERSHIP },
  popupSettings: { ...INITIAL_POPUP_SETTINGS },
  quickLinksBar: { ...INITIAL_QUICK_LINKS_BAR },
  nptelCertificates: [...INITIAL_NPTEL_CERTIFICATES],
  conferenceDetails: { ...INITIAL_CONFERENCE_DETAILS },
  placementTeam: [...INITIAL_PLACEMENT_TEAM],
  auditLogs: [
    {
      id: "log-init",
      timestamp: new Date().toISOString(),
      author: "geetorus@gmail.com",
      section: "System Initialization",
      details: "Initial Super Admin CMS deployment by Geetorus Technologies.",
    },
  ],
};

export function getContentStore(): SiteContent {
  return CURRENT_CONTENT;
}

export function updateContentStore(
  section: keyof Omit<SiteContent, "auditLogs">,
  newSectionData: any,
  authorEmail: string = "geetorus@gmail.com",
  changeDetails: string = "Content updated via Super Admin Portal"
): SiteContent {
  const timestamp = new Date().toISOString();

  if (section === "homepage") {
    CURRENT_CONTENT.homepage = { ...CURRENT_CONTENT.homepage, ...newSectionData, lastUpdated: timestamp };
  } else if (section === "admissions") {
    CURRENT_CONTENT.admissions = { ...CURRENT_CONTENT.admissions, ...newSectionData, lastUpdated: timestamp };
  } else if (section === "departments") {
    CURRENT_CONTENT.departments = newSectionData;
  } else if (section === "placements") {
    CURRENT_CONTENT.placements = { ...CURRENT_CONTENT.placements, ...newSectionData, lastUpdated: timestamp };
  } else if (section === "contactInfo") {
    CURRENT_CONTENT.contactInfo = { ...CURRENT_CONTENT.contactInfo, ...newSectionData, lastUpdated: timestamp };
  } else if (section === "notices") {
    CURRENT_CONTENT.notices = newSectionData;
  } else if (section === "disclosures") {
    CURRENT_CONTENT.disclosures = newSectionData;
  } else if (section === "disclosureCategories") {
    CURRENT_CONTENT.disclosureCategories = newSectionData;
  } else if (section === "galleryAlbums") {
    CURRENT_CONTENT.galleryAlbums = newSectionData;
  } else if (section === "coePortals") {
    CURRENT_CONTENT.coePortals = newSectionData;
  } else if (section === "leadership") {
    CURRENT_CONTENT.leadership = { ...CURRENT_CONTENT.leadership, ...newSectionData, lastUpdated: timestamp };
  } else if (section === "popupSettings") {
    CURRENT_CONTENT.popupSettings = { ...CURRENT_CONTENT.popupSettings, ...newSectionData, lastUpdated: timestamp };
  } else if (section === "quickLinksBar") {
    CURRENT_CONTENT.quickLinksBar = { ...CURRENT_CONTENT.quickLinksBar, ...newSectionData, lastUpdated: timestamp };
  } else if (section === "nptelCertificates") {
    CURRENT_CONTENT.nptelCertificates = newSectionData;
  } else if (section === "conferenceDetails") {
    CURRENT_CONTENT.conferenceDetails = { ...CURRENT_CONTENT.conferenceDetails, ...newSectionData, lastUpdated: timestamp };
  } else if (section === "placementTeam") {
    CURRENT_CONTENT.placementTeam = newSectionData;
  }

  // Add Audit Log
  const newLog: AuditLogEntry = {
    id: `log-${Date.now()}`,
    timestamp,
    author: authorEmail,
    section: String(section).toUpperCase(),
    details: changeDetails,
  };

  CURRENT_CONTENT.auditLogs.unshift(newLog);
  return CURRENT_CONTENT;
}
