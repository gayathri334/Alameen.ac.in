"use client";

import { useState, useMemo } from "react";
import SmoothScroll from "@/components/layout/SmoothScroll";
import Navbar from "@/components/layout/Navbar";
import Footer from "@/components/layout/Footer";
import AiAdmissionAssistant from "@/components/ai/AiAdmissionAssistant";
import { Camera, Calendar, ArrowRight, X, ChevronLeft, ChevronRight } from "lucide-react";
import Link from "next/link";
import { motion, AnimatePresence } from "framer-motion";

interface GalleryCardItem {
  id: number;
  title: string;
  date: string;
  category: "Recruitment Drives" | "Offer Distribution" | "Student Achievers";
  detail: string;
  image: string;
  alt: string;
}

export default function PlacementGalleryPage() {
  // EXACT 1-TO-1 MAPPING (20 UNIQUE CARDS & 20 UNIQUE FILE PATHS)
  const allGalleryItems: GalleryCardItem[] = [
    // CATEGORY: Recruitment Drives (Cards 1 to 8)
    {
      id: 1,
      title: "Mallow Technologies Off-Campus Drive",
      date: "24 Aug 2023",
      category: "Recruitment Drives",
      detail: "Eligibility: CSE, IT, ECE & EEE | Venue: AEC Seminar Hall",
      image: "/images/gallery/placements/mallow_technologies_drive.jpg",
      alt: "Mallow Technologies Off-Campus Drive 24 Aug 2023",
    },
    {
      id: 2,
      title: "COAPPS Campus Recruitment Drive",
      date: "01 Nov 2023",
      category: "Recruitment Drives",
      detail: "Eligibility: CSE, IT, ECE, EEE, MECH & CIVIL | Venue: CC1 & CC2 Lab",
      image: "/images/gallery/placements/coapps_drive.jpg",
      alt: "COAPPS Campus Recruitment Drive 01 Nov 2023",
    },
    {
      id: 3,
      title: "Jilaba Software On-Campus Drive",
      date: "30 Oct 2023",
      category: "Recruitment Drives",
      detail: "Eligibility: CSE, IT, ECE & EEE | Package: ₹3.00 LPA",
      image: "/images/gallery/placements/jilaba_oncampus_drive.jpg",
      alt: "Jilaba Software On-Campus Drive 30 Oct 2023",
    },
    {
      id: 4,
      title: "Shloklabs Virtual Recruitment Drive",
      date: "16 Nov 2023",
      category: "Recruitment Drives",
      detail: "Eligibility: ECE, EEE, IT, CSE | Package: ₹1.80 LPA",
      image: "/images/gallery/placements/shloklabs_drive.jpg",
      alt: "Shloklabs Virtual Recruitment Drive 16 Nov 2023",
    },
    {
      id: 5,
      title: "Hexaware On-Campus Drive",
      date: "31 Oct 2023",
      category: "Recruitment Drives",
      detail: "Eligibility: CSE, IT, ECE, EEE | Package: ₹4.00 LPA",
      image: "/images/gallery/placements/hexaware_drive.jpg",
      alt: "Hexaware On-Campus Drive 31 Oct 2023",
    },
    {
      id: 6,
      title: "VCIDEX Campus Recruitment Session",
      date: "11 Mar 2024",
      category: "Recruitment Drives",
      detail: "Eligibility: CSE, IT | Package: ₹1.80–2.40 LPA",
      image: "/images/gallery/placements/vcidex_drive.jpg",
      alt: "VCIDEX Campus Recruitment Session 11 Mar 2024",
    },
    {
      id: 7,
      title: "Foxconn Campus Recruitment Session",
      date: "03 Nov 2023",
      category: "Recruitment Drives",
      detail: "Interactive session with Foxconn recruiters",
      image: "/images/gallery/placements/foxconn_session.jpg",
      alt: "Foxconn Campus Recruitment Session 03 Nov 2023",
    },
    {
      id: 8,
      title: "Seval Software Solutions Drive",
      date: "21 Mar 2024",
      category: "Recruitment Drives",
      detail: "Campus recruitment session",
      image: "/images/gallery/placements/seval_software_session.jpg",
      alt: "Seval Software Solutions Drive 21 Mar 2024",
    },

    // CATEGORY: Offer Distribution (Cards 9 to 12)
    {
      id: 9,
      title: "Offer Letter Handover Ceremony",
      date: "17 Oct 2023",
      category: "Offer Distribution",
      detail: "Faculty and placement cell felicitating selected engineering graduates",
      image: "/images/gallery/placements/offer_handover_1.jpg",
      alt: "Offer Letter Handover Ceremony 17 Oct 2023",
    },
    {
      id: 10,
      title: "Offer Letter Felicitations",
      date: "20 Oct 2023",
      category: "Offer Distribution",
      detail: "Principal & Head of Training & Placement Cell handing over offer letters",
      image: "/images/gallery/placements/offer_handover_2.jpg",
      alt: "Offer Letter Felicitations 20 Oct 2023",
    },
    {
      id: 11,
      title: "Offer Letter Distribution Ceremony",
      date: "20 Feb 2024",
      category: "Offer Distribution",
      detail: "Official offer letter presentation for placed candidates",
      image: "/images/gallery/placements/offer_handover_3.jpg",
      alt: "Offer Letter Distribution Ceremony 20 Feb 2024",
    },
    {
      id: 12,
      title: "Offer Letter Presentation",
      date: "08 Mar 2024",
      category: "Offer Distribution",
      detail: "Placement cell handing over offer documents to selected students",
      image: "/images/gallery/placements/offer_handover_4.jpg",
      alt: "Offer Letter Presentation 08 Mar 2024",
    },

    // CATEGORY: Student Achievers (Cards 13 to 20 — Congratulations Posters)
    {
      id: 13,
      title: "ProFuture Tech Solutions Placements",
      date: "Batch 2025",
      category: "Student Achievers",
      detail: "Arun, Mohamed Asarudeen T, Sabitha (CSE) | ₹3.0 LPA",
      image: "/images/gallery/placements/profuture_achievers_2025.jpg",
      alt: "ProFuture Tech Solutions Placements Batch 2025",
    },
    {
      id: 14,
      title: "TVS Upasana Ltd Placements",
      date: "Batch 2024",
      category: "Student Achievers",
      detail: "19 students placed (Mechanical & ECE) | ₹2.11 LPA",
      image: "/images/gallery/placements/tvs_upasana_achievers_2024.jpg",
      alt: "TVS Upasana Ltd Placements Batch 2024",
    },
    {
      id: 15,
      title: "Sky Solar's Placements",
      date: "Batch 2024",
      category: "Student Achievers",
      detail: "Gokulraj N, Suriyaprakash S (EEE) | ₹1.56 LPA",
      image: "/images/gallery/placements/skysolars_achievers_2024.jpg",
      alt: "Sky Solar's Placements Batch 2024",
    },
    {
      id: 16,
      title: "SkyRaan Technologies Placements",
      date: "Batch 2025",
      category: "Student Achievers",
      detail: "Ismaeel K (IT), Mohamed Asfak S (CSE) | ₹2.40 LPA",
      image: "/images/gallery/placements/skyraan_achievers_2025.jpg",
      alt: "SkyRaan Technologies Placements Batch 2025",
    },
    {
      id: 17,
      title: "AtoZero Business Services Placements",
      date: "Batch 2025",
      category: "Student Achievers",
      detail: "5 students placed (CSE, IT) | ₹3.0 LPA",
      image: "/images/gallery/placements/atozero_achievers_2025.jpg",
      alt: "AtoZero Business Services Placements Batch 2025",
    },
    {
      id: 18,
      title: "Real Tech Systems Placements",
      date: "Batch 2025",
      category: "Student Achievers",
      detail: "Zubair Ahamed, Nagur Meeran Riyaz (ECE), Sakthi Prasath (EEE) | ₹2.06 LPA",
      image: "/images/gallery/placements/realtech_achievers_2025.jpg",
      alt: "Real Tech Systems Placements Batch 2025",
    },
    {
      id: 19,
      title: "Jilaba Software Solutions Placements",
      date: "Batch 2025",
      category: "Student Achievers",
      detail: "5 students placed (CSE, IT) | ₹3.0 LPA",
      image: "/images/gallery/placements/jilaba_achievers_2025.jpg",
      alt: "Jilaba Software Solutions Placements Batch 2025",
    },
    {
      id: 20,
      title: "Aggregate Intelligence Placements",
      date: "Batch 2026",
      category: "Student Achievers",
      detail: "Suaib S (CSE), Rajesh K (AIDS) | ₹3.00 LPA",
      image: "/images/gallery/placements/aggregate_intelligence_achievers_2026.jpg",
      alt: "Aggregate Intelligence Placements Batch 2026",
    },
  ];

  const [activeTab, setActiveTab] = useState<string>("All");
  const [lightboxIndex, setLightboxIndex] = useState<number | null>(null);

  // STRICT FILTER TAB LOGIC
  const filteredItems = useMemo(() => {
    if (activeTab === "All") return allGalleryItems;
    return allGalleryItems.filter((item) => item.category === activeTab);
  }, [activeTab, allGalleryItems]);

  const openLightbox = (indexInFiltered: number) => {
    setLightboxIndex(indexInFiltered);
  };

  const closeLightbox = () => {
    setLightboxIndex(null);
  };

  const prevLightbox = () => {
    if (lightboxIndex !== null) {
      setLightboxIndex((prev) => (prev! > 0 ? prev! - 1 : filteredItems.length - 1));
    }
  };

  const nextLightbox = () => {
    if (lightboxIndex !== null) {
      setLightboxIndex((prev) => (prev! < filteredItems.length - 1 ? prev! + 1 : 0));
    }
  };

  const getBadgeStyle = (category: string) => {
    switch (category) {
      case "Recruitment Drives":
        return "bg-slate-900/90 text-sky-400 border-sky-500/40";
      case "Offer Distribution":
        return "bg-slate-900/90 text-emerald-400 border-emerald-500/40";
      case "Student Achievers":
        return "bg-slate-900/90 text-amber-400 border-amber-500/40";
      default:
        return "bg-slate-900/90 text-white border-slate-700";
    }
  };

  return (
    <SmoothScroll>
      <div className="min-h-screen bg-slate-50 text-slate-900 font-sans">
        <Navbar />

        {/* SECTION 1: HERO BANNER */}
        <div className="bg-gradient-to-r from-slate-950 via-slate-900 to-sky-950 pt-20 pb-24 border-b border-slate-800 text-white relative overflow-hidden">
          <div className="absolute -top-12 -left-12 w-64 h-64 bg-sky-500/10 rounded-full blur-3xl pointer-events-none" />
          <div className="absolute top-0 left-0 w-32 h-2 bg-gradient-to-r from-sky-400 to-blue-600 transform -rotate-45 -translate-x-10 translate-y-6 opacity-40 pointer-events-none" />

          <div className="max-w-7xl mx-auto px-4 md:px-6 text-center space-y-4 relative z-10">
            <div className="inline-flex items-center gap-2 px-3.5 py-1 rounded-full bg-sky-500/10 border border-sky-500/30 text-sky-400 text-xs font-mono font-bold uppercase tracking-wider">
              <Camera className="w-3.5 h-3.5" /> CAMPUS HIGHLIGHTS
            </div>
            <h1 className="text-4xl md:text-6xl font-extrabold font-heading text-white uppercase tracking-tight">
              PLACEMENT <span className="text-sky-400">MOMENTS</span>
            </h1>
            <p className="text-slate-300 text-xs md:text-sm max-w-2xl mx-auto font-light leading-relaxed">
              Celebrating our students' journey from campus interviews to career success — recruitment drives, offer distributions, and achievement milestones.
            </p>
          </div>
        </div>

        {/* SECTION 2: FILTER TABS */}
        <div className="sticky top-20 z-30 bg-slate-900/98 backdrop-blur-md border-b border-slate-800 py-4 px-4 md:px-6">
          <div className="max-w-7xl mx-auto flex items-center justify-center gap-2 md:gap-3 overflow-x-auto custom-scrollbar">
            {["All", "Recruitment Drives", "Offer Distribution", "Student Achievers"].map((tab) => (
              <button
                key={tab}
                onClick={() => setActiveTab(tab)}
                className={`px-5 py-2 rounded-full text-xs font-bold font-heading transition-all cursor-pointer whitespace-nowrap border ${
                  activeTab === tab
                    ? "bg-sky-500 text-slate-950 border-sky-400 shadow-md font-extrabold"
                    : "bg-slate-900 text-slate-300 border-slate-700 hover:text-white hover:border-slate-500"
                }`}
              >
                {tab}
              </button>
            ))}
          </div>
        </div>

        {/* SECTION 3: GALLERY CARDS GRID */}
        <section className="py-16 max-w-7xl mx-auto px-4 md:px-6 space-y-12">
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
            <AnimatePresence mode="popLayout">
              {filteredItems.map((item, idx) => (
                <motion.div
                  key={item.id}
                  layout
                  initial={{ opacity: 0, y: 15 }}
                  animate={{ opacity: 1, y: 0 }}
                  exit={{ opacity: 0, scale: 0.95 }}
                  transition={{ duration: 0.25 }}
                  onClick={() => openLightbox(idx)}
                  className="rounded-xl bg-white border border-slate-200 overflow-hidden shadow-sm hover:shadow-md hover:border-sky-300 hover:scale-[1.02] transition-all duration-300 group cursor-pointer flex flex-col justify-between"
                >
                  <div className="space-y-4">
                    {/* Fixed Height Image Container (220px, object-fit: cover, object-position: top center) */}
                    <div className="relative h-[220px] w-full bg-slate-950 overflow-hidden">
                      <img
                        src={item.image}
                        alt={item.alt}
                        className="w-full h-full object-cover object-top group-hover:scale-105 transition-transform duration-500"
                        loading="lazy"
                      />
                      {/* Dark Gradient Overlay for Contrast */}
                      <div className="absolute inset-0 bg-gradient-to-t from-slate-950/70 via-transparent to-slate-950/30 opacity-70" />

                      {/* Overlay Category Pill Badge (12px inset) */}
                      <span
                        className={`absolute top-3 left-3 z-10 text-[11px] font-mono font-bold px-3 py-1 rounded-full border shadow-md ${getBadgeStyle(
                          item.category
                        )}`}
                      >
                        {item.category}
                      </span>
                    </div>

                    {/* Content Below Image */}
                    <div className="px-5 pb-5 pt-1 space-y-2">
                      <h3 className="font-bold font-heading text-slate-900 text-base leading-snug group-hover:text-sky-600 transition-colors">
                        {item.title}
                      </h3>

                      <div className="flex items-center gap-2 text-[13px] font-mono text-slate-500">
                        <Calendar className="w-3.5 h-3.5 text-sky-500 shrink-0" />
                        <span>{item.date}</span>
                      </div>

                      <p className="text-[13px] text-slate-700 font-medium leading-relaxed pt-2 border-t border-slate-100">
                        {item.detail}
                      </p>
                    </div>
                  </div>
                </motion.div>
              ))}
            </AnimatePresence>
          </div>

          {/* BOTTOM CTA STRIP */}
          <div className="p-8 md:p-10 rounded-3xl bg-slate-900 text-white border border-slate-800 flex flex-col md:flex-row items-center justify-between gap-6 shadow-xl">
            <div className="space-y-2 text-center md:text-left">
              <h2 className="text-2xl font-bold font-heading text-white">
                Want to see full placement records?
              </h2>
              <p className="text-xs md:text-sm text-slate-300 font-light">
                Explore year-wise placement statistics, eligible candidate data, and highest CTC salary packages.
              </p>
            </div>
            <Link
              href="/placements/statistics"
              className="inline-flex items-center gap-2 px-6 py-3 rounded-full bg-sky-500 text-slate-950 font-bold font-heading text-xs uppercase tracking-wider hover:bg-sky-400 transition-all shadow-lg hover:shadow-sky-500/20 shrink-0"
            >
              View Placement Statistics <ArrowRight className="w-4 h-4" />
            </Link>
          </div>
        </section>

        {/* LIGHTBOX MODAL */}
        <AnimatePresence>
          {lightboxIndex !== null && (
            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              className="fixed inset-0 z-50 bg-slate-950/95 backdrop-blur-md flex items-center justify-center p-4 md:p-8"
              onClick={closeLightbox}
            >
              <div
                className="relative max-w-4xl w-full bg-slate-900 rounded-3xl overflow-hidden border border-slate-800 shadow-2xl flex flex-col text-white"
                onClick={(e) => e.stopPropagation()}
              >
                <button
                  onClick={closeLightbox}
                  className="absolute top-4 right-4 z-20 p-2 rounded-full bg-slate-800/80 text-white hover:bg-slate-700 transition-colors"
                >
                  <X className="w-5 h-5" />
                </button>

                <div className="relative aspect-[16/10] md:aspect-[16/9] bg-slate-950 w-full flex items-center justify-center">
                  <img
                    src={filteredItems[lightboxIndex].image}
                    alt={filteredItems[lightboxIndex].alt}
                    className="max-h-full max-w-full object-contain"
                  />

                  {filteredItems.length > 1 && (
                    <>
                      <button
                        onClick={prevLightbox}
                        className="absolute left-4 top-1/2 -translate-y-1/2 p-3 rounded-full bg-slate-800/80 text-white hover:bg-sky-500 hover:text-slate-950 transition-all"
                      >
                        <ChevronLeft className="w-6 h-6" />
                      </button>
                      <button
                        onClick={nextLightbox}
                        className="absolute right-4 top-1/2 -translate-y-1/2 p-3 rounded-full bg-slate-800/80 text-white hover:bg-sky-500 hover:text-slate-950 transition-all"
                      >
                        <ChevronRight className="w-6 h-6" />
                      </button>
                    </>
                  )}
                </div>

                <div className="p-6 bg-slate-900 border-t border-slate-800 space-y-2">
                  <div className="flex items-center justify-between gap-4">
                    <span
                      className={`text-[11px] font-mono font-bold px-3 py-1 rounded-full border ${getBadgeStyle(
                        filteredItems[lightboxIndex].category
                      )}`}
                    >
                      {filteredItems[lightboxIndex].category}
                    </span>
                    <span className="text-xs font-mono text-slate-400">
                      {filteredItems[lightboxIndex].date}
                    </span>
                  </div>

                  <h3 className="text-lg font-bold font-heading text-white">
                    {filteredItems[lightboxIndex].title}
                  </h3>

                  <p className="text-xs text-slate-300 font-light">
                    {filteredItems[lightboxIndex].detail}
                  </p>
                </div>
              </div>
            </motion.div>
          )}
        </AnimatePresence>

        <Footer />
        <AiAdmissionAssistant />
      </div>
    </SmoothScroll>
  );
}
