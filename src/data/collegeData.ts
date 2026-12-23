export interface Department {
  id: string;
  name: string;
  code: string;
  slug: string;
  icon: string;
  description: string;
  intake: number;
  established: number;
  hodName: string;
  hodQualification: string;
  hodMessage: string;
  vision: string;
  mission: string[];
  labs: string[];
  keyHighlights: string[];
  facultyCount: number;
}

export interface PlacementStat {
  year: string;
  placedCount: number;
  highestPackage: string;
  avgPackage: string;
  companiesCount: number;
}

export interface PlacedStudent {
  name: string;
  batch: string;
  company: string;
  department: string;
  image?: string;
}

export interface Recruiter {
  name: string;
  logoUrl: string;
  category: "IT" | "Core" | "MNC" | "Consulting";
}

export interface Notice {
  id: string;
  title: string;
  date: string;
  category: "Academic" | "Placement" | "Exam" | "General" | "Graduation";
  isNew: boolean;
  link?: string;
}

export interface FacultyMember {
  name: string;
  designation: string;
  qualification: string;
  department: string;
  experience: string;
  specialization: string;
}

export const COLLEGE_INFO = {
  name: "Al-Ameen Engineering College",
  shortName: "AEC",
  location: "Karundevampalayam, Nanjai Uthukuli Post, Erode - 638104, Tamil Nadu, India",
  tagline: "An Autonomous Institution | Approved by AICTE, New Delhi & Affiliated to Anna University, Chennai",
  accreditation: ["Autonomous", "NAAC Accredited", "AICTE Approved", "Anna University Affiliated"],
  phone: "+91 424 2500354 / 2500355",
  email: "alameenengg@gmail.com",
  principal: "Dr. A. M. J. Md. Zubair Rahman, M.E., Ph.D.",
  correspondent: "Alhaj A. K. Jafarullah",
  counselingCode: "2652",
  logoUrl: "/images/logo-seal.png",
};

