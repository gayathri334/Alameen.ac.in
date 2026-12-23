"use client";

import { useState } from "react";
import Image from "next/image";
import Link from "next/link";
import SmoothScroll from "@/components/layout/SmoothScroll";
import Navbar from "@/components/layout/Navbar";
import Footer from "@/components/layout/Footer";
import AiAdmissionAssistant from "@/components/ai/AiAdmissionAssistant";
import {
  Heart,
  Bus,
  Sparkles,
  UserCheck,
  ChevronDown,
  X,
  ChevronLeft,
  ChevronRight,
  Maximize2
} from "lucide-react";
import { motion, AnimatePresence } from "framer-motion";

interface EventModule {
  id: string;
  title: string;
  caption?: string;
  images: string[];
}

interface YearBlock {
  year: string;
  events: EventModule[];
}

const NSS_ACTIVITY_DATA: YearBlock[] = [
  {
    year: "AY 2023-2024",
    events: [
      {
        id: "blood-donation-2023",
        title: "Blood Donation Camp",
        caption: "Annual Blood Donation Drive • Conducted in association with Erode Government Hospital & Red Cross",
        images: [
          "/images/nss/nss-blood-1.jpg",
          "/images/nss/nss-blood-2.jpg",
          "/images/nss/nss-blood-3.jpg"
        ]
      },
      {
        id: "awareness-2023",
        title: "Awareness Activity — Health & Hygiene (Nearby School Outreach)",
        caption: "Community Outreach & Hygiene Awareness Session for Rural School Students",
        images: [
          "/images/nss/nss-awareness-1.jpg",
          "/images/nss/nss-awareness-2.jpg",
          "/images/nss/nss-awareness-3.jpg"
        ]
      },
      {
        id: "green-india-2023",
        title: 'Mini Project Display Program — "Green India"',
        caption: "Student Innovations & Environmental Sustainability Project Models Display",
        images: ["/images/nss/nss-6.jpg", "/images/nss/nss-1.jpg"]
      }
    ]
  },
  {
    year: "AY 2024-2025",
    events: [
      {
        id: "anti-drug-2024",
        title: "Anti-Drug Pledge",
        caption: "Campus-wide Oath & Awareness Campaign against Drug Abuse & Addiction",
        images: ["/images/nss/nss-2.jpg", "/images/nss/nss-3.jpg", "/images/nss/nss-4.jpg"]
      },
      {
        id: "dental-camp-2024",
        title: "Dental Screening Camp",
        caption: "Free Oral Health Check-up & Dental Examination Camp for Students & Staff",
        images: ["/images/nss/nss-5.jpg", "/images/nss/nss-6.jpg"]
      },
      {
        id: "yoga-camp-2024",
        title: "Yoga Training Camp",
        caption: "International Yoga Day Workshop & Guided Physical & Mental Wellness Sessions",
        images: ["/images/nss/nss-1.jpg", "/images/nss/nss-2.jpg", "/images/nss/nss-3.jpg"]
      }
    ]
  }
];

