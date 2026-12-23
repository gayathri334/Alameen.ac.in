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
  Zap,
  Cpu,
  Compass,
  BatteryCharging,
  Leaf,
  Bot,
  Factory,
} from "lucide-react";

export default function EeeCurriculumSection() {
  const [activeTab, setActiveTab] = useState<string>("Vision & Mission");
  const [openSemester, setOpenSemester] = useState<number | null>(1); // Semester I open by default
  const [showCreditTable, setShowCreditTable] = useState<boolean>(false);
  const [activeVertical, setActiveVertical] = useState<number>(0);

  const navItems = [
    { label: "Vision & Mission", anchor: "#eee-vision-mission" },
    { label: "PEOs & PSOs", anchor: "#eee-peos-psos" },
    { label: "Credit Summary", anchor: "#eee-credit-summary" },
    { label: "Semester-wise Syllabus", anchor: "#eee-semester-syllabus" },
    { label: "Elective Verticals", anchor: "#eee-elective-verticals" },
    { label: "Download Syllabus", anchor: "#eee-download-syllabus" },
  ];

  // Vision & Mission Content (Exact copy from PDF)
  const visionText =
    "To be a centre of excellence to upgrade the knowledge of under privileged and rural students in various fields of Electrical and Electronics Engineering for outstanding performance in academic and social relationship.";

  const missionList = [
    "To groom confident on next generation electrical engineers with a lifelong learning attitude for the ever-changing world of work.",
    "To inculcate the moral and ethical values on students career in industries, training and research activities with social impacts.",
    "To develop the leadership and entrepreneurship skills for uplifting the backward and rural communities.",
  ];

  // PEOs Content (Exact copy from PDF)
  const peoData = [
    {
      peo: "PEO 1",
      title: "Career Success & Continuous Learning",
      desc: "To enable the graduates to be successful in their chosen careers, by applying their continual learning of Electrical and allied engineering in their work and life situations.",
      icon: Zap,
      color: "bg-blue-50 text-blue-600 border-blue-200",
    },
    {
      peo: "PEO 2",
      title: "Technology Adoption & Leadership",
      desc: "To prepare graduates in adopting latest technologies and tools for critical situations in industries by demonstrating effective communication and leadership qualities.",
      icon: GraduationCap,
      color: "bg-emerald-50 text-emerald-600 border-emerald-200",
    },
    {
      peo: "PEO 3",
      title: "Innovation & Rural Uplift",
      desc: "To prepare graduates to be innovative through research and designing projects, catering the specific requirements of start-ups / enterprises to the society, particularly for rural uplift.",
      icon: Leaf,
      color: "bg-amber-50 text-amber-600 border-amber-200",
    },
  ];

  // PSOs Content (Exact copy from PDF)
  const psoData = [
    {
      pso: "PSO 1",
      title: "Real-Time Systems Realization",
      desc: "Apply the basic knowledge of electrical and electronics engineering to realize real time problems related to Electrical and Electronic systems.",
      icon: Cpu,
    },
    {
      pso: "PSO 2",
      title: "Electrical Systems & EV Design",
      desc: "Design the electrical systems aligned with power system, power converters, electrical machines, energy conservation and electric vehicle technology.",
      icon: BatteryCharging,
    },
  ];

  // Credit Distribution Data (Exact copy from prompt and PDF: total credits = 163)
  const creditBreakdown = [
    { code: "HS", category: "Humanities and Social Sciences including Management", credits: 16, pct: 9.82, color: "bg-blue-600" },
    { code: "BS", category: "Basic Sciences", credits: 22, pct: 13.50, color: "bg-emerald-500" },
    { code: "ES", category: "Engineering Sciences", credits: 21, pct: 12.88, color: "bg-amber-500" },
    { code: "PC", category: "Professional Core", credits: 57, pct: 34.97, color: "bg-purple-600" },
    { code: "PE", category: "Program Electives", credits: 18, pct: 11.04, color: "bg-indigo-600" },
    { code: "OE", category: "Open Electives", credits: 15, pct: 9.20, color: "bg-sky-500" },
    { code: "EEC", category: "Employability Enhancement Courses (Practical & Projects)", credits: 12, pct: 7.36, color: "bg-teal-500" },
    { code: "MC", category: "Mandatory Courses", credits: 2, pct: 1.23, color: "bg-rose-500" },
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
        { code: "23HS1T6", title: "Heritage of Tamil", cat: "MC", ltp: "1-0-0", credits: 1 },
      ],
    },
    {
      sem: 2,
      title: "Semester II — 16 Credits",
      totalCredits: 16,
      courses: [
        { code: "23EN2T1", title: "Technical English", cat: "HS", ltp: "3-0-0", credits: 3 },
        { code: "23HS2T2", title: "Environmental Sciences", cat: "MC", ltp: "3-0-0", credits: 0 },
        { code: "23HS2T3", title: "Tamils And Technology", cat: "MC", ltp: "1-0-0", credits: 1 },
        { code: "23CM2T4", title: "Basic Civil and Mechanical Engineering", cat: "ES", ltp: "3-0-0", credits: 3 },
        { code: "23MA2T6", title: "Transforms, Complex Variables and Fourier Analysis", cat: "BS", ltp: "3-1-0", credits: 4 },
        { code: "23EE2LT1", title: "Electrical Circuits Analysis", cat: "ES", ltp: "3-0-4", credits: 5 },
      ],
    },
    {
      sem: 3,
      title: "Semester III — 21 Credits",
      totalCredits: 21,
      courses: [
        { code: "23HS3T1", title: "Constitution of India", cat: "MC", ltp: "3-0-0", credits: 0 },
        { code: "23EC3T2", title: "Analog Electronics", cat: "PC", ltp: "3-0-0", credits: 3 },
        { code: "23EE3T3", title: "Electrical Machines – I", cat: "PC", ltp: "3-0-0", credits: 3 },
        { code: "23MA3T4", title: "Boundary Value Problems and Numerical Methods", cat: "BS", ltp: "3-1-0", credits: 4 },
        { code: "23EE3T5", title: "Electromagnetic Theory", cat: "PC", ltp: "3-1-0", credits: 4 },
        { code: "23EC3LT1", title: "Linear Integrated Circuits", cat: "ES", ltp: "2-0-4", credits: 4 },
        { code: "23EN3L1", title: "Interpersonal Communication Skills Laboratory-I", cat: "HS", ltp: "0-0-3", credits: 1.5 },
        { code: "23EE3L2", title: "Electrical Machines Laboratory – I", cat: "PC", ltp: "0-0-3", credits: 1.5 },
      ],
    },
    {
      sem: 4,
      title: "Semester IV — 22 Credits",
      totalCredits: 22,
      courses: [
        { code: "23HS4T1", title: "Universal Human Values 2: Understanding Harmony", cat: "HS", ltp: "2-1-0", credits: 3 },
        { code: "23EE4T2", title: "Electrical Machines – II", cat: "PC", ltp: "3-0-0", credits: 3 },
        { code: "23EE4T3", title: "Transmission and Distribution", cat: "PC", ltp: "3-0-0", credits: 3 },
        { code: "23EE4T4", title: "Measurements and Instrumentation", cat: "PC", ltp: "3-0-0", credits: 3 },
        { code: "23EE4LT1", title: "Control Systems Engineering", cat: "PC", ltp: "2-0-4", credits: 4 },
        { code: "23EC4LT2", title: "Digital Electronics", cat: "PC", ltp: "2-0-4", credits: 4 },
        { code: "23EN4L1", title: "Interpersonal Communication Skills Laboratory-II", cat: "HS", ltp: "0-0-3", credits: 1.5 },
        { code: "23EE4L2", title: "Electrical Machines Laboratory – II", cat: "PC", ltp: "0-0-3", credits: 1.5 },
      ],
    },
    {
      sem: 5,
      title: "Semester V — 25.5 Credits",
      totalCredits: 25.5,
      courses: [
        { code: "-", title: "Power System Analysis", cat: "PC", ltp: "3-1-0", credits: 4 },
        { code: "-", title: "Power Electronics", cat: "PC", ltp: "3-0-0", credits: 3 },
        { code: "-", title: "Microprocessors and Microcontrollers", cat: "PC", ltp: "3-0-0", credits: 3 },
        { code: "-", title: "Open Elective – I", cat: "OE", ltp: "3-0-0", credits: 3 },
        { code: "-", title: "Open Elective – II", cat: "OE", ltp: "3-0-0", credits: 3 },
        { code: "-", title: "Professional Elective – I", cat: "PE", ltp: "3-0-2", credits: 4 },
        { code: "-", title: "Object Oriented Programming", cat: "ES", ltp: "3-0-2", credits: 4 },
        { code: "-", title: "Microprocessors and Microcontrollers Laboratory", cat: "PC", ltp: "0-0-3", credits: 1.5 },
        { code: "-", title: "Soft Skills – I", cat: "EEC", ltp: "2-1-0", credits: 0 },
      ],
    },
    {
      sem: 6,
      title: "Semester VI — 21.5 Credits",
      totalCredits: 21.5,
      courses: [
        { code: "-", title: "Protection and Switchgear", cat: "PC", ltp: "3-0-0", credits: 3 },
        { code: "-", title: "Solid State Drives", cat: "PC", ltp: "3-0-0", credits: 3 },
        { code: "-", title: "Professional Elective – II", cat: "PE", ltp: "3-0-0", credits: 3 },
        { code: "-", title: "Open Elective – III", cat: "OE", ltp: "3-0-0", credits: 3 },
        { code: "-", title: "Power System Operation and Control", cat: "PC", ltp: "3-1-2", credits: 4 },
        { code: "-", title: "Professional Elective – III", cat: "PE", ltp: "3-0-2", credits: 4 },
        { code: "-", title: "Power Electronics and Drives Laboratory", cat: "PC", ltp: "0-0-3", credits: 1.5 },
        { code: "-", title: "Soft Skills – II", cat: "EEC", ltp: "2-1-0", credits: 0 },
      ],
    },
    {
      sem: 7,
      title: "Semester VII — 22 Credits",
      totalCredits: 22,
      courses: [
        { code: "-", title: "Professional Ethics in Engineering", cat: "HS", ltp: "3-0-0", credits: 3 },
        { code: "-", title: "Professional Elective – IV", cat: "PE", ltp: "3-0-0", credits: 3 },
        { code: "-", title: "Open Elective – IV", cat: "OE", ltp: "3-0-0", credits: 3 },
        { code: "-", title: "Open Elective – V", cat: "OE", ltp: "3-0-0", credits: 3 },
        { code: "-", title: "Embedded Systems", cat: "PC", ltp: "3-0-2", credits: 4 },
        { code: "-", title: "Professional Elective – V", cat: "PE", ltp: "3-0-2", credits: 4 },
        { code: "-", title: "Project Phase - I", cat: "EEC", ltp: "0-0-4", credits: 2 },
      ],
    },
    {
      sem: 8,
      title: "Semester VIII — 10 Credits",
      totalCredits: 10,
      courses: [
        { code: "-", title: "Project Phase – II", cat: "EEC", ltp: "0-0-16", credits: 8 },
        { code: "-", title: "Internship / In plant Training", cat: "EEC", ltp: "4 Weeks", credits: 2 },
      ],
    },
  ];

  // Professional Elective Verticals (6 Verticals, 5 courses each - exact copy from prompt & PDF)
  const electiveVerticals = [
    {
      title: "Power Systems",
      pdfTitle: "VERTICAL I - POWER SYSTEMS",
      icon: Zap,
      courses: [
        "HVDC Transmission",
        "Power Quality",
        "Smart Grid Technologies",
        "High Voltage Engineering",
        "Power System Deregulation",
      ],
    },
    {
      title: "Power Electronics and Drives",
      pdfTitle: "VERTICAL II - POWER ELECTRONICS AND DRIVES",
      icon: Cpu,
      courses: [
        "Advanced Power Semiconductor Devices",
        "Power Electronics for renewable Energy Systems",
        "Special Electrical Machines",
        "Electric Drives and Control",
        "Advanced Power Converters",
      ],
    },
    {
      title: "Electric Vehicle Technology",
      pdfTitle: "VERTICAL III – ELECTRIC VEHICLE TECHNOLOGY",
      icon: BatteryCharging,
      courses: [
        "Electric and Hybrid Vehicles",
        "Automotive Electronics",
        "EV Batteries and Charging Systems",
        "Design of EV Power train",
        "Grid Integration of Electric Vehicles",
      ],
    },
    {
      title: "Green Energy Technology",
      pdfTitle: "VERTICAL IV – GREEN ENERGY TECHNOLOGY",
      icon: Leaf,
      courses: [
        "Renewable Energy Systems",
        "Solar Energy Conversion Systems",
        "Wind Power Technology",
        "Energy Conservation and Energy Auditing",
        "Grid Integration and Energy Storage",
      ],
    },
    {
      title: "Embedded Systems and Robotics",
      pdfTitle: "VERTICAL V – EMBEDDED SYSTEMS AND ROBOTICS",
      icon: Bot,
      courses: [
        "Introduction to Robotics and its Applications",
        "AVR Family",
        "AVR Interrupts and ARM Processor",
        "Logical Thinking and Circuit Making",
        "Robotronics",
      ],
    },
    {
      title: "Industrial Engineering",
      pdfTitle: "VERTICAL VI – INDUSTRIAL ENGINEERING",
      icon: Factory,
      courses: [
        "Industrial Electronics",
        "Electrical Safety",
        "PLC and SCADA",
        "Energy Management",
        "AI in Electrical Engineering",
      ],
    },
  ];

  // Open Electives (5 courses - exact copy from prompt & PDF)
  const openElectives = [
    "Introduction to Electric Vehicle Technology",
    "Introduction to Hybrid Energy Technology",
    "Energy Conservation and Energy Auditing",
    "Renewable Energy Systems",
    "Embedded Systems",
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
      <div id="eee-vision-mission" className="scroll-mt-32 space-y-6">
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
                Electrical &amp; Electronics Engineering Educational Framework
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
      <div id="eee-peos-psos" className="scroll-mt-32 space-y-8">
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
                Core Career Objectives for B.E. Electrical &amp; Electronics Engineering Graduates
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
                Specialized Competencies in Power Systems, Power Electronics &amp; EV Technology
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
      <div id="eee-credit-summary" className="scroll-mt-32 space-y-6">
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
      <div id="eee-semester-syllabus" className="scroll-mt-32 space-y-6">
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

      {/* 6. PROFESSIONAL ELECTIVE VERTICALS */}
      <div id="eee-elective-verticals" className="scroll-mt-32 space-y-8">
        <div className="p-8 rounded-3xl bg-white border border-slate-200 shadow-sm space-y-6">
          <div className="flex items-center gap-2.5 border-b border-slate-100 pb-4">
            <div className="p-2 bg-purple-500/10 text-purple-600 rounded-xl border border-purple-500/20">
              <FileText className="w-5 h-5" />
            </div>
            <div>
              <h2 className="text-xl font-bold font-heading text-slate-900">
                Professional Elective Verticals
              </h2>
              <p className="text-xs text-slate-500 mt-0.5">
                6 Domain Specialization Verticals (5 Courses Each)
              </p>
            </div>
          </div>

          {/* Vertical Tabs */}
          <div className="flex items-center gap-2 overflow-x-auto custom-scrollbar pb-2">
            {electiveVerticals.map((v, idx) => (
              <button
                key={v.title}
                onClick={() => setActiveVertical(idx)}
                className={`px-4 py-2.5 rounded-2xl text-xs font-bold transition-all cursor-pointer whitespace-nowrap shrink-0 ${
                  activeVertical === idx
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
                <span>{electiveVerticals[activeVertical].pdfTitle}</span>
              </h3>
              <span className="text-[11px] font-mono text-slate-500 bg-white px-3 py-1 rounded-full border border-slate-200">
                5 Courses
              </span>
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 gap-3">
              {electiveVerticals[activeVertical].courses.map((course, i) => (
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

        {/* 7. OPEN ELECTIVES */}
        <div className="p-8 rounded-3xl bg-white border border-slate-200 shadow-sm space-y-6">
          <div className="flex items-center gap-2.5 border-b border-slate-100 pb-4">
            <div className="p-2 bg-sky-500/10 text-sky-600 rounded-xl border border-sky-500/20">
              <BookOpen className="w-5 h-5" />
            </div>
            <div>
              <h2 className="text-xl font-bold font-heading text-slate-900">
                Open Electives
              </h2>
              <p className="text-xs text-slate-500 mt-0.5">
                Interdisciplinary Courses Offered to Other Engineering Departments
              </p>
            </div>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 gap-3">
            {openElectives.map((course, i) => (
              <div
                key={i}
                className="p-3.5 rounded-xl bg-slate-50 border border-slate-200 flex items-center gap-2.5 shadow-xs hover:border-sky-300 transition-colors"
              >
                <CheckCircle2 className="w-4 h-4 text-sky-600 shrink-0" />
                <span className="text-xs font-semibold text-slate-800 leading-snug">
                  {course}
                </span>
              </div>
            ))}
          </div>
        </div>
      </div>

      {/* 8. DOWNLOAD FULL SYLLABUS CTA */}
      <div id="eee-download-syllabus" className="scroll-mt-32">
        <div className="p-8 sm:p-10 rounded-3xl bg-slate-900 text-white border border-slate-800 shadow-2xl text-center space-y-6 relative overflow-hidden">
          <div className="max-w-2xl mx-auto space-y-3">
            <div className="inline-flex items-center gap-2 px-3.5 py-1 rounded-full bg-amber-500/10 border border-amber-500/30 text-amber-300 text-xs font-mono font-bold">
              <FileText className="w-3.5 h-3.5 text-amber-400" /> Official Syllabus Document
            </div>

            <h2 className="text-2xl sm:text-3xl font-extrabold font-heading text-white">
              Download Complete B.E. EEE Curriculum &amp; Syllabi
            </h2>

            <p className="text-slate-300 text-xs sm:text-sm font-light leading-relaxed">
              Access the complete Autonomous Regulations 2023 (R2023) syllabus PDF for B.E. Electrical and Electronics Engineering.
            </p>
          </div>

          <div className="flex flex-col items-center justify-center space-y-2 pt-2">
            <a
              href="/documents/EEE.pdf"
              target="_blank"
              rel="noopener noreferrer"
              className="bg-sky-500 hover:bg-sky-400 text-slate-950 font-heading font-black text-sm px-8 py-4 rounded-2xl shadow-xl flex items-center gap-3 transition-all transform hover:scale-[1.02] cursor-pointer"
            >
              <Download className="w-5 h-5 text-slate-950" />
              <span>Download Full Syllabus PDF (R2023)</span>
              <ExternalLink className="w-4 h-4 text-slate-950/70" />
            </a>

            <p className="text-[11px] font-mono text-slate-400 max-w-xl">
              Curriculum &amp; Syllabi, Regulations 2023 (R2023), Semesters I–VIII — B.E. Electrical and Electronics Engineering.
            </p>
          </div>
        </div>
      </div>
    </div>
  );
}