export const DEPARTMENTS: Department[] = [
  {
    id: "aids",
    name: "Artificial Intelligence & Data Science",
    code: "AI&DS",
    slug: "artificial-intelligence-and-data-science",
    icon: "BrainCircuit",
    description: "Empowering students with cutting-edge expertise in Machine Learning, Deep Learning, Big Data Analytics, Neural Networks, and Intelligent Systems.",
    intake: 60,
    established: 2021,
    hodName: "Dr. K. Sathishkumar",
    hodQualification: "Ph.D. (Data Mining)",
    hodMessage: "Our AI & DS program bridges theoretical compute architectures with real-world predictive modeling, computer vision, and NLP systems.",
    vision: "To produce globally competent AI engineers capable of solving complex societal problems through data-driven intelligent technologies.",
    mission: [
      "Deliver rigorous hands-on curriculum in Machine Learning, Cloud Computing, and Neural Architectures.",
      "Establish active research collaboration with global tech giants and analytics hubs.",
      "Inculcate ethical AI standards, continuous learning, and multidisciplinary innovation."
    ],
    labs: ["Nvidia AI & GPU Computing Lab", "Big Data Analytics Suite", "Deep Learning Research Cell"],
    keyHighlights: ["100% Industry Project Exposure", "NVIDIA Deep Learning Institute Certification", "High-Performance Cloud Compute"],
    facultyCount: 12,
  },
  {
    id: "cse",
    name: "Computer Science & Engineering",
    code: "CSE",
    slug: "computer-science-engineering",
    icon: "Code",
    description: "Comprehensive software engineering, algorithm design, cybersecurity, cloud architecture, and full-stack system building.",
    intake: 120,
    established: 2009,
    hodName: "Dr. S. Prakash",
    hodQualification: "M.E., Ph.D.",
    hodMessage: "CSE is the heart of global digital transformation. We foster coders, system architects, and tech innovators ready for Tier-1 IT giants.",
    vision: "To excel as a center of excellence in computer science education and research fostering innovation and global leadership.",
    mission: [
      "Provide state-of-the-art computational infrastructure and industry-aligned curricula.",
      "Cultivate problem-solving, competitive coding, and open-source contribution culture.",
      "Bridge industry-academia gap through guest lectures, hackathons, and certifications."
    ],
    labs: ["Advanced Java & Web Dev Lab", "Operating Systems & Linux Lab", "Cybersecurity & Network Suite"],
    keyHighlights: ["Center of Excellence in Cloud Computing", "NPTEL Local Chapter Distinction", "Consistent 90%+ Placement Rate"],
    facultyCount: 18,
  },
  {
    id: "it",
    name: "Information Technology",
    code: "IT",
    slug: "information-technology",
    icon: "Globe",
    description: "Focusing on enterprise software development, web applications, mobile engineering, database management, and network infrastructure.",
    intake: 60,
    established: 2010,
    hodName: "Prof. M. R. Ramesh",
    hodQualification: "M.E., (Ph.D.)",
    hodMessage: "IT equips engineers with rapid product development capabilities, DevOps practices, and enterprise system design skills.",
    vision: "To shape visionary IT professionals capable of leading global digital infrastructure and software innovation.",
    mission: [
      "Impart strong foundations in data structures, web technologies, and cloud computing.",
      "Promote entrepreneurship, startup incubations, and app development.",
      "Empower students with modern Agile and DevOps engineering practices."
    ],
    labs: ["Web Engineering Lab", "Mobile App Development Center", "Database Systems Lab"],
    keyHighlights: ["Dedicated Startup Incubator Cell", "AWS & RedHat Certified Student Track", "Internship with Stipend Opportunities"],
    facultyCount: 11,
  },
  {
    id: "ece",
    name: "Electronics & Communication Engineering",
    code: "ECE",
    slug: "electronics-communication-engineering",
    icon: "Cpu",
    description: "VLSI design, embedded systems, IoT sensors, wireless communications, signal processing, and robotics hardware.",
    intake: 60,
    established: 2009,
    hodName: "Dr. V. Natesan",
    hodQualification: "M.E., Ph.D.",
    hodMessage: "From silicon microchip design to 5G wireless networks, ECE drives the physical hardware backbone of modern electronics.",
    vision: "To create world-class electronics and communication engineers equipped for semiconductor, telecom, and IoT sectors.",
    mission: [
      "Nurture microelectronics, FPGA, and signal processing competencies.",
      "Build hands-on prototypes in robotics, automation, and smart embedded hardware.",
      "Foster research publications and patent filings among undergraduates."
    ],
    labs: ["VLSI & CAD Design Lab", "Embedded Systems & IoT Lab", "DSP & Communication Systems Lab"],
    keyHighlights: ["Cadence & Xilinx Toolsuite", "Robotics & Automation Club", "MoUs with Core Semiconductor Firms"],
    facultyCount: 14,
  },
  {
    id: "eee",
    name: "Electrical & Electronics Engineering",
    code: "EEE",
    slug: "electrical-electronics-engineering",
    icon: "Zap",
    description: "Power electronics, smart grids, electric vehicle (EV) technologies, industrial automation, and renewable energy systems.",
    intake: 60,
    established: 2009,
    hodName: "Dr. P. Manikandan",
    hodQualification: "M.E., Ph.D.",
    hodMessage: "EEE powers the future with sustainable energy grids, electric vehicles, and high-voltage power system controls.",
    vision: "To achieve academic excellence in electrical energy systems, power electronics, and green energy innovations.",
    mission: [
      "Provide state-of-the-art training in electric drives, power grids, and EV design.",
      "Promote research in solar energy, wind power, and energy storage.",
      "Develop skilled engineers capable of managing national power grids and industrial automation."
    ],
    labs: ["Power Electronics & Drives Lab", "Electric Vehicles & Solar Research Center", "Control Systems Lab"],
    keyHighlights: ["Solar Power Research Cell", "EV Battery Testing Unit", "High Placement in Core Power & Energy Sector"],
    facultyCount: 10,
  },
  {
    id: "mech",
    name: "Mechanical Engineering",
    code: "MECH",
    slug: "mechanical-engineering",
    icon: "Wrench",
    description: "CAD/CAM/CAE computer modeling, thermal engineering, mechatronics, advanced manufacturing, and automotive design.",
    intake: 60,
    established: 2009,
    hodName: "Dr. K. Ravichandran",
    hodQualification: "M.E., Ph.D.",
    hodMessage: "Mechanical engineering forms the backbone of heavy manufacturing, aerospace, EV chassis design, and robotics physical structures.",
    vision: "To train innovative mechanical engineers proficient in advanced manufacturing, product design, and sustainable thermal systems.",
    mission: [
      "Impart mastery over SolidWorks, ANSYS, CNC machining, and 3D printing.",
      "Facilitate industry exposure in automotive, aerospace, and foundry processes.",
      "Instill safety standards, project management, and precision engineering ethics."
    ],
    labs: ["CAD / CAM 3D Modeling Center", "Thermal Engineering Lab", "Mechatronics & Hydraulics Lab"],
    keyHighlights: ["Industrial 3D Printers & CNC Lathes", "Formula Student Race Car Project", "MoUs with Automotive Tier-1 Suppliers"],
    facultyCount: 15,
  },
  {
    id: "civil",
    name: "Civil Engineering",
    code: "CIVIL",
    slug: "civil-engineering-2",
    icon: "Building2",
    description: "Structural modeling, surveying, environmental engineering, smart city planning, and geotechnical engineering.",
    intake: 60,
    established: 2011,
    hodName: "Prof. S. Tamilvanan",
    hodQualification: "M.E., (Ph.D.)",
    hodMessage: "Civil engineering shapes modern skylines, transport corridors, sustainable concrete, and eco-friendly urban infrastructure.",
    vision: "To produce competent civil engineers capable of creating resilient, sustainable, and futuristic built environments.",
    mission: [
      "Provide expertise in STAAD Pro, Revit, Total Station surveying, and GIS.",
      "Conduct field studies, soil mechanics testing, and structural strength auditing.",
      "Promote green building concepts and disaster-resilient infrastructure design."
    ],
    labs: ["Strength of Materials Lab", "Surveying & Total Station Lab", "Concrete & Highway Testing Lab"],
    keyHighlights: ["NABL Standard Concrete Testing Unit", "Smart City Urban Planning Cell", "Consultancy Services to Govt & Private Projects"],
    facultyCount: 9,
  },
  {
    id: "mba",
    name: "Master of Business Administration",
    code: "MBA",
    slug: "master-of-business-administration",
    icon: "Briefcase",
    description: "Postgraduate management program specializing in Finance, Marketing, HR, Business Analytics, and Operations.",
    intake: 60,
    established: 2012,
    hodName: "Dr. M. Mohamed Ismail",
    hodQualification: "MBA, Ph.D.",
    hodMessage: "Our MBA shapes agile business managers, startup founders, financial analysts, and corporate leaders with ethical values.",
    vision: "To empower global management leaders capable of navigating complex economic landscapes through strategic decision-making.",
    mission: [
      "Deliver case-study driven management education and leadership simulation.",
      "Organize regular CEO talks, industrial visits, and corporate internships.",
      "Encourage entrepreneurial ventures through the campus Incubation Hub."
    ],
    labs: ["Financial Analytics Lab", "Management Simulation Lab", "GD & Interview Training Studio"],
    keyHighlights: ["100% Paid Internship Support", "Stock Market & Bloomberg Terminal Training", "Executive Leadership Mentorship"],
    facultyCount: 8,
  },
  {
    id: "industrial-safety",
    name: "M.E. Industrial Safety & Engineering",
    code: "M.E. ISE",
    slug: "industrial-safety-and-engiineering",
    icon: "ShieldCheck",
    description: "Specialized postgraduate engineering degree focused on occupational health, safety audit, fire safety, and hazard prevention.",
    intake: 18,
    established: 2014,
    hodName: "Dr. R. Arunkumar",
    hodQualification: "M.E., Ph.D.",
    hodMessage: "Safety is paramount in nuclear, chemical, manufacturing, and construction industries worldwide. We train certified safety auditors.",
    vision: "To be a premier hub for industrial safety education, risk management, and environmental hygiene engineering.",
    mission: [
      "Train engineers in OSHA safety norms, HAZOP analysis, and industrial hygiene.",
      "Conduct real-world safety audits across manufacturing plants.",
      "Foster research in fire protection engineering and ergonomics."
    ],
    labs: ["Industrial Safety & Hazard Testing Suite", "Ergonomics & Fire Safety Lab", "Environmental Quality Auditing Lab"],
    keyHighlights: ["NEBOSH & OSHAS Alignment", "High Demand in Oil & Gas / Petrochemical MNCs", "Expert Guest Faculty from Heavy Industries"],
    facultyCount: 6,
  },
  {
    id: "cse-pg",
    name: "M.E. Computer Science & Engineering",
    code: "M.E. CSE",
    slug: "computer-science-engineering-pg",
    icon: "Code",
    description: "Advanced master's degree program focusing on high-performance computing, distributed algorithms, AI research, cloud security, and software architecture.",
    intake: 18,
    established: 2012,
    hodName: "Dr. S. Prakash",
    hodQualification: "M.E., Ph.D.",
    hodMessage: "Our M.E. CSE program empowers research scholars and software architects to solve complex computational challenges in advanced AI and cloud infrastructure.",
    vision: "To excel as a center of higher learning and cutting-edge research in computer science engineering fostering innovation and global leadership.",
    mission: [
      "Deliver advanced theoretical and practical knowledge in high-performance computing and distributed systems.",
      "Facilitate impactful research publications, patent filings, and industry collaboration.",
      "Cultivate expertise in emerging paradigms like Quantum Computing, Deep Learning, and Cybersecurity."
    ],
    labs: ["Advanced High-Performance Compute Lab", "Cloud Security & AI Research Suite", "Data Analytics & Distributed Systems Center"],
    keyHighlights: ["Advanced Research & Publication Focus", "Industry-Sponsored R&D Projects", "GATE & Doctorate Pathway Support"],
    facultyCount: 8,
  }
];

