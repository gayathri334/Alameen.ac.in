"use client";

import { useState } from "react";
import Image from "next/image";
import Link from "next/link";
import SmoothScroll from "@/components/layout/SmoothScroll";
import Navbar from "@/components/layout/Navbar";
import Footer from "@/components/layout/Footer";
import AiAdmissionAssistant from "@/components/ai/AiAdmissionAssistant";
import {
  BookOpen,
  Library as LibraryIcon,
  Globe,
  FileText,
  CheckCircle2,
  X,
  ChevronLeft,
  ChevronRight,
  Maximize2
} from "lucide-react";
import { motion, AnimatePresence } from "framer-motion";

const LIBRARY_STATISTICS = [
  { parameter: "Carpet Area of Library (in sqm)", details: "403.35" },
  { parameter: "Reading Room Seating Capacity", details: "150" },
  { parameter: "Working Hours", details: "On Week Days – 8:30 AM to 7:00 PM / On Holidays – 9:00 AM to 1:00 PM" },
  { parameter: "Reprographic Facility", details: "Yes" },
  { parameter: "Number of Multimedia PCs", details: "30" },
  { parameter: "Digital Library Subscriptions", details: "IEEE, Springer, DELNET, Magzter, NDL, e-Shodh Sindhu, NPTEL, Z-Library" },
  { parameter: "Titles", details: "4,513" },
  { parameter: "Volumes", details: "20,285" },
  { parameter: "Reference Books", details: "1,350" },
  { parameter: "Journals (National & International)", details: "126" },
  { parameter: "Journals (Back Volumes)", details: "1,739" },
  { parameter: "Magazines", details: "5" },
  { parameter: "Dailies (Newspapers)", details: "5" },
  { parameter: "Educational CDs", details: "1,350" }
];

const E_RESOURCES = [
  { name: "IEEE", tag: "E-Journals" },
  { name: "Springer", tag: "E-Books & Journals" },
  { name: "Magzter", tag: "Digital Magazines" },
  { name: "DELNET", tag: "Network Resource" },
  { name: "National Digital Library of India (NDL)", tag: "National Portal" },
  { name: "e-Shodh Sindhu", tag: "Consortium" },
  { name: "NPTEL", tag: "Video Courses" },
  { name: "OPAC", tag: "Catalog System" }
];

const LAWS_OF_LIBRARY_SCIENCE = [
  "Books Are For Use",
  "Every Reader His / Her Book",
  "Every Book Its Reader",
  "Save The Time Of The Reader",
  "The Library Is A Growing Organism"
];

const LIBRARY_IMAGES = [
  "/images/library/lib-1.jpg",
  "/images/library/lib-2.jpg",
  "/images/library/lib-3.jpg",
  "/images/library/lib-4.jpg"
];

