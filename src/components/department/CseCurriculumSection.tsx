"use client";

import { useState } from "react";
import {
  Award,
  BookOpen,
  CheckCircle2,
  ChevronDown,
  ChevronUp,
  Download,
  FileText,
  BarChart3,
  Layers,
  Sparkles,
  Compass,
  GraduationCap,
  Table as TableIcon,
  ExternalLink,
  Code2,
  Rocket,
  ShieldCheck,
} from "lucide-react";

export default function CseCurriculumSection() {
  const [activeTab, setActiveTab] = useState<string>("Vision & Mission");
  const [openSemester, setOpenSemester] = useState<number | null>(1); // Semester I open by default
  const [showCreditTable, setShowCreditTable] = useState<boolean>(false);
  const [activePeTab, setActivePeTab] = useState<number>(0);

  const navItems = [
    { label: "Vision & Mission", anchor: "#cse-vision-mission" },
    { label: "PEOs & PSOs", anchor: "#cse-peos-psos" },
    { label: "Credit Summary", anchor: "#cse-credit-summary" },
    { label: "Semester-wise Syllabus", anchor: "#cse-semester-syllabus" },
    { label: "Electives & Career Tracks", anchor: "#cse-electives-tracks" },
    { label: "Download Syllabus", anchor: "#cse-download-syllabus" },
  ];

  // Credit Distribution Data (CSE R2023)
  const creditBreakdown = [
    { code: "HS", category: "Humanities & Social Sciences", credits: 16, pct: 9.6, color: "bg-blue-600" },
    { code: "BS", category: "Basic Sciences", credits: 22, pct: 13.2, color: "bg-emerald-500" },
    { code: "ES", category: "Engineering Sciences", credits: 18, pct: 10.8, color: "bg-amber-500" },
    { code: "PC", category: "Professional Core", credits: 65, pct: 39.1, color: "bg-purple-600" },
    { code: "PE", category: "Program Electives", credits: 18, pct: 10.8, color: "bg-indigo-600" },
    { code: "OE", category: "Open Electives", credits: 9, pct: 5.4, color: "bg-sky-500" },
    { code: "EEC", category: "Employability Enhancement (Practical & Projects)", credits: 16, pct: 9.6, color: "bg-teal-500" },
    { code: "MC", category: "Mandatory Courses", credits: 2, pct: 1.2, color: "bg-rose-500" },
  ];

  // Semester-wise Syllabus Data (CSE R2023)
  const semesterData = [
    {
      sem: 1,
      title: "Semester I — 24 Credits",
      totalCredits: 24,
      courses: [
        { code: "23MA1T1", title: "Calculus & Differential Equations", cat: "BS", ltp: "3-1-0", credits: 4 },
        { code: "23EN1LT2", title: "Communicative English", cat: "HS", ltp: "3-0-2", credits: 4 },
        { code: "23PH1LT3", title: "Engineering Physics", cat: "BS", ltp: "3-1-2", credits: 5 },
        { code: "23CY1LT4", title: "Engineering Chemistry", cat: "BS", ltp: "3-1-2", credits: 5 },
        { code: "23CS1LT5", title: "Problem Solving and C programming", cat: "ES", ltp: "3-0-4", credits: 5 },
        { code: "-", title: "Universal Human Values 1 - Induction Programme", cat: "MC", ltp: "-", credits: 0 },
        { code: "23HS1T6", title: "Heritage of Tamil", cat: "MC", ltp: "1-0-0", credits: 1 },
      ],
    },
    {
      sem: 2,
      title: "Semester II — 18 Credits",
      totalCredits: 18,
      courses: [
        { code: "23EN2T1", title: "Technical English", cat: "HS", ltp: "3-0-0", credits: 3 },
        { code: "23HS2T2", title: "Environmental Sciences", cat: "MC", ltp: "3-0-0", credits: 0 },
        { code: "23HS2T3", title: "Tamils And Technology", cat: "MC", ltp: "1-0-0", credits: 1 },
        { code: "23MA2T4", title: "Algebra and Number Theory", cat: "BS", ltp: "3-1-0", credits: 4 },
        { code: "23CS2LT1", title: "Python Programming", cat: "ES", ltp: "3-0-4", credits: 5 },
        { code: "23EE2LT2", title: "Basics of Electrical and Electronics Engineering", cat: "ES", ltp: "3-0-4", credits: 5 },
      ],
    },
    {
      sem: 3,
      title: "Semester III — 20.5 Credits",
      totalCredits: 20.5,
      courses: [
        { code: "23HS3T1", title: "Constitution of India", cat: "MC", ltp: "3-0-0", credits: 0 },
        { code: "23MA3T2", title: "Probability and Queuing Theory", cat: "BS", ltp: "3-1-0", credits: 4 },
        { code: "23EC3T4", title: "Digital Principles and System Design", cat: "ES", ltp: "3-0-0", credits: 3 },
        { code: "23CS3T3", title: "User Interface Design", cat: "PC", ltp: "3-1-0", credits: 4 },
        { code: "23CS3LT1", title: "Object Oriented Programming with Java", cat: "PC", ltp: "2-0-4", credits: 4 },
        { code: "23CS3LT2", title: "Data Structures & Algorithms", cat: "PC", ltp: "2-0-4", credits: 4 },
        { code: "23EN3L1", title: "Inter Personal Communication Skills Laboratory - I", cat: "HS", ltp: "0-0-3", credits: 1.5 },
      ],
    },
    {
      sem: 4,
      title: "Semester IV — 25.5 Credits",
      totalCredits: 25.5,
      courses: [
        { code: "23HS4T1", title: "Universal Human Values 2: Understanding Harmony", cat: "HS", ltp: "2-1-0", credits: 3 },
        { code: "23CS4T2", title: "Software Engineering", cat: "PC", ltp: "3-0-0", credits: 3 },
        { code: "23CSCT4", title: "Computer Organization and Architecture", cat: "PC", ltp: "3-0-0", credits: 3 },
        { code: "23OE4T1", title: "Open Elective – I", cat: "OE", ltp: "3-0-0", credits: 3 },
        { code: "23CS4T3", title: "Database Management Systems", cat: "PC", ltp: "3-0-0", credits: 3 },
        { code: "23CS4LT2", title: "Operating Systems", cat: "PC", ltp: "2-0-4", credits: 4 },
        { code: "23CS4LT3", title: "Internet Programming", cat: "PC", ltp: "2-0-4", credits: 4 },
        { code: "23CS4L1", title: "Database Management Systems Laboratory", cat: "PC", ltp: "0-0-2", credits: 1 },
        { code: "23EN4L1", title: "Inter Personal Communication Skills Laboratory - II", cat: "HS", ltp: "0-0-3", credits: 1.5 },
      ],
    },
    {
      sem: 5,
      title: "Semester V — 21 Credits",
      totalCredits: 21,
      courses: [
        { code: "23HS5T1", title: "Professional Ethics", cat: "HS", ltp: "3-0-0", credits: 3 },
        { code: "23PE5T1", title: "Professional Elective - I", cat: "PE", ltp: "3-0-0", credits: 3 },
        { code: "23OE5T1", title: "Open Elective – II", cat: "OE", ltp: "3-0-0", credits: 3 },
        { code: "23CS5T2", title: "Internet of Things", cat: "PC", ltp: "3-0-0", credits: 3 },
        { code: "23CS5T3", title: "Computer Networks", cat: "PC", ltp: "3-0-0", credits: 3 },
        { code: "23CS5LT1", title: "Mobile Computing", cat: "PC", ltp: "2-0-4", credits: 4 },
        { code: "23CS5L1", title: "Internet of Things Laboratory", cat: "PC", ltp: "0-0-2", credits: 1 },
        { code: "23CS5L2", title: "Computer Networks Laboratory", cat: "PC", ltp: "0-0-2", credits: 1 },
        { code: "23EE5L1", title: "Soft Skills – I", cat: "EEC", ltp: "2-1-0", credits: 0 },
      ],
    },
    {
      sem: 6,
      title: "Semester VI — 22 Credits",
      totalCredits: 22,
      courses: [
        { code: "23CS6T1", title: "Artificial Intelligence", cat: "PC", ltp: "3-1-0", credits: 4 },
        { code: "23OE6T1", title: "Open Elective - III", cat: "OE", ltp: "3-0-0", credits: 3 },
        { code: "23PE6T1", title: "Professional Elective - II", cat: "PE", ltp: "3-0-0", credits: 3 },
        { code: "23CS6T2", title: "Compiler Design", cat: "PC", ltp: "3-0-0", credits: 3 },
        { code: "23CS6T3", title: "Object Oriented Analysis & Design", cat: "PC", ltp: "3-0-0", credits: 3 },
        { code: "23PE6LT1", title: "Professional Elective - III", cat: "PE", ltp: "2-0-4", credits: 4 },
        { code: "23CS6L1", title: "Compiler Design Laboratory", cat: "PC", ltp: "0-0-2", credits: 1 },
        { code: "23CS6L2", title: "Object Oriented Analysis & Design Laboratory", cat: "PC", ltp: "0-0-2", credits: 1 },
        { code: "23MC6L1", title: "Soft Skills – II", cat: "MC", ltp: "2-1-0", credits: 0 },
      ],
    },
    {
      sem: 7,
      title: "Semester VII — 22 Credits",
      totalCredits: 22,
      courses: [
        { code: "23CS7T1", title: "Machine Learning", cat: "PC", ltp: "3-0-0", credits: 3 },
        { code: "23PE7LT1", title: "Professional Elective - IV", cat: "PE", ltp: "2-0-4", credits: 4 },
        { code: "23PE7LT2", title: "Professional Elective - V", cat: "PE", ltp: "2-0-4", credits: 4 },
        { code: "23CS7LT1", title: "Cryptography & Network Security", cat: "PC", ltp: "2-0-4", credits: 4 },
        { code: "23CS7LT2", title: "Cloud Computing", cat: "PC", ltp: "2-0-4", credits: 4 },
        { code: "23CS7P1", title: "Project Work Phase-I", cat: "EEC", ltp: "0-0-10", credits: 3 },
      ],
    },
    {
      sem: 8,
      title: "Semester VIII — 13 Credits",
      totalCredits: 13,
      courses: [
        { code: "23CS8P1", title: "Project Work Phase-II", cat: "EEC", ltp: "0-0-24", credits: 12 },
        { code: "23CS8I1", title: "Industrial Training / Internship", cat: "EEC", ltp: "4 Weeks", credits: 1 },
      ],
    },
  ];

  // Professional Elective Tabs (PE I to PE V by semester)
  const peTabs = [
    {
      tabTitle: "PE I (Semester V)",
      courses: [
        "PEI-1: Exploratory Data Analysis (3-0-0, 3 Credits)",
        "PEI-2: Business Analytics (3-0-0, 3 Credits)",
        "PEI-3: Data Warehousing (3-0-0, 3 Credits)",
        "PEI-4: Software Defined Networks (3-0-0, 3 Credits)",
        "PEI-5: Ethical Hacking (3-0-0, 3 Credits)",
      ],
    },
    {
      tabTitle: "PE II (Semester VI)",
      courses: [
        "PEII-1: Digital and Mobile Forensics (3-0-0, 3 Credits)",
        "PEII-2: Augmented Reality/Virtual Reality (3-0-0, 3 Credits)",
        "PEII-3: Digital Marketing (3-0-0, 3 Credits)",
        "PEII-4: Knowledge Engineering (3-0-0, 3 Credits)",
        "PEII-5: Optimization Techniques (3-0-0, 3 Credits)",
      ],
    },
    {
      tabTitle: "PE III (Semester VI)",
      courses: [
        "PEIII-1: Image and Video Analytics (2-0-4, 4 Credits)",
        "PEIII-2: Computer Vision (2-0-4, 4 Credits)",
        "PEIII-3: Big Data Analytics (2-0-4, 4 Credits)",
        "PEIII-4: Cloud Services Management (2-0-4, 4 Credits)",
        "PEIII-5: Security and Privacy in Cloud (2-0-4, 4 Credits)",
      ],
    },
    {
      tabTitle: "PE IV (Semester VII)",
      courses: [
        "PEIV-1: Storage Technologies (2-0-4, 4 Credits)",
        "PEIV-2: Cyber Security and Privacy (2-0-4, 4 Credits)",
        "PEIV-3: Modern Cryptography (2-0-4, 4 Credits)",
        "PEIV-4: Cryptocurrency and Blockchain Technologies (2-0-4, 4 Credits)",
        "PEIV-5: Multimedia Data Compression and Storage (2-0-4, 4 Credits)",
      ],
    },
    {
      tabTitle: "PE V (Semester VII)",
      courses: [
        "PEV-1: UI and UX Design (2-0-4, 4 Credits)",
        "PEV-2: Video Creation and Editing (2-0-4, 4 Credits)",
        "PEV-3: Text and Speech Analysis (2-0-4, 4 Credits)",
        "PEV-4: Neural Networks and Deep Learning (2-0-4, 4 Credits)",
        "PEV-5: Game Theory (2-0-4, 4 Credits)",
      ],
    },
  ];

  // Career Track Vertical Courses
  const careerTracks = [
    {
      title: "Java Full Stack",
      badge: "Industry Track",
      courses: [
        "VCI-I: Java Programming (3-0-0, 3 Credits)",
        "VCI-II: Web Technology using JavaScript (2-0-4, 4 Credits)",
        "VCI-III: Database Management with MySQL (3-0-0, 3 Credits)",
        "VCI-IV: React JS Framework (2-0-4, 4 Credits)",
        "VCI-V: Advanced JAVA with RestAPI (2-0-4, 4 Credits)",
      ],
    },
    {
      title: "MERN Stack",
      badge: "Industry Track",
      courses: [
        "VCII-I: Logical Programming Mastery with Java (2-0-4, 4 Credits)",
        "VCII-II: NoSQL with Mongo Database (3-0-0, 3 Credits)",
        "VCII-III: Web Technology using JavaScript (2-0-4, 4 Credits)",
        "VCII-IV: Node JS & Express Framework (3-0-0, 3 Credits)",
        "VCII-V: React JS Framework (2-0-4, 4 Credits)",
      ],
    },
  ];

  return (
    <div className="space-y-16 pt-4">
      {/* 1. SUB-NAVIGATION STRIP (Sticky Header Anchor Bar) */}
      <div className="sticky top-20 z-30 bg-slate-900/95 backdrop-blur-md border border-slate-800 rounded-2xl shadow-xl p-2.5 flex items-center justify-between overflow-x-auto custom-scrollbar">
        <div className="flex items-center gap-1 sm:gap-2">
          {navItems.map((item) => (
            <a
              key={item.label}
              href={item.anchor}
              onClick={() => setActiveTab(item.label)}
              className={`px-3.5 py-2 rounded-xl text-xs font-bold transition-all cursor-pointer whitespace-nowrap ${
                activeTab === item.label
                  ? "bg-sky-500 text-white shadow-md"
                  : "text-slate-300 hover:text-white hover:bg-slate-800"
              }`}
            >
              {item.label}
            </a>
          ))}
        </div>

        <a
          href="/documents/CSE.pdf"
          target="_blank"
          rel="noopener noreferrer"
          className="bg-amber-500 hover:bg-amber-400 text-slate-950 font-mono font-extrabold text-xs px-4 py-2 rounded-xl shrink-0 hidden sm:flex items-center gap-1.5 shadow-md transition-colors"
        >
          <Download className="w-3.5 h-3.5 text-slate-950" />
          <span>CSE Syllabus PDF</span>
        </a>
      </div>

      {/* 2. VISION & MISSION SECTION */}
      <div id="cse-vision-mission" className="scroll-mt-32">
        <div className="p-8 rounded-3xl bg-white border border-slate-200 shadow-sm space-y-6">
          <div className="flex items-center gap-2 border-b border-slate-100 pb-4">
            <div className="p-2.5 bg-sky-100 text-sky-700 rounded-xl">
              <Compass className="w-5 h-5" />
            </div>
            <h2 className="text-xl font-bold font-heading text-slate-900">
              Department Vision &amp; Mission
            </h2>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
            {/* Department Vision */}
            <div className="space-y-3 p-6 rounded-2xl bg-slate-50 border border-slate-200">
              <h3 className="text-sm font-extrabold uppercase font-heading tracking-wider text-sky-700 flex items-center gap-2">
                <Award className="w-4 h-4" /> Department Vision
              </h3>
              <p className="text-slate-700 text-xs sm:text-sm font-normal leading-relaxed">
                To be a renowned program for satisfying the rapidly changing information and communication technology needs of the rural and underprivileged with humane values.
              </p>
            </div>

            {/* Department Mission (M1, M2, M3 List) */}
            <div className="space-y-3 p-6 rounded-2xl bg-slate-50 border border-slate-200">
              <h3 className="text-sm font-extrabold uppercase font-heading tracking-wider text-amber-700 flex items-center gap-2">
                <BookOpen className="w-4 h-4" /> Department Mission
              </h3>
              <ul className="space-y-2.5 text-xs sm:text-sm text-slate-700 font-normal">
                <li className="flex items-start gap-2.5">
                  <span className="font-mono font-extrabold text-amber-600 shrink-0">M1:</span>
                  <span>To grow comprehensive ICT experiences in students for uplifting rural and the under privileged community.</span>
                </li>
                <li className="flex items-start gap-2.5">
                  <span className="font-mono font-extrabold text-amber-600 shrink-0">M2:</span>
                  <span>To impart Computer Science education towards inclusiveness of trans-disciplinary areas in the ever-changing ICT environment.</span>
                </li>
                <li className="flex items-start gap-2.5">
                  <span className="font-mono font-extrabold text-amber-600 shrink-0">M3:</span>
                  <span>To develop students focused on careers and entrepreneurship with awareness of social, economic and ethical impacts.</span>
                </li>
              </ul>
            </div>
          </div>
        </div>
      </div>

      {/* 3. PROGRAM EDUCATIONAL OBJECTIVES (PEOs) & PSOs */}
      <div id="cse-peos-psos" className="scroll-mt-32 space-y-8">
        {/* PEOs Section */}
        <div>
          <div className="flex items-center gap-2 mb-6">
            <div className="p-2 bg-purple-500/10 text-purple-600 rounded-xl border border-purple-500/20">
              <GraduationCap className="w-5 h-5" />
            </div>
            <h2 className="text-2xl font-extrabold font-heading text-slate-900 tracking-tight">
              Program Educational Objectives (PEOs)
            </h2>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
            {/* PEO 1 */}
            <div className="p-6 rounded-3xl bg-white border border-slate-200 shadow-sm space-y-3 hover:border-purple-300 transition-all">
              <span className="text-xs font-mono font-bold text-purple-700 bg-purple-100 px-3 py-1 rounded-full border border-purple-200 inline-block">
                PEO 1
              </span>
              <h4 className="font-bold text-slate-900 text-sm">Ethical Rural ICT Impact</h4>
              <p className="text-slate-600 text-xs leading-relaxed font-normal">
                Graduates will be prepared with an ethical work culture for taking ICT to the rural and the under-privileged.
              </p>
            </div>

            {/* PEO 2 */}
            <div className="p-6 rounded-3xl bg-white border border-slate-200 shadow-sm space-y-3 hover:border-purple-300 transition-all">
              <span className="text-xs font-mono font-bold text-sky-700 bg-sky-100 px-3 py-1 rounded-full border border-sky-200 inline-block">
                PEO 2
              </span>
              <h4 className="font-bold text-slate-900 text-sm">Professional Excellence</h4>
              <p className="text-slate-600 text-xs leading-relaxed font-normal">
                Graduates will be employed in the computing profession, and will understand, research, apply new ideas and technologies of ICT as the field evolves.
              </p>
            </div>

            {/* PEO 3 */}
            <div className="p-6 rounded-3xl bg-white border border-slate-200 shadow-sm space-y-3 hover:border-purple-300 transition-all">
              <span className="text-xs font-mono font-bold text-amber-700 bg-amber-100 px-3 py-1 rounded-full border border-amber-200 inline-block">
                PEO 3
              </span>
              <h4 className="font-bold text-slate-900 text-sm">Leadership &amp; Entrepreneurship</h4>
              <p className="text-slate-600 text-xs leading-relaxed font-normal">
                Graduates will be equipped with communication skills and leadership qualities, with an interest in, and aptitude for starting-up and growing their own new firms.
              </p>
            </div>

            {/* PEO 4 */}
            <div className="p-6 rounded-3xl bg-white border border-slate-200 shadow-sm space-y-3 hover:border-purple-300 transition-all">
              <span className="text-xs font-mono font-bold text-emerald-700 bg-emerald-100 px-3 py-1 rounded-full border border-emerald-200 inline-block">
                PEO 4
              </span>
              <h4 className="font-bold text-slate-900 text-sm">Teamwork &amp; Adaptability</h4>
              <p className="text-slate-600 text-xs leading-relaxed font-normal">
                Graduates will demonstrate their ability to work effectively as a team member in an ever-changing professional environment.
              </p>
            </div>
          </div>
        </div>

        {/* PSOs Section (2 Cards) */}
        <div>
          <div className="flex items-center gap-2 mb-4">
            <div className="p-2 bg-indigo-500/10 text-indigo-600 rounded-xl border border-indigo-500/20">
              <ShieldCheck className="w-5 h-5" />
            </div>
            <h3 className="text-xl font-bold font-heading text-slate-900">
              Program Specific Outcomes (PSOs)
            </h3>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            {/* PSO 1 */}
            <div className="p-6 rounded-3xl bg-white border border-slate-200 shadow-sm space-y-3">
              <span className="text-xs font-mono font-bold text-indigo-700 bg-indigo-100 px-3 py-1 rounded-full border border-indigo-200 inline-block">
                PSO 1 — Data &amp; Analytics
              </span>
              <p className="text-slate-700 text-xs sm:text-sm font-normal leading-relaxed">
                Organize heterogeneous data for accurate large-scale data processing using appropriate algorithms and tools.
              </p>
            </div>

            {/* PSO 2 */}
            <div className="p-6 rounded-3xl bg-white border border-slate-200 shadow-sm space-y-3">
              <span className="text-xs font-mono font-bold text-teal-700 bg-teal-100 px-3 py-1 rounded-full border border-teal-200 inline-block">
                PSO 2 — Networking &amp; Real-Time Apps
              </span>
              <p className="text-slate-700 text-xs sm:text-sm font-normal leading-relaxed">
                Understand modern networking technologies and apply programming skills to create scalable real-time applications.
              </p>
            </div>
          </div>
        </div>
      </div>

      {/* 4. CREDIT DISTRIBUTION SUMMARY */}
      <div id="cse-credit-summary" className="scroll-mt-32">
        <div className="p-8 rounded-3xl bg-white border border-slate-200 shadow-sm space-y-6">
          <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 border-b border-slate-100 pb-4">
            <div className="flex items-center gap-2.5">
              <div className="p-2 bg-indigo-500/10 text-indigo-600 rounded-xl border border-indigo-500/20">
                <BarChart3 className="w-5 h-5" />
              </div>
              <div>
                <h2 className="text-xl font-bold font-heading text-slate-900">
                  Credit Distribution Breakdown (B.E. CSE R2023)
                </h2>
                <p className="text-xs text-slate-500 mt-0.5">
                  Total Graduation Requirement: <strong className="text-slate-900 font-mono">166 Credits</strong> across 8 Semesters
                </p>
              </div>
            </div>

            <button
              onClick={() => setShowCreditTable(!showCreditTable)}
              className="text-xs font-bold text-indigo-600 hover:text-indigo-800 bg-indigo-50 px-4 py-2 rounded-xl border border-indigo-200 flex items-center gap-1.5 transition-colors cursor-pointer self-start sm:self-auto"
            >
              <TableIcon className="w-4 h-4" />
              <span>{showCreditTable ? "Hide Data Table" : "Toggle Data Table"}</span>
            </button>
          </div>

          {/* Horizontal Credit Percentage Breakdown Bar */}
          <div className="space-y-3">
            <div className="h-6 w-full bg-slate-100 rounded-xl overflow-hidden flex shadow-inner">
              {creditBreakdown.map((item) => (
                <div
                  key={item.code}
                  style={{ width: `${item.pct}%` }}
                  className={`${item.color} h-full transition-all relative group cursor-pointer`}
                  title={`${item.category} (${item.code}): ${item.credits} Credits (${item.pct}%)`}
                >
                  <div className="absolute opacity-0 group-hover:opacity-100 bottom-full mb-1 left-1/2 -translate-x-1/2 bg-slate-900 text-white text-[10px] font-mono py-1 px-2 rounded shadow-lg whitespace-nowrap z-20 pointer-events-none transition-opacity">
                    {item.code}: {item.credits} Credits ({item.pct}%)
                  </div>
                </div>
              ))}
            </div>

            {/* Category Pill Legend */}
            <div className="grid grid-cols-2 sm:grid-cols-4 gap-3 pt-2">
              {creditBreakdown.map((item) => (
                <div key={item.code} className="flex items-center gap-2 text-xs p-2 rounded-xl bg-slate-50 border border-slate-100">
                  <span className={`w-3 h-3 rounded-full ${item.color} shrink-0`} />
                  <div className="truncate">
                    <span className="font-bold text-slate-900">{item.code}</span>
                    <span className="text-slate-500 font-mono text-[11px] block">{item.credits} Credits ({item.pct}%)</span>
                  </div>
                </div>
              ))}
            </div>
          </div>

          {/* Collapsible Data Table */}
          {showCreditTable && (
            <div className="pt-4 border-t border-slate-100 overflow-x-auto">
              <table className="w-full text-xs text-left">
                <thead className="bg-slate-900 text-white font-heading uppercase text-[10px] tracking-wider">
                  <tr>
                    <th className="px-4 py-3 rounded-tl-xl">Code</th>
                    <th className="px-4 py-3">Subject Category</th>
                    <th className="px-4 py-3 text-center">Total Credits</th>
                    <th className="px-4 py-3 text-right rounded-tr-xl">% of Total Curriculum</th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-slate-100 bg-white">
                  {creditBreakdown.map((row) => (
                    <tr key={row.code} className="hover:bg-slate-50 transition-colors">
                      <td className="px-4 py-3 font-mono font-bold text-indigo-700">{row.code}</td>
                      <td className="px-4 py-3 font-medium text-slate-800">{row.category}</td>
                      <td className="px-4 py-3 text-center font-mono font-bold text-slate-900">{row.credits}</td>
                      <td className="px-4 py-3 text-right font-mono font-semibold text-slate-600">{row.pct}%</td>
                    </tr>
                  ))}
                  <tr className="bg-slate-100 font-bold">
                    <td className="px-4 py-3 font-mono text-slate-900">TOTAL</td>
                    <td className="px-4 py-3 text-slate-900">B.E. CSE Curriculum Total</td>
                    <td className="px-4 py-3 text-center font-mono text-indigo-700">166</td>
                    <td className="px-4 py-3 text-right font-mono text-slate-900">100.0%</td>
                  </tr>
                </tbody>
              </table>
            </div>
          )}
        </div>
      </div>

      {/* 5. SEMESTER-WISE CURRICULUM (Accordion) */}
      <div id="cse-semester-syllabus" className="scroll-mt-32">
        <div className="flex items-center gap-2 mb-6">
          <div className="p-2 bg-emerald-500/10 text-emerald-600 rounded-xl border border-emerald-500/20">
            <Layers className="w-5 h-5" />
          </div>
          <div>
            <h2 className="text-2xl font-extrabold font-heading text-slate-900 tracking-tight">
              Semester-wise Curriculum (Regulations 2023)
            </h2>
            <p className="text-xs text-slate-500 mt-0.5">
              Detailed course breakdown from Semester I to VIII. Semester I is open by default.
            </p>
          </div>
        </div>

        <div className="space-y-4">
          {semesterData.map((sem) => {
            const isOpen = openSemester === sem.sem;
            return (
              <div
                key={sem.sem}
                className="bg-white rounded-3xl border border-slate-200/90 shadow-sm overflow-hidden transition-all"
              >
                {/* Semester Accordion Header */}
                <button
                  onClick={() => setOpenSemester(isOpen ? null : sem.sem)}
                  className={`w-full p-5 flex items-center justify-between text-left transition-colors cursor-pointer ${
                    isOpen ? "bg-slate-900 text-white" : "hover:bg-slate-50 text-slate-900"
                  }`}
                >
                  <div className="flex items-center gap-3">
                    <span className={`w-8 h-8 rounded-xl font-mono text-xs font-extrabold flex items-center justify-center ${
                      isOpen ? "bg-sky-500 text-white" : "bg-slate-100 text-slate-800"
                    }`}>
                      0{sem.sem}
                    </span>
                    <div>
                      <h3 className="font-heading font-extrabold text-base">{sem.title}</h3>
                      <p className={`text-[11px] font-mono ${isOpen ? "text-slate-300" : "text-slate-500"}`}>
                        {sem.courses.length} Courses Offered
                      </p>
                    </div>
                  </div>

                  <div className="flex items-center gap-3">
                    <span className={`text-xs font-mono font-bold px-3 py-1 rounded-full ${
                      isOpen ? "bg-slate-800 text-sky-300 border border-slate-700" : "bg-slate-100 text-slate-700"
                    }`}>
                      {sem.totalCredits} Credits
                    </span>
                    {isOpen ? <ChevronUp className="w-5 h-5 text-sky-400" /> : <ChevronDown className="w-5 h-5 text-slate-400" />}
                  </div>
                </button>

                {/* Semester Table Body */}
                {isOpen && (
                  <div className="p-6 border-t border-slate-800 bg-white overflow-x-auto">
                    <table className="w-full text-xs text-left">
                      <thead className="bg-slate-100 text-slate-800 font-heading uppercase text-[10px] tracking-wider">
                        <tr>
                          <th className="px-4 py-3 rounded-l-xl">Course Title</th>
                          <th className="px-4 py-3 text-center">Category</th>
                          <th className="px-4 py-3 text-center">L-T-P</th>
                          <th className="px-4 py-3 text-right rounded-r-xl">Credits</th>
                        </tr>
                      </thead>
                      <tbody className="divide-y divide-slate-100">
                        {sem.courses.map((course) => (
                          <tr key={course.code + course.title} className="hover:bg-slate-50/80 transition-colors">
                            <td className="px-4 py-3 font-medium text-slate-800">
                              <span className="font-mono font-bold text-slate-900 mr-2">{course.code !== "-" ? course.code : ""}</span>
                              <span>{course.title}</span>
                            </td>
                            <td className="px-4 py-3 text-center">
                              <span className="px-2.5 py-0.5 rounded-full text-[10px] font-mono font-bold bg-slate-100 text-slate-700 border border-slate-200">
                                {course.cat}
                              </span>
                            </td>
                            <td className="px-4 py-3 text-center font-mono text-slate-600">{course.ltp}</td>
                            <td className="px-4 py-3 text-right font-mono font-extrabold text-sky-600">{course.credits}</td>
                          </tr>
                        ))}
                      </tbody>
                    </table>
                  </div>
                )}
              </div>
            );
          })}
        </div>
      </div>

      {/* 6. PROFESSIONAL ELECTIVES (5 Tabbed Panels PE I–V) */}
      <div id="cse-electives-tracks" className="scroll-mt-32 space-y-12">
        <div className="p-8 rounded-3xl bg-white border border-slate-200 shadow-sm space-y-6">
          <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 border-b border-slate-100 pb-4">
            <div className="flex items-center gap-2.5">
              <div className="p-2 bg-purple-500/10 text-purple-600 rounded-xl border border-purple-500/20">
                <FileText className="w-5 h-5" />
              </div>
              <div>
                <h2 className="text-xl font-bold font-heading text-slate-900">
                  Professional Electives (PE I–V by Semester)
                </h2>
                <p className="text-xs text-slate-500 mt-0.5">
                  5 Semester-wise Elective Buckets for Core Computer Science Specialization
                </p>
              </div>
            </div>
          </div>

          {/* PE Tabs */}
          <div className="flex items-center gap-2 overflow-x-auto custom-scrollbar pb-2">
            {peTabs.map((pe, idx) => (
              <button
                key={pe.tabTitle}
                onClick={() => setActivePeTab(idx)}
                className={`px-4 py-2.5 rounded-2xl text-xs font-bold transition-all cursor-pointer whitespace-nowrap shrink-0 ${
                  activePeTab === idx
                    ? "bg-purple-700 text-white shadow-md"
                    : "bg-slate-100 text-slate-700 hover:bg-slate-200"
                }`}
              >
                {pe.tabTitle}
              </button>
            ))}
          </div>

          {/* Tabbed Courses List */}
          <div className="p-6 rounded-2xl bg-slate-50 border border-slate-200 space-y-4">
            <h3 className="font-heading font-extrabold text-slate-900 text-base flex items-center gap-2">
              <Sparkles className="w-4 h-4 text-purple-600" />
              <span>{peTabs[activePeTab].tabTitle}</span>
            </h3>

            <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
              {peTabs[activePeTab].courses.map((course, i) => (
                <div key={i} className="p-3.5 rounded-xl bg-white border border-slate-200 flex items-center gap-2.5 shadow-xs">
                  <CheckCircle2 className="w-4 h-4 text-purple-600 shrink-0" />
                  <span className="text-xs font-semibold text-slate-800 leading-snug">{course}</span>
                </div>
              ))}
            </div>
          </div>
        </div>

        {/* 7. CAREER-TRACK VERTICAL COURSES (2 Cards with "Industry Track" Badge) */}
        <div className="p-8 rounded-3xl bg-white border border-slate-200 shadow-sm space-y-6">
          <div className="flex items-center gap-2.5 border-b border-slate-100 pb-4">
            <div className="p-2 bg-amber-500/10 text-amber-600 rounded-xl border border-amber-500/20">
              <Rocket className="w-5 h-5" />
            </div>
            <div>
              <h2 className="text-xl font-bold font-heading text-slate-900">
                Career-Track Vertical Courses
              </h2>
              <p className="text-xs text-slate-500 mt-0.5">
                Specialized Industry Career Tracks for Software Engineering Placement &amp; Development
              </p>
            </div>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
            {careerTracks.map((track) => (
              <div
                key={track.title}
                className="p-6 rounded-3xl bg-gradient-to-br from-slate-900 to-slate-950 text-white border border-slate-800 shadow-xl space-y-5 relative overflow-hidden"
              >
                <div className="flex items-center justify-between">
                  <h3 className="font-heading font-black text-lg text-white flex items-center gap-2">
                    <Code2 className="w-5 h-5 text-sky-400" />
                    <span>{track.title}</span>
                  </h3>
                  <span className="bg-amber-500/20 text-amber-300 border border-amber-500/40 text-[10px] font-mono font-bold px-3 py-1 rounded-full uppercase tracking-wider">
                    {track.badge}
                  </span>
                </div>

                <div className="space-y-2.5">
                  {track.courses.map((course, i) => (
                    <div key={i} className="p-3 rounded-xl bg-slate-800/80 border border-slate-700/80 flex items-center gap-2.5">
                      <CheckCircle2 className="w-4 h-4 text-emerald-400 shrink-0" />
                      <span className="text-xs font-medium text-slate-200">{course}</span>
                    </div>
                  ))}
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>

      {/* 8. DOWNLOAD FULL SYLLABUS CTA */}
      <div id="cse-download-syllabus" className="scroll-mt-32">
        <div className="p-8 sm:p-10 rounded-3xl bg-slate-900 text-white border border-slate-800 shadow-2xl text-center space-y-6 relative overflow-hidden">
          <div className="max-w-2xl mx-auto space-y-3">
            <div className="inline-flex items-center gap-2 px-3.5 py-1 rounded-full bg-amber-500/10 border border-amber-500/30 text-amber-300 text-xs font-mono font-bold">
              <FileText className="w-3.5 h-3.5 text-amber-400" /> Official Syllabus Document
            </div>

            <h2 className="text-2xl sm:text-3xl font-extrabold font-heading text-white">
              Download Complete B.E. CSE Curriculum &amp; Syllabi
            </h2>

            <p className="text-slate-300 text-xs sm:text-sm font-light leading-relaxed">
              Access the complete Autonomous Regulations 2023 (R2023) syllabus PDF for B.E. Computer Science and Engineering.
            </p>
          </div>

          <div className="flex flex-col items-center justify-center space-y-2 pt-2">
            <a
              href="/documents/CSE.pdf"
              target="_blank"
              rel="noopener noreferrer"
              className="bg-amber-500 hover:bg-amber-400 text-slate-950 font-heading font-black text-sm px-8 py-4 rounded-2xl shadow-xl flex items-center gap-3 transition-all transform hover:scale-[1.02] cursor-pointer"
            >
              <Download className="w-5 h-5 text-slate-950" />
              <span>Download Full Syllabus PDF (R2023)</span>
              <ExternalLink className="w-4 h-4 text-slate-950/70" />
            </a>

            <p className="text-[11px] font-mono text-slate-400">
              Curriculum &amp; Syllabi, Regulations 2023 (R2023), Semesters I–VIII — B.E. Computer Science and Engineering.
            </p>
          </div>
        </div>
      </div>
    </div>
  );
}
