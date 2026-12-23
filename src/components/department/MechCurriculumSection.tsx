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
  Wrench,
  Compass,
  Settings,
  Cog,
} from "lucide-react";

export default function MechCurriculumSection() {
  const [activeTab, setActiveTab] = useState<string>("Vision & Mission");
  const [openSemester, setOpenSemester] = useState<number | null>(1); // Semester I open by default
  const [showCreditTable, setShowCreditTable] = useState<boolean>(false);
  const [activeElectiveTab, setActiveElectiveTab] = useState<number>(0);

  const navItems = [
    { label: "Vision & Mission", anchor: "#mech-vision-mission" },
    { label: "PEOs & PSOs", anchor: "#mech-peos-psos" },
    { label: "Credit Summary", anchor: "#mech-credit-summary" },
    { label: "Semester-wise Syllabus", anchor: "#mech-semester-syllabus" },
    { label: "Elective Verticals", anchor: "#mech-elective-verticals" },
    { label: "Download Syllabus", anchor: "#mech-download-syllabus" },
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
      title: "Competitive Mechanical Career",
      desc: "Be successful in their careers as Mechanical Engineers in a globally competitive industrial area.",
      icon: Wrench,
      color: "bg-blue-50 text-blue-600 border-blue-200",
    },
    {
      peo: "PEO 2",
      title: "Higher Education & Innovation",
      desc: "Pursue higher education, research and development and other creative and innovative efforts in mechanical engineering.",
      icon: GraduationCap,
      color: "bg-emerald-50 text-emerald-600 border-emerald-200",
    },
    {
      peo: "PEO 3",
      title: "Leadership & Professionalism",
      desc: "Demonstrate leadership qualities and professionalism in their chosen field of specialization.",
      icon: Settings,
      color: "bg-amber-50 text-amber-600 border-amber-200",
    },
  ];

  // PSOs Content (Exact copy from PDF)
  const psoData = [
    {
      pso: "PSO 1",
      title: "Interdisciplinary Embedded Core",
      desc: "Apply interdisciplinary engineering knowledge and skills, specifically the embedded systems in order to fit into core mechanical engineering including algorithms.",
      icon: Cog,
    },
    {
      pso: "PSO 2",
      title: "Sustainable Systems & Renewable Energy",
      desc: "Designing, commissioning, implementing and operating environmentally sustainable safe systems by harnessing renewable energy, related to mechanical and allied engineering tasks.",
      icon: Settings,
    },
  ];

  // Credit Distribution Data (Exact % split from prompt and PDF: Total credits = 163)
  const creditBreakdown = [
    { code: "HS", category: "Humanities and Social Sciences including Management", credits: 18, pct: 11.04, color: "bg-blue-600" },
    { code: "BS", category: "Basic Sciences", credits: 22, pct: 13.49, color: "bg-emerald-500" },
    { code: "ES", category: "Engineering Sciences", credits: 14, pct: 8.58, color: "bg-amber-500" },
    { code: "PC", category: "Professional Core", credits: 63, pct: 38.65, color: "bg-purple-600" },
    { code: "PE", category: "Program Electives", credits: 21, pct: 12.88, color: "bg-indigo-600" },
    { code: "OE", category: "Open Electives", credits: 12, pct: 7.36, color: "bg-sky-500" },
    { code: "EEC", category: "Employability Enhancement Courses (Practical & Projects)", credits: 13, pct: 7.97, color: "bg-teal-500" },
    { code: "MC", category: "Mandatory Courses", credits: 0, pct: 0, color: "bg-rose-500" },
  ];

  // Semester-wise Curriculum Data (Exact copy from PDF)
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
        { code: "23HS1T6", title: "Heritage of Tamil", cat: "HS", ltp: "1-0-0", credits: 1 },
      ],
    },
    {
      sem: 2,
      title: "Semester II — 17 Credits",
      totalCredits: 17,
      courses: [
        { code: "23EN2T1", title: "Technical English", cat: "HS", ltp: "3-0-0", credits: 3 },
        { code: "23HS2T2", title: "Environmental Sciences", cat: "HS", ltp: "3-0-0", credits: 0 },
        { code: "23HS2T3", title: "Tamils and Technology", cat: "HS", ltp: "1-0-0", credits: 1 },
        { code: "23ME2T4", title: "Engineering Mechanics", cat: "ES", ltp: "3-0-0", credits: 3 },
        { code: "23MA2T5", title: "Laplace Transforms and Complex Analysis", cat: "BS", ltp: "3-1-0", credits: 4 },
        { code: "23ME2LT1", title: "Engineering Graphics", cat: "ES", ltp: "3-0-2", credits: 4 },
        { code: "23EM2L1", title: "Engineering Practices Laboratory", cat: "ES", ltp: "0-0-4", credits: 2 },
      ],
    },
    {
      sem: 3,
      title: "Semester III — 18 Credits",
      totalCredits: 18,
      courses: [
        { code: "23HS3T1", title: "Constitution of India", cat: "MC", ltp: "3-0-0", credits: 0 },
        { code: "23ME3T2", title: "Classical Thermodynamics", cat: "PC", ltp: "3-1-0", credits: 4 },
        { code: "23ME3T3", title: "Manufacturing Processes I", cat: "PC", ltp: "3-0-0", credits: 3 },
        { code: "23MA3T5", title: "Fourier Analysis And Statistics", cat: "BS", ltp: "3-1-0", credits: 4 },
        { code: "23ME3LT1", title: "Fluid Mechanics and Hydraulic Machines", cat: "PC", ltp: "2-0-4", credits: 4 },
        { code: "23EN3L1", title: "Interpersonal Communication Skills Laboratory I", cat: "HS", ltp: "0-0-3", credits: 1.5 },
        { code: "23ME3L2", title: "Manufacturing Processes Lab I", cat: "PC", ltp: "0-0-3", credits: 1.5 },
      ],
    },
    {
      sem: 4,
      title: "Semester IV — 20 Credits",
      totalCredits: 20,
      courses: [
        { code: "23HS4T1", title: "Universal Human Values 2: Understanding Harmony", cat: "HS", ltp: "2-1-0", credits: 3 },
        { code: "23ME4T2", title: "Manufacturing Processes II", cat: "PC", ltp: "3-0-0", credits: 3 },
        { code: "23ME4T3", title: "Metallurgy and Materials Engineering", cat: "PC", ltp: "3-0-0", credits: 3 },
        { code: "23ME4LT1", title: "Mechanics of Materials", cat: "PC", ltp: "2-0-4", credits: 4 },
        { code: "23ME4LT2", title: "Kinematics of Machinery", cat: "PC", ltp: "2-0-4", credits: 4 },
        { code: "23EN4L1", title: "Interpersonal Communication Skills Laboratory II", cat: "HS", ltp: "0-0-3", credits: 1.5 },
        { code: "23ME4L2", title: "Manufacturing Processes Lab II", cat: "PC", ltp: "0-0-3", credits: 1.5 },
      ],
    },
    {
      sem: 5,
      title: "Semester V — 25 Credits",
      totalCredits: 25,
      courses: [
        { code: "-", title: "Machine Elements and System Design", cat: "PC", ltp: "3-1-0", credits: 4 },
        { code: "-", title: "Thermal Engineering", cat: "PC", ltp: "3-1-0", credits: 4 },
        { code: "-", title: "Professional Elective – I", cat: "PE", ltp: "3-0-0", credits: 3 },
        { code: "-", title: "Professional Elective – II", cat: "PE", ltp: "3-0-0", credits: 3 },
        { code: "-", title: "Professional Elective - III", cat: "PE", ltp: "3-0-0", credits: 3 },
        { code: "-", title: "Dynamics of Machinery", cat: "PC", ltp: "2-0-4", credits: 4 },
        { code: "-", title: "Thermal Engineering Laboratory", cat: "PC", ltp: "0-0-4", credits: 2 },
        { code: "-", title: "CAD / CAM Laboratory", cat: "PC", ltp: "0-0-4", credits: 2 },
        { code: "-", title: "Career Competency Development", cat: "MC", ltp: "1-0-0", credits: 0 },
      ],
    },
    {
      sem: 6,
      title: "Semester VI — 25 Credits",
      totalCredits: 25,
      courses: [
        { code: "-", title: "Design of Transmission Systems", cat: "PC", ltp: "3-1-0", credits: 4 },
        { code: "-", title: "Professional Elective - IV", cat: "PE", ltp: "3-0-0", credits: 3 },
        { code: "-", title: "Professional Elective - V", cat: "PE", ltp: "3-0-0", credits: 3 },
        { code: "-", title: "Professional Elective - VI", cat: "PE", ltp: "3-0-0", credits: 3 },
        { code: "-", title: "Professional Elective - VII", cat: "PE", ltp: "3-0-0", credits: 3 },
        { code: "-", title: "Open Elective - I", cat: "OE", ltp: "3-0-0", credits: 3 },
        { code: "-", title: "Heat and Mass Transfer", cat: "PC", ltp: "2-0-4", credits: 4 },
        { code: "-", title: "Simulation and Analysis Laboratory", cat: "PC", ltp: "0-0-4", credits: 2 },
      ],
    },
    {
      sem: 7,
      title: "Semester VII — 24 Credits",
      totalCredits: 24,
      courses: [
        { code: "-", title: "Measurements and Metrology", cat: "PC", ltp: "3-0-0", credits: 3 },
        { code: "-", title: "Industrial Management", cat: "HS", ltp: "3-0-0", credits: 3 },
        { code: "-", title: "Open Elective – II", cat: "OE", ltp: "3-0-0", credits: 3 },
        { code: "-", title: "Open Elective – III", cat: "OE", ltp: "3-0-0", credits: 3 },
        { code: "-", title: "Open Elective – IV", cat: "OE", ltp: "3-0-0", credits: 3 },
        { code: "-", title: "Mechatronics and IoT", cat: "PC", ltp: "2-0-4", credits: 4 },
        { code: "-", title: "Measurements and Metrology Lab", cat: "PC", ltp: "0-0-4", credits: 2 },
        { code: "-", title: "Project work phase I", cat: "EEC", ltp: "0-0-4", credits: 2 },
        { code: "-", title: "Summer Internship", cat: "EEC", ltp: "2 Weeks", credits: 1 },
      ],
    },
    {
      sem: 8,
      title: "Semester VIII — 10 Credits",
      totalCredits: 10,
      courses: [
        { code: "-", title: "Project Work Phase II", cat: "EEC", ltp: "0-0-20", credits: 10 },
      ],
    },
  ];

  // Placeholder Elective Verticals (PE I–VII & OE I–IV) as requested by user prompt
  const electiveTabs = [
    { title: "Professional Elective I", tag: "PE-I (Sem V)" },
    { title: "Professional Elective II", tag: "PE-II (Sem V)" },
    { title: "Professional Elective III", tag: "PE-III (Sem V)" },
    { title: "Professional Elective IV", tag: "PE-IV (Sem VI)" },
    { title: "Professional Elective V", tag: "PE-V (Sem VI)" },
    { title: "Professional Elective VI", tag: "PE-VI (Sem VI)" },
    { title: "Professional Elective VII", tag: "PE-VII (Sem VI)" },
    { title: "Open Elective I", tag: "OE-I (Sem VI)" },
    { title: "Open Elective II", tag: "OE-II (Sem VII)" },
    { title: "Open Elective III", tag: "OE-III (Sem VII)" },
    { title: "Open Elective IV", tag: "OE-IV (Sem VII)" },
  ];

  return (
    <div className="space-y-16">
      {/* 1. SUB-NAVIGATION STRIP (Sticky Dark Navy Header) */}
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

      {/* 2. VISION & MISSION */}
      <div id="mech-vision-mission" className="scroll-mt-32 space-y-6">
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
                Mechanical Engineering Educational Framework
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

      {/* 3. PROGRAM EDUCATIONAL OBJECTIVES (PEOs & PSOs) */}
      <div id="mech-peos-psos" className="scroll-mt-32 space-y-8">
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
                Core Career Objectives for B.E. Mechanical Engineering Graduates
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
                Specialized Competencies in Core Mechanical Engineering, Embedded Systems &amp; Renewable Energy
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
      <div id="mech-credit-summary" className="scroll-mt-32 space-y-6">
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
                  Regulations 2023 (R2023) — Total 163 Credits Architecture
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
                    <td className="p-3">163</td>
                    <td className="p-3 font-mono">100.00%</td>
                  </tr>
                </tbody>
              </table>
            </div>
          )}
        </div>
      </div>

      {/* 5. SEMESTER-WISE CURRICULUM (ACCORDION) */}
      <div id="mech-semester-syllabus" className="scroll-mt-32 space-y-6">
        <div className="flex items-center gap-2.5 border-b border-slate-200 pb-4">
          <div className="p-2 bg-sky-500/10 text-sky-600 rounded-xl border border-sky-500/20">
            <Layers className="w-5 h-5" />
          </div>
          <div>
            <h2 className="text-xl font-bold font-heading text-slate-900">
              Semester-wise Curriculum (Semesters I–VIII)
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

      {/* 6. PROFESSIONAL ELECTIVE VERTICALS & OPEN ELECTIVES */}
      <div id="mech-elective-verticals" className="scroll-mt-32 space-y-8">
        <div className="p-8 rounded-3xl bg-white border border-slate-200 shadow-sm space-y-6">
          <div className="flex items-center gap-2.5 border-b border-slate-100 pb-4">
            <div className="p-2 bg-purple-500/10 text-purple-600 rounded-xl border border-purple-500/20">
              <FileText className="w-5 h-5" />
            </div>
            <div>
              <h2 className="text-xl font-bold font-heading text-slate-900">
                Professional &amp; Open Elective Slots (PE I–VII &amp; OE I–IV)
              </h2>
              <p className="text-xs text-slate-500 mt-0.5">
                Semester-wise Elective Buckets for Specialization in Mechanical Engineering
              </p>
            </div>
          </div>

          {/* Elective Tabs */}
          <div className="flex items-center gap-2 overflow-x-auto custom-scrollbar pb-2">
            {electiveTabs.map((item, idx) => (
              <button
                key={item.title}
                onClick={() => setActiveElectiveTab(idx)}
                className={`px-4 py-2.5 rounded-2xl text-xs font-bold transition-all cursor-pointer whitespace-nowrap shrink-0 ${
                  activeElectiveTab === idx
                    ? "bg-slate-900 text-white shadow-md"
                    : "bg-slate-100 text-slate-700 hover:bg-slate-200"
                }`}
              >
                {item.title}
              </button>
            ))}
          </div>

          {/* Tabbed Placeholder Chips */}
          <div className="p-6 rounded-2xl bg-slate-50 border border-slate-200 space-y-4">
            <div className="flex items-center justify-between">
              <h3 className="font-heading font-extrabold text-slate-900 text-base flex items-center gap-2">
                <Sparkles className="w-4 h-4 text-purple-600" />
                <span>{electiveTabs[activeElectiveTab].title}</span>
                <span className="text-xs font-mono font-normal text-slate-500">
                  ({electiveTabs[activeElectiveTab].tag})
                </span>
              </h3>
            </div>

            <div className="p-8 rounded-xl bg-white border border-slate-200 text-center space-y-3">
              <div className="inline-flex items-center justify-center p-3 rounded-full bg-slate-100 text-slate-400">
                <CheckCircle2 className="w-6 h-6" />
              </div>
              <p className="text-xs font-mono font-bold text-slate-600 uppercase tracking-wider">
                Course list to be confirmed
              </p>
              <p className="text-[11px] text-slate-400 max-w-md mx-auto">
                Elective course options for {electiveTabs[activeElectiveTab].title} will be offered as per Anna University Regulations 2023 guidelines.
              </p>
            </div>
          </div>
        </div>
      </div>

      {/* 7. DOWNLOAD FULL SYLLABUS CTA */}
      <div id="mech-download-syllabus" className="scroll-mt-32">
        <div className="p-8 sm:p-10 rounded-3xl bg-slate-900 text-white border border-slate-800 shadow-2xl text-center space-y-6 relative overflow-hidden">
          <div className="max-w-2xl mx-auto space-y-3">
            <div className="inline-flex items-center gap-2 px-3.5 py-1 rounded-full bg-amber-500/10 border border-amber-500/30 text-amber-300 text-xs font-mono font-bold">
              <FileText className="w-3.5 h-3.5 text-amber-400" /> Official Syllabus Document
            </div>

            <h2 className="text-2xl sm:text-3xl font-extrabold font-heading text-white">
              Download Complete B.E. MECH Curriculum &amp; Syllabi
            </h2>

            <p className="text-slate-300 text-xs sm:text-sm font-light leading-relaxed">
              Access the complete Autonomous Regulations 2023 (R2023) syllabus PDF for B.E. Mechanical Engineering.
            </p>
          </div>

          <div className="flex flex-col items-center justify-center space-y-2 pt-2">
            <a
              href="/documents/MECH.pdf"
              target="_blank"
              rel="noopener noreferrer"
              className="bg-sky-500 hover:bg-sky-400 text-slate-950 font-heading font-black text-sm px-8 py-4 rounded-2xl shadow-xl flex items-center gap-3 transition-all transform hover:scale-[1.02] cursor-pointer"
            >
              <Download className="w-5 h-5 text-slate-950" />
              <span>Download Full Syllabus PDF (R2023)</span>
              <ExternalLink className="w-4 h-4 text-slate-950/70" />
            </a>

            <p className="text-[11px] font-mono text-slate-400 max-w-xl">
              Curriculum &amp; Syllabi, Regulations 2023 (R2023), Semesters I–VIII — B.E. Mechanical Engineering.
            </p>
          </div>
        </div>
      </div>
    </div>
  );
}