export default function LibraryFacilityPage() {
  const [activeImageIndex, setActiveImageIndex] = useState<number | null>(null);

  const handlePrevImage = (e: React.MouseEvent) => {
    e.stopPropagation();
    if (activeImageIndex === null) return;
    setActiveImageIndex(
      (prev) => (prev === 0 ? LIBRARY_IMAGES.length - 1 : (prev as number) - 1)
    );
  };

  const handleNextImage = (e: React.MouseEvent) => {
    e.stopPropagation();
    if (activeImageIndex === null) return;
    setActiveImageIndex(
      (prev) => (prev === LIBRARY_IMAGES.length - 1 ? 0 : (prev as number) + 1)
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
              <span className="text-rose-400 font-bold">Library</span>
            </div>

            <span className="text-xs uppercase tracking-widest text-rose-400 font-bold font-mono">
              FACILITY
            </span>
            <h1 className="text-3xl md:text-5xl font-extrabold font-heading text-white uppercase tracking-tight">
              CENTRAL <span className="text-rose-400">LIBRARY</span>
            </h1>
          </div>
        </div>

        {/* MAIN CONTENT */}
        <section className="py-12 max-w-6xl mx-auto px-4 md:px-6 space-y-10">
          {/* SECTION 1: OVERVIEW CARD */}
          <motion.div
            initial={{ opacity: 0, y: 15 }}
            animate={{ opacity: 1, y: 0 }}
            className="p-8 rounded-3xl bg-white border border-slate-200 shadow-sm space-y-4"
          >
            <div className="flex items-center gap-3">
              <div className="p-3 rounded-2xl bg-rose-50 text-rose-600 border border-rose-200">
                <BookOpen className="w-6 h-6" />
              </div>
              <h2 className="text-xl font-bold font-heading text-slate-900">
                Central Library Overview
              </h2>
            </div>
            <p className="text-slate-700 text-sm md:text-base leading-relaxed font-light">
              The Central Library at Al-Ameen Engineering College serves as a hub of knowledge and learning, offering an extensive collection of academic resources, digital subscriptions, and a spacious reading environment to support student and faculty research.
            </p>
          </motion.div>

          {/* SECTION 2: LIBRARY STATISTICS TABLE */}
          <div className="p-8 rounded-3xl bg-white border border-slate-200 shadow-sm space-y-6">
            <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-2 border-b border-slate-100 pb-4">
              <div>
                <span className="text-xs font-mono font-bold text-rose-600 uppercase">
                  CENTRAL LIBRARY
                </span>
                <h2 className="text-2xl font-bold font-heading text-slate-900 mt-0.5">
                  Central Library — Key Statistics
                </h2>
              </div>
            </div>

            <div className="overflow-x-auto rounded-2xl border border-slate-200">
              <table className="w-full text-left text-xs md:text-sm border-collapse">
                <thead>
                  <tr className="bg-slate-900 text-white font-heading uppercase text-xs tracking-wider">
                    <th className="py-3.5 px-5 font-bold w-1/2">Parameter</th>
                    <th className="py-3.5 px-5 font-bold w-1/2">Details</th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-slate-200 font-medium">
                  {LIBRARY_STATISTICS.map((row, idx) => (
                    <tr
                      key={idx}
                      className={idx % 2 === 0 ? "bg-white" : "bg-slate-50/80"}
                    >
                      <td className="py-3 px-5 text-slate-900 font-bold font-heading">
                        {row.parameter}
                      </td>
                      <td className="py-3 px-5 text-slate-700 font-mono leading-relaxed">
                        {row.details}
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </div>

          {/* SECTION 3: DIGITAL RESOURCES LOGO GRID */}
          <div className="p-8 rounded-3xl bg-white border border-slate-200 shadow-sm space-y-6">
            <div className="border-b border-slate-100 pb-4">
              <span className="text-xs font-mono font-bold text-rose-600 uppercase">
                E-RESOURCES
              </span>
              <h2 className="text-2xl font-bold font-heading text-slate-900 mt-0.5">
                Digital Library Subscriptions &amp; Resources
              </h2>
            </div>

            <div className="grid grid-cols-2 sm:grid-cols-2 md:grid-cols-4 gap-4">
              {E_RESOURCES.map((item, idx) => (
                <motion.div
                  key={idx}
                  whileHover={{ y: -4 }}
                  transition={{ duration: 0.2 }}
                  className="p-5 rounded-2xl bg-white border border-slate-200 shadow-sm hover:shadow-md flex flex-col items-center justify-center text-center space-y-2 h-32 transition-all"
                >
                  <div className="p-2 rounded-xl bg-slate-100 text-slate-800 font-black font-heading text-sm md:text-base tracking-wide w-full border border-slate-200">
                    {item.name}
                  </div>
                  <span className="text-[11px] font-mono text-rose-600 font-semibold uppercase">
                    {item.tag}
                  </span>
                </motion.div>
              ))}
            </div>
          </div>

          {/* SECTION 4: LAWS OF LIBRARY SCIENCE */}
          <div className="p-8 rounded-3xl bg-white border-l-4 border-l-rose-500 border border-slate-200 shadow-sm space-y-6">
            <div className="border-b border-slate-100 pb-3">
              <span className="text-xs font-mono font-bold text-rose-600 uppercase">
                FOUNDATIONAL PRINCIPLES
              </span>
              <h2 className="text-2xl font-bold font-heading text-slate-900 mt-0.5">
                Laws of Library Science
              </h2>
            </div>

            <ul className="space-y-3 pt-1">
              {LAWS_OF_LIBRARY_SCIENCE.map((law, idx) => (
                <li
                  key={idx}
                  className="flex items-center gap-3 text-slate-800 text-sm md:text-base font-semibold font-heading"
                >
                  <span className="w-2 h-2 rounded-full bg-rose-500 shrink-0" />
                  <span>{law}</span>
                </li>
              ))}
            </ul>

            <div className="text-right text-xs md:text-sm font-mono italic text-slate-500 pt-2 border-t border-slate-100">
              — Dr. S. R. Ranganathan
            </div>
          </div>

          {/* SECTION 5: PHOTO GALLERY SECTION */}
          <div className="p-8 rounded-3xl bg-white border border-slate-200 shadow-sm space-y-6">
            <div className="border-b border-slate-100 pb-4">
              <span className="text-xs font-mono font-bold text-rose-600 uppercase">
                GALLERY
              </span>
              <h2 className="text-2xl font-bold font-heading text-slate-900 mt-0.5">
                Inside Our Library
              </h2>
            </div>

            {/* MASONRY / GRID GALLERY (3-col desktop, 2-col tablet, 1-col mobile) */}
            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
              {LIBRARY_IMAGES.map((imgUrl, index) => (
                <motion.div
                  key={index}
                  whileHover={{ scale: 1.02 }}
                  transition={{ duration: 0.2 }}
                  onClick={() => setActiveImageIndex(index)}
                  className="aspect-[4/3] rounded-2xl overflow-hidden shadow-sm border border-slate-200 bg-slate-100 relative cursor-pointer group"
                >
                  <Image
                    src={imgUrl}
                    alt={`AEC Central Library Photo ${index + 1}`}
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
                  src={LIBRARY_IMAGES[activeImageIndex]}
                  alt="AEC Library Photo Enlarged"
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