export const PLACEMENT_STATS: PlacementStat[] = [
  { year: "2024 - 2025", placedCount: 380, highestPackage: "12 LPA", avgPackage: "4.5 LPA", companiesCount: 65 },
  { year: "2023 - 2024", placedCount: 365, highestPackage: "10 LPA", avgPackage: "4.2 LPA", companiesCount: 58 },
  { year: "2022 - 2023", placedCount: 340, highestPackage: "9.5 LPA", avgPackage: "4.0 LPA", companiesCount: 52 },
  { year: "2021 - 2022", placedCount: 310, highestPackage: "8.5 LPA", avgPackage: "3.8 LPA", companiesCount: 45 },
  { year: "2020 - 2021", placedCount: 290, highestPackage: "7.5 LPA", avgPackage: "3.5 LPA", companiesCount: 40 },
];

export const TOP_PLACED_STUDENTS: PlacedStudent[] = [
  { name: "Krishna Priya", batch: "2016-2020", company: "WIPRO, CHENNAI", department: "Computer Science" },
  { name: "Nandhini Mohan", batch: "2016-2020", company: "WIPRO, CHENNAI", department: "Information Tech" },
  { name: "Geetha Mohan", batch: "2016-2020", company: "WIPRO, CHENNAI", department: "ECE" },
  { name: "Sangeetha K.", batch: "2016-2020", company: "WIPRO, CHENNAI", department: "EEE" },
  { name: "Mohamed Jaffar", batch: "2020-2024", company: "Capgemini, Bangalore", department: "CSE" },
  { name: "Dineshkumar S.", batch: "2020-2024", company: "Altiostar, Bangalore", department: "ECE" },
  { name: "Ashiq Ali", batch: "2019-2023", company: "Byju's, Chennai", department: "Mechanical" },
  { name: "Srikanth M.", batch: "2019-2023", company: "Survey.com, Chennai", department: "Civil" },
];

