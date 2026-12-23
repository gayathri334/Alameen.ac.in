"use client";

import { useState } from "react";
import Link from "next/link";
import { motion, AnimatePresence } from "framer-motion";
import SmoothScroll from "@/components/layout/SmoothScroll";
import Navbar from "@/components/layout/Navbar";
import Footer from "@/components/layout/Footer";
import {
  Download,
  Maximize2,
  X,
  ChevronLeft,
  ChevronRight,
  ZoomIn,
  ZoomOut,
  RotateCcw,
  BookOpen,
  Award,
  CheckCircle2,
  Phone,
  Mail,
  Sparkles,
  HelpCircle,
  FileText,
  Smartphone,
  Eye,
} from "lucide-react";
import { COLLEGE_INFO } from "@/data/collegeData";

interface BrochureItem {
  id: number;
  pageNumber: number;
  title: string;
  caption: string;
  description: string;
  imagePath: string;
  badgeText: string;
}

const BROCHURE_PAGES: BrochureItem[] = [
  {
    id: 1,
    pageNumber: 1,
    title: "Page 1 — Programs & Admission Helplines",
    caption: "Degree & Diploma Courses Overview",
    description: "Engineering & Polytechnic programs, NAAC 'A' Grade accreditation, TNEA Code 2652, and official helpline numbers.",
    imagePath: "/images/brochure/brochure-page-1.jpg",
    badgeText: "Courses & Helpline",
  },
  {
    id: 2,
    pageNumber: 2,
    title: "Page 2 — Accreditations & Recognitions",
    caption: "Affiliations, Approvals & Centers",
    description: "Official recognitions from AICTE, NAAC 'A' Grade, Anna University, UGC, MSME TBI, IIT Bombay Remote Center, and IIC.",
    imagePath: "/images/brochure/brochure-page-2.jpg",
    badgeText: "Accreditations",
  },
  {
    id: 3,
    pageNumber: 3,
    title: "Page 3 — UG & PG Degree Listing",
    caption: "Comprehensive Course Matrix & TNEA Code 2652",
    description: "B.E., B.Tech., M.E., MBA, Ph.D. degree specializations, Honours & Minor degree offerings, and campus address details.",
    imagePath: "/images/brochure/brochure-page-3.jpg",
    badgeText: "Degree Programs",
  },
  {
    id: 4,
    pageNumber: 4,
    title: "Page 4 — Engineering & Diploma Highlights",
    caption: "Polytechnic & Academic Excellence",
    description: "Department offerings, 41 years of academic leadership, direct admissions contacts, and polytechnic stream options.",
    imagePath: "/images/brochure/brochure-page-4.jpg",
    badgeText: "Academic Excellence",
  },
];

