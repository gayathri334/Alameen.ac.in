"use client";

import { useState, useEffect } from "react";
import { motion, AnimatePresence } from "framer-motion";
import Image from "next/image";
import Link from "next/link";
import { X, CheckCircle2, ArrowRight, Award, TrendingUp, Building2, GraduationCap } from "lucide-react";
import { PopupSettings, INITIAL_POPUP_SETTINGS } from "@/lib/contentStore";

export default function AdmissionPopupModal() {
  const [isOpen, setIsOpen] = useState(false);
  const [settings, setSettings] = useState<PopupSettings>(INITIAL_POPUP_SETTINGS);

  useEffect(() => {
    fetch("/api/admin/content")
      .then((res) => res.json())
      .then((data) => {
        if (data.popupSettings) {
          setSettings(data.popupSettings);
          // If status is hidden, do not display popup
          if (data.popupSettings.status === "hidden") {
            setIsOpen(false);
            return;
          }
        }
      })
      .catch(() => {});

    // Check if user already closed popup during current browser session
    const dismissed = sessionStorage.getItem("aec_popup_dismissed");
    if (!dismissed) {
      const timer = setTimeout(() => {
        setIsOpen(true);
      }, 700);
      return () => clearTimeout(timer);
    }
  }, []);

  const handleClose = () => {
    setIsOpen(false);
    sessionStorage.setItem("aec_popup_dismissed", "true");
  };

  // Keyboard Escape listener
  useEffect(() => {
    const handleKeyDown = (e: KeyboardEvent) => {
      if (e.key === "Escape") handleClose();
    };
    if (isOpen) {
      window.addEventListener("keydown", handleKeyDown);
    }
    return () => window.removeEventListener("keydown", handleKeyDown);
  }, [isOpen]);

  if (settings.status === "hidden") return null;

  const renderIcon = (iconType: string) => {
    switch (iconType) {
      case "award":
        return <Award className="w-6 h-6 text-amber-500 shrink-0" />;
      case "trending-up":
        return <TrendingUp className="w-6 h-6 text-sky-600 shrink-0" />;
      case "building":
        return <Building2 className="w-6 h-6 text-emerald-600 shrink-0" />;
      case "graduation-cap":
      default:
        return <GraduationCap className="w-6 h-6 text-indigo-600 shrink-0" />;
    }
  };

  return (
    <AnimatePresence>
      {isOpen && (
        <div className="fixed inset-0 z-50 flex items-center justify-center p-4 sm:p-6 overflow-y-auto">
          {/* Backdrop Blur Overlay */}
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.25 }}
            onClick={handleClose}
            className="fixed inset-0 bg-slate-950/65 backdrop-blur-md"
          />

          {/* Modal Card (16:10 ratio layout, max 900px width) */}
          <motion.div
            initial={{ opacity: 0, scale: 0.94, y: 15 }}
            animate={{ opacity: 1, scale: 1, y: 0 }}
            exit={{ opacity: 0, scale: 0.94, y: 15 }}
            transition={{ duration: 0.35, ease: [0.16, 1, 0.3, 1] }}
            className="relative z-10 w-full max-w-[900px] bg-white rounded-3xl shadow-2xl border border-slate-200/80 overflow-hidden flex flex-col my-auto"
          >
            {/* Top-Right Circular Close Button */}
            <button
              onClick={handleClose}
              aria-label="Close Announcement Modal"
              className="absolute top-4 right-4 z-30 w-9 h-9 rounded-full bg-slate-100/90 hover:bg-slate-200 text-slate-600 hover:text-slate-900 flex items-center justify-center transition-all duration-200 focus:outline-none focus:ring-2 focus:ring-slate-400 cursor-pointer shadow-sm"
            >
              <X className="w-5 h-5" />
            </button>

            {/* Main Two-Column Content Grid */}
            <div className="grid grid-cols-1 md:grid-cols-12 min-h-[420px]">
              {/* LEFT COLUMN: College Logo, Name, Bullet Highlights, CTA (7 Cols) */}
              <div className="md:col-span-7 p-6 sm:p-8 md:p-10 flex flex-col justify-between space-y-6">
                <div>
                  {/* Brand Lockup */}
                  <div className="flex items-center gap-3 mb-6">
                    <Image
                      src="/images/logo-seal.png"
                      alt="Al-Ameen Engineering College Crest"
                      width={44}
                      height={44}
                      className="w-11 h-11 object-contain shrink-0"
                    />
                    <div>
                      <h2 className="text-base sm:text-lg font-bold font-heading text-slate-900 leading-tight">
                        {settings.eyebrow || "Al-Ameen Engineering College"}
                      </h2>
                      <span className="text-[11px] font-semibold text-slate-500 uppercase tracking-widest block mt-0.5">
                        Autonomous Institution • Erode
                      </span>
                    </div>
                  </div>

                  {/* Main Announcement Heading */}
                  <h3 className="text-2xl sm:text-3xl font-extrabold text-[#1A2B4C] font-heading tracking-tight leading-snug">
                    {settings.headline} <br />
                    <span className="text-sky-600">{settings.subHeadline}</span>
                  </h3>

                  <p className="text-slate-600 text-xs sm:text-sm mt-3 font-normal leading-relaxed">
                    {settings.description}
                  </p>

                  {/* Concise Highlight Bullets */}
                  <ul className="mt-6 space-y-3 text-xs sm:text-sm text-slate-700 font-medium">
                    {(settings.bulletPoints || []).map((bullet, idx) => (
                      <li key={idx} className="flex items-center gap-2.5">
                        <CheckCircle2 className="w-4 h-4 text-emerald-600 shrink-0" />
                        <span>{bullet}</span>
                      </li>
                    ))}
                  </ul>
                </div>

                {/* Primary CTA Button */}
                <div className="pt-6 border-t border-slate-100 flex flex-col sm:flex-row items-stretch sm:items-center gap-3">
                  <Link
                    href={settings.primaryCtaLink || "/admissions"}
                    onClick={handleClose}
                    className="inline-flex items-center justify-center gap-2 bg-[#1A2B4C] hover:bg-[#0f172a] text-white font-semibold text-sm px-7 py-3.5 rounded-2xl shadow-md hover:shadow-lg transition-all duration-200 group text-center"
                  >
                    <span>{settings.primaryCtaText || "Explore Admissions 2026"}</span>
                    <ArrowRight className="w-4 h-4 group-hover:translate-x-1 transition-transform" />
                  </Link>

                  <button
                    onClick={handleClose}
                    className="text-xs font-semibold text-slate-500 hover:text-slate-800 px-4 py-3 text-center transition-colors cursor-pointer"
                  >
                    {settings.dismissText || "Dismiss"}
                  </button>
                </div>
              </div>

              {/* RIGHT COLUMN: Full-Bleed Campus Photograph with Soft Gradient Overlay (5 Cols) */}
              <div className="hidden md:block md:col-span-5 relative min-h-[420px] bg-slate-900 overflow-hidden">
                <Image
                  src={settings.imageUrl || "/images/gallery/campus-overview.jpg"}
                  alt="Al-Ameen Engineering College Campus Infrastructure"
                  fill
                  sizes="480px"
                  className="object-cover object-center transform hover:scale-105 transition-transform duration-700 ease-out"
                  priority
                />

                {/* Soft Dark Gradient Overlay (Bottom to 40% Up) */}
                <div className="absolute inset-0 bg-gradient-to-t from-slate-950/85 via-slate-950/35 to-transparent" />

                {/* Bottom Image Overlay Text */}
                <div className="absolute bottom-6 left-6 right-6 text-white space-y-1.5 z-10">
                  <span className="bg-white/95 backdrop-blur-md text-slate-950 text-[10px] font-extrabold uppercase font-mono px-3 py-1 rounded-full shadow-md border border-white/40 tracking-wider inline-block">
                    {settings.captionBadge || "CAMPUS INFRASTRUCTURE"}
                  </span>
                  <h4 className="text-sm font-bold font-heading leading-tight text-white mt-1 drop-shadow-sm">
                    {settings.imageHeadline || "Main Academic & Innovation Campus"}
                  </h4>
                </div>
              </div>
            </div>

            {/* BOTTOM STAT STRIP: 4 Simple Flat Stats */}
            <div className="bg-slate-50 border-t border-slate-100 px-6 sm:px-10 py-4 grid grid-cols-2 sm:grid-cols-4 gap-4 divide-x divide-slate-200/60">
              {(settings.stats || []).map((st, idx) => (
                <div key={idx} className="flex items-center gap-3 justify-center text-left px-2">
                  {renderIcon(st.icon)}
                  <div>
                    <span className="text-sm font-extrabold font-heading text-slate-900 block leading-none">
                      {st.value}
                    </span>
                    <span className="text-[11px] font-medium text-slate-500 block mt-0.5">
                      {st.label}
                    </span>
                  </div>
                </div>
              ))}
            </div>
          </motion.div>
        </div>
      )}
    </AnimatePresence>
  );
}
