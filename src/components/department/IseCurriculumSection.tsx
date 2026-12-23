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
  GraduationCap,
  Table as TableIcon,
  ExternalLink,
  ShieldCheck,
  Compass,
  Target,
  Activity,
  AlertTriangle,
} from "lucide-react";

export default function IseCurriculumSection() {
  const [activeTab, setActiveTab] = useState<string>("Vision & Mission");
  const [openSemester, setOpenSemester] = useState<number | null>(1); // Semester I open by default
  const [showCreditTable, setShowCreditTable] = useState<boolean>(false);
  const [activeElectiveTab, setActiveElectiveTab] = useState<number>(0);

  const navItems = [
    { label: "Vision & Mission", anchor: "#ise-vision-mission" },
    { label: "PEOs, POs & PSOs", anchor: "#ise-peos-pos-psos" },
    { label: "Credit Summary", anchor: "#ise-credit-summary" },
    { label: "Semester-wise Syllabus", anchor: "#ise-semester-syllabus" },
    { label: "Electives", anchor: "#ise-electives" },
    { label: "Download Syllabus", anchor: "#ise-download-syllabus" },
  ];

  // Vision & Mission Content (Exact copy from PDF)
  const visionText =
    "To be a centre of excellence focusing on inventiveness for uplifting rural and the underprivileged with values, culture and high degree of trans-disciplinary expertise.";

  const missionList = [
    "To groom confident, wholesome mechanical engineers with good communication and entrepreneurial skills to transform the world of work in holism.",
    "To develop diverse experiences in students for enriching rural and under-privileged communities.",
    "To develop students focused on career in industries, engineering start-ups and management with awareness of social, economic and ethical impacts.",
  ];

  // PEOs Content (Exact copy from PDF)
  const peoData = [
    {
      peo: "PEO 1",
      title: "Safety, Health & Environment Methods",
      desc: "Enhance the skills and knowledge on safety, health and environment with respect to industry and research, for executing safe methods in complex engineering problems.",
      icon: ShieldCheck,
      color: "bg-blue-50 text-blue-600 border-blue-200",
    },
    {
      peo: "PEO 2",
      title: "Productivity, Quality & Societal Impact",
      desc: "Understand the impact of safety, health and environmental solutions on productivity, quality and societal at large.",
      icon: Activity,
      color: "bg-emerald-50 text-emerald-600 border-emerald-200",
    },
    {
      peo: "PEO 3",
      title: "Legal & Ethical Compliance",
      desc: "To comply with legal safety, ethical and contractual requirements, professional practices to contribute the community for the sustainable development of society.",
      icon: AlertTriangle,
      color: "bg-amber-50 text-amber-600 border-amber-200",
    },
  ];

  // POs Content (3-card row - Exact copy from PDF)
  const poData = [
    {
      po: "PO 1",
      title: "Research & Problem Solving",
      desc: "An ability to independently carry out research / investigation and development work to solve practical problems.",
    },
    {
      po: "PO 2",
      title: "Technical Documentation",
      desc: "An ability to write and present a substantial technical report / document.",
    },
    {
      po: "PO 3",
      title: "Specialization Mastery",
      desc: "Students should be able to demonstrate a degree of mastery over the area as per the specialization of the program. The mastery should be a level higher than the requirements in the appropriate bachelor program.",
    },
  ];

  // PSOs Content (3-card row - Exact copy from PDF)
  const psoData = [
    {
      pso: "PSO 1",
      title: "Mathematical & Soft Computing Application",
      desc: "An ability to attain, identify and apply knowledge of mathematics, soft computing & soft skill and management for various academic and industrial needs.",
      icon: Target,
    },
    {
      pso: "PSO 2",
      title: "Modern Tools for Industrial Practice",
      desc: "Students should be able to use techniques and modern engineering tools for engineering practices in their immediate employment and/or entrepreneurial activities.",
      icon: Activity,
    },
    {
      pso: "PSO 3",
      title: "Universal Values & Social Safety Good",
      desc: "Contribute to the core universal human values and social good to community with respect to industrial safety, health and environment",
      icon: ShieldCheck,
    },
  ];

  // Credit Distribution Data (Exact copy from prompt & PDF: Total credits = 75)
  const creditBreakdown = [
    { code: "BS", category: "Basic Sciences", credits: 4, pct: 5.33, color: "bg-emerald-500" },
    { code: "RMC", category: "Research Methodology And IPR Courses", credits: 3, pct: 4.00, color: "bg-amber-500" },
    { code: "PC", category: "Professional Core", credits: 29, pct: 38.67, color: "bg-purple-600" },
    { code: "PE", category: "Professional Electives", credits: 12, pct: 16.00, color: "bg-indigo-600" },
    { code: "OE", category: "Open Electives", credits: 3, pct: 4.00, color: "bg-sky-500" },
    { code: "EEC", category: "Employability Enhancement Courses (Practical & Projects)", credits: 24, pct: 32.00, color: "bg-teal-500" },
  ];

  // Semester-wise Curriculum Data (Exact copy from PDF)
  const semesterData = [
    {
      sem: 1,
      title: "Semester I — 21 Credits",
      totalCredits: 21,
      courses: [
        { code: "23MC1T1", title: "Research Methodology and IPR", cat: "PC", ltp: "3-0-0", credits: 3 },
        { code: "23IS1T2", title: "Environmental Safety", cat: "PC", ltp: "3-0-0", credits: 3 },
        { code: "23IS1T3", title: "Applied Statistics", cat: "BS", ltp: "3-1-0", credits: 4 },
        { code: "23IS1T4", title: "Industrial Safety, Health and Environment (SHE) Acts", cat: "PC", ltp: "3-0-0", credits: 3 },
        { code: "23IS1T5", title: "Principles of Safety Management", cat: "RMC", ltp: "3-0-0", credits: 3 },
        { code: "23IS1T6", title: "Universal Human Value and Ethics", cat: "MC", ltp: "2-0-0", credits: 0 },
        { code: "23IS1E_", title: "Professional Elective – I", cat: "PE", ltp: "3-0-0", credits: 3 },
        { code: "23ISCA_", title: "Audit Course – I", cat: "AC", ltp: "2-0-0", credits: 0 },
        { code: "23IS1L1", title: "Technical Presentation – I", cat: "EEC", ltp: "0-2-0", credits: 2 },
      ],
    },
    {
      sem: 2,
      title: "Semester II — 22 Credits",
      totalCredits: 22,
      courses: [
        { code: "23IS2T1", title: "Fire Engineering and Explosion Control", cat: "PC", ltp: "3-0-0", credits: 3 },
        { code: "23IS2T2", title: "Reliability Engineering", cat: "PC", ltp: "3-0-0", credits: 3 },
        { code: "23IS2T3", title: "Safety in Chemical Industries", cat: "PC", ltp: "3-0-0", credits: 3 },
        { code: "23IS2T4", title: "Safety in Engineering Industry", cat: "PC", ltp: "3-0-0", credits: 3 },
        { code: "23IS2E_", title: "Professional Elective – II", cat: "PE", ltp: "3-0-0", credits: 3 },
        { code: "23IS2E_", title: "Professional Elective – III", cat: "PE", ltp: "3-0-0", credits: 3 },
        { code: "23ISCA_", title: "Audit course – II", cat: "AC", ltp: "2-0-0", credits: 0 },
        { code: "23IS2L1", title: "Industrial Safety Laboratory", cat: "PC", ltp: "0-0-4", credits: 2 },
        { code: "23IS2L2", title: "Technical Presentation – II", cat: "EEC", ltp: "0-2-0", credits: 2 },
      ],
    },
    {
      sem: 3,
      title: "Semester III — 20 Credits",
      totalCredits: 20,
      courses: [
        { code: "23IS3T1", title: "Computer Aided Hazard Analysis", cat: "PC", ltp: "3-0-0", credits: 3 },
        { code: "23IS3T2", title: "Occupational Health and Industrial Hygiene", cat: "PC", ltp: "3-0-0", credits: 3 },
        { code: "23IS3E_", title: "Professional Elective – IV", cat: "PE", ltp: "3-0-0", credits: 3 },
        { code: "23IS3O_", title: "Open Elective / Swayam", cat: "OE", ltp: "3-0-0", credits: 3 },
        { code: "23IS3L1", title: "Industrial Safety Assessment – Internship", cat: "EEC", ltp: "0-0-4", credits: 2 },
        { code: "23IS3L2", title: "Project Phase – I", cat: "EEC", ltp: "0-0-12", credits: 6 },
      ],
    },
    {
      sem: 4,
      title: "Semester IV — 12 Credits (Full-time Project Phase – II)",
      totalCredits: 12,
      courses: [
        { code: "23IS4L1", title: "Project Phase – II", cat: "EEC", ltp: "0-0-24", credits: 12 },
      ],
    },
  ];

  // Professional Electives & Open Electives (Exact copy from PDF)
  const electivePanels = [
    {
      title: "Professional Elective I",
      courses: [
        "23IS1E1 — Work Study and Ergonomics",
        "23IS1E2 — Quality Engineering",
        "23IS1E3 — Plant Layout and Materials Handling",
        "23IS1E4 — OHSAS18000 and ISO14000",
      ],
    },
    {
      title: "Professional Elective II",
      courses: [
        "23IS2E1 — Safety in Mines",
        "23IS2E2 — Transport Safety",
        "23IS2E3 — Dock Safety",
        "23IS2E4 — Aviation Safety",
      ],
    },
    {
      title: "Professional Elective III",
      courses: [
        "23IS2E5 — Safety in Construction",
        "23IS2E6 — Safety in Powder Handling",
        "23IS2E7 — Safety in Textile Industry",
        "23IS2E8 — Safety in Waste Management",
      ],
    },
    {
      title: "Professional Elective IV",
      courses: [
        "23IS3E1 — Nuclear Engineering and Safety",
        "23IS3E2 — Electrical Safety",
        "23IS3E3 — Fireworks safety",
        "23IS3E4 — Safety in Petroleum Refining Industry",
      ],
    },
    {
      title: "Open Electives (17 Courses)",
      isGrid: true,
      courses: [
        "23IS3O1 — Integrated Water Resources Management",
        "23IS3O2 — Water, Sanitation and Health",
        "23IS3O3 — Principles of Sustainable Development",
        "23IS3O4 — Environmental Impact Assessment",
        "23IS3O5 — Deep Learning",
        "23IS3O6 — Sustainable Management",
        "23IS3O7 — Micro and Small Business Management",
        "23IS3O8 — Ethical Management",
        "23IS3O9 — IoT for Smart Systems",
        "23IS3O10 — Machine Learning and Deep Learning",
        "23IS3O11 — Smart Grid",
        "23IS3O12 — Security Practices",
        "23IS3O13 — Cloud Computing Technologies",
        "23IS3O14 — Big Data Analytics",
        "23IS3O15 — Internet of Things and Cloud",
        "23IS3O16 — Embedded Automation",
        "23IS3O17 — Artificial Intelligence and Expert Systems",
      ],
    },
  ];

  return (
    <div className="space-y-16">
      {/* 1. VISION & MISSION CARDS (Placed directly below stats bar) */}
      <div id="ise-vision-mission" className="scroll-mt-32 space-y-6">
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
                M.E. Industrial Safety &amp; Engineering Educational Framework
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

      {/* 2. SUB-NAVIGATION STRIP (Sticky Dark Navy Header) */}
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

      {/* 3. PROGRAM EDUCATIONAL OBJECTIVES (PEOs, POs & PSOs) */}
      <div id="ise-peos-pos-psos" className="scroll-mt-32 space-y-8">
        {/* PEOs Section (3 cards in a row) */}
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
                Core Safety &amp; Engineering Objectives for M.E. Industrial Safety Engineering Graduates
              </p>
            </div>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
            {peoData.map((item) => {
              const IconComp = item.icon;
              return (
                <div
                  key={item.peo}
                  className="p-6 rounded-2xl bg-slate-50 border border-slate-200 hover:border-sky-300 transition-all space-y-3 group"
                >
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
              );
            })}
          </div>
        </div>

        {/* POs Section (3-card row) */}
        <div className="p-8 rounded-3xl bg-white border border-slate-200 shadow-sm space-y-6">
          <div className="flex items-center gap-2.5 border-b border-slate-100 pb-4">
            <div className="p-2 bg-blue-500/10 text-blue-600 rounded-xl border border-blue-500/20">
              <Target className="w-5 h-5" />
            </div>
            <div>
              <h2 className="text-xl font-bold font-heading text-slate-900">
                Program Outcomes (POs)
              </h2>
              <p className="text-xs text-slate-500 mt-0.5">
                3 Master-level Graduate Attributes for Postgraduate Safety Engineers
              </p>
            </div>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
            {poData.map((po) => (
              <div
                key={po.po}
                className="p-6 rounded-2xl bg-slate-50 border border-slate-200 space-y-2.5 hover:border-blue-300 transition-colors"
              >
                <span className="px-3 py-1 rounded-full bg-blue-500/10 text-blue-600 font-mono text-xs font-bold border border-blue-500/20">
                  {po.po}
                </span>
                <h3 className="font-bold text-sm text-slate-900 font-heading">
                  {po.title}
                </h3>
                <p className="text-xs text-slate-700 font-light leading-relaxed">
                  {po.desc}
                </p>
              </div>
            ))}
          </div>
        </div>

        {/* PSOs Section (3-card row) */}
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
                Specialized Competencies in Soft Computing, Modern Engineering Tools &amp; Universal Values
              </p>
            </div>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
            {psoData.map((pso) => {
              const IconComp = pso.icon;
              return (
                <div
                  key={pso.pso}
                  className="p-6 rounded-2xl bg-slate-50 border border-slate-200 hover:border-emerald-300 transition-all space-y-3"
                >
                  <div className="flex items-center justify-between">
                    <span className="text-xs font-mono font-bold text-emerald-600 uppercase">
                      {pso.pso}
                    </span>
                    <div className="p-2 rounded-xl bg-emerald-50 text-emerald-600 border border-emerald-200">
                      <IconComp className="w-4 h-4" />
                    </div>
                  </div>
                  <h3 className="font-bold text-sm text-slate-900 font-heading">
                    {pso.title}
                  </h3>
                  <p className="text-xs text-slate-600 font-light leading-relaxed">
                    {pso.desc}
                  </p>
                </div>
              );
            })}
          </div>
        </div>
      </div>

      {/* 4. CREDIT SUMMARY & DISTRIBUTION */}
      <div id="ise-credit-summary" className="scroll-mt-32 space-y-6">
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
                  Regulations 2023 (R2023) — Total 75 Credits Architecture (Semesters I–IV)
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

          {/* Horizontal Bar Visualizer */}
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

            {/* Category Chips Legend */}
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

          {/* Toggleable Data Table */}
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
                    <td className="p-3">75</td>
                    <td className="p-3 font-mono">100.00%</td>
                  </tr>
                </tbody>
              </table>
            </div>
          )}
        </div>
      </div>

      {/* 5. SEMESTER-WISE CURRICULUM (ACCORDION) */}
      <div id="ise-semester-syllabus" className="scroll-mt-32 space-y-6">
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
                {/* Accordion Header */}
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

                {/* Accordion Body */}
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

      {/* 6. PROFESSIONAL & OPEN ELECTIVES */}
      <div id="ise-electives" className="scroll-mt-32 space-y-8">
        <div className="p-8 rounded-3xl bg-white border border-slate-200 shadow-sm space-y-6">
          <div className="flex items-center gap-2.5 border-b border-slate-100 pb-4">
            <div className="p-2 bg-purple-500/10 text-purple-600 rounded-xl border border-purple-500/20">
              <FileText className="w-5 h-5" />
            </div>
            <div>
              <h2 className="text-xl font-bold font-heading text-slate-900">
                Professional Electives (PE I–IV) &amp; Open Electives
              </h2>
              <p className="text-xs text-slate-500 mt-0.5">
                4 Semester-wise Elective Panels (4 Courses Each) + 1 Open Electives Grid (17 Courses)
              </p>
            </div>
          </div>

          {/* Elective Tabs */}
          <div className="flex items-center gap-2 overflow-x-auto custom-scrollbar pb-2">
            {electivePanels.map((v, idx) => (
              <button
                key={v.title}
                onClick={() => setActiveElectiveTab(idx)}
                className={`px-4 py-2.5 rounded-2xl text-xs font-bold transition-all cursor-pointer whitespace-nowrap shrink-0 ${
                  activeElectiveTab === idx
                    ? "bg-slate-900 text-white shadow-md"
                    : "bg-slate-100 text-slate-700 hover:bg-slate-200"
                }`}
              >
                {v.title}
              </button>
            ))}
          </div>

          {/* Tabbed Courses List */}
          <div className="p-6 rounded-2xl bg-slate-50 border border-slate-200 space-y-4">
            <div className="flex items-center justify-between">
              <h3 className="font-heading font-extrabold text-slate-900 text-base flex items-center gap-2">
                <Sparkles className="w-4 h-4 text-purple-600" />
                <span>{electivePanels[activeElectiveTab].title}</span>
              </h3>
              <span className="text-[11px] font-mono text-slate-500 bg-white px-3 py-1 rounded-full border border-slate-200">
                {electivePanels[activeElectiveTab].courses.length} Courses
              </span>
            </div>

            <div
              className={`grid grid-cols-1 ${
                electivePanels[activeElectiveTab].isGrid
                  ? "sm:grid-cols-2 md:grid-cols-3 gap-3"
                  : "sm:grid-cols-2 gap-3"
              }`}
            >
              {electivePanels[activeElectiveTab].courses.map((course, i) => (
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

      {/* 7. DOWNLOAD FULL SYLLABUS CTA */}
      <div id="ise-download-syllabus" className="scroll-mt-32">
        <div className="p-8 sm:p-10 rounded-3xl bg-slate-900 text-white border border-slate-800 shadow-2xl text-center space-y-6 relative overflow-hidden">
          <div className="max-w-2xl mx-auto space-y-3">
            <div className="inline-flex items-center gap-2 px-3.5 py-1 rounded-full bg-amber-500/10 border border-amber-500/30 text-amber-300 text-xs font-mono font-bold">
              <FileText className="w-3.5 h-3.5 text-amber-400" /> Official Syllabus Document
            </div>

            <h2 className="text-2xl sm:text-3xl font-extrabold font-heading text-white">
              Download Complete M.E. ISE Curriculum &amp; Syllabi
            </h2>

            <p className="text-slate-300 text-xs sm:text-sm font-light leading-relaxed">
              Access the complete Autonomous Regulations 2023 (R2023) syllabus PDF for M.E. Industrial Safety Engineering.
            </p>
          </div>

          <div className="flex flex-col items-center justify-center space-y-2 pt-2">
            <a
              href="/documents/ISE.pdf"
              target="_blank"
              rel="noopener noreferrer"
              className="bg-sky-500 hover:bg-sky-400 text-slate-950 font-heading font-black text-sm px-8 py-4 rounded-2xl shadow-xl flex items-center gap-3 transition-all transform hover:scale-[1.02] cursor-pointer"
            >
              <Download className="w-5 h-5 text-slate-950" />
              <span>Download Full Syllabus PDF (R2023)</span>
              <ExternalLink className="w-4 h-4 text-slate-950/70" />
            </a>

            <p className="text-[11px] font-mono text-slate-400 max-w-xl">
              Curriculum &amp; Syllabi, Regulations 2023 (R2023), Semesters I–IV — M.E. Industrial Safety Engineering.
            </p>
          </div>
        </div>
      </div>
    </div>
  );
}
