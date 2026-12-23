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
  Cpu,
  Database,
  Network,
} from "lucide-react";

export default function CsePgCurriculumSection() {
  const [activeTab, setActiveTab] = useState<string>("Vision & Mission");
  const [openSemester, setOpenSemester] = useState<number | null>(1); // Semester I open by default
  const [showCreditTable, setShowCreditTable] = useState<boolean>(false);
  const [activePeTab, setActivePeTab] = useState<number>(0);

  const navItems = [
    { label: "Vision & Mission", anchor: "#csepg-vision-mission" },
    { label: "PEOs, POs & PSOs", anchor: "#csepg-peos-pos-psos" },
    { label: "Credit Summary", anchor: "#csepg-credit-summary" },
    { label: "Semester-wise Syllabus", anchor: "#csepg-semester-syllabus" },
    { label: "Elective Specializations", anchor: "#csepg-electives" },
    { label: "Download Syllabus", anchor: "#csepg-download-syllabus" },
  ];

  // Vision & Mission Content (Exact copy from M.E. CSE PDF)
  const visionText =
    "To be a renowned program for satisfying the rapidly changing information and communication technology needs of the rural and underprivileged with humane values.";

  const missionList = [
    "To grow comprehensive ICT experiences in students for uplifting rural and the under-privileged community.",
    "To impart Computer Science education towards inclusiveness of trans-disciplinary areas in the ever-changing ICT environment.",
    "To develop students focused on careers and entrepreneurship with awareness of social, economic and ethical impacts.",
  ];

  // PEOs Content (Exact copy from M.E. CSE PDF - PEO 1 to 4)
  const peoData = [
    {
      peo: "PEO 1",
      title: "Ethical Work Culture for Rural ICT",
      desc: "Graduates will be prepared with an ethical work culture for taking ICT to the rural and the under-privileged.",
      icon: Code2,
    },
    {
      peo: "PEO 2",
      title: "Computing Profession & Technology Evolution",
      desc: "Graduates will be employed in the computing profession, and will understand, research, apply new ideas and technologies of ICT as the field evolves.",
      icon: Sparkles,
    },
    {
      peo: "PEO 3",
      title: "Communication, Leadership & Start-ups",
      desc: "Graduates will be equipped with communication skills and leadership qualities, with an interest in, and aptitude for starting-up and growing their own new firms.",
      icon: GraduationCap,
    },
    {
      peo: "PEO 4",
      title: "Teamwork in Dynamic Environments",
      desc: "Graduates will demonstrate their ability to work effectively as a team member in an ever-changing professional environment.",
      icon: Rocket,
    },
  ];

  // POs Content (Exact copy from M.E. CSE PDF - 12 POs summary)
  const poData = [
    { po: "PO 1", desc: "Engineering Knowledge: Apply mathematics, science, engineering fundamentals to complex engineering problems." },
    { po: "PO 2", desc: "Problem Analysis: Identify, formulate, and analyze complex engineering problems reaching substantiated conclusions." },
    { po: "PO 3", desc: "Design/Development: Design solutions for complex engineering problems and system components." },
    { po: "PO 4", desc: "Investigations: Use research-based knowledge and research methods to provide valid conclusions." },
    { po: "PO 5", desc: "Modern Tool Usage: Create, select, and apply appropriate modern engineering and IT tools." },
    { po: "PO 6", desc: "Engineer & Society: Apply reasoning informed by contextual knowledge to assess societal and safety issues." },
  ];

  // PSOs Content (Exact copy from M.E. CSE PDF - PSO 1 & 2)
  const psoData = [
    {
      pso: "PSO 1",
      title: "Large-Scale Data Processing",
      desc: "Organize heterogeneous data for accurate large-scale data processing using appropriate algorithms and tools.",
      icon: Database,
    },
    {
      pso: "PSO 2",
      title: "Modern Networking & Scalable Real-time Apps",
      desc: "Understand modern networking technologies and apply programming skills to create scalable real-time applications.",
      icon: Network,
    },
  ];

  // Credit Distribution Data (Exact copy from M.E. CSE PDF: Total credits = 68)
  const creditBreakdown = [
    { code: "HS", category: "Humanities and Social Sciences including Management", credits: 3, pct: 4.41, color: "bg-blue-600" },
    { code: "BS", category: "Basic Sciences", credits: 3, pct: 4.41, color: "bg-emerald-500" },
    { code: "PC", category: "Professional Core", credits: 17, pct: 25.00, color: "bg-purple-600" },
    { code: "PE", category: "Professional Electives", credits: 18, pct: 26.47, color: "bg-indigo-600" },
    { code: "EEC", category: "Employability Enhancement Courses (Dissertation)", credits: 24, pct: 35.29, color: "bg-teal-500" },
    { code: "AC", category: "Audit Courses", credits: 3, pct: 4.42, color: "bg-rose-500" },
  ];

  // Semester-wise Curriculum Data (Exact copy from M.E. CSE PDF: Total 68 Credits)
  const semesterData = [
    {
      sem: 1,
      title: "Semester I — 19 Credits",
      totalCredits: 19,
      courses: [
        { code: "23MC1T1", title: "Research Methodology and IPR", cat: "BS", ltp: "3-0-0", credits: 3 },
        { code: "23MC1T2", title: "Engineering Mathematics and application", cat: "HS", ltp: "3-0-0", credits: 3 },
        { code: "23MC1T3", title: "Application of Data Structures", cat: "PC", ltp: "3-0-0", credits: 3 },
        { code: "-", title: "Program Elective I", cat: "PE", ltp: "3-0-0", credits: 3 },
        { code: "-", title: "Program Elective II", cat: "PE", ltp: "3-0-0", credits: 3 },
        { code: "23MC1L1", title: "Application of Data Structure Laboratory", cat: "PC", ltp: "0-0-4", credits: 2 },
        { code: "23MC1L2", title: "Data Analytics Laboratory", cat: "PC", ltp: "0-0-4", credits: 2 },
      ],
    },
    {
      sem: 2,
      title: "Semester II — 19 Credits",
      totalCredits: 19,
      courses: [
        { code: "23MC2T1", title: "Database Engineering", cat: "PC", ltp: "3-0-0", credits: 3 },
        { code: "23MC2T2", title: "Machine Learning Techniques", cat: "PC", ltp: "3-0-0", credits: 3 },
        { code: "-", title: "Program Elective III", cat: "PE", ltp: "3-0-0", credits: 3 },
        { code: "-", title: "Program Elective IV", cat: "PE", ltp: "3-0-0", credits: 3 },
        { code: "-", title: "Audit course", cat: "AC", ltp: "3-0-0", credits: 3 },
        { code: "23MC2L1", title: "Database Engineering Laboratory", cat: "PC", ltp: "0-0-4", credits: 2 },
        { code: "23MC2L2", title: "Machine Learning Laboratory", cat: "PC", ltp: "0-0-4", credits: 2 },
      ],
    },
    {
      sem: 3,
      title: "Semester III — 16 Credits",
      totalCredits: 16,
      courses: [
        { code: "-", title: "Program Elective V", cat: "PE", ltp: "3-0-0", credits: 3 },
        { code: "-", title: "Program Elective VI", cat: "PE", ltp: "3-0-0", credits: 3 },
        { code: "23MC3L1", title: "Dissertation phase I", cat: "EEC", ltp: "0-0-20", credits: 10 },
      ],
    },
    {
      sem: 4,
      title: "Semester IV — 14 Credits (Full-time Dissertation Phase II)",
      totalCredits: 14,
      courses: [
        { code: "23MC4L1", title: "Dissertation Phase II", cat: "EEC", ltp: "0-0-28", credits: 14 },
      ],
    },
  ];

  // Professional Elective Specializations (Exact copy from M.E. CSE PDF: Program Electives I to VI & Audit Courses)
  const electiveSpecializations = [
    {
      title: "Program Elective I",
      pdfTitle: "Program Elective I (Semester I)",
      courses: [
        "23MC1E1 — Artificial Intelligence and Machine Learning",
        "23MC1E2 — Agent Based Intelligent System",
        "23MC1E3 — Deep Learning Techniques",
      ],
    },
    {
      title: "Program Elective II",
      pdfTitle: "Program Elective II (Semester I)",
      courses: [
        "23MC1E4 — Information Retrieval Techniques",
        "23MC1E5 — Data Science and Analytics",
        "23MC1E6 — Optimization Techniques",
      ],
    },
    {
      title: "Program Elective III",
      pdfTitle: "Program Elective III (Semester II)",
      courses: [
        "23MC2E1 — Big Data Analytics",
        "23MC2E2 — Cloud Computing Technologies",
        "23MC2E3 — 5G Networks",
      ],
    },
    {
      title: "Program Elective IV",
      pdfTitle: "Program Elective IV (Semester II)",
      courses: [
        "23MC2E4 — High Speed Networks",
        "23MC2E5 — Block chain Techniques",
        "23MC2E6 — Automata Theory",
      ],
    },
    {
      title: "Program Elective V",
      pdfTitle: "Program Elective V (Semester III)",
      courses: [
        "23MC3E1 — Programming Paradigm",
        "23MC3E2 — Digital Image Processing and Application",
        "23MC3E3 — Agile Methodology",
      ],
    },
    {
      title: "Program Elective VI",
      pdfTitle: "Program Elective VI (Semester III)",
      courses: [
        "23MC3E4 — Mobile and Pervasive Computing",
        "23MC3E5 — Bio Informatics",
        "23MC3E6 — Data Visualization Techniques",
      ],
    },
    {
      title: "Audit Courses (AC)",
      pdfTitle: "Audit Courses (Semester II)",
      courses: [
        "23MC2A1 — English for Research Paper Writing",
        "23MC2A2 — Disaster Management",
        "23MC2A3 — Value Education",
        "23MC2A4 — Pedagogy Studies",
        "23MC2A5 — Stress Management by Yoga",
      ],
    },
  ];

  return (
    <div className="space-y-16">
      {/* 1. VISION & MISSION */}
      <div id="csepg-vision-mission" className="scroll-mt-32 space-y-6">
        <div className="p-8 rounded-3xl bg-white border border-slate-200 shadow-sm space-y-6">
          <div className="flex items-center gap-2.5 border-b border-slate-100 pb-4">
            <div className="p-2 bg-sky-500/10 text-sky-600 rounded-xl border border-sky-500/20">
              <Compass className="w-5 h-5" />
            </div>
            <div>
              <h2 className="text-xl font-bold font-heading text-slate-900">
                Department Vision &amp; Mission
              </h2>
              <p className="text-xs text-slate-500 mt-0.5">
                M.E. Computer Science &amp; Engineering Educational Framework
              </p>
            </div>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
            <div className="p-6 rounded-2xl bg-sky-50/50 border border-sky-100 space-y-3">
              <h3 className="text-sm font-bold text-sky-900 uppercase tracking-wider flex items-center gap-2">
                <Award className="w-4 h-4 text-sky-600" /> Department Vision
              </h3>
              <p className="text-slate-700 text-xs md:text-sm font-light leading-relaxed">
                {visionText}
              </p>
            </div>

            <div className="p-6 rounded-2xl bg-amber-50/50 border border-amber-100 space-y-3">
              <h3 className="text-sm font-bold text-amber-900 uppercase tracking-wider flex items-center gap-2">
                <BookOpen className="w-4 h-4 text-amber-600" /> Department Mission
              </h3>
              <ul className="space-y-3 text-xs md:text-sm text-slate-700 font-light">
                {missionList.map((m, idx) => (
                  <li key={idx} className="flex items-start gap-2.5">
                    <span className="font-bold text-amber-600 font-mono text-xs shrink-0 mt-0.5">
                      M{idx + 1}:
                    </span>
                    <span className="leading-relaxed">{m}</span>
                  </li>
                ))}
              </ul>
            </div>
          </div>
        </div>
      </div>

      {/* 2. SUB-NAVIGATION STRIP */}
      <div className="sticky top-20 z-30 bg-slate-900 border border-slate-800 rounded-2xl shadow-xl p-2 md:p-3 overflow-x-auto custom-scrollbar">
        <div className="flex items-center gap-1 md:gap-2 min-w-max">
          {navItems.map((item) => (
            <a
              key={item.label}
              href={item.anchor}
              onClick={(e) => {
                e.preventDefault();
                setActiveTab(item.label);
                const el = document.querySelector(item.anchor);
                if (el) {
                  el.scrollIntoView({ behavior: "smooth" });
                }
              }}
              className={`px-4 py-2 rounded-xl text-xs font-semibold transition-all cursor-pointer ${
                activeTab === item.label
                  ? "bg-sky-500 text-slate-950 font-bold shadow-md"
                  : "text-slate-300 hover:text-white hover:bg-slate-800"
              }`}
            >
              {item.label}
            </a>
          ))}
        </div>
      </div>

      {/* 3. PEOs, POs & PSOs */}
      <div id="csepg-peos-pos-psos" className="scroll-mt-32 space-y-8">
        {/* PEOs Section (4 cards) */}
        <div className="p-8 rounded-3xl bg-white border border-slate-200 shadow-sm space-y-6">
          <div className="flex items-center gap-2.5 border-b border-slate-100 pb-4">
            <div className="p-2 bg-purple-500/10 text-purple-600 rounded-xl border border-purple-500/20">
              <GraduationCap className="w-5 h-5" />
            </div>
            <div>
              <h2 className="text-xl font-bold font-heading text-slate-900">
                Program Educational Objectives (PEOs)
              </h2>
              <p className="text-xs text-slate-500 mt-0.5">
                4 Core Postgraduate Objectives for M.E. CSE Graduates
              </p>
            </div>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
            {peoData.map((item) => {
              const IconComp = item.icon;
              return (
                <div
                  key={item.peo}
                  className="p-6 rounded-2xl bg-slate-50 border border-slate-200 hover:border-sky-300 transition-all space-y-3 group flex flex-col justify-between"
                >
                  <div className="space-y-3">
                    <div className="flex items-center justify-between">
                      <span className="px-3 py-1 rounded-full text-xs font-mono font-bold bg-sky-500/10 text-sky-600 border border-sky-500/20">
                        {item.peo}
                      </span>
                      <div className="p-2 rounded-xl bg-white border border-slate-200 text-slate-700 group-hover:text-sky-600 group-hover:border-sky-200 transition-colors">
                        <IconComp className="w-4 h-4" />
                      </div>
                    </div>
                    <h3 className="font-bold text-sm text-slate-900 font-heading">
                      {item.title}
                    </h3>
                    <p className="text-xs text-slate-600 font-light leading-relaxed">
                      {item.desc}
                    </p>
                  </div>
                </div>
              );
            })}
          </div>
        </div>

        {/* POs Section */}
        <div className="p-8 rounded-3xl bg-white border border-slate-200 shadow-sm space-y-6">
          <div className="flex items-center gap-2.5 border-b border-slate-100 pb-4">
            <div className="p-2 bg-blue-500/10 text-blue-600 rounded-xl border border-blue-500/20">
              <Rocket className="w-5 h-5" />
            </div>
            <div>
              <h2 className="text-xl font-bold font-heading text-slate-900">
                Program Outcomes (POs)
              </h2>
              <p className="text-xs text-slate-500 mt-0.5">
                Core Graduate Attributes for M.E. Computer Science Scholars
              </p>
            </div>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 gap-6">
            {poData.map((po) => (
              <div
                key={po.po}
                className="p-6 rounded-2xl bg-slate-50 border border-slate-200 space-y-2.5 hover:border-blue-300 transition-colors"
              >
                <span className="px-3 py-1 rounded-full bg-blue-500/10 text-blue-600 font-mono text-xs font-bold border border-blue-500/20">
                  {po.po}
                </span>
                <p className="text-xs text-slate-700 font-light leading-relaxed">
                  {po.desc}
                </p>
              </div>
            ))}
          </div>
        </div>

        {/* PSOs Section */}
        <div className="p-8 rounded-3xl bg-white border border-slate-200 shadow-sm space-y-6">
          <div className="flex items-center gap-2.5 border-b border-slate-100 pb-4">
            <div className="p-2 bg-emerald-500/10 text-emerald-600 rounded-xl border border-emerald-500/20">
              <Sparkles className="w-5 h-5" />
            </div>
            <div>
              <h2 className="text-xl font-bold font-heading text-slate-900">
                Program Specific Outcomes (PSOs)
              </h2>
              <p className="text-xs text-slate-500 mt-0.5">
                Specialized Competencies in Large-Scale Data Processing &amp; Scalable Real-Time Apps
              </p>
            </div>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            {psoData.map((pso) => {
              const IconComp = pso.icon;
              return (
                <div
                  key={pso.pso}
                  className="p-6 rounded-2xl bg-slate-50 border border-slate-200 hover:border-emerald-300 transition-all flex items-start gap-4"
                >
                  <div className="p-3 rounded-2xl bg-emerald-50 text-emerald-600 border border-emerald-200 shrink-0">
                    <IconComp className="w-5 h-5" />
                  </div>
                  <div className="space-y-1.5">
                    <div className="flex items-center gap-2">
                      <span className="text-xs font-mono font-bold text-emerald-600 uppercase">
                        {pso.pso}
                      </span>
                      <span className="text-slate-300">•</span>
                      <h3 className="font-bold text-sm text-slate-900 font-heading">
                        {pso.title}
                      </h3>
                    </div>
                    <p className="text-xs text-slate-600 font-light leading-relaxed">
                      {pso.desc}
                    </p>
                  </div>
                </div>
              );
            })}
          </div>
        </div>
      </div>

      {/* 4. CREDIT SUMMARY */}
      <div id="csepg-credit-summary" className="scroll-mt-32 space-y-6">
        <div className="p-8 rounded-3xl bg-white border border-slate-200 shadow-sm space-y-6">
          <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 border-b border-slate-100 pb-4">
            <div className="flex items-center gap-2.5">
              <div className="p-2 bg-indigo-500/10 text-indigo-600 rounded-xl border border-indigo-500/20">
                <BarChart3 className="w-5 h-5" />
              </div>
              <div>
                <h2 className="text-xl font-bold font-heading text-slate-900">
                  Credit Distribution &amp; Breakdown
                </h2>
                <p className="text-xs text-slate-500 mt-0.5">
                  Regulations 2023 (R2023) — Total 68 Credits Architecture (Semesters I–IV)
                </p>
              </div>
            </div>

            <button
              onClick={() => setShowCreditTable(!showCreditTable)}
              className="inline-flex items-center gap-2 px-4 py-2 rounded-xl bg-slate-100 hover:bg-slate-200 text-slate-700 font-bold text-xs transition-colors cursor-pointer self-start sm:self-auto"
            >
              <TableIcon className="w-4 h-4 text-slate-600" />
              <span>{showCreditTable ? "Hide Data Table" : "View Data Table"}</span>
            </button>
          </div>

          <div className="space-y-4">
            <div className="h-6 w-full rounded-xl bg-slate-100 overflow-hidden flex shadow-inner">
              {creditBreakdown.map((item) => (
                <div
                  key={item.code}
                  style={{ width: `${item.pct}%` }}
                  className={`${item.color} h-full transition-all relative group cursor-pointer`}
                  title={`${item.code}: ${item.pct}% (${item.credits} Credits)`}
                />
              ))}
            </div>

            <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-6 gap-3 pt-2">
              {creditBreakdown.map((item) => (
                <div
                  key={item.code}
                  className="p-3 rounded-xl bg-slate-50 border border-slate-200 flex items-center justify-between"
                >
                  <div className="flex items-center gap-2 overflow-hidden">
                    <span className={`w-3 h-3 rounded-full ${item.color} shrink-0`} />
                    <span className="text-xs font-bold text-slate-800 font-mono">
                      {item.code}
                    </span>
                  </div>
                  <span className="text-xs font-mono font-bold text-slate-600">
                    {item.pct}%
                  </span>
                </div>
              ))}
            </div>
          </div>

          {showCreditTable && (
            <div className="pt-4 border-t border-slate-100 overflow-x-auto">
              <table className="w-full text-left text-xs">
                <thead>
                  <tr className="bg-slate-900 text-white font-mono uppercase">
                    <th className="p-3 rounded-l-xl">Category Code</th>
                    <th className="p-3">Category Name</th>
                    <th className="p-3">Total Credits</th>
                    <th className="p-3 rounded-r-xl">% Credit Split</th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-slate-100 font-medium">
                  {creditBreakdown.map((item, idx) => (
                    <tr key={idx} className="hover:bg-slate-50">
                      <td className="p-3 font-mono font-bold text-sky-600">{item.code}</td>
                      <td className="p-3 text-slate-700">{item.category}</td>
                      <td className="p-3 font-bold text-slate-900">{item.credits}</td>
                      <td className="p-3 font-mono text-slate-600">{item.pct}%</td>
                    </tr>
                  ))}
                  <tr className="bg-slate-100 font-bold text-slate-900">
                    <td className="p-3 font-mono" colSpan={2}>TOTAL PROGRAM CREDITS</td>
                    <td className="p-3">68</td>
                    <td className="p-3 font-mono">100.00%</td>
                  </tr>
                </tbody>
              </table>
            </div>
          )}
        </div>
      </div>

      {/* 5. SEMESTER-WISE CURRICULUM */}
      <div id="csepg-semester-syllabus" className="scroll-mt-32 space-y-6">
        <div className="flex items-center gap-2.5 border-b border-slate-200 pb-4">
          <div className="p-2 bg-sky-500/10 text-sky-600 rounded-xl border border-sky-500/20">
            <Layers className="w-5 h-5" />
          </div>
          <div>
            <h2 className="text-xl font-bold font-heading text-slate-900">
              Semester-wise Curriculum (Semesters I–IV)
            </h2>
            <p className="text-xs text-slate-500 mt-0.5">
              Regulations 2023 (R2023) Course Structures, L-T-P Split &amp; Credit Allocation
            </p>
          </div>
        </div>

        <div className="space-y-4">
          {semesterData.map((sem) => {
            const isOpen = openSemester === sem.sem;
            return (
              <div
                key={sem.sem}
                className="rounded-2xl bg-white border border-slate-200 overflow-hidden shadow-xs transition-all"
              >
                <button
                  onClick={() => setOpenSemester(isOpen ? null : sem.sem)}
                  className="w-full p-5 flex items-center justify-between text-left hover:bg-slate-50 transition-colors cursor-pointer"
                >
                  <div className="flex items-center gap-3">
                    <span className="w-8 h-8 rounded-xl bg-slate-900 text-white font-mono text-xs font-bold flex items-center justify-center shrink-0">
                      S{sem.sem}
                    </span>
                    <h3 className="font-bold font-heading text-slate-900 text-sm md:text-base">
                      {sem.title}
                    </h3>
                  </div>

                  <div className="flex items-center gap-3">
                    <span className="hidden sm:inline-block px-3 py-1 rounded-full bg-sky-500/10 text-sky-700 text-xs font-mono font-bold border border-sky-500/20">
                      {sem.totalCredits} Credits
                    </span>
                    {isOpen ? (
                      <ChevronUp className="w-5 h-5 text-slate-500" />
                    ) : (
                      <ChevronDown className="w-5 h-5 text-slate-500" />
                    )}
                  </div>
                </button>

                {isOpen && (
                  <div className="p-5 border-t border-slate-100 bg-slate-50/50 space-y-4">
                    <div className="overflow-x-auto">
                      <table className="w-full text-left text-xs">
                        <thead>
                          <tr className="bg-slate-900 text-white font-mono uppercase">
                            <th className="p-3 rounded-l-xl">Course Code</th>
                            <th className="p-3">Course Title</th>
                            <th className="p-3">Category</th>
                            <th className="p-3">L-T-P</th>
                            <th className="p-3 rounded-r-xl">Credits</th>
                          </tr>
                        </thead>
                        <tbody className="divide-y divide-slate-200/60 font-medium">
                          {sem.courses.map((c, i) => (
                            <tr key={i} className="hover:bg-white transition-colors">
                              <td className="p-3 font-mono font-bold text-sky-600">
                                {c.code}
                              </td>
                              <td className="p-3 text-slate-800 font-semibold">
                                {c.title}
                              </td>
                              <td className="p-3">
                                <span className="px-2 py-0.5 rounded bg-slate-200 text-slate-700 text-[10px] font-mono font-bold uppercase">
                                  {c.cat}
                                </span>
                              </td>
                              <td className="p-3 font-mono text-slate-600">{c.ltp}</td>
                              <td className="p-3 font-bold text-slate-900">{c.credits}</td>
                            </tr>
                          ))}
                        </tbody>
                      </table>
                    </div>
                  </div>
                )}
              </div>
            );
          })}
        </div>
      </div>

      {/* 6. PROFESSIONAL ELECTIVES */}
      <div id="csepg-electives" className="scroll-mt-32 space-y-8">
        <div className="p-8 rounded-3xl bg-white border border-slate-200 shadow-sm space-y-6">
          <div className="flex items-center gap-2.5 border-b border-slate-100 pb-4">
            <div className="p-2 bg-purple-500/10 text-purple-600 rounded-xl border border-purple-500/20">
              <FileText className="w-5 h-5" />
            </div>
            <div>
              <h2 className="text-xl font-bold font-heading text-slate-900">
                Program Electives &amp; Audit Courses
              </h2>
              <p className="text-xs text-slate-500 mt-0.5">
                6 Program Elective Buckets (PE I–VI) &amp; Audit Courses (AC)
              </p>
            </div>
          </div>

          <div className="flex items-center gap-2 overflow-x-auto custom-scrollbar pb-2">
            {electiveSpecializations.map((v, idx) => (
              <button
                key={v.title}
                onClick={() => setActivePeTab(idx)}
                className={`px-4 py-2.5 rounded-2xl text-xs font-bold transition-all cursor-pointer whitespace-nowrap shrink-0 ${
                  activePeTab === idx
                    ? "bg-slate-900 text-white shadow-md"
                    : "bg-slate-100 text-slate-700 hover:bg-slate-200"
                }`}
              >
                {v.title}
              </button>
            ))}
          </div>

          <div className="p-6 rounded-2xl bg-slate-50 border border-slate-200 space-y-4">
            <div className="flex items-center justify-between">
              <h3 className="font-heading font-extrabold text-slate-900 text-base flex items-center gap-2">
                <Sparkles className="w-4 h-4 text-purple-600" />
                <span>{electiveSpecializations[activePeTab].pdfTitle}</span>
              </h3>
              <span className="text-[11px] font-mono text-slate-500 bg-white px-3 py-1 rounded-full border border-slate-200">
                {electiveSpecializations[activePeTab].courses.length} Courses
              </span>
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 gap-3">
              {electiveSpecializations[activePeTab].courses.map((course, i) => (
                <div
                  key={i}
                  className="p-3.5 rounded-xl bg-white border border-slate-200 flex items-center gap-2.5 shadow-xs hover:border-purple-300 transition-colors"
                >
                  <CheckCircle2 className="w-4 h-4 text-purple-600 shrink-0" />
                  <span className="text-xs font-semibold text-slate-800 leading-snug">
                    {course}
                  </span>
                </div>
              ))}
            </div>
          </div>
        </div>
      </div>

      {/* 7. DOWNLOAD FULL SYLLABUS */}
      <div id="csepg-download-syllabus" className="scroll-mt-32">
        <div className="p-8 sm:p-10 rounded-3xl bg-slate-900 text-white border border-slate-800 shadow-2xl text-center space-y-6 relative overflow-hidden">
          <div className="max-w-2xl mx-auto space-y-3">
            <div className="inline-flex items-center gap-2 px-3.5 py-1 rounded-full bg-amber-500/10 border border-amber-500/30 text-amber-300 text-xs font-mono font-bold">
              <FileText className="w-3.5 h-3.5 text-amber-400" /> Official Syllabus Document
            </div>

            <h2 className="text-2xl sm:text-3xl font-extrabold font-heading text-white">
              Download Complete M.E. CSE Curriculum &amp; Syllabi
            </h2>

            <p className="text-slate-300 text-xs sm:text-sm font-light leading-relaxed">
              Access the complete Autonomous Regulations 2023 (R2023) syllabus PDF for M.E. Computer Science and Engineering.
            </p>
          </div>

          <div className="flex flex-col items-center justify-center space-y-2 pt-2">
            <a
              href="/documents/M.E-CSE.pdf"
              target="_blank"
              rel="noopener noreferrer"
              className="bg-sky-500 hover:bg-sky-400 text-slate-950 font-heading font-black text-sm px-8 py-4 rounded-2xl shadow-xl flex items-center gap-3 transition-all transform hover:scale-[1.02] cursor-pointer"
            >
              <Download className="w-5 h-5 text-slate-950" />
              <span>Download Full Syllabus PDF (R2023)</span>
              <ExternalLink className="w-4 h-4 text-slate-950/70" />
            </a>

            <p className="text-[11px] font-mono text-slate-400 max-w-xl">
              Curriculum &amp; Syllabi, Regulations 2023 (R2023), Semesters I–IV — M.E. Computer Science and Engineering.
            </p>
          </div>
        </div>
      </div>
    </div>
  );
}