export const RECRUITERS: Recruiter[] = [
  { name: "Zuci Systems", logoUrl: "/images/recruiters/zuci.png", category: "IT" },
  { name: "Bosch", logoUrl: "/images/recruiters/bosch.png", category: "Core" },
  { name: "Capgemini", logoUrl: "/images/recruiters/capgemini.png", category: "MNC" },
  { name: "Coral", logoUrl: "/images/recruiters/coral.png", category: "IT" },
  { name: "Cognizant", logoUrl: "/images/recruiters/cognizant.png", category: "IT" },
  { name: "HCL", logoUrl: "/images/recruiters/hcl.png", category: "IT" },
  { name: "Survey", logoUrl: "/images/recruiters/survey.png", category: "Consulting" },
  { name: "VPG", logoUrl: "/images/recruiters/vpg.png", category: "Core" },
  { name: "Amazon", logoUrl: "/images/recruiters/amazon.png", category: "IT" },
  { name: "TCS", logoUrl: "/images/recruiters/tcs.png", category: "IT" },
  { name: "Zoho", logoUrl: "/images/recruiters/zoho.png", category: "IT" },
  { name: "Wipro", logoUrl: "/images/recruiters/wipro.png", category: "IT" },
];

export const NOTICES: Notice[] = [
  {
    id: "not-1",
    title: "13th Graduation Day Invitation & Guidelines for Degree Recipients",
    date: "2026-07-15",
    category: "Graduation",
    isNew: true,
    link: "/wp-content/uploads/2026/07/13th-Graduation-Day-Invitation.pdf",
  },
  {
    id: "not-2",
    title: "Anna University Autonomous Affiliation Renewal Order 2025-2026",
    date: "2026-05-10",
    category: "Academic",
    isNew: true,
    link: "/wp-content/uploads/2026/05/AU-Order-2025-2026.pdf",
  },
  {
    id: "not-3",
    title: "International Conference on Advanced Computing & Smart Systems (ICACSS 2025)",
    date: "2026-04-20",
    category: "General",
    isNew: false,
    link: "/international-conference-2025/",
  },
  {
    id: "not-4",
    title: "AICTE Mandatory Disclosure Statement 2025-2026",
    date: "2026-03-30",
    category: "Academic",
    isNew: false,
    link: "/wp-content/uploads/2024/04/AICTE_Mandatory-Disclosure-AEC.pdf",
  },
  {
    id: "not-5",
    title: "End Semester Autonomous Examination Time Table - April / May 2026",
    date: "2026-03-15",
    category: "Exam",
    isNew: false,
    link: "/coe/",
  },
];

