"use client";

import { motion } from "framer-motion";
import { ArrowRight, Award, Download, CheckCircle2 } from "lucide-react";
import Link from "next/link";
import { COLLEGE_INFO } from "@/data/collegeData";
import SplitText from "@/components/ui/SplitText";

export default function Hero() {
  return (
    <section className="relative min-h-[90vh] lg:min-h-screen flex items-center justify-center pt-10 pb-28 md:pb-32 overflow-hidden bg-slate-950 hero-section">
      {/* Full-bleed Campus Background Image with Ken Burns Slow Zoom */}
      <div 
        className="absolute inset-0 bg-cover bg-center bg-no-repeat z-0 animate-kenburns"
        style={{ backgroundImage: `url('/images/campus-hero.jpg')` }}
      />

      {/* Strengthened Dark Gradient Overlay for optimal text readability */}
      <div 
        className="absolute inset-0 bg-gradient-to-b from-[rgba(8,12,24,0.88)] via-[rgba(8,12,24,0.80)] to-[rgba(8,12,24,0.95)] z-0"
      />

      {/* Subtle fade/blend at bottom edge into next section (starts cleanly below the stats card) */}
      <div 
        className="absolute bottom-0 left-0 right-0 h-20 bg-gradient-to-t from-slate-50 via-slate-50/60 to-transparent z-0 pointer-events-none"
      />

      {/* Ambient Gradient Glows */}
      <div className="absolute top-1/4 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[600px] h-[600px] bg-sky-600/15 rounded-full blur-[140px] pointer-events-none z-0" />
      <div className="absolute bottom-10 right-10 w-[400px] h-[400px] bg-amber-500/10 rounded-full blur-[120px] pointer-events-none z-0" />

      <div className="max-w-7xl mx-auto px-4 md:px-6 relative z-10 text-center">
        {/* Step 1: Badge */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.5, delay: 0.1, ease: "easeOut" }}
          className="inline-flex items-center gap-2 bg-slate-900/90 border border-sky-500/40 text-sky-300 px-4 py-2 rounded-full text-xs font-semibold uppercase tracking-wider mb-8 backdrop-blur-md shadow-xl hero-top-badge"
        >
          <Award className="w-4 h-4 text-amber-400" />
          <span>Autonomous Institution • Counseling Code: {COLLEGE_INFO.counselingCode}</span>
        </motion.div>

        {/* Step 2: Hero Title (GSAP SplitText Character Animation) */}
        <div className="hero-heading-wrapper flex flex-col items-center justify-center w-full text-center max-w-5xl mx-auto my-4">
          <SplitText
            tag="h1"
            text="AL-AMEEN"
            className="hero-heading-line1 text-4xl sm:text-5xl md:text-6xl lg:text-7xl xl:text-8xl font-extrabold font-heading text-white tracking-tight uppercase leading-none drop-shadow-2xl mb-1.5 sm:mb-3"
            splitType="chars"
            delay={40}
            duration={0.8}
            ease="power3.out"
            from={{ opacity: 0, y: 40 }}
            to={{ opacity: 1, y: 0 }}
            textAlign="center"
          />
          <SplitText
            tag="h1"
            text="ENGINEERING COLLEGE"
            className="hero-heading-line2 text-3xl sm:text-4xl md:text-5xl lg:text-6xl xl:text-7xl font-extrabold font-heading text-sky-400 tracking-tight uppercase leading-none drop-shadow-2xl"
            splitType="chars"
            delay={30}
            duration={0.8}
            ease="power3.out"
            from={{ opacity: 0, y: 40 }}
            to={{ opacity: 1, y: 0 }}
            textAlign="center"
          />
        </div>

        {/* Step 3: Subtitle */}
        <motion.p
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6, delay: 0.4, ease: "easeOut" }}
          className="text-base md:text-xl font-normal max-w-3xl mx-auto mt-6 leading-relaxed hero-subtext"
        >
          Premier Autonomous Engineering College in Erode, Tamil Nadu. Empowering students through industry-aligned curriculum, cutting-edge research labs, and 100% placement excellence.
        </motion.p>

        {/* Step 4: Key Highlights Pills */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6, delay: 0.55, ease: "easeOut" }}
          className="flex flex-wrap items-center justify-center gap-4 mt-8 text-xs font-medium"
        >
          <span className="hero-pill flex items-center gap-1.5 px-4 py-2 rounded-xl border">
            <CheckCircle2 className="w-4 h-4 text-emerald-400" /> AICTE Approved
          </span>
          <span className="hero-pill flex items-center gap-1.5 px-4 py-2 rounded-xl border">
            <CheckCircle2 className="w-4 h-4 text-emerald-400" /> Anna University Affiliated
          </span>
          <span className="hero-pill flex items-center gap-1.5 px-4 py-2 rounded-xl border">
            <CheckCircle2 className="w-4 h-4 text-amber-400" /> NAAC Accredited
          </span>
        </motion.div>

        {/* Step 5: Action Buttons */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6, delay: 0.7, ease: "easeOut" }}
          className="flex flex-wrap items-center justify-center gap-4 mt-10"
        >
          <Link
            href="/admissions"
            className="btn-shimmer group relative inline-flex items-center gap-3 bg-gradient-to-r from-sky-600 via-sky-500 to-blue-600 text-white font-bold text-sm md:text-base px-8 py-4 rounded-2xl shadow-2xl shadow-sky-500/30 hover:scale-[1.03] active:scale-[0.98] transition-all duration-200"
          >
            <span>Apply For Admission 2026</span>
            <ArrowRight className="w-5 h-5 group-hover:translate-x-1 transition-transform" />
          </Link>

          <a
            href="/wp-content/uploads/2026/07/13th-Graduation-Day-Invitation.pdf"
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center gap-2.5 bg-slate-900 hover:bg-slate-800 text-slate-200 font-semibold text-sm md:text-base px-7 py-4 rounded-2xl border border-slate-800 hover:border-slate-700 hover:scale-[1.02] active:scale-[0.98] transition-all duration-200"
          >
            <Download className="w-5 h-5 text-amber-400" />
            <span>Graduation Invite PDF</span>
          </a>
        </motion.div>

        {/* Step 6: Quick Stats Strip (Dedicated Frosted Dark Card with High-Contrast Text & Divider Lines) */}
        <motion.div
          initial={{ opacity: 0, y: 25 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.7, delay: 0.85, ease: "easeOut" }}
          className="grid grid-cols-2 md:grid-cols-4 max-w-4xl mx-auto mt-14 p-5 sm:p-6 rounded-2xl md:rounded-3xl bg-slate-900/95 backdrop-blur-md border border-slate-800/90 shadow-2xl shadow-slate-950/80 divide-y divide-slate-800/80 md:divide-y-0 md:divide-x relative z-20"
        >
          <div className="px-3 py-3 md:py-1 text-center">
            <span className="block text-2xl md:text-3xl font-extrabold font-heading text-white tracking-tight">100%</span>
            <span className="text-xs text-slate-300 font-medium mt-1 block">Placement Assistance</span>
          </div>
          <div className="px-3 py-3 md:py-1 text-center">
            <span className="block text-2xl md:text-3xl font-extrabold font-heading text-sky-400 tracking-tight">11+</span>
            <span className="text-xs text-slate-300 font-medium mt-1 block">UG &amp; PG Programs</span>
          </div>
          <div className="px-3 py-3 md:py-1 text-center">
            <span className="block text-2xl md:text-3xl font-extrabold font-heading text-amber-400 tracking-tight">12 LPA</span>
            <span className="text-xs text-slate-300 font-medium mt-1 block">Highest Package</span>
          </div>
          <div className="px-3 py-3 md:py-1 text-center">
            <span className="block text-2xl md:text-3xl font-extrabold font-heading text-emerald-400 tracking-tight">65+</span>
            <span className="text-xs text-slate-300 font-medium mt-1 block">Tier-1 Recruiters</span>
          </div>
        </motion.div>
      </div>
    </section>
  );
}
