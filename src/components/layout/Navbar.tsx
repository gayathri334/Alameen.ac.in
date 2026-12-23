"use client";

import { useState, useEffect } from "react";
import Link from "next/link";
import { motion, AnimatePresence } from "framer-motion";
import Image from "next/image";
import {
  ChevronDown,
  ChevronRight,
  Menu,
  X,
  Phone,
  Award,
  Sparkles,
  CreditCard,
  FileText,
  GraduationCap,
  Download,
  Building2,
  Users,
  BarChart3,
  Camera,
  Info,
  Eye,
  MessageSquare,
  UserCheck,
  ShieldCheck,
  Scale,
  FileSpreadsheet,
  BookOpen,
  Network,
  MapPin,
} from "lucide-react";
import { usePathname } from "next/navigation";
import { DEPARTMENTS, COLLEGE_INFO } from "@/data/collegeData";
import SmartSearch from "@/components/search/SmartSearch";
import { QuickLinksBarContent, INITIAL_QUICK_LINKS_BAR } from "@/lib/contentStore";

export default function Navbar() {
  const pathname = usePathname();
  const [scrolled, setScrolled] = useState(false);
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const [activeDropdown, setActiveDropdown] = useState<string | null>(null);
  const [activeFlyout, setActiveFlyout] = useState<"UG" | "PG" | null>("UG");
  const [mobileAboutOpen, setMobileAboutOpen] = useState(false);
  const [mobileUgOpen, setMobileUgOpen] = useState(false);
  const [mobilePgOpen, setMobilePgOpen] = useState(false);
  const [activeSecondaryDropdown, setActiveSecondaryDropdown] = useState<string | null>(null);
  const [quickLinks, setQuickLinks] = useState<QuickLinksBarContent>(INITIAL_QUICK_LINKS_BAR);

  const isNptel2526Active = pathname === "/nptel-2" || pathname?.includes("nptel-25") || pathname === "/gallery/nptel-2025-26";
  const isNptel2425Active = pathname === "/nptel-24-25" || pathname?.includes("nptel-24") || pathname === "/gallery/nptel-2024-25";
  const isNptelActive = isNptel2526Active || isNptel2425Active || pathname?.includes("nptel") || false;



  useEffect(() => {
    const handleScroll = () => {
      setScrolled(window.scrollY > 20);
    };
    window.addEventListener("scroll", handleScroll);
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  useEffect(() => {
    fetch("/api/admin/content")
      .then((res) => res.json())
      .then((data) => {
        if (data.quickLinksBar) {
          setQuickLinks(data.quickLinksBar);
        }
      })
      .catch(() => {});
  }, []);

  return (
    <>
      {/* Top Banner Ticker (Fixed Brand Dark Navy Style) */}
      <div className="bg-slate-900 border-b border-slate-800/60 text-slate-200 text-xs py-2 px-4 md:px-6 hidden md:block transition-colors duration-200 overflow-x-auto custom-scrollbar">
        <div className="max-w-[88rem] mx-auto flex justify-between items-center gap-6 xl:gap-10 min-w-max">
          {/* Left Info Group */}
          <div className="flex items-center gap-3 xl:gap-4 text-[11px] lg:text-xs shrink-0">
            {/* NAAC "A" Grade Emblem Badge in Top Banner */}
            <span
              className="inline-flex items-center gap-1.5 text-amber-400 font-bold shrink-0 cursor-pointer"
              title="Accredited by NAAC with 'A' Grade"
            >
              <img
                src="/images/naac-emblem.png"
                alt="NAAC 'A' Grade Seal Emblem"
                className="w-5 h-5 object-contain rounded-full bg-white/95 p-0.5 shadow-2xs shrink-0"
              />
              <span>NAAC 'A' Grade</span>
            </span>

            <span className="text-slate-700 font-mono">•</span>

            <span className="inline-flex items-center gap-1.5 text-amber-400 font-semibold shrink-0">
              <Award className="w-3.5 h-3.5 text-amber-400" /> Autonomous Institution
            </span>

            <span className="text-slate-700 font-mono">•</span>

            <span className="text-slate-300 shrink-0">Anna University Affiliated &amp; AICTE Approved</span>

            <span className="text-slate-700 font-mono">•</span>

            {/* Self-Contained TNEA Code Badge */}
            <span className="bg-sky-950/90 text-sky-400 px-3 py-1 rounded-md font-mono font-semibold border border-sky-800/60 text-[11px] shrink-0 whitespace-nowrap inline-block shadow-2xs">
              TNEA Code: {COLLEGE_INFO.counselingCode}
            </span>
          </div>

          {/* Right Info Group */}
          <div className="flex items-center gap-4 xl:gap-5 text-[11px] lg:text-xs text-slate-300 shrink-0">
            <a href={`tel:${COLLEGE_INFO.phone}`} className="hover:text-sky-400 flex items-center gap-1.5 transition-colors whitespace-nowrap">
              <Phone className="w-3 h-3 text-sky-400 shrink-0" /> {COLLEGE_INFO.phone}
            </a>
            <span className="text-slate-700 font-mono">•</span>
            <Link href="/coe" className="hover:text-amber-400 transition-colors whitespace-nowrap">
              COE Examination Portal
            </Link>
            <span className="text-slate-700 font-mono">•</span>
            <Link href="/admissions" className="text-amber-400 hover:text-amber-300 font-semibold transition-colors flex items-center gap-1 whitespace-nowrap">
              Online Admission 2026-27 <span className="text-xs">→</span>
            </Link>
          </div>
        </div>
      </div>

      {/* Main Unified Navigation Bar (Single Dark Navy Header) */}
      <motion.header
        initial={{ opacity: 0, y: -10 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.4, ease: "easeOut" }}
        className={`sticky top-0 z-40 transition-all duration-200 ${
          scrolled
            ? "bg-slate-950/98 py-3 shadow-xl border-b border-slate-800/80 backdrop-blur-md"
            : "bg-slate-900/95 py-4 md:py-4.5 border-b border-slate-800/60 backdrop-blur-sm"
        }`}
      >
        <div className="max-w-[88rem] mx-auto px-4 md:px-6 flex items-center justify-between gap-4 xl:gap-6">
          {/* COLUMN 1 (Left): Dominant Brand Logo Crest & AEC Monogram Logotype */}
          <Link
            href="/"
            className="flex items-center gap-3 sm:gap-3.5 shrink-0 group justify-self-start"
            aria-label="Al-Ameen Engineering College (AEC), Erode (Autonomous)"
          >
            <Image
              src="/images/logo-seal.png"
              alt="Al-Ameen Engineering College Crest Logo"
              width={72}
              height={72}
              className="w-11 h-11 sm:w-13 sm:h-13 md:w-14 md:h-14 lg:w-15 lg:h-15 object-contain shrink-0 group-hover:scale-105 transition-transform duration-300 drop-shadow-lg"
              priority
            />
            <span className="font-algerian text-3xl sm:text-4xl md:text-4xl lg:text-[2.6rem] font-black tracking-[0.14em] leading-none uppercase shrink-0 drop-shadow-md select-none">
              <span className="text-white">A</span>
              <span className="text-sky-400">E</span>
              <span className="text-white">C</span>
            </span>
          </Link>

          {/* COLUMN 2 (Center): UNIFIED Single-Row Navigation Menu (Primary Links + Vertical Divider + Secondary Resources) */}
          <nav className="hidden lg:flex items-center gap-3 xl:gap-4 text-xs xl:text-sm font-medium text-slate-200 justify-self-center px-1">
            {/* PRIMARY NAV LINKS */}
            <Link href="/" className="hover:text-sky-400 transition-colors py-1.5 whitespace-nowrap">
              Home
            </Link>

            {/* About Dropdown (Card-Style 3-Column Minimal Corporate Megamenu) */}
            <div
              className="relative"
              onMouseEnter={() => setActiveDropdown("about")}
              onMouseLeave={() => setActiveDropdown(null)}
            >
              <button
                className="flex items-center gap-1 hover:text-sky-400 transition-colors py-1.5 whitespace-nowrap cursor-pointer"
                aria-haspopup="true"
                aria-expanded={activeDropdown === "about"}
              >
                About Us <ChevronDown className="w-3.5 h-3.5 text-slate-400 group-hover:rotate-180 transition-transform duration-200" />
              </button>

              <AnimatePresence>
                {activeDropdown === "about" && (
                  <motion.div
                    initial={{ opacity: 0, y: -8, scale: 0.98 }}
                    animate={{ opacity: 1, y: 0, scale: 1 }}
                    exit={{ opacity: 0, y: -8, scale: 0.98 }}
                    transition={{ duration: 0.18, ease: "easeOut" }}
                    className="absolute top-full left-0 w-[42rem] bg-slate-900 rounded-2xl shadow-2xl border border-sky-500/20 p-5 z-[100] mt-1 grid grid-cols-3 gap-5"
                  >
                    {/* SECTION 1: OVERVIEW */}
                    <div className="space-y-2">
                      <div className="pb-1.5 border-b border-slate-800 flex items-center gap-1.5">
                        <span className="text-[11px] font-mono font-bold uppercase tracking-wider text-sky-400">
                          Overview
                        </span>
                      </div>
                      <div className="space-y-1">
                        <Link
                          href="/about"
                          onClick={() => setActiveDropdown(null)}
                          className="flex items-center gap-2.5 p-2 rounded-xl hover:bg-sky-950/60 text-xs font-medium text-slate-200 hover:text-white transition-all duration-200 group"
                        >
                          <Info className="w-4 h-4 text-sky-400 shrink-0" />
                          <span>About Us</span>
                        </Link>
                        <Link
                          href="/about/vision-mission"
                          onClick={() => setActiveDropdown(null)}
                          className="flex items-center gap-2.5 p-2 rounded-xl hover:bg-sky-950/60 text-xs font-medium text-slate-200 hover:text-white transition-all duration-200 group"
                        >
                          <Eye className="w-4 h-4 text-amber-400 shrink-0" />
                          <span>Vision &amp; Mission</span>
                        </Link>
                        <Link
                          href="/about/correspondent-message"
                          onClick={() => setActiveDropdown(null)}
                          className="flex items-center gap-2.5 p-2 rounded-xl hover:bg-sky-950/60 text-xs font-medium text-slate-200 hover:text-white transition-all duration-200 group"
                        >
                          <MessageSquare className="w-4 h-4 text-emerald-400 shrink-0" />
                          <span>Correspondent's Message</span>
                        </Link>
                        <Link
                          href="/about/principal-message"
                          onClick={() => setActiveDropdown(null)}
                          className="flex items-center gap-2.5 p-2 rounded-xl hover:bg-sky-950/60 text-xs font-medium text-slate-200 hover:text-white transition-all duration-200 group"
                        >
                          <UserCheck className="w-4 h-4 text-purple-400 shrink-0" />
                          <span>Principal's Message</span>
                        </Link>
                      </div>
                    </div>

                    {/* SECTION 2: GOVERNANCE */}
                    <div className="space-y-2">
                      <div className="pb-1.5 border-b border-slate-800 flex items-center gap-1.5">
                        <span className="text-[11px] font-mono font-bold uppercase tracking-wider text-amber-400">
                          Governance
                        </span>
                      </div>
                      <div className="space-y-1">
                        <Link
                          href="/about/board-of-trustees"
                          onClick={() => setActiveDropdown(null)}
                          className="flex items-center gap-2.5 p-2 rounded-xl hover:bg-amber-950/40 text-xs font-medium text-slate-200 hover:text-white transition-all duration-200 group"
                        >
                          <ShieldCheck className="w-4 h-4 text-amber-400 shrink-0" />
                          <span>Board of Trustees</span>
                        </Link>
                        <Link
                          href="/about/statutory-bodies"
                          onClick={() => setActiveDropdown(null)}
                          className="flex items-center gap-2.5 p-2 rounded-xl hover:bg-amber-950/40 text-xs font-medium text-slate-200 hover:text-white transition-all duration-200 group"
                        >
                          <Scale className="w-4 h-4 text-sky-400 shrink-0" />
                          <span>Statutory Bodies</span>
                        </Link>
                        <Link
                          href="/non-statutory-bodies"
                          onClick={() => setActiveDropdown(null)}
                          className="flex items-center gap-2.5 p-2 rounded-xl hover:bg-amber-950/40 text-xs font-medium text-slate-200 hover:text-white transition-all duration-200 group"
                        >
                          <Users className="w-4 h-4 text-emerald-400 shrink-0" />
                          <span>Non-Statutory Bodies</span>
                        </Link>
                        <Link
                          href="/audited-statements"
                          onClick={() => setActiveDropdown(null)}
                          className="flex items-center gap-2.5 p-2 rounded-xl hover:bg-amber-950/40 text-xs font-medium text-slate-200 hover:text-white transition-all duration-200 group"
                        >
                          <FileSpreadsheet className="w-4 h-4 text-purple-400 shrink-0" />
                          <span>Audited Statements</span>
                        </Link>
                      </div>
                    </div>

                    {/* SECTION 3: ACADEMICS & REACH */}
                    <div className="space-y-2">
                      <div className="pb-1.5 border-b border-slate-800 flex items-center gap-1.5">
                        <span className="text-[11px] font-mono font-bold uppercase tracking-wider text-emerald-400">
                          Academics &amp; Reach
                        </span>
                      </div>
                      <div className="space-y-1">
                        <Link
                          href="/courses-and-intake"
                          onClick={() => setActiveDropdown(null)}
                          className="flex items-center gap-2.5 p-2 rounded-xl hover:bg-emerald-950/40 text-xs font-medium text-slate-200 hover:text-white transition-all duration-200 group"
                        >
                          <BookOpen className="w-4 h-4 text-emerald-400 shrink-0" />
                          <span>Courses &amp; Intake</span>
                        </Link>
                        <Link
                          href="/collaborations"
                          onClick={() => setActiveDropdown(null)}
                          className="flex items-center gap-2.5 p-2 rounded-xl hover:bg-emerald-950/40 text-xs font-medium text-slate-200 hover:text-white transition-all duration-200 group"
                        >
                          <Network className="w-4 h-4 text-sky-400 shrink-0" />
                          <span>Collaborations</span>
                        </Link>
                        <Link
                          href="/contact"
                          onClick={() => setActiveDropdown(null)}
                          className="flex items-center gap-2.5 p-2 rounded-xl hover:bg-emerald-950/40 text-xs font-medium text-slate-200 hover:text-white transition-all duration-200 group"
                        >
                          <MapPin className="w-4 h-4 text-rose-400 shrink-0" />
                          <span>Location &amp; Campus</span>
                        </Link>
                      </div>
                    </div>
                  </motion.div>
                )}
              </AnimatePresence>
            </div>

            {/* Departments Dropdown (Nested Flyout / Cascading Menu) */}
            <div
              className="relative"
              onMouseEnter={() => {
                setActiveDropdown("depts");
                if (!activeFlyout) setActiveFlyout("UG");
              }}
              onMouseLeave={() => {
                setActiveDropdown(null);
              }}
            >
              <button
                className="flex items-center gap-1 hover:text-sky-400 transition-colors py-1.5 whitespace-nowrap cursor-pointer"
                aria-haspopup="true"
                aria-expanded={activeDropdown === "depts"}
              >
                Departments <ChevronDown className="w-3.5 h-3.5 text-slate-400 group-hover:rotate-180 transition-transform duration-200" />
              </button>

              <AnimatePresence>
                {activeDropdown === "depts" && (
                  <motion.div
                    initial={{ opacity: 0, y: -8, scale: 0.98 }}
                    animate={{ opacity: 1, y: 0, scale: 1 }}
                    exit={{ opacity: 0, y: -8, scale: 0.98 }}
                    transition={{ duration: 0.15, ease: "easeOut" }}
                    className="absolute top-full left-0 z-[100] mt-1 flex items-start"
                  >
                    {/* LEVEL 1 PANEL (UG / PG Selector - ~150px) */}
                    <div className="w-40 bg-slate-900 rounded-2xl shadow-2xl border border-sky-500/20 p-2 space-y-1 shrink-0">
                      {/* UG ROW */}
                      <button
                        onMouseEnter={() => setActiveFlyout("UG")}
                        onClick={() => setActiveFlyout("UG")}
                        className={`w-full h-11 flex items-center justify-between px-3 rounded-xl text-xs font-heading font-bold transition-all duration-150 cursor-pointer ${
                          activeFlyout === "UG"
                            ? "bg-sky-950 text-sky-400 border border-sky-500/30"
                            : "text-slate-200 hover:bg-slate-800 hover:text-white"
                        }`}
                        aria-haspopup="true"
                        aria-expanded={activeFlyout === "UG"}
                      >
                        <span>UG</span>
                        <ChevronRight className={`w-4 h-4 transition-transform duration-150 ${activeFlyout === "UG" ? "text-sky-400 translate-x-0.5" : "text-slate-400"}`} />
                      </button>

                      {/* PG ROW */}
                      <button
                        onMouseEnter={() => setActiveFlyout("PG")}
                        onClick={() => setActiveFlyout("PG")}
                        className={`w-full h-11 flex items-center justify-between px-3 rounded-xl text-xs font-heading font-bold transition-all duration-150 cursor-pointer ${
                          activeFlyout === "PG"
                            ? "bg-sky-950 text-sky-400 border border-sky-500/30"
                            : "text-slate-200 hover:bg-slate-800 hover:text-white"
                        }`}
                        aria-haspopup="true"
                        aria-expanded={activeFlyout === "PG"}
                      >
                        <span>PG</span>
                        <ChevronRight className={`w-4 h-4 transition-transform duration-150 ${activeFlyout === "PG" ? "text-sky-400 translate-x-0.5" : "text-slate-400"}`} />
                      </button>
                    </div>

                    {/* HOVER BRIDGE INVISIBLE PADDING / SAFE ZONE */}
                    <div className="w-1.5 h-full" aria-hidden="true" />

                    {/* LEVEL 2 FLYOUT PANEL (~350px) */}
                    <AnimatePresence mode="wait">
                      {activeFlyout && (
                        <motion.div
                          key={activeFlyout}
                          initial={{ opacity: 0, x: -6 }}
                          animate={{ opacity: 1, x: 0 }}
                          exit={{ opacity: 0, x: -6 }}
                          transition={{ duration: 0.15, ease: "easeOut" }}
                          className="w-[22rem] bg-slate-900 rounded-2xl shadow-2xl border border-sky-500/20 p-3.5 space-y-2"
                        >
                          {/* LEVEL 2 HEADER CONTEXT LABEL */}
                          <div className="pb-2 border-b border-slate-800">
                            <span className="text-[11px] font-mono font-bold uppercase tracking-wider text-sky-400">
                              {activeFlyout === "UG" ? "UG DEPARTMENTS" : "PG DEPARTMENTS"}
                            </span>
                          </div>

                          {/* LEVEL 2 DEPARTMENT LIST ROWS */}
                          <div className="space-y-1">
                            {activeFlyout === "UG" &&
                              DEPARTMENTS.filter(
                                (d) =>
                                  d.slug === "artificial-intelligence-and-data-science" ||
                                  d.slug === "computer-science-engineering" ||
                                  d.slug === "information-technology" ||
                                  d.slug === "electronics-communication-engineering" ||
                                  d.slug === "electrical-electronics-engineering" ||
                                  d.slug === "mechanical-engineering" ||
                                  d.slug === "civil-engineering-2"
                              ).map((d) => (
                                <Link
                                  key={d.id}
                                  href={`/departments/${d.slug}`}
                                  onClick={() => setActiveDropdown(null)}
                                  className="flex items-center justify-between p-2.5 rounded-xl hover:bg-slate-800 hover:bg-gradient-to-r hover:from-slate-800 hover:to-slate-800/80 text-xs text-slate-200 hover:text-white transition-all duration-200 group"
                                >
                                  <span className="font-medium font-heading truncate pr-2">{d.name}</span>
                                  <span className="text-[10px] bg-slate-800 group-hover:bg-sky-950 text-sky-400 group-hover:text-sky-300 px-2 py-0.5 rounded font-mono border border-slate-700/80 group-hover:border-sky-500/40 shrink-0 transition-colors">
                                    {d.code}
                                  </span>
                                </Link>
                              ))}

                            {activeFlyout === "PG" &&
                              DEPARTMENTS.filter(
                                (d) =>
                                  d.slug === "master-of-business-administration" ||
                                  d.slug === "industrial-safety-and-engiineering" ||
                                  d.slug === "computer-science-engineering-pg"
                              ).map((d) => (
                                <Link
                                  key={d.id}
                                  href={`/departments/${d.slug}`}
                                  onClick={() => setActiveDropdown(null)}
                                  className="flex items-center justify-between p-2.5 rounded-xl hover:bg-slate-800 hover:bg-gradient-to-r hover:from-slate-800 hover:to-slate-800/80 text-xs text-slate-200 hover:text-white transition-all duration-200 group"
                                >
                                  <span className="font-medium font-heading truncate pr-2">{d.name}</span>
                                  <span className="text-[10px] bg-slate-800 group-hover:bg-amber-950 text-amber-400 group-hover:text-amber-300 px-2 py-0.5 rounded font-mono border border-slate-700/80 group-hover:border-amber-500/40 shrink-0 transition-colors">
                                    {d.code}
                                  </span>
                                </Link>
                              ))}
                          </div>
                        </motion.div>
                      )}
                    </AnimatePresence>
                  </motion.div>
                )}
              </AnimatePresence>
            </div>

            {/* Admissions Dropdown */}
            <div
              className="relative"
              onMouseEnter={() => setActiveDropdown("admissions")}
              onMouseLeave={() => setActiveDropdown(null)}
            >
              <button className="flex items-center gap-1 hover:text-sky-400 transition-colors py-1.5 whitespace-nowrap cursor-pointer">
                Admissions <ChevronDown className="w-3.5 h-3.5 text-slate-400 group-hover:rotate-180 transition-transform duration-200" />
              </button>

              <AnimatePresence>
                {activeDropdown === "admissions" && (
                  <motion.div
                    initial={{ opacity: 0, y: -8, scale: 0.98 }}
                    animate={{ opacity: 1, y: 0, scale: 1 }}
                    exit={{ opacity: 0, y: -8, scale: 0.98 }}
                    transition={{ duration: 0.18, ease: "easeOut" }}
                    className="absolute top-full left-0 w-72 bg-slate-900 rounded-2xl shadow-2xl border border-sky-500/20 p-2.5 space-y-1 z-[100] mt-1"
                  >
                    <Link
                      href="/admissions"
                      className="flex items-center gap-2.5 p-2.5 rounded-xl hover:bg-sky-950/60 text-xs font-medium text-slate-200 hover:text-white transition-all duration-200 group"
                    >
                      <GraduationCap className="w-4 h-4 text-sky-400 shrink-0" />
                      <span>Admissions Overview 2026</span>
                    </Link>

                    <Link
                      href="/admissions/admission-norms"
                      className="flex items-center gap-2.5 p-2.5 rounded-xl hover:bg-sky-950/60 text-xs font-medium text-slate-200 hover:text-white transition-all duration-200 group"
                    >
                      <FileText className="w-4 h-4 text-amber-400 shrink-0" />
                      <span>Admission Norms &amp; Criteria</span>
                    </Link>

                    <Link
                      href="/admissions/online-fee-payment"
                      className="flex items-center justify-between p-2.5 rounded-xl hover:bg-sky-950/60 text-xs font-medium text-slate-200 hover:text-white transition-all duration-200 group"
                    >
                      <div className="flex items-center gap-2.5">
                        <CreditCard className="w-4 h-4 text-sky-400 shrink-0" />
                        <span>Online Fee Payment</span>
                      </div>
                      <span className="text-[9px] bg-sky-500/20 text-sky-300 font-mono px-1.5 py-0.5 rounded-md font-bold border border-sky-400/30 shrink-0 ml-2">
                        NEW
                      </span>
                    </Link>

                    <Link
                      href="/admissions/scholarships"
                      className="flex items-center gap-2.5 p-2.5 rounded-xl hover:bg-sky-950/60 text-xs font-medium text-slate-200 hover:text-white transition-all duration-200 group"
                    >
                      <Award className="w-4 h-4 text-emerald-400 shrink-0" />
                      <span>Scholarships &amp; Aid</span>
                    </Link>

                    <Link
                      href="/admissions/e-brochure"
                      className="flex items-center gap-2.5 p-2.5 rounded-xl hover:bg-sky-950/60 text-xs font-medium text-slate-200 hover:text-white transition-all duration-200 group"
                    >
                      <Download className="w-4 h-4 text-purple-400 shrink-0" />
                      <span>Download e-Brochure</span>
                    </Link>
                  </motion.div>
                )}
              </AnimatePresence>
            </div>

            {/* Placements Dropdown */}
            <div
              className="relative"
              onMouseEnter={() => setActiveDropdown("placements")}
              onMouseLeave={() => setActiveDropdown(null)}
            >
              <button className="flex items-center gap-1 hover:text-sky-400 transition-colors py-1.5 whitespace-nowrap cursor-pointer">
                Placements <ChevronDown className="w-3.5 h-3.5 text-slate-400 group-hover:rotate-180 transition-transform duration-200" />
              </button>

              <AnimatePresence>
                {activeDropdown === "placements" && (
                  <motion.div
                    initial={{ opacity: 0, y: -8, scale: 0.98 }}
                    animate={{ opacity: 1, y: 0, scale: 1 }}
                    exit={{ opacity: 0, y: -8, scale: 0.98 }}
                    transition={{ duration: 0.18, ease: "easeOut" }}
                    className="absolute top-full left-0 w-64 bg-slate-900 rounded-2xl shadow-2xl border border-sky-500/20 p-2.5 space-y-1 z-[100] mt-1"
                  >
                    <Link
                      href="/placements/recruiters"
                      className="flex items-center gap-2.5 p-2.5 rounded-xl hover:bg-sky-950/60 text-xs font-medium text-slate-200 hover:text-white transition-all duration-200 group"
                    >
                      <Building2 className="w-4 h-4 text-sky-400 shrink-0" />
                      <span>Recruiters</span>
                    </Link>

                    <Link
                      href="/placements/team"
                      className="flex items-center gap-2.5 p-2.5 rounded-xl hover:bg-sky-950/60 text-xs font-medium text-slate-200 hover:text-white transition-all duration-200 group"
                    >
                      <Users className="w-4 h-4 text-sky-400 shrink-0" />
                      <span>Placement Team</span>
                    </Link>

                    <Link
                      href="/placements/statistics"
                      className="flex items-center gap-2.5 p-2.5 rounded-xl hover:bg-sky-950/60 text-xs font-medium text-slate-200 hover:text-white transition-all duration-200 group"
                    >
                      <BarChart3 className="w-4 h-4 text-sky-400 shrink-0" />
                      <span>Placement Statistics</span>
                    </Link>

                    <Link
                      href="/placements/gallery"
                      className="flex items-center gap-2.5 p-2.5 rounded-xl hover:bg-sky-950/60 text-xs font-medium text-slate-200 hover:text-white transition-all duration-200 group"
                    >
                      <Camera className="w-4 h-4 text-sky-400 shrink-0" />
                      <span>Placement Gallery</span>
                    </Link>

                    <Link
                      href="/placements/placed-students"
                      className="flex items-center gap-2.5 p-2.5 rounded-xl hover:bg-sky-950/60 text-xs font-medium text-slate-200 hover:text-white transition-all duration-200 group"
                    >
                      <GraduationCap className="w-4 h-4 text-sky-400 shrink-0" />
                      <span>Placed Students</span>
                    </Link>
                  </motion.div>
                )}
              </AnimatePresence>
            </div>

            {/* Facilities Dropdown */}
            <div
              className="relative"
              onMouseEnter={() => setActiveDropdown("facilities")}
              onMouseLeave={() => setActiveDropdown(null)}
            >
              <button className="flex items-center gap-1 hover:text-sky-400 transition-colors py-1.5 whitespace-nowrap cursor-pointer">
                Facilities <ChevronDown className="w-3.5 h-3.5 text-slate-400 group-hover:rotate-180 transition-transform duration-200" />
              </button>

              <AnimatePresence>
                {activeDropdown === "facilities" && (
                  <motion.div
                    initial={{ opacity: 0, y: -8, scale: 0.98 }}
                    animate={{ opacity: 1, y: 0, scale: 1 }}
                    exit={{ opacity: 0, y: -8, scale: 0.98 }}
                    transition={{ duration: 0.18, ease: "easeOut" }}
                    className="absolute top-full left-0 w-60 bg-slate-900 rounded-2xl shadow-2xl border border-sky-500/20 p-2.5 space-y-1 z-[100] mt-1"
                  >
                    <Link
                      href="/facilities/sports"
                      onClick={() => setActiveDropdown(null)}
                      className="flex items-center gap-2.5 p-2.5 rounded-xl hover:bg-sky-950/60 text-xs font-medium text-slate-200 hover:text-white transition-all duration-200 group"
                    >
                      <Trophy className="w-4 h-4 text-rose-400 shrink-0" />
                      <span>Sports</span>
                    </Link>

                    <Link
                      href="/facilities/library"
                      onClick={() => setActiveDropdown(null)}
                      className="flex items-center gap-2.5 p-2.5 rounded-xl hover:bg-sky-950/60 text-xs font-medium text-slate-200 hover:text-white transition-all duration-200 group"
                    >
                      <BookOpen className="w-4 h-4 text-amber-400 shrink-0" />
                      <span>Library</span>
                    </Link>

                    <Link
                      href="/facilities/nss-yrc"
                      onClick={() => setActiveDropdown(null)}
                      className="flex items-center gap-2.5 p-2.5 rounded-xl hover:bg-sky-950/60 text-xs font-medium text-slate-200 hover:text-white transition-all duration-200 group"
                    >
                      <Heart className="w-4 h-4 text-emerald-400 shrink-0" />
                      <span>NSS &amp; YRC</span>
                    </Link>
                  </motion.div>
                )}
              </AnimatePresence>
            </div>

            <Link href="/coe" className="hover:text-sky-400 transition-colors py-1.5 whitespace-nowrap">
              COE Exam Cell
            </Link>

            <Link href="/gallery" className="hover:text-sky-400 transition-colors py-1.5 whitespace-nowrap">
              Gallery
            </Link>

            {/* THIN VERTICAL DIVIDER SEPARATOR (Aria-hidden) */}
            {quickLinks.status !== "hidden" && (
              <div className="h-5 w-[1px] bg-[#C9CBD9]/30 my-auto shrink-0 mx-1" aria-hidden="true" />
            )}

            {/* SECONDARY RESOURCE LINKS (Inline with Muted Gray/White #C9CBD9 & Gold #FFC72C Hover) */}
            {quickLinks.status !== "hidden" && (
              <>
                {/* CONDENSED "Resources ▾" DROPDOWN FOR LG SCREENS (1024px - 1280px) */}
                <div
                  className="relative lg:block xl:hidden"
                  onMouseEnter={() => setActiveSecondaryDropdown("resources_mobile")}
                  onMouseLeave={() => setActiveSecondaryDropdown(null)}
                >
                  <button
                    onClick={() =>
                      setActiveSecondaryDropdown(
                        activeSecondaryDropdown === "resources_mobile" ? null : "resources_mobile"
                      )
                    }
                    className="flex items-center gap-1 text-[13px] font-normal text-[#C9CBD9] hover:text-[#FFC72C] transition-colors py-1.5 whitespace-nowrap cursor-pointer"
                  >
                    <span>Resources</span>
                    <ChevronDown className="w-3.5 h-3.5 text-slate-400" />
                  </button>

                  <AnimatePresence>
                    {activeSecondaryDropdown === "resources_mobile" && (
                      <motion.div
                        initial={{ opacity: 0, y: -8, scale: 0.98 }}
                        animate={{ opacity: 1, y: 0, scale: 1 }}
                        exit={{ opacity: 0, y: -8, scale: 0.98 }}
                        transition={{ duration: 0.18, ease: "easeOut" }}
                        className="absolute top-full left-0 w-60 bg-white rounded-2xl shadow-2xl border border-slate-100 p-2.5 space-y-1.5 z-50 mt-1"
                      >
                        <div className="px-2 py-1 text-[10px] font-mono font-bold text-slate-400 uppercase tracking-wider">
                          Academic Resources
                        </div>

                        <Link
                          href={quickLinks.nptel2526Url || "https://alameen.ac.in/nptel-2/"}
                          aria-label="View NPTEL Certification Gallery 2025-26"
                          className="flex items-center justify-between p-2 rounded-xl hover:bg-slate-50 text-xs font-medium text-slate-800 hover:text-sky-600 transition-colors"
                        >
                          <span>NPTEL 25-26</span>
                          <span className="text-[9px] bg-purple-100 text-[#3B2A6B] font-mono font-bold px-1.5 py-0.5 rounded">
                            NEW
                          </span>
                        </Link>


                        <a
                          href={
                            quickLinks.nptel2425Url ||
                            "https://alameen.ac.in/wp-content/uploads/2026/04/AL-Ameen-Engineering-College20260415-1-3.pdf"
                          }
                          target="_blank"
                          rel="noopener noreferrer"
                          className="flex items-center justify-between p-2 rounded-xl hover:bg-slate-50 text-xs font-medium text-slate-800 hover:text-sky-600 transition-colors"
                        >
                          <span>NPTEL 24-25</span>
                          <FileText className="w-3.5 h-3.5 text-slate-400" />
                        </a>

                        <a
                          href={
                            quickLinks.nirf2526Url ||
                            "https://alameen.ac.in/wp-content/uploads/2026/04/AL-Ameen-Engineering-College20260415-1-3.pdf"
                          }
                          target="_blank"
                          rel="noopener noreferrer"
                          className="flex items-center justify-between p-2 rounded-xl hover:bg-slate-50 text-xs font-medium text-slate-800 hover:text-amber-600 transition-colors"
                        >
                          <span>NIRF Report 2025-26</span>
                          <Download className="w-3.5 h-3.5 text-amber-600" />
                        </a>

                        <Link
                          href={quickLinks.conferenceUrl || "/international-conference-2025/"}
                          className="flex items-center gap-1.5 p-2 rounded-xl bg-amber-50 hover:bg-amber-100 text-xs font-bold text-amber-950 transition-colors"
                        >
                          <Sparkles className="w-3.5 h-3.5 text-amber-600" />
                          <span>{quickLinks.conferenceTitle || "International Conference 2025"}</span>
                        </Link>
                      </motion.div>
                    )}
                  </AnimatePresence>
                </div>

                {/* FULL INLINE SECONDARY LINKS FOR XL SCREENS (1280px+) */}
                <div className="hidden xl:flex items-center gap-3 xl:gap-4 text-[13px] font-normal text-[#C9CBD9]">
                  {/* 1. NPTEL Dropdown */}
                  <div
                    className="relative"
                    onMouseEnter={() => setActiveSecondaryDropdown("nptel")}
                    onMouseLeave={() => setActiveSecondaryDropdown(null)}
                  >
                    <button
                      onClick={() => setActiveSecondaryDropdown(activeSecondaryDropdown === "nptel" ? null : "nptel")}
                      aria-label="NPTEL Certification Gallery"
                      className={`flex items-center gap-1 focus:outline-none focus:ring-2 focus:ring-[#FFC72C] rounded px-1 py-1 transition-colors cursor-pointer ${
                        isNptelActive
                          ? "text-[#FFC72C] font-bold border-b-2 border-[#FFC72C]"
                          : "text-[#C9CBD9] hover:text-[#FFC72C]"
                      }`}
                    >
                      <span>NPTEL</span>
                      <ChevronDown
                        className={`w-3.5 h-3.5 transition-transform duration-200 ${
                          isNptelActive ? "text-[#FFC72C]" : "text-slate-400"
                        } ${activeSecondaryDropdown === "nptel" ? "rotate-180" : ""}`}
                      />
                    </button>

                    <AnimatePresence>
                      {activeSecondaryDropdown === "nptel" && (
                        <motion.div
                          initial={{ opacity: 0, y: -6, scale: 0.98 }}
                          animate={{ opacity: 1, y: 0, scale: 1 }}
                          exit={{ opacity: 0, y: -6, scale: 0.98 }}
                          transition={{ duration: 0.15, ease: "easeOut" }}
                          className="absolute top-full left-0 w-52 bg-white rounded-2xl shadow-2xl border border-slate-100 p-2.5 space-y-1 z-50 mt-1"
                        >
                          <Link
                            href={quickLinks.nptel2526Url || "/nptel-2"}
                            aria-label="View NPTEL Certification Gallery 2025-26"
                            onClick={() => setActiveSecondaryDropdown(null)}
                            className={`flex items-center justify-between p-2.5 rounded-xl text-xs font-semibold transition-colors group ${
                              isNptel2526Active
                                ? "bg-sky-50 text-sky-700 font-bold"
                                : "hover:bg-slate-50 text-slate-800 hover:text-sky-600"
                            }`}
                          >
                            <span>NPTEL 25-26</span>
                            <span className="text-[9px] bg-purple-100 text-[#3B2A6B] px-1.5 py-0.5 rounded font-mono font-bold">
                              2025-26
                            </span>
                          </Link>

                          <Link
                            href={quickLinks.nptel2425Url || "/nptel-24-25"}
                            aria-label="View NPTEL Certification Gallery 2024-25"
                            onClick={() => setActiveSecondaryDropdown(null)}
                            className={`flex items-center justify-between p-2.5 rounded-xl text-xs font-semibold transition-colors group ${
                              isNptel2425Active
                                ? "bg-purple-50 text-purple-700 font-bold"
                                : "hover:bg-slate-50 text-slate-800 hover:text-sky-600"
                            }`}
                          >
                            <span>NPTEL 24-25</span>
                            <FileText className="w-3.5 h-3.5 text-slate-400 group-hover:text-sky-600" />
                          </Link>
                        </motion.div>
                      )}
                    </AnimatePresence>
                  </div>


                  {/* 2. NIRF Direct PDF Link (Flat Link, No Dropdown) */}
                  <a
                    href={
                      quickLinks.nirf2526Url ||
                      "https://alameen.ac.in/wp-content/uploads/2026/04/AL-Ameen-Engineering-College20260415-1-3.pdf"
                    }
                    target="_blank"
                    rel="noopener noreferrer"
                    aria-label="View NIRF Report 2025-26 (PDF)"
                    className="text-[#C9CBD9] hover:text-[#FFC72C] focus:outline-none focus:ring-2 focus:ring-[#FFC72C] rounded px-1 py-1 transition-colors cursor-pointer whitespace-nowrap"
                  >
                    NIRF
                  </a>


                  {/* 3. International Conference 2025 (Flat Link with Gold Highlight) */}
                  <Link
                    href={quickLinks.conferenceUrl || "/international-conference-2025/"}
                    className="flex items-center gap-1.5 text-[#FFC72C] hover:text-amber-200 font-semibold focus:outline-none focus:ring-2 focus:ring-[#FFC72C] rounded px-1.5 py-1 transition-colors whitespace-nowrap"
                  >
                    <Sparkles className="w-3.5 h-3.5 text-[#FFC72C] shrink-0" />
                    <span>{quickLinks.conferenceTitle || "International Conference 2025"}</span>
                  </Link>
                </div>
              </>
            )}
          </nav>

          {/* COLUMN 3 (Right): Search Bar + Always-Visible Apply Button + Mobile Toggle */}
          <div className="flex items-center justify-end gap-3 xl:gap-4 shrink-0 justify-self-end">
            <SmartSearch />

            <Link
              href="/admissions"
              className="btn-shimmer hidden sm:inline-flex items-center gap-2 bg-gradient-to-r from-sky-600 to-blue-600 hover:from-sky-500 hover:to-blue-500 text-white font-semibold text-xs px-4 py-2.5 rounded-xl shadow-lg shadow-sky-600/30 hover:shadow-sky-500/40 hover:scale-[1.03] active:scale-[0.98] transition-all duration-200 shrink-0 whitespace-nowrap"
            >
              <span>Apply 2026</span>
              <Sparkles className="w-3.5 h-3.5 text-amber-300 shrink-0" />
            </Link>

            {/* Mobile Menu Toggle Button */}
            <button
              onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
              className="lg:hidden p-2 text-slate-300 hover:text-white rounded-xl bg-slate-900 border border-slate-800 focus:outline-none focus:ring-1 focus:ring-sky-500/50 transition-colors"
              aria-label="Toggle Navigation Menu"
            >
              {mobileMenuOpen ? <X className="w-5 h-5" /> : <Menu className="w-5 h-5" />}
            </button>
          </div>
        </div>

        {/* Mobile Navigation Drawer (Single Collapsed Menu for All Primary + Secondary Links) */}
        <AnimatePresence>
          {mobileMenuOpen && (
            <motion.div
              initial={{ opacity: 0, height: 0 }}
              animate={{ opacity: 1, height: "auto" }}
              exit={{ opacity: 0, height: 0 }}
              transition={{ duration: 0.22, ease: "easeOut" }}
              className="lg:hidden bg-slate-950/98 border-b border-slate-800/80 px-5 py-5 space-y-3.5 overflow-hidden"
            >
              {/* Mobile NAAC Accreditation Pill */}
              <div
                className="flex items-center gap-2.5 px-3 py-2 rounded-xl bg-amber-500/10 border border-amber-500/30 text-amber-400 text-xs font-bold"
                title="Accredited by NAAC with 'A' Grade"
              >
                <img
                  src="/images/naac-emblem.png"
                  alt="NAAC 'A' Grade Seal"
                  className="w-6 h-6 object-contain rounded-full bg-white p-0.5 shrink-0"
                />
                <span>Accredited by NAAC with 'A' Grade</span>
              </div>

              {/* Primary Links */}
              <Link
                href="/"
                onClick={() => setMobileMenuOpen(false)}
                className="block text-slate-200 hover:text-sky-400 font-medium py-1.5 text-sm border-b border-slate-900"
              >
                Home
              </Link>
              {/* Mobile About Accordion Trigger */}
              <div className="space-y-1 py-1 border-b border-slate-900">
                <button
                  onClick={() => setMobileAboutOpen(!mobileAboutOpen)}
                  className="w-full flex items-center justify-between py-2 text-sm font-medium text-slate-200 hover:text-sky-400"
                >
                  <span>About Us</span>
                  <ChevronDown className={`w-4 h-4 text-slate-400 transition-transform duration-200 ${mobileAboutOpen ? "rotate-180" : ""}`} />
                </button>

                <AnimatePresence>
                  {mobileAboutOpen && (
                    <motion.div
                      initial={{ opacity: 0, height: 0 }}
                      animate={{ opacity: 1, height: "auto" }}
                      exit={{ opacity: 0, height: 0 }}
                      transition={{ duration: 0.2 }}
                      className="overflow-hidden pl-3 space-y-3 pt-1 pb-2"
                    >
                      {/* Mobile Overview Group */}
                      <div className="space-y-1">
                        <span className="text-[10px] font-mono font-bold uppercase tracking-wider text-sky-400 block mb-1">
                          Overview
                        </span>
                        <Link
                          href="/about"
                          onClick={() => setMobileMenuOpen(false)}
                          className="flex items-center gap-2 text-xs text-slate-300 hover:text-white py-1"
                        >
                          <Info className="w-3.5 h-3.5 text-sky-400 shrink-0" />
                          <span>About Us</span>
                        </Link>
                        <Link
                          href="/about/vision-mission"
                          onClick={() => setMobileMenuOpen(false)}
                          className="flex items-center gap-2 text-xs text-slate-300 hover:text-white py-1"
                        >
                          <Eye className="w-3.5 h-3.5 text-amber-400 shrink-0" />
                          <span>Vision &amp; Mission</span>
                        </Link>
                        <Link
                          href="/about/correspondent-message"
                          onClick={() => setMobileMenuOpen(false)}
                          className="flex items-center gap-2 text-xs text-slate-300 hover:text-white py-1"
                        >
                          <MessageSquare className="w-3.5 h-3.5 text-emerald-400 shrink-0" />
                          <span>Correspondent's Message</span>
                        </Link>
                        <Link
                          href="/about/principal-message"
                          onClick={() => setMobileMenuOpen(false)}
                          className="flex items-center gap-2 text-xs text-slate-300 hover:text-white py-1"
                        >
                          <UserCheck className="w-3.5 h-3.5 text-purple-400 shrink-0" />
                          <span>Principal's Message</span>
                        </Link>
                      </div>

                      {/* Mobile Governance Group */}
                      <div className="space-y-1">
                        <span className="text-[10px] font-mono font-bold uppercase tracking-wider text-amber-400 block mb-1">
                          Governance
                        </span>
                        <Link
                          href="/about/board-of-trustees"
                          onClick={() => setMobileMenuOpen(false)}
                          className="flex items-center gap-2 text-xs text-slate-300 hover:text-white py-1"
                        >
                          <ShieldCheck className="w-3.5 h-3.5 text-amber-400 shrink-0" />
                          <span>Board of Trustees</span>
                        </Link>
                        <Link
                          href="/about/statutory-bodies"
                          onClick={() => setMobileMenuOpen(false)}
                          className="flex items-center gap-2 text-xs text-slate-300 hover:text-white py-1"
                        >
                          <Scale className="w-3.5 h-3.5 text-sky-400 shrink-0" />
                          <span>Statutory Bodies</span>
                        </Link>
                        <Link
                          href="/non-statutory-bodies"
                          onClick={() => setMobileMenuOpen(false)}
                          className="flex items-center gap-2 text-xs text-slate-300 hover:text-white py-1"
                        >
                          <Users className="w-3.5 h-3.5 text-emerald-400 shrink-0" />
                          <span>Non-Statutory Bodies</span>
                        </Link>
                        <Link
                          href="/audited-statements"
                          onClick={() => setMobileMenuOpen(false)}
                          className="flex items-center gap-2 text-xs text-slate-300 hover:text-white py-1"
                        >
                          <FileSpreadsheet className="w-3.5 h-3.5 text-purple-400 shrink-0" />
                          <span>Audited Statements</span>
                        </Link>
                      </div>

                      {/* Mobile Academics & Reach Group */}
                      <div className="space-y-1">
                        <span className="text-[10px] font-mono font-bold uppercase tracking-wider text-emerald-400 block mb-1">
                          Academics &amp; Reach
                        </span>
                        <Link
                          href="/courses-and-intake"
                          onClick={() => setMobileMenuOpen(false)}
                          className="flex items-center gap-2 text-xs text-slate-300 hover:text-white py-1"
                        >
                          <BookOpen className="w-3.5 h-3.5 text-emerald-400 shrink-0" />
                          <span>Courses &amp; Intake</span>
                        </Link>
                        <Link
                          href="/collaborations"
                          onClick={() => setMobileMenuOpen(false)}
                          className="flex items-center gap-2 text-xs text-slate-300 hover:text-white py-1"
                        >
                          <Network className="w-3.5 h-3.5 text-sky-400 shrink-0" />
                          <span>Collaborations</span>
                        </Link>
                        <Link
                          href="/contact"
                          onClick={() => setMobileMenuOpen(false)}
                          className="flex items-center gap-2 text-xs text-slate-300 hover:text-white py-1"
                        >
                          <MapPin className="w-3.5 h-3.5 text-rose-400 shrink-0" />
                          <span>Location &amp; Campus</span>
                        </Link>
                      </div>
                    </motion.div>
                  )}
                </AnimatePresence>
              </div>

              {/* Mobile Departments List (Tap-to-Expand Accordions for UG & PG) */}
              <div className="space-y-2 py-2 border-b border-slate-900">
                <span className="text-[11px] uppercase tracking-wider text-sky-400 font-bold block mb-1">
                  Academic Departments
                </span>

                {/* UG MOBILE ACCORDION TRIGGER */}
                <div className="space-y-1">
                  <button
                    onClick={() => setMobileUgOpen(!mobileUgOpen)}
                    className="w-full flex items-center justify-between py-2 px-3 rounded-xl bg-slate-900 border border-slate-800 text-xs font-bold text-slate-200 hover:text-white"
                  >
                    <span className="font-mono text-sky-400">UG DEPARTMENTS</span>
                    <ChevronDown className={`w-4 h-4 text-slate-400 transition-transform duration-200 ${mobileUgOpen ? "rotate-180" : ""}`} />
                  </button>

                  <AnimatePresence>
                    {mobileUgOpen && (
                      <motion.div
                        initial={{ opacity: 0, height: 0 }}
                        animate={{ opacity: 1, height: "auto" }}
                        exit={{ opacity: 0, height: 0 }}
                        transition={{ duration: 0.2 }}
                        className="overflow-hidden pl-3 space-y-1 pt-1"
                      >
                        {DEPARTMENTS.filter(
                          (d) =>
                            d.slug === "artificial-intelligence-and-data-science" ||
                            d.slug === "computer-science-engineering" ||
                            d.slug === "information-technology" ||
                            d.slug === "electronics-communication-engineering" ||
                            d.slug === "electrical-electronics-engineering" ||
                            d.slug === "mechanical-engineering" ||
                            d.slug === "civil-engineering-2"
                        ).map((d) => (
                          <Link
                            key={d.id}
                            href={`/departments/${d.slug}`}
                            onClick={() => setMobileMenuOpen(false)}
                            className="text-xs text-slate-300 hover:text-white py-1.5 flex items-center justify-between pr-2"
                          >
                            <span>{d.name}</span>
                            <span className="text-[10px] bg-slate-800 text-sky-400 px-1.5 py-0.5 rounded font-mono border border-slate-700">{d.code}</span>
                          </Link>
                        ))}
                      </motion.div>
                    )}
                  </AnimatePresence>
                </div>

                {/* PG MOBILE ACCORDION TRIGGER */}
                <div className="space-y-1 pt-1">
                  <button
                    onClick={() => setMobilePgOpen(!mobilePgOpen)}
                    className="w-full flex items-center justify-between py-2 px-3 rounded-xl bg-slate-900 border border-slate-800 text-xs font-bold text-slate-200 hover:text-white"
                  >
                    <span className="font-mono text-amber-400">PG DEPARTMENTS</span>
                    <ChevronDown className={`w-4 h-4 text-slate-400 transition-transform duration-200 ${mobilePgOpen ? "rotate-180" : ""}`} />
                  </button>

                  <AnimatePresence>
                    {mobilePgOpen && (
                      <motion.div
                        initial={{ opacity: 0, height: 0 }}
                        animate={{ opacity: 1, height: "auto" }}
                        exit={{ opacity: 0, height: 0 }}
                        transition={{ duration: 0.2 }}
                        className="overflow-hidden pl-3 space-y-1 pt-1"
                      >
                        {DEPARTMENTS.filter(
                          (d) =>
                            d.slug === "master-of-business-administration" ||
                            d.slug === "industrial-safety-and-engiineering" ||
                            d.slug === "computer-science-engineering-pg"
                        ).map((d) => (
                          <Link
                            key={d.id}
                            href={`/departments/${d.slug}`}
                            onClick={() => setMobileMenuOpen(false)}
                            className="text-xs text-slate-300 hover:text-white py-1.5 flex items-center justify-between pr-2"
                          >
                            <span>{d.name}</span>
                            <span className="text-[10px] bg-slate-800 text-amber-400 px-1.5 py-0.5 rounded font-mono border border-slate-700">{d.code}</span>
                          </Link>
                        ))}
                      </motion.div>
                    )}
                  </AnimatePresence>
                </div>
              </div>

              {/* Mobile Admissions Links */}
              <div className="space-y-1 py-1 border-b border-slate-900">
                <span className="text-[11px] uppercase tracking-wider text-amber-400 font-bold block mb-1">
                  Admissions
                </span>
                <Link
                  href="/admissions"
                  onClick={() => setMobileMenuOpen(false)}
                  className="block text-slate-300 hover:text-sky-400 text-xs font-medium py-1.5 pl-3"
                >
                  Admissions Overview 2026
                </Link>

                <Link
                  href="/admissions/admission-norms"
                  onClick={() => setMobileMenuOpen(false)}
                  className="block text-slate-300 hover:text-sky-400 text-xs font-medium py-1.5 pl-3"
                >
                  Admission Norms &amp; Criteria
                </Link>

                <Link
                  href="/admissions/online-fee-payment"
                  onClick={() => setMobileMenuOpen(false)}
                  className="flex items-center justify-between py-1.5 text-xs text-slate-300 font-medium hover:text-sky-400 pl-3 pr-2"
                >
                  <span className="flex items-center gap-2">
                    <CreditCard className="w-3.5 h-3.5 text-sky-400" /> Online Fee Payment
                  </span>
                  <span className="text-[9px] bg-sky-500/20 text-sky-300 px-1.5 py-0.5 rounded-md font-mono uppercase font-bold border border-sky-400/30">
                    NEW
                  </span>
                </Link>

                <Link
                  href="/admissions/e-brochure"
                  onClick={() => setMobileMenuOpen(false)}
                  className="block text-slate-300 hover:text-sky-400 text-xs font-medium py-1.5 pl-3"
                >
                  Download e-Brochure
                </Link>
              </div>

              {/* Mobile Placements Links */}
              <div className="space-y-1 py-1 border-b border-slate-900">
                <span className="text-[11px] uppercase tracking-wider text-sky-400 font-bold block mb-1">
                  Placements &amp; Careers
                </span>
                <Link
                  href="/placements/recruiters"
                  onClick={() => setMobileMenuOpen(false)}
                  className="block text-slate-300 hover:text-sky-400 text-xs font-medium py-1.5 pl-3"
                >
                  Recruiters
                </Link>
                <Link
                  href="/placements/team"
                  onClick={() => setMobileMenuOpen(false)}
                  className="block text-slate-300 hover:text-sky-400 text-xs font-medium py-1.5 pl-3"
                >
                  Placement Team
                </Link>
                <Link
                  href="/placements/statistics"
                  onClick={() => setMobileMenuOpen(false)}
                  className="block text-slate-300 hover:text-sky-400 text-xs font-medium py-1.5 pl-3"
                >
                  Placement Statistics
                </Link>
                <Link
                  href="/placements/gallery"
                  onClick={() => setMobileMenuOpen(false)}
                  className="block text-slate-300 hover:text-sky-400 text-xs font-medium py-1.5 pl-3"
                >
                  Placement Gallery
                </Link>
                <Link
                  href="/placements/placed-students"
                  onClick={() => setMobileMenuOpen(false)}
                  className="block text-slate-300 hover:text-sky-400 text-xs font-medium py-1.5 pl-3"
                >
                  Placed Students
                </Link>
              </div>

              {/* Mobile Facilities Links */}
              <div className="space-y-1 py-1 border-b border-slate-900">
                <span className="text-[11px] uppercase tracking-wider text-rose-400 font-bold block mb-1">
                  Facilities
                </span>
                <Link
                  href="/facilities/sports"
                  onClick={() => setMobileMenuOpen(false)}
                  className="flex items-center gap-2 text-xs text-slate-300 hover:text-white py-1.5 pl-3"
                >
                  <Trophy className="w-3.5 h-3.5 text-rose-400 shrink-0" />
                  <span>Sports</span>
                </Link>
                <Link
                  href="/facilities/library"
                  onClick={() => setMobileMenuOpen(false)}
                  className="flex items-center gap-2 text-xs text-slate-300 hover:text-white py-1.5 pl-3"
                >
                  <BookOpen className="w-3.5 h-3.5 text-amber-400 shrink-0" />
                  <span>Library</span>
                </Link>
                <Link
                  href="/facilities/nss-yrc"
                  onClick={() => setMobileMenuOpen(false)}
                  className="flex items-center gap-2 text-xs text-slate-300 hover:text-white py-1.5 pl-3"
                >
                  <Heart className="w-3.5 h-3.5 text-emerald-400 shrink-0" />
                  <span>NSS &amp; YRC</span>
                </Link>
              </div>
              <Link
                href="/coe"
                onClick={() => setMobileMenuOpen(false)}
                className="block text-slate-200 hover:text-sky-400 font-medium py-1.5 text-sm border-b border-slate-900"
              >
                COE Examination Cell
              </Link>
              <Link
                href="/gallery"
                onClick={() => setMobileMenuOpen(false)}
                className="block text-slate-200 hover:text-sky-400 font-medium py-1.5 text-sm border-b border-slate-900"
              >
                Gallery &amp; Campus Life
              </Link>

              {/* Mobile Secondary Resources Sub-Group */}
              {quickLinks.status !== "hidden" && (
                <div className="space-y-2 py-2.5 px-3 rounded-xl bg-slate-900/90 border border-slate-800/80">
                  <span className="text-[10px] uppercase tracking-wider text-[#FFC72C] font-mono font-bold block">
                    Resources &amp; Rankings
                  </span>
                  <div className="space-y-2 text-xs">
                    <div className="flex items-center justify-between text-slate-300 font-medium">
                      <span>NPTEL Certifications:</span>
                      <div className="flex items-center gap-2.5">
                        <Link
                          href={quickLinks.nptel2526Url || "/nptel-2"}
                          aria-label="View NPTEL Certification Gallery 2025-26"
                          onClick={() => setMobileMenuOpen(false)}
                          className="text-sky-300 hover:text-sky-200 font-semibold underline underline-offset-2"
                        >
                          NPTEL 25-26
                        </Link>

                        <span className="text-slate-600">•</span>
                        <Link
                          href={quickLinks.nptel2425Url || "/nptel-24-25"}
                          aria-label="View NPTEL Certification Gallery 2024-25"
                          onClick={() => setMobileMenuOpen(false)}
                          className="text-sky-300 hover:text-sky-200 font-semibold underline underline-offset-2"
                        >
                          NPTEL 24-25
                        </Link>
                      </div>
                    </div>

                    <div className="flex items-center justify-between text-slate-300 font-medium">
                      <span>NIRF Report:</span>
                      <a
                        href={
                          quickLinks.nirf2526Url ||
                          "https://alameen.ac.in/wp-content/uploads/2026/04/AL-Ameen-Engineering-College20260415-1-3.pdf"
                        }
                        target="_blank"
                        rel="noopener noreferrer"
                        className="text-amber-300 hover:text-amber-200 font-semibold underline underline-offset-2 flex items-center gap-1"
                      >
                        <span>Report 2025-26</span>
                        <Download className="w-3 h-3 text-amber-300" />
                      </a>
                    </div>

                    <Link
                      href={quickLinks.conferenceUrl || "/international-conference-2025/"}
                      onClick={() => setMobileMenuOpen(false)}
                      className="flex items-center gap-1.5 text-[#FFC72C] font-bold py-1 border-t border-slate-800/80 mt-1"
                    >
                      <Sparkles className="w-3.5 h-3.5 text-[#FFC72C]" />
                      <span>{quickLinks.conferenceTitle || "International Conference 2025"}</span>
                    </Link>
                  </div>
                </div>
              )}

              <div className="pt-2">
                <Link
                  href="/admissions"
                  onClick={() => setMobileMenuOpen(false)}
                  className="btn-shimmer w-full flex items-center justify-center gap-2 bg-gradient-to-r from-sky-600 to-blue-600 text-white font-semibold text-xs py-3 rounded-xl shadow-lg"
                >
                  <span>Apply Online 2026</span>
                  <Sparkles className="w-3.5 h-3.5 text-amber-300" />
                </Link>
              </div>
            </motion.div>
          )}
        </AnimatePresence>
      </motion.header>
    </>
  );
}
