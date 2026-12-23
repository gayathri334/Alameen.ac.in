"use client";

import { useState } from "react";
import Image from "next/image";
import Link from "next/link";
import SmoothScroll from "@/components/layout/SmoothScroll";
import Navbar from "@/components/layout/Navbar";
import Footer from "@/components/layout/Footer";
import AiAdmissionAssistant from "@/components/ai/AiAdmissionAssistant";
import {
  Trophy,
  Gamepad2,
  Flag,
  Activity,
  Dumbbell,
  CheckCircle2,
  X,
  ChevronLeft,
  ChevronRight,
  Maximize2
} from "lucide-react";
import { motion, AnimatePresence } from "framer-motion";

const SPORTS_IMAGES = [
  "/images/sports/sports-1.jpg",
  "/images/sports/sports-2.jpg",
  "/images/sports/sports-3.jpg",
  "/images/sports/sports-4.jpg"
];

export default function SportsFacilityPage() {
  const [activeImageIndex, setActiveImageIndex] = useState<number | null>(null);

  const handlePrevImage = (e: React.MouseEvent) => {
    e.stopPropagation();
    if (activeImageIndex === null) return;
    setActiveImageIndex(
      (prev) => (prev === 0 ? SPORTS_IMAGES.length - 1 : (prev as number) - 1)
    );
  };

  const handleNextImage = (e: React.MouseEvent) => {
    e.stopPropagation();
    if (activeImageIndex === null) return;
    setActiveImageIndex(
      (prev) => (prev === SPORTS_IMAGES.length - 1 ? 0 : (prev as number) + 1)
    );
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
              <span className="text-rose-400 font-bold">Sports</span>
            </div>

            <span className="text-xs uppercase tracking-widest text-rose-400 font-bold font-mono">
              FACILITY
            </span>
            <h1 className="text-3xl md:text-5xl font-extrabold font-heading text-white uppercase tracking-tight">
              SPORTS &amp; <span className="text-rose-400">ATHLETICS</span>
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
                <Trophy className="w-6 h-6" />
              </div>
              <h2 className="text-xl font-bold font-heading text-slate-900">
                Sports &amp; Physical Education Overview
              </h2>
            </div>
            <p className="text-slate-700 text-sm md:text-base leading-relaxed font-light">
              Al-Ameen Engineering College promotes physical fitness,
              sportsmanship, and athletic excellence. Our campus features
              expansive playgrounds, indoor sports facilities, outdoor courts
              for Cricket, Football, Volleyball, Basketball, and Badminton,
              alongside a dedicated modern Gymnasium.
            </p>
          </motion.div>

          {/* FACILITY HIGHLIGHTS */}
          <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
            <div className="p-6 rounded-3xl bg-white border border-slate-200 shadow-sm space-y-2">
              <span className="text-xs font-mono font-bold text-rose-600 uppercase">
                Outdoors
              </span>
              <h3 className="text-lg font-bold font-heading text-slate-900">
                Sports Grounds
              </h3>
              <p className="text-xs text-slate-600 font-light leading-relaxed">
                Full-size Cricket Ground, Football Pitch, Volleyball Courts,
                Basketball Court, and 400m Athletic Track.
              </p>
            </div>
            <div className="p-6 rounded-3xl bg-white border border-slate-200 shadow-sm space-y-2">
              <span className="text-xs font-mono font-bold text-rose-600 uppercase">
                Indoors
              </span>
              <h3 className="text-lg font-bold font-heading text-slate-900">
                Indoor Games Complex
              </h3>
              <p className="text-xs text-slate-600 font-light leading-relaxed">
                Table Tennis, Carrom, Chess arenas, and Badminton courts for
                practice and inter-collegiate tournaments.
              </p>
            </div>
            <div className="p-6 rounded-3xl bg-white border border-slate-200 shadow-sm space-y-2">
              <span className="text-xs font-mono font-bold text-rose-600 uppercase">
                Fitness
              </span>
              <h3 className="text-lg font-bold font-heading text-slate-900">
                Modern Gymnasium
              </h3>
              <p className="text-xs text-slate-600 font-light leading-relaxed">
                Equipped with modern fitness machines, weightlifting equipment,
                and dedicated trainers for students.
              </p>
            </div>
          </div>

          {/* SECTION 1: INFRASTRUCTURE HIGHLIGHT BAR */}
          <div className="p-4 rounded-2xl bg-rose-50 border border-rose-200/80 text-center text-slate-900 font-heading font-bold text-xs sm:text-sm md:text-base tracking-wide shadow-sm">
            8,000 Sq.Ft dedicated to Indoor Games | 5 Acres of Outdoor Sports Grounds
          </div>

          {/* SECTION 2: DETAILED FACILITIES GRID (2-column layout) */}
          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            {/* CARD 1 — INDOOR GAMES */}
            <motion.div
              whileHover={{ y: -4 }}
              transition={{ duration: 0.2 }}
              className="p-8 rounded-3xl bg-white border border-slate-200 shadow-sm space-y-6 flex flex-col justify-between"
            >
              <div className="space-y-4">
                <div className="flex items-center justify-between border-b border-slate-100 pb-4">
                  <div className="flex items-center gap-3">
                    <div className="p-3 rounded-2xl bg-rose-50 text-rose-600 border border-rose-200">
                      <Gamepad2 className="w-6 h-6" />
                    </div>
                    <div>
                      <span className="text-xs font-mono font-bold text-rose-600 uppercase">
                        INDOOR
                      </span>
                      <h3 className="text-xl font-bold font-heading text-slate-900">
                        Indoor Games
                      </h3>
                    </div>
                  </div>
                </div>

                <ul className="grid grid-cols-1 sm:grid-cols-2 gap-2.5 pt-1">
                  {["Chess", "Carrom", "Table Tennis"].map((item, idx) => (
                    <li
                      key={idx}
                      className="flex items-center gap-2.5 text-slate-700 text-xs md:text-sm font-medium"
                    >
                      <CheckCircle2 className="w-4 h-4 text-rose-500 shrink-0" />
                      <span>{item}</span>
                    </li>
                  ))}
                </ul>
              </div>
            </motion.div>

            {/* CARD 2 — OUTDOOR GAMES */}
            <motion.div
              whileHover={{ y: -4 }}
              transition={{ duration: 0.2 }}
              className="p-8 rounded-3xl bg-white border border-slate-200 shadow-sm space-y-6 flex flex-col justify-between"
            >
              <div className="space-y-4">
                <div className="flex items-center justify-between border-b border-slate-100 pb-4">
                  <div className="flex items-center gap-3">
                    <div className="p-3 rounded-2xl bg-rose-50 text-rose-600 border border-rose-200">
                      <Flag className="w-6 h-6" />
                    </div>
                    <div>
                      <span className="text-xs font-mono font-bold text-rose-600 uppercase">
                        OUTDOOR
                      </span>
                      <h3 className="text-xl font-bold font-heading text-slate-900">
                        Outdoor Games
                      </h3>
                    </div>
                  </div>
                </div>

                <ul className="grid grid-cols-1 sm:grid-cols-2 gap-2.5 pt-1">
                  {[
                    "Basketball Court",
                    "Volleyball Court (x2)",
                    "Cricket Ground",
                    "Badminton Court",
                    "Shuttle Court",
                    "Throw Ball Court",
                    "Kho-Kho Court",
                    "Tenni-Koit Court"
                  ].map((item, idx) => (
                    <li
                      key={idx}
                      className="flex items-center gap-2.5 text-slate-700 text-xs md:text-sm font-medium"
                    >
                      <CheckCircle2 className="w-4 h-4 text-rose-500 shrink-0" />
                      <span>{item}</span>
                    </li>
                  ))}
                </ul>
              </div>
            </motion.div>

            {/* CARD 3 — TRACK & FIELD FACILITIES */}
            <motion.div
              whileHover={{ y: -4 }}
              transition={{ duration: 0.2 }}
              className="p-8 rounded-3xl bg-white border border-slate-200 shadow-sm space-y-6 flex flex-col justify-between"
            >
              <div className="space-y-4">
                <div className="flex items-center justify-between border-b border-slate-100 pb-4">
                  <div className="flex items-center gap-3">
                    <div className="p-3 rounded-2xl bg-rose-50 text-rose-600 border border-rose-200">
                      <Activity className="w-6 h-6" />
                    </div>
                    <div>
                      <span className="text-xs font-mono font-bold text-rose-600 uppercase">
                        ATHLETICS
                      </span>
                      <h3 className="text-xl font-bold font-heading text-slate-900">
                        Track &amp; Field Facilities
                      </h3>
                    </div>
                  </div>
                </div>

                <ul className="grid grid-cols-1 gap-2.5 pt-1">
                  {[
                    "400m Track",
                    "Long Jump Runway and Pit",
                    "Shot-put Circle with Sector",
                    "Javelin Throw Runway and Sector"
                  ].map((item, idx) => (
                    <li
                      key={idx}
                      className="flex items-center gap-2.5 text-slate-700 text-xs md:text-sm font-medium"
                    >
                      <CheckCircle2 className="w-4 h-4 text-rose-500 shrink-0" />
                      <span>{item}</span>
                    </li>
                  ))}
                </ul>
              </div>
            </motion.div>

            {/* CARD 4 — GYMNASIUM EQUIPMENT */}
            <motion.div
              whileHover={{ y: -4 }}
              transition={{ duration: 0.2 }}
              className="p-8 rounded-3xl bg-white border border-slate-200 shadow-sm space-y-6 flex flex-col justify-between"
            >
              <div className="space-y-4">
                <div className="flex items-center justify-between border-b border-slate-100 pb-4">
                  <div className="flex items-center gap-3">
                    <div className="p-3 rounded-2xl bg-rose-50 text-rose-600 border border-rose-200">
                      <Dumbbell className="w-6 h-6" />
                    </div>
                    <div>
                      <span className="text-xs font-mono font-bold text-rose-600 uppercase">
                        FITNESS
                      </span>
                      <h3 className="text-xl font-bold font-heading text-slate-900">
                        Gymnasium Equipment
                      </h3>
                    </div>
                  </div>
                </div>

                <ul className="grid grid-cols-1 sm:grid-cols-2 gap-2.5 pt-1">
                  {[
                    "Lat Pull Down",
                    "Peck Rear Delt",
                    "Leg Extension & Leg Curl",
                    "Bicep Curl Bench",
                    "Adjustable Bench Press",
                    "Flat Bench Plates",
                    "Dumbbell Rod",
                    "Gym Sand Bag (4 Feet)",
                    "Thumbles & Rod Stand",
                    "Single Bar / Double Bar",
                    "Treadmill",
                    "Orbitrek"
                  ].map((item, idx) => (
                    <li
                      key={idx}
                      className="flex items-center gap-2.5 text-slate-700 text-xs md:text-sm font-medium"
                    >
                      <CheckCircle2 className="w-4 h-4 text-rose-500 shrink-0" />
                      <span>{item}</span>
                    </li>
                  ))}
                </ul>
              </div>
            </motion.div>
          </div>

          {/* SECTION 3: PHOTO GALLERY SECTION */}
          <div className="p-8 rounded-3xl bg-white border border-slate-200 shadow-sm space-y-6">
            <div className="border-b border-slate-100 pb-4">
              <span className="text-xs font-mono font-bold text-rose-600 uppercase">
                GALLERY
              </span>
              <h2 className="text-2xl font-bold font-heading text-slate-900 mt-0.5">
                Glimpses of Our Sports Facilities
              </h2>
            </div>

            {/* MASONRY / GRID GALLERY (3-col desktop, 2-col tablet, 1-col mobile) */}
            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
              {SPORTS_IMAGES.map((imgUrl, index) => (
                <motion.div
                  key={index}
                  whileHover={{ scale: 1.02 }}
                  transition={{ duration: 0.2 }}
                  onClick={() => setActiveImageIndex(index)}
                  className="aspect-[4/3] rounded-2xl overflow-hidden shadow-sm border border-slate-200 bg-slate-100 relative cursor-pointer group"
                >
                  <Image
                    src={imgUrl}
                    alt={`AEC Sports Facility Photo ${index + 1}`}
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
        </section>

        {/* FULLSCREEN LIGHTBOX MODAL */}
        <AnimatePresence>
          {activeImageIndex !== null && (
            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              onClick={() => setActiveImageIndex(null)}
              className="fixed inset-0 z-[200] bg-slate-950/90 backdrop-blur-md flex items-center justify-center p-4"
            >
              {/* CLOSE BUTTON */}
              <button
                onClick={() => setActiveImageIndex(null)}
                className="absolute top-6 right-6 p-3 rounded-full bg-slate-800/80 text-white hover:bg-slate-700 transition-colors z-10"
                aria-label="Close Lightbox"
              >
                <X className="w-6 h-6" />
              </button>

              {/* PREV BUTTON */}
              <button
                onClick={handlePrevImage}
                className="absolute left-4 sm:left-8 top-1/2 -translate-y-1/2 p-3 rounded-full bg-slate-800/80 text-white hover:bg-slate-700 transition-colors z-10"
                aria-label="Previous Image"
              >
                <ChevronLeft className="w-6 h-6" />
              </button>

              {/* NEXT BUTTON */}
              <button
                onClick={handleNextImage}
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
                  src={SPORTS_IMAGES[activeImageIndex]}
                  alt="AEC Sports Facility Photo Enlarged"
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