export default function EBrochurePage() {
  const [activePageIndex, setActivePageIndex] = useState<number | null>(null);
  const [zoomLevel, setZoomLevel] = useState<number>(1);

  const handleOpenLightbox = (index: number) => {
    setActivePageIndex(index);
    setZoomLevel(1);
  };

  const handleCloseLightbox = () => {
    setActivePageIndex(null);
    setZoomLevel(1);
  };

  const handlePrevPage = () => {
    if (activePageIndex !== null) {
      setActivePageIndex((prev) => (prev! === 0 ? BROCHURE_PAGES.length - 1 : prev! - 1));
      setZoomLevel(1);
    }
  };

  const handleNextPage = () => {
    if (activePageIndex !== null) {
      setActivePageIndex((prev) => (prev! === BROCHURE_PAGES.length - 1 ? 0 : prev! + 1));
      setZoomLevel(1);
    }
  };

  const handleZoomIn = () => {
    setZoomLevel((prev) => Math.min(prev + 0.3, 2.5));
  };

  const handleZoomOut = () => {
    setZoomLevel((prev) => Math.max(prev - 0.3, 0.8));
  };

  const handleResetZoom = () => {
    setZoomLevel(1);
  };

  const activeItem = activePageIndex !== null ? BROCHURE_PAGES[activePageIndex] : null;

  return (
    <SmoothScroll>
      <div className="min-h-screen bg-slate-50 text-slate-900 font-sans flex flex-col justify-between">
        <div>
          {/* Global Header & Navbar */}
          <Navbar />

          {/* Hero Banner Section */}
          <section className="bg-slate-900 text-white border-b border-slate-800 py-10 md:py-14 relative overflow-hidden">
            <div className="absolute inset-0 bg-[linear-gradient(to_right,#1e293b_1px,transparent_1px),linear-gradient(to_bottom,#1e293b_1px,transparent_1px)] bg-[size:4rem_4rem] [mask-image:radial-gradient(ellipse_60%_50%_at_50%_0%,#000_70%,transparent_100%)] opacity-40 pointer-events-none" />
            <div className="absolute -top-24 right-1/4 w-96 h-96 bg-sky-500/15 rounded-full blur-3xl pointer-events-none" />

            <div className="max-w-7xl mx-auto px-4 md:px-6 relative z-10">
              <div className="text-center max-w-3xl mx-auto">
                <div className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full bg-sky-950/80 border border-sky-800/60 text-sky-400 text-xs font-semibold uppercase tracking-wider mb-4 shadow-sm">
                  <BookOpen className="w-4 h-4 text-sky-400" />
                  <span>OFFICIAL COLLEGE PROSPECTUS</span>
                </div>

                <h1 className="font-heading font-extrabold text-2xl sm:text-3xl md:text-4xl lg:text-5xl text-white tracking-tight uppercase leading-tight">
                  INSTITUTIONAL <span className="text-sky-400">E-BROCHURE</span>
                </h1>

                <p className="text-sm md:text-base text-slate-300 mt-4 leading-relaxed font-light">
                  Explore our official college brochure — degree programs, accreditations, affiliations, scholarship options, and admission guidelines.
                </p>

                {/* Quick Feature Pills & Top Action Button */}
                <div className="flex flex-wrap items-center justify-center gap-3 md:gap-4 mt-6 text-xs text-slate-300 font-medium">
                  <span className="flex items-center gap-1.5 bg-slate-800/80 px-3.5 py-1.5 rounded-lg border border-slate-700/60">
                    <Award className="w-4 h-4 text-amber-400" /> NAAC 'A' Grade Accredited
                  </span>
                  <span className="flex items-center gap-1.5 bg-slate-800/80 px-3.5 py-1.5 rounded-lg border border-slate-700/60">
                    <CheckCircle2 className="w-4 h-4 text-emerald-400" /> TNEA Code: {COLLEGE_INFO.counselingCode}
                  </span>
                </div>

                {/* Primary Download CTA Button */}
                <div className="mt-8 flex flex-col items-center justify-center">
                  <a
                    href="/documents/al-ameen-e-brochure-2026.pdf"
                    target="_blank"
                    rel="noopener noreferrer"
                    download="Al-Ameen-Engineering-College-Brochure-2026.pdf"
                    className="btn-shimmer group inline-flex items-center justify-center gap-2.5 bg-gradient-to-r from-sky-600 to-blue-600 hover:from-sky-500 hover:to-blue-500 text-white font-bold text-xs md:text-sm px-6 py-3.5 rounded-xl shadow-xl shadow-sky-600/30 hover:shadow-sky-500/40 hover:scale-[1.02] active:scale-[0.98] transition-all cursor-pointer"
                  >
                    <Download className="w-4 h-4 text-amber-300 group-hover:translate-y-0.5 transition-transform duration-200" />
                    <span>Download Official e-Brochure (PDF)</span>
                    <Sparkles className="w-4 h-4 text-amber-300" />
                  </a>
                  <span className="text-[11px] text-slate-400 font-mono mt-2.5 flex items-center gap-1.5 font-medium">
                    <FileText className="w-3.5 h-3.5 text-sky-400" /> PDF · 4 Pages · 1.0 MB
                  </span>
                </div>
              </div>
            </div>
          </section>

          {/* Main Gallery Section */}
          <section className="py-12 md:py-16 max-w-7xl mx-auto px-4 md:px-6">
            {/* Section Heading & Mobile Touch Hint */}
            <div className="flex flex-col md:flex-row md:items-end justify-between gap-4 mb-8">
              <div>
                <h2 className="font-heading font-extrabold text-xl md:text-2xl text-slate-900 uppercase tracking-tight">
                  Brochure Gallery &amp; Pages
                </h2>
                <p className="text-xs md:text-sm text-slate-500 mt-1">
                  Click or tap any brochure card below to open high-resolution viewer with zoom controls
                </p>
              </div>

              <div className="inline-flex items-center gap-1.5 text-xs text-sky-700 font-semibold bg-sky-50 px-3 py-1.5 rounded-lg border border-sky-200/80 self-start md:self-auto">
                <Smartphone className="w-3.5 h-3.5 text-sky-600" />
                <span>Tap page to enlarge &amp; view full detail</span>
              </div>
            </div>

            {/* Responsive 4-Column Grid Layout */}
            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6 lg:gap-8">
              {BROCHURE_PAGES.map((page, index) => (
                <motion.div
                  key={page.id}
                  whileHover={{ y: -6 }}
                  transition={{ duration: 0.22, ease: "easeOut" }}
                  className="bg-white rounded-2xl border border-slate-200/90 shadow-md hover:shadow-xl hover:border-sky-400 p-4 flex flex-col justify-between group transition-all duration-300 cursor-pointer relative overflow-hidden"
                  onClick={() => handleOpenLightbox(index)}
                >
                  {/* Card Header Badge */}
                  <div className="flex items-center justify-between gap-2 mb-3">
                    <span className="text-[10px] font-extrabold uppercase font-mono bg-slate-900 text-sky-400 px-2.5 py-1 rounded-md border border-slate-800 shadow-2xs">
                      Page {page.pageNumber}
                    </span>
                    <span className="text-[11px] font-semibold text-slate-500 bg-slate-100 px-2.5 py-0.5 rounded-md truncate">
                      {page.badgeText}
                    </span>
                  </div>

                  {/* Framed Poster Image Container */}
                  <div className="relative aspect-[3/4] w-full bg-slate-100 rounded-xl overflow-hidden border border-slate-200/80 p-2 shadow-inner group/img flex items-center justify-center">
                    <img
                      src={page.imagePath}
                      alt={page.title}
                      className="w-full h-full object-contain rounded-lg group-hover:scale-105 transition-transform duration-300"
                    />

                    {/* Hover Overlay with Enlarge CTA */}
                    <div className="absolute inset-0 bg-slate-950/0 group-hover:bg-slate-950/30 rounded-xl transition-all duration-300 flex items-center justify-center">
                      <div className="opacity-0 group-hover:opacity-100 bg-slate-900/90 text-white text-xs font-bold px-3.5 py-2 rounded-xl shadow-lg transform translate-y-2 group-hover:translate-y-0 transition-all flex items-center gap-1.5 border border-slate-700">
                        <Maximize2 className="w-3.5 h-3.5 text-sky-400" />
                        <span>Click to Enlarge</span>
                      </div>
                    </div>
                  </div>

                  {/* Card Caption & Description */}
                  <div className="mt-4 space-y-1.5 text-left">
                    <h3 className="font-heading font-extrabold text-sm text-slate-900 group-hover:text-sky-600 transition-colors leading-snug">
                      {page.caption}
                    </h3>
                    <p className="text-xs text-slate-500 font-light leading-relaxed line-clamp-2">
                      {page.description}
                    </p>
                  </div>

                  {/* Action Link Footer */}
                  <div className="mt-4 pt-3 border-t border-slate-100 flex items-center justify-between text-xs font-semibold text-sky-600 group-hover:text-sky-700">
                    <span className="flex items-center gap-1">
                      <Eye className="w-3.5 h-3.5 text-sky-500" /> View Page Details
                    </span>
                    <ChevronRight className="w-4 h-4 text-sky-400 group-hover:translate-x-1 transition-transform" />
                  </div>
                </motion.div>
              ))}
            </div>

            {/* Assistance CTA Banner */}
            <div className="mt-16 bg-slate-900 text-white rounded-2xl p-6 md:p-8 border border-slate-800 shadow-xl flex flex-col md:flex-row items-start md:items-center justify-between gap-6">
              <div className="flex items-start gap-4">
                <div className="p-3 bg-sky-950 text-sky-400 rounded-xl shrink-0 mt-0.5 border border-sky-800/60">
                  <HelpCircle className="w-6 h-6" />
                </div>
                <div>
                  <h3 className="font-heading font-extrabold text-base md:text-lg text-white">
                    Need Admission Assistance or Physical Copies?
                  </h3>
                  <p className="text-xs sm:text-sm text-slate-300 font-light mt-1 leading-relaxed">
                    Contact the Admissions Desk for hardcopy brochures, fee breakdown sheets, or direct counseling support at{" "}
                    <strong className="font-semibold text-sky-400">{COLLEGE_INFO.phone}</strong> or email{" "}
                    <strong className="font-semibold text-sky-400">{COLLEGE_INFO.email}</strong>.
                  </p>
                </div>
              </div>

              <div className="flex flex-wrap items-center gap-3 shrink-0 w-full md:w-auto">
                <a
                  href={`tel:${COLLEGE_INFO.phone}`}
                  className="flex-1 md:flex-initial btn-shimmer inline-flex items-center justify-center gap-2 bg-gradient-to-r from-sky-600 to-blue-600 hover:from-sky-500 hover:to-blue-500 text-white font-semibold text-xs px-5 py-3 rounded-xl shadow-lg shadow-sky-600/30 transition-all"
                >
                  <Phone className="w-4 h-4 text-white" />
                  <span>Call Admissions Office</span>
                </a>
                <a
                  href={`mailto:${COLLEGE_INFO.email}`}
                  className="flex-1 md:flex-initial inline-flex items-center justify-center gap-2 bg-slate-800 hover:bg-slate-700 text-slate-200 font-semibold text-xs px-5 py-3 rounded-xl border border-slate-700 transition-colors"
                >
                  <Mail className="w-4 h-4 text-sky-400" />
                  <span>Email Support</span>
                </a>
              </div>
            </div>
          </section>
        </div>

        {/* Global Footer */}
        <Footer />
      </div>

      {/* FULLSCREEN LIGHTBOX / MODAL VIEWER WITH ZOOM CONTROLS */}
      <AnimatePresence>
        {activeItem && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            onClick={handleCloseLightbox}
            className="fixed inset-0 z-50 bg-slate-950/90 backdrop-blur-md flex flex-col justify-between p-3 sm:p-6"
          >
            {/* Modal Top Control Bar */}
            <div
              onClick={(e) => e.stopPropagation()}
              className="flex items-center justify-between bg-slate-900/90 text-white px-4 py-3 rounded-2xl border border-slate-800 shadow-xl gap-4 z-10"
            >
              <div className="flex items-center gap-3 overflow-hidden">
                <span className="text-xs font-mono font-extrabold bg-sky-600 text-white px-2.5 py-1 rounded-lg shrink-0">
                  Page {activeItem.pageNumber} of {BROCHURE_PAGES.length}
                </span>
                <div className="overflow-hidden hidden sm:block">
                  <h3 className="font-heading font-extrabold text-sm text-white truncate">
                    {activeItem.caption}
                  </h3>
                </div>
              </div>

              {/* Zoom & Action Controls */}
              <div className="flex items-center gap-2 shrink-0">
                <div className="flex items-center bg-slate-800 rounded-xl p-1 border border-slate-700/80">
                  <button
                    onClick={handleZoomOut}
                    className="p-1.5 text-slate-300 hover:text-white hover:bg-slate-700 rounded-lg transition-colors"
                    title="Zoom Out"
                  >
                    <ZoomOut className="w-4 h-4" />
                  </button>
                  <span className="text-xs font-mono font-bold text-sky-400 px-2 min-w-[42px] text-center">
                    {Math.round(zoomLevel * 100)}%
                  </span>
                  <button
                    onClick={handleZoomIn}
                    className="p-1.5 text-slate-300 hover:text-white hover:bg-slate-700 rounded-lg transition-colors"
                    title="Zoom In"
                  >
                    <ZoomIn className="w-4 h-4" />
                  </button>
                  <button
                    onClick={handleResetZoom}
                    className="p-1.5 text-slate-400 hover:text-white hover:bg-slate-700 rounded-lg transition-colors ml-0.5 border-l border-slate-700"
                    title="Reset Zoom"
                  >
                    <RotateCcw className="w-3.5 h-3.5" />
                  </button>
                </div>

                <a
                  href="/documents/al-ameen-e-brochure-2026.pdf"
                  target="_blank"
                  rel="noopener noreferrer"
                  download="Al-Ameen-Engineering-College-Brochure-2026.pdf"
                  className="hidden sm:inline-flex items-center gap-1.5 bg-gradient-to-r from-sky-600 to-blue-600 hover:from-sky-500 hover:to-blue-500 text-white text-xs font-bold px-3.5 py-2 rounded-xl transition-all shadow-md"
                >
                  <Download className="w-3.5 h-3.5 text-amber-300" />
                  <span>Full PDF (4 Pages)</span>
                </a>

                <a
                  href={activeItem.imagePath}
                  download={`Al-Ameen-Brochure-Page-${activeItem.pageNumber}.jpg`}
                  className="hidden md:inline-flex items-center gap-1.5 bg-slate-800 hover:bg-slate-700 text-slate-200 text-xs font-semibold px-3 py-2 rounded-xl border border-slate-700 transition-colors"
                >
                  <Download className="w-3.5 h-3.5 text-sky-400" />
                  <span>Page {activeItem.pageNumber} Image</span>
                </a>

                <button
                  onClick={handleCloseLightbox}
                  className="p-2 text-slate-400 hover:text-white hover:bg-slate-800 rounded-xl transition-colors cursor-pointer"
                  title="Close Viewer"
                >
                  <X className="w-5 h-5" />
                </button>
              </div>
            </div>

            {/* Modal Central Image View Area */}
            <div
              className="flex-1 flex items-center justify-center my-4 relative overflow-auto custom-scrollbar"
              onClick={(e) => e.stopPropagation()}
            >
              {/* Previous Page Button */}
              <button
                onClick={handlePrevPage}
                className="absolute left-2 sm:left-4 z-20 p-3 text-white bg-slate-900/80 hover:bg-sky-600 rounded-2xl border border-slate-700/80 shadow-2xl transition-all hover:scale-110 cursor-pointer"
                title="Previous Page"
              >
                <ChevronLeft className="w-6 h-6" />
              </button>

              {/* Scalable Image */}
              <motion.div
                key={activeItem.id}
                initial={{ scale: 0.95, opacity: 0 }}
                animate={{ scale: 1, opacity: 1 }}
                exit={{ scale: 0.95, opacity: 0 }}
                transition={{ duration: 0.2 }}
                className="max-w-4xl max-h-[78vh] p-2 bg-white rounded-2xl border border-slate-700 shadow-2xl overflow-auto"
                style={{ transform: `scale(${zoomLevel})`, transformOrigin: "center center" }}
              >
                <img
                  src={activeItem.imagePath}
                  alt={activeItem.title}
                  className="max-h-[72vh] w-auto object-contain rounded-xl"
                />
              </motion.div>

              {/* Next Page Button */}
              <button
                onClick={handleNextPage}
                className="absolute right-2 sm:right-4 z-20 p-3 text-white bg-slate-900/80 hover:bg-sky-600 rounded-2xl border border-slate-700/80 shadow-2xl transition-all hover:scale-110 cursor-pointer"
                title="Next Page"
              >
                <ChevronRight className="w-6 h-6" />
              </button>
            </div>

            {/* Modal Bottom Caption Bar */}
            <div
              onClick={(e) => e.stopPropagation()}
              className="bg-slate-900/90 text-white p-3.5 rounded-2xl border border-slate-800 shadow-xl flex flex-col sm:flex-row items-center justify-between gap-3 text-center sm:text-left z-10"
            >
              <div>
                <h4 className="font-heading font-extrabold text-sm text-white">
                  {activeItem.title}
                </h4>
                <p className="text-xs text-slate-300 font-light mt-0.5">
                  {activeItem.description}
                </p>
              </div>

              <div className="flex items-center gap-3 shrink-0">
                <span className="text-[11px] text-slate-400 hidden sm:inline">Use arrows to switch pages</span>
                <button
                  onClick={handleCloseLightbox}
                  className="bg-slate-800 hover:bg-slate-700 text-white text-xs font-semibold px-4 py-2 rounded-xl transition-colors cursor-pointer"
                >
                  Close
                </button>
              </div>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </SmoothScroll>
  );
}
