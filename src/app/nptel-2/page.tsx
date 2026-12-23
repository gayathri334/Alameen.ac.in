"use client";

import { useState, useEffect, useMemo } from "react";
import Image from "next/image";
import { motion, AnimatePresence } from "framer-motion";
import {
  Sparkles,
  Download,
  X,
  FileCheck,
  Award,
  Trophy,
} from "lucide-react";
import Navbar from "@/components/layout/Navbar";
import Footer from "@/components/layout/Footer";
import { NptelCertificateRecord, INITIAL_NPTEL_CERTIFICATES } from "@/lib/contentStore";

export default function Nptel2526CertificationsPage() {
  const [certificates, setCertificates] = useState<NptelCertificateRecord[]>(INITIAL_NPTEL_CERTIFICATES);
  const [activeCertificate, setActiveCertificate] = useState<NptelCertificateRecord | null>(null);

  useEffect(() => {
    fetch("/api/admin/content")
      .then((res) => res.json())
      .then((data) => {
        if (data.nptelCertificates && Array.isArray(data.nptelCertificates)) {
          setCertificates(data.nptelCertificates);
        }
      })
      .catch(() => {});
  }, []);

  // Listen for Esc key to close modal
  useEffect(() => {
    const handleKeyDown = (e: KeyboardEvent) => {
      if (e.key === "Escape") {
        setActiveCertificate(null);
      }
    };
    window.addEventListener("keydown", handleKeyDown);
    return () => window.removeEventListener("keydown", handleKeyDown);
  }, []);

  // Filter certificates strictly for 2025-26 Batch
  const batchCertificates = useMemo(() => {
    return certificates.filter((c) => c.yearBatch === "2025-26");
  }, [certificates]);

  // Special Recognitions (e.g. Discipline Star)
  const specialRecognitions = useMemo(() => {
    return batchCertificates.filter((c) => c.badgeType === "Discipline Star");
  }, [batchCertificates]);

  // Standard course certificates
  const standardCertificates = useMemo(() => {
    return batchCertificates.filter((c) => c.badgeType !== "Discipline Star");
  }, [batchCertificates]);

  return (
    <div className="min-h-screen bg-slate-50 text-slate-900 flex flex-col selection:bg-sky-500 selection:text-white font-sans">
      <Navbar />

      {/* Hero Header Section (Standard Dark Navy Theme) */}
      <section className="bg-gradient-to-r from-slate-950 via-slate-900 to-sky-950 pt-16 pb-16 border-b border-slate-800 text-white relative overflow-hidden">
        {/* Subtle Diagonal Accent Bars */}
        <div className="absolute top-0 left-0 w-32 h-2 bg-gradient-to-r from-sky-400 to-blue-600 transform -rotate-45 -translate-x-10 translate-y-6 opacity-40 pointer-events-none" />
        <div className="absolute top-0 right-0 w-48 h-2 bg-gradient-to-r from-amber-400 to-yellow-500 transform rotate-45 translate-x-12 translate-y-8 opacity-30 pointer-events-none" />

        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
          <div className="max-w-3xl space-y-4">
            {/* Breadcrumb Trail */}
            <div className="flex items-center gap-2 text-xs font-mono text-slate-400 mb-2">
              <span>NPTEL</span>
              <span>&gt;</span>
              <span className="text-sky-400 font-bold">2025–2026</span>
            </div>

            <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-sky-500/10 border border-sky-500/30 text-sky-400 text-xs font-mono font-bold uppercase tracking-wider">
              <Sparkles className="w-3.5 h-3.5" />
              <span>NPTEL CERTIFICATIONS</span>
            </div>

            <h1 className="text-3xl sm:text-4xl md:text-5xl font-black font-heading text-white tracking-tight leading-tight uppercase">
              NPTEL <span className="text-sky-400">2025 – 2026</span>
            </h1>

            <p className="text-slate-300 text-sm sm:text-base font-light leading-relaxed">
              Certificate gallery showcasing student achievements and faculty honors in NPTEL online courses for the 2025–26 academic batch.
            </p>

            {/* Info-Chip Row */}
            <div className="flex flex-wrap items-center gap-3 pt-2">
              <span className="inline-flex items-center gap-1.5 px-3 py-1 rounded-md bg-slate-800/90 border border-slate-700 text-xs font-mono text-sky-300 font-semibold">
                <FileCheck className="w-3.5 h-3.5 text-sky-400" /> Certificates: {batchCertificates.length}
              </span>
              <span className="inline-flex items-center gap-1.5 px-3 py-1 rounded-md bg-slate-800/90 border border-slate-700 text-xs font-mono text-amber-300 font-semibold">
                <Award className="w-3.5 h-3.5 text-amber-400" /> Batch: 2025–26
              </span>
            </div>
          </div>
        </div>
      </section>

      {/* Main Content Area */}
      <main className="flex-1 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12 w-full space-y-12">
        {/* Special Recognitions Banner (Discipline Star) */}
        {specialRecognitions.length > 0 && (
          <section className="space-y-4">
            <div className="flex items-center gap-2">
              <Trophy className="w-5 h-5 text-amber-600" />
              <h2 className="text-lg font-extrabold font-heading text-slate-900 uppercase tracking-wider">
                Recognitions &amp; Honor Achievements
              </h2>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
              {specialRecognitions.map((rec) => (
                <div
                  key={rec.id}
                  onClick={() => setActiveCertificate(rec)}
                  className="bg-gradient-to-r from-amber-500/10 via-white to-white border-2 border-amber-400 rounded-3xl p-6 shadow-xl hover:shadow-2xl hover:scale-[1.01] transition-all duration-300 flex flex-col sm:flex-row items-center gap-6 cursor-pointer relative overflow-hidden group"
                >
                  <div className="absolute top-0 right-0 bg-amber-500 text-slate-950 text-[10px] font-black uppercase px-3 py-1 rounded-bl-xl shadow-md font-mono flex items-center gap-1">
                    <Sparkles className="w-3 h-3 text-slate-950" />
                    <span>NPTEL Discipline Star</span>
                  </div>

                  <div className="relative w-28 h-28 rounded-2xl overflow-hidden bg-slate-100 border border-amber-300 shrink-0 shadow-md">
                    <Image
                      src={rec.imageUrl}
                      alt={rec.name}
                      fill
                      className="object-cover group-hover:scale-105 transition-transform duration-500"
                    />
                  </div>

                  <div className="space-y-2 flex-1 text-center sm:text-left">
                    <div className="inline-flex items-center gap-1.5 px-2.5 py-0.5 rounded-full bg-amber-100 text-amber-900 font-mono text-[10px] font-bold border border-amber-300">
                      <Award className="w-3 h-3 text-amber-600" /> National Honor Badge
                    </div>

                    <h3 className="font-heading font-extrabold text-xl text-slate-900">
                      {rec.name}
                    </h3>

                    <p className="text-xs text-slate-700 font-medium">
                      {rec.courseTitle}
                    </p>

                    <p className="text-[11px] text-slate-500 font-mono">
                      {rec.institute} • {rec.duration}
                    </p>
                  </div>
                </div>
              ))}
            </div>
          </section>
        )}

        {/* Certificate Image Cards Grid (3 Cols Desktop, 2 Tablet, 1 Mobile) */}
        <section>
          {specialRecognitions.length > 0 && (
            <h2 className="text-base font-extrabold font-heading text-slate-800 uppercase tracking-wider mb-6">
              Course Completion Certificates
            </h2>
          )}

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8 sm:gap-10">
            {standardCertificates.map((cert) => (
              <motion.div
                key={cert.id}
                initial={{ opacity: 0, y: 15 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.25 }}
                onClick={() => setActiveCertificate(cert)}
                className="bg-white rounded-2xl border border-slate-200/90 shadow-md hover:shadow-2xl hover:scale-[1.02] hover:border-sky-400 transition-all duration-300 overflow-hidden cursor-pointer group relative flex flex-col"
              >
                {/* Full Certificate Image */}
                <div className="relative aspect-[4/3] w-full bg-slate-100">
                  <Image
                    src={cert.imageUrl}
                    alt={`NPTEL certificate — ${cert.name} — ${cert.courseTitle}`}
                    fill
                    sizes="(max-width: 768px) 100vw, (max-width: 1200px) 50vw, 33vw"
                    className="object-cover group-hover:scale-105 transition-transform duration-500"
                    loading="lazy"
                  />

                  {/* Subtle Hover Overlay */}
                  <div className="absolute inset-0 bg-slate-950/40 opacity-0 group-hover:opacity-100 transition-opacity duration-300 flex items-center justify-center p-4">
                    <span className="text-white text-xs font-bold flex items-center gap-2 bg-slate-900/90 px-4 py-2 rounded-xl shadow-lg backdrop-blur-md border border-white/20">
                      <FileCheck className="w-4 h-4 text-sky-400" /> Click to View Certificate
                    </span>
                  </div>

                  {/* Honor Badge Overlay if present */}
                  {cert.badgeType && cert.badgeType !== "Successfully Completed" && (
                    <div className="absolute top-3 right-3 bg-amber-500 text-slate-950 text-[10px] font-black uppercase tracking-wider px-2.5 py-1 rounded-full shadow-md flex items-center gap-1 border border-amber-300 z-10">
                      <Award className="w-3 h-3 text-slate-950" />
                      <span>{cert.badgeType}</span>
                    </div>
                  )}
                </div>
              </motion.div>
            ))}
          </div>
        </section>
      </main>

      {/* Image-Only Lightbox Modal */}
      <AnimatePresence>
        {activeCertificate && (
          <div
            onClick={() => setActiveCertificate(null)}
            className="fixed inset-0 z-50 flex items-center justify-center p-4 sm:p-6 lg:p-8 bg-slate-950/85 backdrop-blur-md cursor-pointer"
          >
            <motion.div
              initial={{ opacity: 0, scale: 0.95 }}
              animate={{ opacity: 1, scale: 1 }}
              exit={{ opacity: 0, scale: 0.95 }}
              onClick={(e) => e.stopPropagation()}
              className="relative max-w-4xl w-full max-h-[90vh] bg-transparent rounded-3xl overflow-hidden shadow-2xl flex items-center justify-center"
            >
              {/* Top-Right Action Controls (Download + Close Icon Buttons) */}
              <div className="absolute top-3 right-3 z-20 flex items-center gap-2">
                <a
                  href={activeCertificate.imageUrl}
                  download={`NPTEL_Certificate_${activeCertificate.name.replace(/\s+/g, "_")}.jpg`}
                  aria-label="Download Certificate"
                  title="Download Certificate"
                  className="w-9 h-9 rounded-full bg-slate-900/80 hover:bg-slate-950 text-white backdrop-blur-md border border-white/20 flex items-center justify-center shadow-lg transition-all duration-200 hover:scale-105 cursor-pointer"
                >
                  <Download className="w-4 h-4 text-sky-400" />
                </a>

                <button
                  onClick={() => setActiveCertificate(null)}
                  aria-label="Close Lightbox"
                  title="Close Lightbox"
                  className="w-9 h-9 rounded-full bg-slate-900/80 hover:bg-slate-950 text-white backdrop-blur-md border border-white/20 flex items-center justify-center shadow-lg transition-all duration-200 hover:scale-105 cursor-pointer"
                >
                  <X className="w-4 h-4 text-white" />
                </button>
              </div>

              {/* Centered Enlarged Certificate Image */}
              <div className="relative w-full h-full flex items-center justify-center p-2 sm:p-4 bg-slate-900/40 rounded-3xl border border-white/10 backdrop-blur-sm">
                <Image
                  src={activeCertificate.imageUrl}
                  alt={`NPTEL certificate — ${activeCertificate.name}`}
                  width={1000}
                  height={750}
                  priority
                  className="max-h-[85vh] w-auto max-w-full object-contain rounded-2xl shadow-2xl"
                />
              </div>
            </motion.div>
          </div>
        )}
      </AnimatePresence>

      <Footer />
    </div>
  );
}
