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
  Briefcase,
  Compass,
  Users,
  Target,
  LineChart,
  ShieldCheck,
  Building,
} from "lucide-react";

export default function MbaCurriculumSection() {
  const [activeTab, setActiveTab] = useState<string>("Vision & Mission");
  const [openSemester, setOpenSemester] = useState<number | null>(1); // Semester I open by default
  const [showCreditTable, setShowCreditTable] = useState<boolean>(false);
  const [activeSpecialization, setActiveSpecialization] = useState<number>(0);

  const navItems = [
    { label: "Vision & Mission", anchor: "#mba-vision-mission" },
    { label: "PEOs, POs & PSOs", anchor: "#mba-peos-pos-psos" },
    { label: "Credit Summary", anchor: "#mba-credit-summary" },
    { label: "Semester-wise Syllabus", anchor: "#mba-semester-syllabus" },
    { label: "Elective Verticals", anchor: "#mba-elective-verticals" },
    { label: "Download Syllabus", anchor: "#mba-download-syllabus" },
  ];

  // Vision & Mission Content (Exact copy from prompt & PDF)
  const visionText =
    "To be recognized as a provider of a learning environment that nurtures the infinite potential of individuals to be future professional managers who are rooted in ethics and driven by environmental and social consciousness.";

  const missionList = [
    "To be the best management institute, to create socially responsible leaders, managers, and entrepreneurs for shaping the better future with commitment towards innovation and excellence.",
    "To develop necessary competencies in students by providing exposure to advanced areas of knowledge through impactful teaching and research.",
  ];

  // PEOs Content (Exact copy from PDF)
  const peoData = [
    {
      peo: "PEO 1",
      title: "Management Career & Entrepreneurship",
      desc: "The graduates will be successful management professionals with higher order of business and entrepreneurial skills facilitating a promising career in the various management domains.",
      icon: Briefcase,
      color: "bg-blue-50 text-blue-600 border-blue-200",
    },
    {
      peo: "PEO 2",
      title: "Astute Decision Making & Planning",
      desc: "The graduates will have professional competence for astute decision-making, research, organization skills, planning, and its efficient implementation.",
      icon: Target,
      color: "bg-emerald-50 text-emerald-600 border-emerald-200",
    },
    {
      peo: "PEO 3",
      title: "Team Player & Leadership Attributes",
      desc: "The graduates will have team player qualities to handle diversity and the leadership skills to make optimal decisions with people of cross-cultural attributes.",
      icon: Users,
      color: "bg-amber-50 text-amber-600 border-amber-200",
    },
  ];

  // POs Content (Exact copy from PDF)
  const poData = [
    { po: "PO 1", desc: "Apply knowledge of management theories and practices to solve business problems." },
    { po: "PO 2", desc: "Foster Analytical and critical thinking abilities for data-based decision-making." },
    { po: "PO 3", desc: "Ability to develop Value based Leadership ability." },
    { po: "PO 4", desc: "An ability to function in multi-disciplinary teams." },
    { po: "PO 5", desc: "Ability to develop entrepreneurial thinking and business acumen." },
  ];

  // PSOs Content (Exact copy from prompt & PDF)
  const psoData = [
    {
      pso: "PSO 1",
      title: "Technical & Conceptual Decision-Making Skills",
      desc: "An ability to apply conceptual foundations of management to solve practical decision - making problems.",
      icon: LineChart,
    },
    {
      pso: "PSO 2",
      title: "Leadership & Interpersonal Responsibilities",
      desc: "Excellent adaptability to function in multi-disciplinary work environment, good interpersonal skills as a leader in a team in appreciation of professional ethics and societal responsibilities.",
      icon: ShieldCheck,
    },
  ];

  // Credit Distribution Data (Exact copy from prompt & PDF: Total credits = 90)
  const creditBreakdown = [
    { code: "PC", category: "Professional Core", credits: 47, pct: 52.22, color: "bg-purple-600" },
    { code: "PE", category: "Professional Electives", credits: 18, pct: 20.00, color: "bg-indigo-600" },
    { code: "NFE", category: "Non-Functional Electives", credits: 3, pct: 3.33, color: "bg-amber-500" },
    { code: "EEC", category: "Employability Enhancement Courses (Practical, Seminar & Project)", credits: 22, pct: 24.45, color: "bg-teal-500" },
  ];

  // Semester-wise Curriculum Data (Exact copy from PDF)
  const semesterData = [
    {
      sem: 1,
      title: "Semester I — 25 Credits",
      totalCredits: 25,
      courses: [
        { code: "23MB1T1", title: "Managerial Concepts and Organizational Behavior", cat: "PC", ltp: "3-0-0", credits: 3 },
        { code: "23MB1T2", title: "Managerial Economics", cat: "PC", ltp: "3-0-0", credits: 3 },
        { code: "23MB1T3", title: "Accounting for Decision Making", cat: "PC", ltp: "3-0-0", credits: 3 },
        { code: "23MB1T4", title: "Statistics for Management", cat: "PC", ltp: "3-0-0", credits: 3 },
        { code: "23MB1T5", title: "Legal Aspects of Business", cat: "PC", ltp: "3-0-0", credits: 3 },
        { code: "23MB1T6", title: "Information Management", cat: "PC", ltp: "3-0-0", credits: 3 },
        { code: "23MB1N", title: "Non Functional Electives", cat: "NFE", ltp: "3-0-0", credits: 3 },
        { code: "23MB1L1", title: "Indian Ethos (Seminar)", cat: "EEC", ltp: "0-0-4", credits: 2 },
        { code: "23MB1L2", title: "Business Communication", cat: "EEC", ltp: "0-0-4", credits: 2 },
      ],
    },
    {
      sem: 2,
      title: "Semester II — 25 Credits",
      totalCredits: 25,
      courses: [
        { code: "23MB2T1", title: "Operations Management", cat: "PC", ltp: "3-0-0", credits: 3 },
        { code: "23MB2T2", title: "Human Resource Management", cat: "PC", ltp: "3-0-0", credits: 3 },
        { code: "23MB2T3", title: "Marketing Management", cat: "PC", ltp: "3-0-0", credits: 3 },
        { code: "23MB2T4", title: "Financial Management", cat: "PC", ltp: "3-0-0", credits: 3 },
        { code: "23MB2T5", title: "Quantitative Techniques for Decision Making", cat: "PC", ltp: "3-0-0", credits: 3 },
        { code: "23MB2T6", title: "Business Research Methods", cat: "PC", ltp: "3-0-0", credits: 3 },
        { code: "23MB2T7", title: "Business Analytics", cat: "PC", ltp: "3-0-0", credits: 3 },
        { code: "23MB2L1", title: "Data analysis and Business Modelling (Laboratory)", cat: "PC", ltp: "0-0-4", credits: 2 },
        { code: "23MB2L2", title: "Business Ethics (Seminar)", cat: "EEC", ltp: "0-0-4", credits: 2 },
      ],
    },
    {
      sem: 3,
      title: "Semester III — 28 Credits",
      totalCredits: 28,
      courses: [
        { code: "23MB3T1", title: "Strategic Management", cat: "PC", ltp: "3-0-0", credits: 3 },
        { code: "23MB3T2", title: "International Business", cat: "PC", ltp: "3-0-0", credits: 3 },
        { code: "23MB3E1", title: "Professional Elective - I", cat: "PE", ltp: "3-0-0", credits: 3 },
        { code: "23MB3E2", title: "Professional Elective - II", cat: "PE", ltp: "3-0-0", credits: 3 },
        { code: "23MB3E3", title: "Professional Elective - III", cat: "PE", ltp: "3-0-0", credits: 3 },
        { code: "23MB3E4", title: "Professional Elective - IV", cat: "PE", ltp: "3-0-0", credits: 3 },
        { code: "23MB3E5", title: "Professional Elective – V", cat: "PE", ltp: "3-0-0", credits: 3 },
        { code: "23MB3E6", title: "Professional Elective – VI", cat: "PE", ltp: "3-0-0", credits: 3 },
        { code: "23MB3L1", title: "Creativity and Innovation in Business", cat: "EEC", ltp: "0-0-4", credits: 2 },
        { code: "23MB3L2", title: "Summer Internship", cat: "EEC", ltp: "4 Weeks", credits: 2 },
      ],
    },
    {
      sem: 4,
      title: "Semester IV — 12 Credits",
      totalCredits: 12,
      courses: [
        { code: "23MB4L1", title: "Project Work", cat: "EEC", ltp: "0-0-24", credits: 12 },
      ],
    },
  ];

  // Professional Elective Verticals (6 Specializations + 1 NFE - exact copy from PDF)
  const electiveSpecializations = [
    {
      title: "Finance",
      pdfTitle: "Professional Elective I - Finance",
      icon: LineChart,
      courses: [
        "Security Analysis and Portfolio Management",
        "Banking and Financial Services",
        "International Finance",
        "Behavioral Finance",
        "Financial Technology Services",
      ],
    },
    {
      title: "Human Resource",
      pdfTitle: "Professional Elective II - Human Resource",
      icon: Users,
      courses: [
        "Strategic Human Resource Management",
        "Industrial Relations and Labor Legislations",
        "Training and development",
        "HR Analytics",
        "Labour law",
      ],
    },
    {
      title: "Marketing",
      pdfTitle: "Professional Elective III - Marketing",
      icon: Target,
      courses: [
        "Brand Management",
        "Rural Marketing",
        "Services Marketing",
        "Retail Marketing",
        "Consumer Behavior",
      ],
    },
    {
      title: "Operations",
      pdfTitle: "Professional Elective IV - Operations",
      icon: Building,
      courses: [
        "Supply Chain Management",
        "Project Management",
        "Materials Management",
        "Services Operations Management",
        "Supply Chain Analytics",
      ],
    },
    {
      title: "Project Management",
      pdfTitle: "Professional Elective V - Project Management",
      icon: Briefcase,
      courses: [
        "Software Project Management",
        "Enterprise Resource Planning",
        "Knowledge Management",
        "Decision Support Systems",
        "IT for Business Applications",
      ],
    },
    {
      title: "Business Analytics",
      pdfTitle: "Professional Elective VI - Business Analytics",
      icon: BarChart3,
      courses: [
        "Data Mining for Business Decision",
        "Social media web Analytics",
        "Data Visualization for Business",
        "Deep learning and Artificial Intelligence",
        "Big Data Analytics",
      ],
    },
    {
      title: "Non-Functional Electives",
      pdfTitle: "Non-Functional Electives (NFE)",
      icon: Sparkles,
      courses: [
        "E-Business Model",
        "Event Management",
        "Creativity, Innovation, and Entrepreneurship",
      ],
    },
  ];

  return (
    <div className="space-y-16">
      {/* 1. VISION & MISSION CARDS (Placed directly below department stats bar) */}
      <div id="mba-vision-mission" className="scroll-mt-32 space-y-6">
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
                Master of Business Administration (MBA) Educational Philosophy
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
      <div id="mba-peos-pos-psos" className="scroll-mt-32 space-y-8">
        {/* PEOs Section */}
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
                Core Career Objectives for MBA Graduates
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

        {/* POs Section (5-card row) */}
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
                5 Core Management Capabilities Developed Across the Program
              </p>
            </div>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-5 gap-4">
            {poData.map((po) => (
              <div
                key={po.po}
                className="p-4 rounded-2xl bg-slate-50 border border-slate-200 space-y-2 hover:border-blue-300 transition-colors"
              >
                <span className="px-2.5 py-0.5 rounded-md bg-blue-500/10 text-blue-600 font-mono text-[11px] font-bold border border-blue-500/20">
                  {po.po}
                </span>
                <p className="text-xs text-slate-700 font-light leading-relaxed">
                  {po.desc}
                </p>
              </div>
            ))}
          </div>
        </div>

        {/* PSOs Section (2-card row) */}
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
                Specialized Skills in Technical Decision-Making &amp; Ethical Leadership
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

      {/* 4. CREDIT SUMMARY & DISTRIBUTION */}
      <div id="mba-credit-summary" className="scroll-mt-32 space-y-6">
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
                  Regulations 2023 (R2023) — Total 90 Credits Architecture (Semesters I–IV)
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
            <div className="grid grid-cols-2 sm:grid-cols-4 gap-3 pt-2">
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
                    <td className="p-3">90</td>
                    <td className="p-3 font-mono">100.00%</td>
                  </tr>
                </tbody>
              </table>
            </div>
          )}
        </div>
      </div>

      {/* 5. SEMESTER-WISE CURRICULUM (ACCORDION) */}
      <div id="mba-semester-syllabus" className="scroll-mt-32 space-y-6">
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

      {/* 6. PROFESSIONAL ELECTIVE VERTICALS */}
      <div id="mba-elective-verticals" className="scroll-mt-32 space-y-8">
        <div className="p-8 rounded-3xl bg-white border border-slate-200 shadow-sm space-y-6">
          <div className="flex items-center gap-2.5 border-b border-slate-100 pb-4">
            <div className="p-2 bg-purple-500/10 text-purple-600 rounded-xl border border-purple-500/20">
              <FileText className="w-5 h-5" />
            </div>
            <div>
              <h2 className="text-xl font-bold font-heading text-slate-900">
                Professional Elective Specializations &amp; Non-Functional Electives
              </h2>
              <p className="text-xs text-slate-500 mt-0.5">
                6 Domain Specialization Verticals (PE I–VI) &amp; 1 Non-Functional Elective Panel
              </p>
            </div>
          </div>

          {/* Specialization Tabs */}
          <div className="flex items-center gap-2 overflow-x-auto custom-scrollbar pb-2">
            {electiveSpecializations.map((v, idx) => (
              <button
                key={v.title}
                onClick={() => setActiveSpecialization(idx)}
                className={`px-4 py-2.5 rounded-2xl text-xs font-bold transition-all cursor-pointer whitespace-nowrap shrink-0 ${
                  activeSpecialization === idx
                    ? "bg-slate-900 text-white shadow-md"
                    : "bg-slate-100 text-slate-700 hover:bg-slate-200"
                }`}
              >
                {v.title}
              </button>
            ))}
          </div>

          {/* Tabbed Courses List (Chips) */}
          <div className="p-6 rounded-2xl bg-slate-50 border border-slate-200 space-y-4">
            <div className="flex items-center justify-between">
              <h3 className="font-heading font-extrabold text-slate-900 text-base flex items-center gap-2">
                <Sparkles className="w-4 h-4 text-purple-600" />
                <span>{electiveSpecializations[activeSpecialization].pdfTitle}</span>
              </h3>
              <span className="text-[11px] font-mono text-slate-500 bg-white px-3 py-1 rounded-full border border-slate-200">
                {electiveSpecializations[activeSpecialization].courses.length} Courses
              </span>
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 gap-3">
              {electiveSpecializations[activeSpecialization].courses.map((course, i) => (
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
      <div id="mba-download-syllabus" className="scroll-mt-32">
        <div className="p-8 sm:p-10 rounded-3xl bg-slate-900 text-white border border-slate-800 shadow-2xl text-center space-y-6 relative overflow-hidden">
          <div className="max-w-2xl mx-auto space-y-3">
            <div className="inline-flex items-center gap-2 px-3.5 py-1 rounded-full bg-amber-500/10 border border-amber-500/30 text-amber-300 text-xs font-mono font-bold">
              <FileText className="w-3.5 h-3.5 text-amber-400" /> Official Syllabus Document
            </div>

            <h2 className="text-2xl sm:text-3xl font-extrabold font-heading text-white">
              Download Complete MBA Curriculum &amp; Syllabi
            </h2>

            <p className="text-slate-300 text-xs sm:text-sm font-light leading-relaxed">
              Access the complete Autonomous Regulations 2023 (R2023) syllabus PDF for Master of Business Administration.
            </p>
          </div>

          <div className="flex flex-col items-center justify-center space-y-2 pt-2">
            <a
              href="/documents/MBA.pdf"
              target="_blank"
              rel="noopener noreferrer"
              className="bg-sky-500 hover:bg-sky-400 text-slate-950 font-heading font-black text-sm px-8 py-4 rounded-2xl shadow-xl flex items-center gap-3 transition-all transform hover:scale-[1.02] cursor-pointer"
            >
              <Download className="w-5 h-5 text-slate-950" />
              <span>Download Full Syllabus PDF (R2023)</span>
              <ExternalLink className="w-4 h-4 text-slate-950/70" />
            </a>

            <p className="text-[11px] font-mono text-slate-400 max-w-xl">
              Curriculum &amp; Syllabi, Regulations 2023 (R2023), Semesters I–IV — Master of Business Administration.
            </p>
          </div>
        </div>
      </div>
    </div>
  );
}
