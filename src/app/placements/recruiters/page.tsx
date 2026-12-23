"use client";

import { useState } from "react";
import SmoothScroll from "@/components/layout/SmoothScroll";
import Navbar from "@/components/layout/Navbar";
import Footer from "@/components/layout/Footer";
import AiAdmissionAssistant from "@/components/ai/AiAdmissionAssistant";
import { Building2, Filter, Sparkles, CheckCircle2 } from "lucide-react";

export default function RecruitersPage() {
  const [activeFilter, setActiveFilter] = useState<string>("All");

  // Section 1: IT & Software Enterprises (19 Firms)
  const itRecruiters = [
    { name: "Wipro", desc: "Global IT & Consulting Major", logo: "WIPRO" },
    { name: "TCS", desc: "Global IT Services Leader", logo: "TCS" },
    { name: "Capgemini", desc: "Digital Transformation & Technology", logo: "CAPGEMINI" },
    { name: "Cognizant", desc: "Enterprise IT & Cloud Solutions", logo: "CTS" },
    { name: "Zoho Corporation", desc: "Enterprise SaaS & Cloud Products", logo: "ZOHO" },
    { name: "HCL Technologies", desc: "Global Technology & R&D", logo: "HCL" },
    { name: "Zuci Systems", desc: "Digital Engineering & AI Solutions", logo: "ZUCI" },
    { name: "Tech Mahindra", desc: "IT Services & Telecom Engineering", logo: "TECHM" },
    { name: "Datalogics", desc: "Software Development & Systems Integration", logo: "DATALOGICS" },
    { name: "exnovations", desc: "Digital Innovation & Web Product Labs", logo: "EXNOV" },
    { name: "iWave", desc: "Embedding Intelligence & Embedded IT", logo: "IWAVE" },
    { name: "JMAN Group", desc: "Commercial Data & Tech Consultancy", logo: "JMAN" },
    { name: "CPLR", desc: "Centre for Professional Learning & Research", logo: "CPLR" },
    { name: "Pi-Bi Technologies", desc: "Business Intelligence & Cloud Solutions", logo: "PI-BI" },
    { name: "Oneyes Technologies", desc: "Software Solutions & Mobile Product Labs", logo: "ONEYES" },
    { name: "Aggregate Intelligence", desc: "Big Data & AI Analytics Platform", logo: "AGGI" },
    { name: "Altiostar", desc: "5G & Telecom Software Engineering", logo: "ALTIO" },
    { name: "Kems", desc: "Network & IT Infrastructure Solutions", logo: "KEMS" },
    { name: "Maventic", desc: "SAP & Cloud Solutions Enterprise", logo: "MAVENTIC" },
  ];

  // Section 2: Core Engineering & Manufacturing (9 Firms)
  const coreRecruiters = [
    { name: "Bosch", desc: "Automotive & Industrial Technology", logo: "BOSCH" },
    { name: "Bharat Fritz Werner (BFW)", desc: "Advanced CNC Machine Tools & Manufacturing", logo: "BFW" },
    { name: "Steel Strips Group", desc: "Automotive Steel Wheels & Components", logo: "SSG" },
    { name: "Autotech", desc: "Precision Automotive Engineering", logo: "AUTOTECH" },
    { name: "Besten", desc: "Industrial Equipment & Tooling", logo: "BESTEN" },
    { name: "Bhavani", desc: "Heavy Machine Components & Casting", logo: "BHAVANI" },
    { name: "Avalon Technologies", desc: "Electronics Manufacturing Services (EMS)", logo: "AVALON" },
    { name: "ATS", desc: "Automated Testing & System Assemblies", logo: "ATS" },
    { name: "Sankar Sealing Systems", desc: "Automotive Gaskets & Engine Seals", logo: "SANKAR" },
  ];

  // Section 3: Education & EdTech (3 Firms)
  const edtechRecruiters = [
    { name: "BYJU'S", desc: "Global Learning App & EdTech Solutions", logo: "BYJU'S" },
    { name: "BrainChild Technologies", desc: "Educational Robotics & STEM Learning Labs", logo: "BRAINCHILD" },
    { name: "Evorha", desc: "Skill Development & Corporate Training", logo: "EVORHA" },
  ];

  // Section 4: Healthcare & Life Sciences (1 Firm)
  const healthcareRecruiters = [
    { name: "Omega Healthcare", desc: "Healthcare RCM & Revenue Analytics", logo: "OMEGA" },
  ];

  // Section 5: Construction, Infrastructure & Diversified Groups (4 Firms)
  const infraRecruiters = [
    { name: "MH Construction", desc: "Civil Infrastructure & Structural Design", logo: "MHC" },
    { name: "Rafiq Group", desc: "Commercial Real Estate & Structural Engineering", logo: "RAFIQ" },
    { name: "VPG", desc: "Precision Sensors & Industrial Systems", logo: "VPG" },
    { name: "CORAL", desc: "Business Technology & Enterprise Operations", logo: "CORAL" },
  ];

  const filters = [
    { label: "All", id: "All" },
    { label: "IT & Software", id: "IT" },
    { label: "Core Engineering", id: "Core" },
    { label: "Education & EdTech", id: "EdTech" },
    { label: "Healthcare", id: "Healthcare" },
    { label: "Infrastructure", id: "Infra" },
  ];

  return (
    <SmoothScroll>
      <div className="min-h-screen bg-slate-50 text-slate-900 font-sans">
        <Navbar />

        {/* Hero Banner */}
        <div className="bg-slate-900 pt-16 pb-20 border-b border-slate-800 text-white">
          <div className="max-w-7xl mx-auto px-4 md:px-6 text-center space-y-3">
            <div className="inline-flex items-center gap-2 px-3.5 py-1 rounded-full bg-sky-500/10 border border-sky-500/30 text-sky-400 text-xs font-mono font-bold uppercase">
              <Building2 className="w-3.5 h-3.5" /> Corporate Alliances
            </div>
            <h1 className="text-3xl md:text-5xl font-extrabold font-heading text-white uppercase tracking-tight">
              Our <span className="text-sky-400">Recruiting Partners</span>
            </h1>
            <p className="text-slate-300 text-xs md:text-sm max-w-2xl mx-auto font-light leading-relaxed">
              Over 65+ top Tier-1 MNCs, core engineering enterprises, healthcare majors, and technology unicorns recruit talent annually from AEC.
            </p>
          </div>
        </div>

        {/* Sticky Filter Bar */}
        <div className="sticky top-20 z-30 bg-slate-900/98 backdrop-blur-md border-b border-slate-800 py-3.5 px-4 md:px-6">
          <div className="max-w-7xl mx-auto flex items-center justify-between gap-4 overflow-x-auto custom-scrollbar">
            <div className="flex items-center gap-2 text-xs font-bold text-slate-300 font-heading shrink-0">
              <Filter className="w-4 h-4 text-sky-400" /> Sector Filter:
            </div>
            <div className="flex items-center gap-2 shrink-0">
              {filters.map((f) => (
                <button
                  key={f.id}
                  onClick={() => {
                    setActiveFilter(f.id);
                    if (f.id !== "All") {
                      const el = document.getElementById(`sector-${f.id}`);
                      if (el) el.scrollIntoView({ behavior: "smooth" });
                    }
                  }}
                  className={`px-4 py-1.5 rounded-full text-xs font-bold transition-all cursor-pointer whitespace-nowrap ${
                    activeFilter === f.id
                      ? "bg-sky-500 text-slate-950 shadow-md font-extrabold"
                      : "bg-slate-800/80 text-slate-300 hover:text-white hover:bg-slate-800"
                  }`}
                >
                  {f.label}
                </button>
              ))}
            </div>
          </div>
        </div>

        {/* Recruiter Logos & Cards Grid */}
        <section className="py-16 max-w-7xl mx-auto px-4 md:px-6 space-y-16">
          {/* SECTION 1: IT & SOFTWARE ENTERPRISES */}
          {(activeFilter === "All" || activeFilter === "IT") && (
            <div id="sector-IT" className="scroll-mt-36 p-8 rounded-3xl bg-white border border-slate-200 shadow-sm space-y-6">
              <div className="flex items-center justify-between border-b border-slate-100 pb-4">
                <div>
                  <h2 className="text-xl font-bold font-heading text-slate-900">
                    IT &amp; Software Enterprises
                  </h2>
                  <p className="text-xs text-slate-500 mt-0.5">
                    Global technology leaders &amp; cloud product firms
                  </p>
                </div>
                <span className="text-xs font-mono font-bold text-sky-600 bg-sky-50 px-3.5 py-1 rounded-full border border-sky-200 shrink-0">
                  {itRecruiters.length} Firms
                </span>
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-4 gap-5">
                {itRecruiters.map((r, i) => (
                  <div
                    key={i}
                    className="p-5 rounded-2xl bg-slate-900 text-white border border-slate-800 flex flex-col items-center justify-center text-center space-y-3 hover:border-sky-400/50 hover:shadow-xl hover:shadow-sky-500/10 hover:-translate-y-1 transition-all duration-200 group"
                  >
                    <div className="w-14 h-14 rounded-2xl bg-slate-950 border border-slate-800 text-sky-400 font-black font-heading text-xs flex items-center justify-center group-hover:scale-105 group-hover:border-sky-500/40 transition-transform shadow-inner px-1">
                      {r.logo}
                    </div>
                    <div>
                      <h3 className="text-sm font-bold text-white font-heading leading-snug">
                        {r.name}
                      </h3>
                      <p className="text-[11px] text-slate-400 mt-1 font-light leading-tight">
                        {r.desc}
                      </p>
                    </div>
                  </div>
                ))}
              </div>
            </div>
          )}

          {/* SECTION 2: CORE ENGINEERING & MANUFACTURING */}
          {(activeFilter === "All" || activeFilter === "Core") && (
            <div id="sector-Core" className="scroll-mt-36 p-8 rounded-3xl bg-white border border-slate-200 shadow-sm space-y-6">
              <div className="flex items-center justify-between border-b border-slate-100 pb-4">
                <div>
                  <h2 className="text-xl font-bold font-heading text-slate-900">
                    Core Engineering &amp; Manufacturing
                  </h2>
                  <p className="text-xs text-slate-500 mt-0.5">
                    Precision engineering, automotive &amp; industrial leaders
                  </p>
                </div>
                <span className="text-xs font-mono font-bold text-amber-600 bg-amber-50 px-3.5 py-1 rounded-full border border-amber-200 shrink-0">
                  {coreRecruiters.length} Firms
                </span>
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-4 gap-5">
                {coreRecruiters.map((r, i) => (
                  <div
                    key={i}
                    className="p-5 rounded-2xl bg-slate-900 text-white border border-slate-800 flex flex-col items-center justify-center text-center space-y-3 hover:border-amber-400/50 hover:shadow-xl hover:shadow-amber-500/10 hover:-translate-y-1 transition-all duration-200 group"
                  >
                    <div className="w-14 h-14 rounded-2xl bg-slate-950 border border-slate-800 text-amber-400 font-black font-heading text-xs flex items-center justify-center group-hover:scale-105 group-hover:border-amber-500/40 transition-transform shadow-inner px-1">
                      {r.logo}
                    </div>
                    <div>
                      <h3 className="text-sm font-bold text-white font-heading leading-snug">
                        {r.name}
                      </h3>
                      <p className="text-[11px] text-slate-400 mt-1 font-light leading-tight">
                        {r.desc}
                      </p>
                    </div>
                  </div>
                ))}
              </div>
            </div>
          )}

          {/* SECTION 3: EDUCATION & EDTECH */}
          {(activeFilter === "All" || activeFilter === "EdTech") && (
            <div id="sector-EdTech" className="scroll-mt-36 p-8 rounded-3xl bg-white border border-slate-200 shadow-sm space-y-6">
              <div className="flex items-center justify-between border-b border-slate-100 pb-4">
                <div>
                  <h2 className="text-xl font-bold font-heading text-slate-900">
                    Education &amp; EdTech
                  </h2>
                  <p className="text-xs text-slate-500 mt-0.5">
                    Learning platforms &amp; knowledge enterprises
                  </p>
                </div>
                <span className="text-xs font-mono font-bold text-emerald-600 bg-emerald-50 px-3.5 py-1 rounded-full border border-emerald-200 shrink-0">
                  {edtechRecruiters.length} Firms
                </span>
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-4 gap-5">
                {edtechRecruiters.map((r, i) => (
                  <div
                    key={i}
                    className="p-5 rounded-2xl bg-slate-900 text-white border border-slate-800 flex flex-col items-center justify-center text-center space-y-3 hover:border-emerald-400/50 hover:shadow-xl hover:shadow-emerald-500/10 hover:-translate-y-1 transition-all duration-200 group"
                  >
                    <div className="w-14 h-14 rounded-2xl bg-slate-950 border border-slate-800 text-emerald-400 font-black font-heading text-xs flex items-center justify-center group-hover:scale-105 group-hover:border-emerald-500/40 transition-transform shadow-inner px-1">
                      {r.logo}
                    </div>
                    <div>
                      <h3 className="text-sm font-bold text-white font-heading leading-snug">
                        {r.name}
                      </h3>
                      <p className="text-[11px] text-slate-400 mt-1 font-light leading-tight">
                        {r.desc}
                      </p>
                    </div>
                  </div>
                ))}
              </div>
            </div>
          )}

          {/* SECTION 4: HEALTHCARE & LIFE SCIENCES */}
          {(activeFilter === "All" || activeFilter === "Healthcare") && (
            <div id="sector-Healthcare" className="scroll-mt-36 p-8 rounded-3xl bg-white border border-slate-200 shadow-sm space-y-6">
              <div className="flex items-center justify-between border-b border-slate-100 pb-4">
                <div>
                  <h2 className="text-xl font-bold font-heading text-slate-900">
                    Healthcare &amp; Life Sciences
                  </h2>
                  <p className="text-xs text-slate-500 mt-0.5">
                    Medical revenue management &amp; healthcare tech
                  </p>
                </div>
                <span className="text-xs font-mono font-bold text-rose-600 bg-rose-50 px-3.5 py-1 rounded-full border border-rose-200 shrink-0">
                  {healthcareRecruiters.length} Firm
                </span>
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-4 gap-5">
                {healthcareRecruiters.map((r, i) => (
                  <div
                    key={i}
                    className="p-5 rounded-2xl bg-slate-900 text-white border border-slate-800 flex flex-col items-center justify-center text-center space-y-3 hover:border-rose-400/50 hover:shadow-xl hover:shadow-rose-500/10 hover:-translate-y-1 transition-all duration-200 group"
                  >
                    <div className="w-14 h-14 rounded-2xl bg-slate-950 border border-slate-800 text-rose-400 font-black font-heading text-xs flex items-center justify-center group-hover:scale-105 group-hover:border-rose-500/40 transition-transform shadow-inner px-1">
                      {r.logo}
                    </div>
                    <div>
                      <h3 className="text-sm font-bold text-white font-heading leading-snug">
                        {r.name}
                      </h3>
                      <p className="text-[11px] text-slate-400 mt-1 font-light leading-tight">
                        {r.desc}
                      </p>
                    </div>
                  </div>
                ))}
              </div>
            </div>
          )}

          {/* SECTION 5: CONSTRUCTION, INFRASTRUCTURE & DIVERSIFIED GROUPS */}
          {(activeFilter === "All" || activeFilter === "Infra") && (
            <div id="sector-Infra" className="scroll-mt-36 p-8 rounded-3xl bg-white border border-slate-200 shadow-sm space-y-6">
              <div className="flex items-center justify-between border-b border-slate-100 pb-4">
                <div>
                  <h2 className="text-xl font-bold font-heading text-slate-900">
                    Construction, Infrastructure &amp; Diversified Groups
                  </h2>
                  <p className="text-xs text-slate-500 mt-0.5">
                    Structural engineering, real estate &amp; industrial conglomerates
                  </p>
                </div>
                <span className="text-xs font-mono font-bold text-purple-600 bg-purple-50 px-3.5 py-1 rounded-full border border-purple-200 shrink-0">
                  {infraRecruiters.length} Firms
                </span>
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-4 gap-5">
                {infraRecruiters.map((r, i) => (
                  <div
                    key={i}
                    className="p-5 rounded-2xl bg-slate-900 text-white border border-slate-800 flex flex-col items-center justify-center text-center space-y-3 hover:border-purple-400/50 hover:shadow-xl hover:shadow-purple-500/10 hover:-translate-y-1 transition-all duration-200 group"
                  >
                    <div className="w-14 h-14 rounded-2xl bg-slate-950 border border-slate-800 text-purple-400 font-black font-heading text-xs flex items-center justify-center group-hover:scale-105 group-hover:border-purple-500/40 transition-transform shadow-inner px-1">
                      {r.logo}
                    </div>
                    <div>
                      <h3 className="text-sm font-bold text-white font-heading leading-snug">
                        {r.name}
                      </h3>
                      <p className="text-[11px] text-slate-400 mt-1 font-light leading-tight">
                        {r.desc}
                      </p>
                    </div>
                  </div>
                ))}
              </div>
            </div>
          )}
        </section>

        <Footer />
        <AiAdmissionAssistant />
      </div>
    </SmoothScroll>
  );
}