export default function NssYrcFacilityPage() {
  const [expandedYears, setExpandedYears] = useState<Record<string, boolean>>({
    "AY 2023-2024": true,
    "AY 2024-2025": true
  });
  const [activeImage, setActiveImage] = useState<string | null>(null);
  const [allPhotosList, setAllPhotosList] = useState<string[]>([]);
  const [activePhotoIdx, setActivePhotoIdx] = useState<number>(0);

  const toggleYear = (year: string) => {
    setExpandedYears((prev) => ({ ...prev, [year]: !prev[year] }));
  };

  const openLightbox = (imgUrl: string, eventImages: string[]) => {
    setAllPhotosList(eventImages);
    setActivePhotoIdx(eventImages.indexOf(imgUrl));
    setActiveImage(imgUrl);
  };

  const handlePrev = (e: React.MouseEvent) => {
    e.stopPropagation();
    if (activePhotoIdx === 0) {
      setActivePhotoIdx(allPhotosList.length - 1);
      setActiveImage(allPhotosList[allPhotosList.length - 1]);
    } else {
      setActivePhotoIdx((prev) => prev - 1);
      setActiveImage(allPhotosList[activePhotoIdx - 1]);
    }
  };

  const handleNext = (e: React.MouseEvent) => {
    e.stopPropagation();
    if (activePhotoIdx === allPhotosList.length - 1) {
      setActivePhotoIdx(0);
      setActiveImage(allPhotosList[0]);
    } else {
      setActivePhotoIdx((prev) => prev + 1);
      setActiveImage(allPhotosList[activePhotoIdx + 1]);
    }
  };

  return (
    <SmoothScroll>
      <div className="min-h-screen bg-slate-50 text-slate-900 font-sans">
        <Navbar />

        {/* HEADER (Hero Banner) */}
        <div className="bg-gradient-to-r from-slate-950 via-slate-900 to-sky-950 pt-16 pb-16 border-b border-slate-800 text-white relative overflow-hidden">
          <div className="max-w-7xl mx-auto px-4 md:px-6 space-y-4">
            {/* Breadcrumb */}
            <div className="flex items-center gap-2 text-xs font-mono text-slate-400 mb-2">
              <Link href="/" className="hover:text-white transition-colors">
                Home
              </Link>
              <span>&gt;</span>
              <span>Facilities</span>
              <span>&gt;</span>
              <span className="text-rose-400 font-bold">NSS &amp; YRC</span>
            </div>

            <span className="text-xs uppercase tracking-widest text-rose-400 font-bold font-mono">
              FACILITY
            </span>
            <h1 className="text-3xl md:text-5xl font-extrabold font-heading text-white uppercase tracking-tight">
              NSS &amp; <span className="text-rose-400">YOUTH RED CROSS</span>
            </h1>
          </div>
        </div>

        {/* MAIN CONTENT */}
        <section className="py-12 max-w-6xl mx-auto px-4 md:px-6 space-y-10">
          {/* OVERVIEW CARD */}
          <motion.div
            initial={{ opacity: 0, y: 15 }}
            animate={{ opacity: 1, y: 0 }}
            className="p-8 rounded-3xl bg-white border border-slate-200 shadow-sm space-y-4"
          >
            <div className="flex items-center gap-3">
              <div className="p-3 rounded-2xl bg-rose-50 text-rose-600 border border-rose-200">
                <Heart className="w-6 h-6" />
              </div>
              <h2 className="text-xl font-bold font-heading text-slate-900">
                National Service Scheme &amp; Youth Red Cross
              </h2>
            </div>
            <p className="text-slate-700 text-sm md:text-base leading-relaxed font-light">
              The NSS (National Service Scheme) and YRC (Youth Red Cross) units at
              Al-Ameen Engineering College instill social responsibility,
              community service, disaster relief training, and humanitarian
              values among student volunteers.
            </p>
          </motion.div>

          {/* COMMUNITY SERVICE HIGHLIGHTS */}
          <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
            <div className="p-6 rounded-3xl bg-white border border-slate-200 shadow-sm space-y-2">
              <span className="text-xs font-mono font-bold text-rose-600 uppercase">
                Community Health
              </span>
              <h3 className="text-lg font-bold font-heading text-slate-900">
                Blood Donation Camps
              </h3>
              <p className="text-xs text-slate-600 font-light leading-relaxed">
                Annual blood donation drives conducted in association with Erode
                Government Hospital and Red Cross Blood Bank.
              </p>
            </div>
            <div className="p-6 rounded-3xl bg-white border border-slate-200 shadow-sm space-y-2">
              <span className="text-xs font-mono font-bold text-rose-600 uppercase">
                Environment
              </span>
              <h3 className="text-lg font-bold font-heading text-slate-900">
                Tree Plantation &amp; Cleanliness
              </h3>
              <p className="text-xs text-slate-600 font-light leading-relaxed">
                Swachh Bharat campaigns, campus greening, plastic awareness rallies,
                and village adoption drives.
              </p>
            </div>
            <div className="p-6 rounded-3xl bg-white border border-slate-200 shadow-sm space-y-2">
              <span className="text-xs font-mono font-bold text-rose-600 uppercase">
                Social Awareness
              </span>
              <h3 className="text-lg font-bold font-heading text-slate-900">
                Awareness Rallies
              </h3>
              <p className="text-xs text-slate-600 font-light leading-relaxed">
                Road safety campaigns, drug abuse prevention programs, and voter
                awareness rallies in rural Erode.
              </p>
            </div>
          </div>

          {/* SECTION 1: ACTIVITY TIMELINE STRUCTURE */}
          <div className="space-y-8 pt-4">
            <div className="border-b border-slate-200 pb-3">
              <span className="text-xs font-mono font-bold text-rose-600 uppercase">
                ACTIVITY REPORTS
              </span>
              <h2 className="text-2xl md:text-3xl font-black font-heading text-slate-900 mt-0.5">
                NSS &amp; YRC Event Modules
              </h2>
            </div>

            {NSS_ACTIVITY_DATA.map((yearBlock, yearIdx) => (
              <div key={yearBlock.year} className="space-y-6">
                {/* SECTION DIVIDER BETWEEN YEARS */}
                {yearIdx > 0 && (
                  <div className="relative py-4 flex items-center justify-center">
                    <div className="absolute inset-0 flex items-center">
                      <div className="w-full border-t border-slate-300" />
                    </div>
                    <span className="relative z-10 px-4 py-1.5 rounded-full bg-rose-500 text-white font-mono font-bold text-xs uppercase tracking-wider shadow-sm">
                      {yearBlock.year}
                    </span>
                  </div>
                )}

                {/* ACCORDION HEADER FOR YEAR BLOCK */}
                <button
                  onClick={() => toggleYear(yearBlock.year)}
                  className="w-full p-5 rounded-2xl bg-slate-900 text-white hover:bg-slate-800 transition-colors flex items-center justify-between shadow-md"
                >
                  <div className="flex items-center gap-3">
                    <span className="px-3 py-1 rounded-md bg-rose-500/20 text-rose-400 font-mono font-bold text-xs">
                      {yearBlock.year}
                    </span>
                    <span className="font-heading font-bold text-base md:text-lg">
                      Event Reports &amp; Photo Modules ({yearBlock.events.length} Events)
                    </span>
                  </div>
                  <ChevronDown
                    className={`w-5 h-5 text-slate-400 transition-transform duration-200 ${
                      expandedYears[yearBlock.year] ? "rotate-180 text-rose-400" : ""
                    }`}
                  />
                </button>

                {/* EVENT MODULES */}
                <AnimatePresence>
                  {expandedYears[yearBlock.year] && (
                    <motion.div
                      initial={{ opacity: 0, height: 0 }}
                      animate={{ opacity: 1, height: "auto" }}
                      exit={{ opacity: 0, height: 0 }}
                      transition={{ duration: 0.2 }}
                      className="space-y-8 pt-2"
                    >
                      {yearBlock.events.map((event) => (
                        <div
                          key={event.id}
                          className="p-8 rounded-3xl bg-white border border-slate-200 shadow-sm space-y-4"
                        >
                          {/* EVENT TITLE WITH NAVY TEXT & CORAL ACCENT UNDERLINE */}
                          <div className="space-y-1">
                            <h3 className="text-xl font-bold font-heading text-slate-900 border-b-2 border-rose-500 inline-block pb-1">
                              {event.title}
                            </h3>
                            {event.caption && (
                              <p className="text-xs font-mono text-slate-500 pt-1">
                                {event.caption}
                              </p>
                            )}
                          </div>

                          {/* PHOTO GRID: 3-col desktop, 2-col tablet, 1-col mobile */}
                          <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 gap-5 pt-2">
                            {event.images.map((imgUrl, imgIdx) => (
                              <motion.div
                                key={imgIdx}
                                whileHover={{ scale: 1.02 }}
                                transition={{ duration: 0.2 }}
                                onClick={() => openLightbox(imgUrl, event.images)}
                                className="aspect-[4/3] rounded-2xl overflow-hidden shadow-sm border border-slate-200 bg-slate-100 relative cursor-pointer group"
                              >
                                <Image
                                  src={imgUrl}
                                  alt={`${event.title} Photo ${imgIdx + 1}`}
                                  fill
                                  sizes="(max-width: 640px) 100vw, (max-width: 1024px) 50vw, 33vw"
                                  className="object-cover group-hover:scale-105 transition-transform duration-300"
                                  loading="lazy"
                                />
                                <div className="absolute inset-0 bg-slate-950/20 opacity-0 group-hover:opacity-100 transition-opacity duration-200 flex items-center justify-center">
                                  <div className="p-3 rounded-full bg-white/90 text-slate-900 shadow-md">
                                    <Maximize2 className="w-5 h-5" />
                                  </div>
                                </div>
                              </motion.div>
                            ))}
                          </div>
                        </div>
                      ))}
                    </motion.div>
                  )}
                </AnimatePresence>
              </div>
            ))}
          </div>

          {/* SECTION 4: FACULTY IN-CHARGE BLOCK */}
          <div className="p-8 rounded-3xl bg-white border-l-4 border-l-rose-500 border border-slate-200 shadow-sm text-center space-y-3">
            <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-rose-50 border border-rose-200 text-rose-600 text-xs font-mono font-bold uppercase">
              <UserCheck className="w-3.5 h-3.5" />
              <span>FACULTY COORDINATOR</span>
            </div>
            <div className="space-y-1">
              <h3 className="text-xl font-bold font-heading text-slate-900">
                Mrs. Devakumari
              </h3>
              <p className="text-xs md:text-sm font-mono text-slate-600">
                Department of Science and Humanities
              </p>
            </div>
          </div>
        </section>

        {/* FULLSCREEN LIGHTBOX MODAL */}
        <AnimatePresence>
          {activeImage !== null && (
            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              onClick={() => setActiveImage(null)}
              className="fixed inset-0 z-[200] bg-slate-950/90 backdrop-blur-md flex items-center justify-center p-4"
            >
              {/* CLOSE BUTTON */}
              <button
                onClick={() => setActiveImage(null)}
                className="absolute top-6 right-6 p-3 rounded-full bg-slate-800/80 text-white hover:bg-slate-700 transition-colors z-10"
                aria-label="Close Lightbox"
              >
                <X className="w-6 h-6" />
              </button>

              {/* PREV BUTTON */}
              <button
                onClick={handlePrev}
                className="absolute left-4 sm:left-8 top-1/2 -translate-y-1/2 p-3 rounded-full bg-slate-800/80 text-white hover:bg-slate-700 transition-colors z-10"
                aria-label="Previous Image"
              >
                <ChevronLeft className="w-6 h-6" />
              </button>

              {/* NEXT BUTTON */}
              <button
                onClick={handleNext}
                className="absolute right-4 sm:right-8 top-1/2 -translate-y-1/2 p-3 rounded-full bg-slate-800/80 text-white hover:bg-slate-700 transition-colors z-10"
                aria-label="Next Image"
              >
                <ChevronRight className="w-6 h-6" />
              </button>

              {/* ENLARGED IMAGE CONTAINER */}
              <div
                onClick={(e) => e.stopPropagation()}
                className="relative max-w-5xl max-h-[85vh] w-full h-full rounded-2xl overflow-hidden shadow-2xl flex items-center justify-center"
              >
                <Image
                  src={activeImage}
                  alt="AEC NSS & YRC Event Photo Enlarged"
                  fill
                  className="object-contain"
                  priority
                />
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