export const INSTITUTIONAL_DOCUMENTS = [
  { title: "NAAC Self Study Report (SSR)", url: "/wp-content/uploads/2023/12/ALAMEENENGINEERINGCOLLEGESSR2017.pdf" },
  { title: "AICTE Mandatory Disclosure", url: "/wp-content/uploads/2024/04/AICTE_Mandatory-Disclosure-AEC.pdf" },
  { title: "HR Policy Handbook 2024-2025", url: "/wp-content/uploads/2024/09/AEC_HR-Policy-Handbook-Final-29.08.2024-1.pdf" },
  { title: "RTI Act Mandatory Disclosure", url: "/wp-content/uploads/2024/06/22.-RTI-Act-Website-Scan-AEC.pdf" },
  { title: "Best Practices of the Institution", url: "/wp-content/uploads/2025/03/Best-Practices-of-the-institution-1.pdf" },
  { title: "Grievance Redressal Committee", url: "/wp-content/uploads/2024/09/Grievance-Redressal-Committee-Members.pdf" },
];

export const TESTIMONIALS = [
  {
    quote: "Al-Ameen Engineering College gave me the exact foundation, coding mentorship, and placement guidance needed to clear Wipro's rigorous selection process. The faculty's hands-on encouragement made all the difference.",
    author: "Krishna Priya",
    role: "System Engineer @ Wipro",
    batch: "CSE 2016-2020",
    image: "/images/gallery/campus-activities.jpg"
  },
  {
    quote: "The autonomous curriculum is incredibly up-to-date with emerging industry requirements like Machine Learning and IoT. Participating in the campus hackathons equipped me with real problem-solving confidence.",
    author: "Mohamed Jaffar",
    role: "Senior Consultant @ Capgemini",
    batch: "CSE 2020-2024",
    image: "/images/gallery/graduation-group.jpg"
  },
  {
    quote: "As a student of Mechanical Engineering, the CAD/CAM laboratories and industrial safety certifications provided at Al-Ameen prepared me directly for multinational engineering roles.",
    author: "Ashiq Ali",
    role: "Operations Manager @ Byju's",
    batch: "Mech 2019-2023",
    image: "/images/gallery/event-exhibition.jpg"
  }
];

