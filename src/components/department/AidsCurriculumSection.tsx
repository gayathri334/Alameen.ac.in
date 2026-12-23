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
} from "lucide-react";

export default function AidsCurriculumSection() {
  const [activeTab, setActiveTab] = useState<string>("Vision & Mission");
  const [openSemester, setOpenSemester] = useState<number | null>(1); // Semester 1 open by default
  const [showCreditTable, setShowCreditTable] = useState<boolean>(false);
  const [activeVertical, setActiveVertical] = useState<number>(0);

  const navItems = [
    { label: "Vision & Mission", anchor: "#aids-vision-mission" },
    { label: "PEOs", anchor: "#aids-peos" },
    { label: "Credit Summary", anchor: "#aids-credit-summary" },
    { label: "Semester-wise Syllabus", anchor: "#aids-semester-syllabus" },
    { label: "Electives", anchor: "#aids-electives" },
    { label: "Download Syllabus", anchor: "#aids-download-syllabus" },
  ];

  // Credit Distribution Data
  const creditBreakdown = [
    { code: "HS", category: "Humanities & Social Sciences", credits: 16, pct: 9.6, color: "bg-blue-600" },
    { code: "BS", category: "Basic Sciences", credits: 22, pct: 13.3, color: "bg-emerald-500" },
    { code: "ES", category: "Engineering Sciences", credits: 19, pct: 11.5, color: "bg-amber-500" },
    { code: "PC", category: "Professional Core", credits: 65, pct: 39.3, color: "bg-purple-600" },
    { code: "PE", category: "Program Electives", credits: 18, pct: 10.9, color: "bg-indigo-600" },
    { code: "OE", category: "Open Electives", credits: 9, pct: 5.4, color: "bg-sky-500" },
    { code: "EEC", category: "Employability Enhancement (Practical & Projects)", credits: 16, pct: 9.6, color: "bg-teal-500" },
    { code: "MC", category: "Mandatory Courses", credits: 2, pct: 1.2, color: "bg-rose-500" },
  ];

  // Semester-wise Syllabus Data (Regulations 2023)
  const semesterData = [
    {
      sem: 1,
      title: "Semester I",
      totalCredits: 24,
      courses: [
        { code: "23MA1T1", title: "Calculus & Differential Equations", cat: "BS", ltp: "3-1-0", credits: 4 },
        { code: "23EN1LT2", title: "Communicative English", cat: "HS", ltp: "3-0-2", credits: 4 },
        { code: "23PH1LT3", title: "Engineering Physics", cat: "BS", ltp: "3-1-2", credits: 5 },
        { code: "23CY1LT4", title: "Engineering Chemistry", cat: "BS", ltp: "3-1-2", credits: 5 },
        { code: "23CS1LT5", title: "Problem Solving and C Programming", cat: "ES", ltp: "3-0-4", credits: 5 },
        { code: "23HS1T6", title: "Heritage of Tamil", cat: "MC", ltp: "1-0-0", credits: 1 },
      ],
    },
    {
      sem: 2,
      title: "Semester II",
      totalCredits: 18,
      courses: [
        { code: "23EN2T1", title: "Technical English", cat: "HS", ltp: "3-0-0", credits: 3 },
        { code: "23HS2T2", title: "Environmental Sciences", cat: "MC", ltp: "3-0-0", credits: 0 },
        { code: "23HS2T3", title: "Tamil And Technology", cat: "MC", ltp: "1-0-0", credits: 1 },
        { code: "23MA2T4", title: "Algebra and Number Theory", cat: "BS", ltp: "3-1-0", credits: 4 },
        { code: "23CS2LT1", title: "Python Programming", cat: "ES", ltp: "3-0-4", credits: 5 },
        { code: "23EE2LT2", title: "Basics of Electrical and Electronics Engineering", cat: "ES", ltp: "3-0-4", credits: 5 },
      ],
    },
    {
      sem: 3,
      title: "Semester III",
      totalCredits: 21.5,
      courses: [
        { code: "23HS3T1", title: "Constitution of India", cat: "MC", ltp: "3-0-0", credits: 0 },
        { code: "23AD3T2", title: "Fundamentals of Operating Systems", cat: "PC", ltp: "3-1-0", credits: 4 },
        { code: "23MA3T3", title: "Statistical Analysis", cat: "BS", ltp: "3-1-0", credits: 4 },
        { code: "23AD3LT2", title: "Data Structures", cat: "PC", ltp: "2-0-4", credits: 4 },
        { code: "23AD3LT3", title: "Foundations of Artificial Intelligence", cat: "PC", ltp: "2-0-4", credits: 4 },
        { code: "23CS3LT1", title: "Object Oriented Programming with Java", cat: "PC", ltp: "2-0-4", credits: 4 },
        { code: "23EN3L1", title: "Interpersonal Communication Skills Laboratory - I", cat: "HS", ltp: "0-0-3", credits: 1.5 },
      ],
    },
    {
      sem: 4,
      title: "Semester IV",
      totalCredits: 23.5,
      courses: [
        { code: "23HS4T1", title: "Universal Human Values 2: Understanding Harmony", cat: "HS", ltp: "2-1-0", credits: 3 },
        { code: "23AD4T2", title: "Introduction to Data Science", cat: "PC", ltp: "3-1-0", credits: 4 },
        { code: "23AD4T3", title: "Fundamentals of Software Engineering", cat: "PC", ltp: "3-1-0", credits: 4 },
        { code: "23OE4T1", title: "Open Elective - I", cat: "OE", ltp: "3-0-0", credits: 3 },
        { code: "23CS4LT1", title: "Database Management Systems", cat: "PC", ltp: "2-0-4", credits: 4 },
        { code: "23AD4LT2", title: "Computer Networks & Applications", cat: "ES", ltp: "2-0-4", credits: 4 },
        { code: "23EN4L1", title: "Interpersonal Communication Skills Laboratory - II", cat: "HS", ltp: "0-0-3", credits: 1.5 },
      ],
    },
    {
      sem: 5,
      title: "Semester V",
      totalCredits: 21,
      courses: [
        { code: "23OE5T1", title: "Open Elective – II", cat: "OE", ltp: "3-0-0", credits: 3 },
        { code: "23AD5T2", title: "Business Analytics", cat: "PC", ltp: "3-0-0", credits: 3 },
        { code: "23PE5T1", title: "Professional Elective - I", cat: "PE", ltp: "3-0-0", credits: 3 },
        { code: "23AD5LT2", title: "Data Visualization and Analytics", cat: "PC", ltp: "2-0-4", credits: 4 },
        { code: "23AD5LT3", title: "Design and Analysis of Algorithms", cat: "PC", ltp: "2-0-4", credits: 4 },
        { code: "23AD5LT4", title: "Data Science Using Python", cat: "PC", ltp: "2-0-4", credits: 4 },
        { code: "23EE5L1", title: "Soft Skills - I", cat: "EEC", ltp: "2-1-0", credits: 0 },
      ],
    },
    {
      sem: 6,
      title: "Semester VI",
      totalCredits: 21,
      courses: [
        { code: "23OE6T1", title: "Open Elective – III", cat: "OE", ltp: "3-0-0", credits: 3 },
        { code: "23PE6T1", title: "Professional Elective - II", cat: "PE", ltp: "3-0-0", credits: 3 },
        { code: "23AD6T2", title: "AI in Blockchain Technology", cat: "PC", ltp: "3-0-0", credits: 3 },
        { code: "23AD6LT2", title: "AI in Natural Language Processing", cat: "PC", ltp: "2-0-4", credits: 4 },
        { code: "23AD6LT3", title: "Deep Learning and its Applications", cat: "PC", ltp: "2-0-4", credits: 4 },
        { code: "23PE6LT1", title: "Professional Elective - III", cat: "PE", ltp: "2-0-4", credits: 4 },
        { code: "23EE6L1", title: "Soft Skills - II", cat: "EEC", ltp: "2-1-0", credits: 0 },
      ],
    },
    {
      sem: 7,
      title: "Semester VII",
      totalCredits: 25,
      courses: [
        { code: "23AD7T1", title: "Software Testing and Quality Assurance", cat: "PC", ltp: "3-0-0", credits: 3 },
        { code: "23HS7T2", title: "Professional Ethics", cat: "HS", ltp: "3-0-0", credits: 3 },
        { code: "23AD7LT2", title: "IoT Fundamentals and Architecture", cat: "PC", ltp: "2-0-4", credits: 4 },
        { code: "23AD7LT3", title: "Distributed and Cloud Computing", cat: "PC", ltp: "2-0-4", credits: 4 },
        { code: "23PE7LT1", title: "Professional Elective - IV", cat: "PE", ltp: "2-0-4", credits: 4 },
        { code: "23PE7LT2", title: "Professional Elective - V", cat: "PE", ltp: "2-0-4", credits: 4 },
        { code: "23AD7P1", title: "Project Work Phase-I", cat: "EEC", ltp: "0-0-6", credits: 3 },
      ],
    },
    {
      sem: 8,
      title: "Semester VIII",
      totalCredits: 13,
      courses: [
        { code: "23AD8P1", title: "Project Work Phase-II", cat: "EEC", ltp: "0-0-24", credits: 12 },
        { code: "23AD8I1", title: "Internship", cat: "EEC", ltp: "2 Weeks", credits: 1 },
      ],
    },
  ];

  // Professional Elective Verticals
  const electiveVerticals = [
    {
      title: "Vertical I: Cloud Computing",
      courses: [
        "Cloud Services Management (3-0-0, 3 Credits)",
        "Data Warehousing (3-0-0, 3 Credits)",
        "Storage Technologies (2-0-4, 4 Credits)",
        "Software Defined Networks (2-0-4, 4 Credits)",
        "Security and Privacy in Cloud (2-0-4, 4 Credits)",
      ],
    },
    {
      title: "Vertical II: Computing Analytics",
      courses: [
        "Knowledge Engineering (3-0-0, 3 Credits)",
        "Soft Computing (3-0-0, 3 Credits)",
        "Text and Speech Analytics (2-0-4, 4 Credits)",
        "Image and Video Analytics (2-0-4, 4 Credits)",
        "Computer Vision (2-0-4, 4 Credits)",
      ],
    },
    {
      title: "Vertical III: Cognitive Computing",
      courses: [
        "Health Care Analytics (3-0-0, 3 Credits)",
        "Ethics and AI (3-0-0, 3 Credits)",
        "Optimization Techniques (2-0-4, 4 Credits)",
        "Game Theory (2-0-4, 4 Credits)",
        "Cognitive Science (2-0-4, 4 Credits)",
      ],
    },
    {
      title: "Vertical IV: Emerging Technologies",
      courses: [
        "Augmented Reality / Virtual Reality (3-0-0, 3 Credits)",
        "Quantum Computing (3-0-0, 3 Credits)",
        "Cryptocurrency and Blockchain Technologies (2-0-4, 4 Credits)",
        "Game Development (2-0-4, 4 Credits)",
        "3D Printing and Design (2-0-4, 4 Credits)",
      ],
    },
    {
      title: "Vertical V: Full Stack Development for IT",
      courses: [
        "Software Testing and Automation (3-0-0, 3 Credits)",
        "Web Application Security (3-0-0, 3 Credits)",
        "App Development (2-0-4, 4 Credits)",
        "UI and UX Design (2-0-4, 4 Credits)",
        "DevOps (2-0-4, 4 Credits)",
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
          href="/documents/AIDS-2023.pdf"
          target="_blank"
          rel="noopener noreferrer"
          className="bg-amber-500 hover:bg-amber-400 text-slate-950 font-mono font-extrabold text-xs px-4 py-2 rounded-xl shrink-0 hidden sm:flex items-center gap-1.5 shadow-md transition-colors"
        >
          <Download className="w-3.5 h-3.5 text-slate-950" />
          <span>PDF Regulations 2023</span>
        </a>
      </div>

      {/* 2. VISION & MISSION SECTION */}
      <div id="aids-vision-mission" className="scroll-mt-32">
        <div className="flex items-center gap-2 mb-6">
          <div className="p-2 bg-sky-500/10 text-sky-600 rounded-xl border border-sky-500/20">
            <Compass className="w-5 h-5" />
          </div>
          <h2 className="text-2xl font-extrabold font-heading text-slate-900 tracking-tight">
            Department Vision &amp; Mission
          </h2>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
          {/* Vision Card */}
          <div className="p-8 rounded-3xl bg-white border border-slate-200 shadow-sm space-y-4 hover:shadow-md transition-shadow">
            <div className="flex items-center gap-2.5">
              <div className="p-2.5 bg-sky-100 text-sky-700 rounded-xl">
                <Award className="w-5 h-5" />
              </div>
              <h3 className="text-lg font-bold font-heading text-slate-900">
                Department Vision
              </h3>
            </div>
            <p className="text-slate-700 text-sm leading-relaxed font-normal">
              The department of Artificial Intelligence and Data Science aspires to become a school of excellence in providing quality education, constructive research and professional opportunities in Artificial Intelligence and Data Science.
            </p>
          </div>

          {/* Mission Card */}
          <div className="p-8 rounded-3xl bg-white border border-slate-200 shadow-sm space-y-4 hover:shadow-md transition-shadow">
            <div className="flex items-center gap-2.5">
              <div className="p-2.5 bg-amber-100 text-amber-700 rounded-xl">
                <BookOpen className="w-5 h-5" />
              </div>
              <h3 className="text-lg font-bold font-heading text-slate-900">
                Department Mission
              </h3>
            </div>
            <ul className="space-y-3 text-sm text-slate-700 font-normal">
              <li className="flex items-start gap-2.5">
                <CheckCircle2 className="w-4 h-4 text-emerald-600 shrink-0 mt-0.5" />
                <span>To provide academic programs that engage, enlighten and empower the students to learn technology through practice, service and outreach.</span>
              </li>
              <li className="flex items-start gap-2.5">
                <CheckCircle2 className="w-4 h-4 text-emerald-600 shrink-0 mt-0.5" />
                <span>To educate the students about social responsibilities and entrepreneurship.</span>
              </li>
              <li className="flex items-start gap-2.5">
                <CheckCircle2 className="w-4 h-4 text-emerald-600 shrink-0 mt-0.5" />
                <span>To encourage research through continuous improvement in infrastructure, curriculum and faculty development in collaboration with industry and institutions.</span>
              </li>
            </ul>
          </div>
        </div>
      </div>

      {/* 3. PROGRAM EDUCATIONAL OBJECTIVES (PEOs) */}
      <div id="aids-peos" className="scroll-mt-32">
        <div className="flex items-center gap-2 mb-6">
          <div className="p-2 bg-purple-500/10 text-purple-600 rounded-xl border border-purple-500/20">
            <GraduationCap className="w-5 h-5" />
          </div>
          <h2 className="text-2xl font-extrabold font-heading text-slate-900 tracking-tight">
            Program Educational Objectives (PEOs)
          </h2>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
          {/* PEO 1 */}
          <div className="p-6 rounded-3xl bg-white border border-slate-200 shadow-sm space-y-3 hover:border-purple-300 hover:shadow-md transition-all">
            <div className="flex items-center justify-between">
              <span className="text-xs font-mono font-bold text-purple-700 bg-purple-100 px-3 py-1 rounded-full border border-purple-200">
                PEO 1
              </span>
              <Sparkles className="w-4 h-4 text-purple-500" />
            </div>
            <h4 className="font-bold text-slate-900 text-sm">Career &amp; Technical Growth</h4>
            <p className="text-slate-600 text-xs leading-relaxed font-normal">
              Graduates will have progressive learning and successful career in Information, Communication Technologies and their applications.
            </p>
          </div>

          {/* PEO 2 */}
          <div className="p-6 rounded-3xl bg-white border border-slate-200 shadow-sm space-y-3 hover:border-purple-300 hover:shadow-md transition-all">
            <div className="flex items-center justify-between">
              <span className="text-xs font-mono font-bold text-sky-700 bg-sky-100 px-3 py-1 rounded-full border border-sky-200">
                PEO 2
              </span>
              <Award className="w-4 h-4 text-sky-500" />
            </div>
            <h4 className="font-bold text-slate-900 text-sm">Leadership Excellence</h4>
            <p className="text-slate-600 text-xs leading-relaxed font-normal">
              Graduates will be leaders in their chosen field.
            </p>
          </div>

          {/* PEO 3 */}
          <div className="p-6 rounded-3xl bg-white border border-slate-200 shadow-sm space-y-3 hover:border-purple-300 hover:shadow-md transition-all">
            <div className="flex items-center justify-between">
              <span className="text-xs font-mono font-bold text-emerald-700 bg-emerald-100 px-3 py-1 rounded-full border border-emerald-200">
                PEO 3
              </span>
              <CheckCircle2 className="w-4 h-4 text-emerald-500" />
            </div>
            <h4 className="font-bold text-slate-900 text-sm">Societal Impact &amp; Ethics</h4>
            <p className="text-slate-600 text-xs leading-relaxed font-normal">
              Graduates will utilize the acquired technical skills and knowledge for the benefit of society.
            </p>
          </div>
        </div>
      </div>

      {/* 4. CREDIT DISTRIBUTION SUMMARY */}
      <div id="aids-credit-summary" className="scroll-mt-32">
        <div className="p-8 rounded-3xl bg-white border border-slate-200 shadow-sm space-y-6">
          <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 border-b border-slate-100 pb-4">
            <div className="flex items-center gap-2.5">
              <div className="p-2 bg-indigo-500/10 text-indigo-600 rounded-xl border border-indigo-500/20">
                <BarChart3 className="w-5 h-5" />
              </div>
              <div>
                <h2 className="text-xl font-bold font-heading text-slate-900">
                  Credit Distribution Breakdown (R2023)
                </h2>
                <p className="text-xs text-slate-500 mt-0.5">
                  Total Graduation Requirement: <strong className="text-slate-900 font-mono">165 Credits</strong> across 8 Semesters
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
                    <td className="px-4 py-3 text-slate-900">B.Tech. AI&amp;DS Curriculum Total</td>
                    <td className="px-4 py-3 text-center font-mono text-indigo-700">165</td>
                    <td className="px-4 py-3 text-right font-mono text-slate-900">100.0%</td>
                  </tr>
                </tbody>
              </table>
            </div>
          )}
        </div>
      </div>

      {/* 5. SEMESTER-WISE CURRICULUM (Accordion) */}
      <div id="aids-semester-syllabus" className="scroll-mt-32">
        <div className="flex items-center gap-2 mb-6">
          <div className="p-2 bg-emerald-500/10 text-emerald-600 rounded-xl border border-emerald-500/20">
            <Layers className="w-5 h-5" />
          </div>
          <div>
            <h2 className="text-2xl font-extrabold font-heading text-slate-900 tracking-tight">
              Semester-wise Curriculum (Regulations 2023)
            </h2>
            <p className="text-xs text-slate-500 mt-0.5">
              Detailed course breakdown from Semester I to VIII. Click any semester to expand.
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
                        {sem.courses.length} Courses • {sem.totalCredits} Credits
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
                          <th className="px-4 py-3 rounded-l-xl">Course Code</th>
                          <th className="px-4 py-3">Course Title</th>
                          <th className="px-4 py-3 text-center">Category</th>
                          <th className="px-4 py-3 text-center">L-T-P</th>
                          <th className="px-4 py-3 text-right rounded-r-xl">Credits</th>
                        </tr>
                      </thead>
                      <tbody className="divide-y divide-slate-100">
                        {sem.courses.map((course) => (
                          <tr key={course.code + course.title} className="hover:bg-slate-50/80 transition-colors">
                            <td className="px-4 py-3 font-mono font-bold text-slate-900">{course.code}</td>
                            <td className="px-4 py-3 font-medium text-slate-800">{course.title}</td>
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

      {/* 6. PROFESSIONAL ELECTIVES (PE Verticals) */}
      <div id="aids-electives" className="scroll-mt-32">
        <div className="p-8 rounded-3xl bg-white border border-slate-200 shadow-sm space-y-6">
          <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 border-b border-slate-100 pb-4">
            <div className="flex items-center gap-2.5">
              <div className="p-2 bg-purple-500/10 text-purple-600 rounded-xl border border-purple-500/20">
                <FileText className="w-5 h-5" />
              </div>
              <div>
                <h2 className="text-xl font-bold font-heading text-slate-900">
                  Professional Electives (PE Verticals)
                </h2>
                <p className="text-xs text-slate-500 mt-0.5">
                  5 Specialized Verticals for Advanced Specialization in AI, Cloud, Analytics &amp; Full-Stack
                </p>
              </div>
            </div>
          </div>

          {/* Vertical Tabs */}
          <div className="flex items-center gap-2 overflow-x-auto custom-scrollbar pb-2">
            {electiveVerticals.map((vert, idx) => (
              <button
                key={vert.title}
                onClick={() => setActiveVertical(idx)}
                className={`px-4 py-2.5 rounded-2xl text-xs font-bold transition-all cursor-pointer whitespace-nowrap shrink-0 ${
                  activeVertical === idx
                    ? "bg-purple-700 text-white shadow-md"
                    : "bg-slate-100 text-slate-700 hover:bg-slate-200"
                }`}
              >
                {vert.title.split(":")[0]}
              </button>
            ))}
          </div>

          {/* Tabbed Courses List */}
          <div className="p-6 rounded-2xl bg-slate-50 border border-slate-200 space-y-4">
            <h3 className="font-heading font-extrabold text-slate-900 text-base flex items-center gap-2">
              <Sparkles className="w-4 h-4 text-purple-600" />
              <span>{electiveVerticals[activeVertical].title}</span>
            </h3>

            <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
              {electiveVerticals[activeVertical].courses.map((course, i) => (
                <div key={i} className="p-3.5 rounded-xl bg-white border border-slate-200 flex items-center gap-2.5 shadow-xs">
                  <CheckCircle2 className="w-4 h-4 text-purple-600 shrink-0" />
                  <span className="text-xs font-semibold text-slate-800 leading-snug">{course}</span>
                </div>
              ))}
            </div>
          </div>
        </div>
      </div>

      {/* 7. DOWNLOAD FULL SYLLABUS CTA */}
      <div id="aids-download-syllabus" className="scroll-mt-32">
        <div className="p-8 sm:p-10 rounded-3xl bg-slate-900 text-white border border-slate-800 shadow-2xl text-center space-y-6 relative overflow-hidden">
          <div className="max-w-2xl mx-auto space-y-3">
            <div className="inline-flex items-center gap-2 px-3.5 py-1 rounded-full bg-amber-500/10 border border-amber-500/30 text-amber-300 text-xs font-mono font-bold">
              <FileText className="w-3.5 h-3.5 text-amber-400" /> Official Syllabus Document
            </div>

            <h2 className="text-2xl sm:text-3xl font-extrabold font-heading text-white">
              Download Complete Curriculum &amp; Syllabi
            </h2>

            <p className="text-slate-300 text-xs sm:text-sm font-light leading-relaxed">
              Access the complete Autonomous Regulations 2023 (R2023) syllabus PDF for B.Tech. Artificial Intelligence and Data Science.
            </p>
          </div>

          <div className="flex flex-col items-center justify-center space-y-2 pt-2">
            <a
              href="/documents/AIDS-2023.pdf"
              target="_blank"
              rel="noopener noreferrer"
              className="bg-amber-500 hover:bg-amber-400 text-slate-950 font-heading font-black text-sm px-8 py-4 rounded-2xl shadow-xl flex items-center gap-3 transition-all transform hover:scale-[1.02] cursor-pointer"
            >
              <Download className="w-5 h-5 text-slate-950" />
              <span>Download Full Syllabus PDF (R2023)</span>
              <ExternalLink className="w-4 h-4 text-slate-950/70" />
            </a>

            <p className="text-[11px] font-mono text-slate-400">
              Curriculum &amp; Syllabi, Regulations 2023 (R2023), Semesters I–VIII.
            </p>
          </div>
        </div>
      </div>
    </div>
  );
}
