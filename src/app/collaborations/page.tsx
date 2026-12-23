"use client";

import Image from "next/image";
import Link from "next/link";
import SmoothScroll from "@/components/layout/SmoothScroll";
import Navbar from "@/components/layout/Navbar";
import Footer from "@/components/layout/Footer";
import AiAdmissionAssistant from "@/components/ai/AiAdmissionAssistant";
import { Handshake, FileText, ArrowRight, Sparkles, CheckCircle2, Building } from "lucide-react";
import { motion } from "framer-motion";

export default function CollaborationsLandingPage() {
  return (
    <SmoothScroll>
      <div className="min-h-screen bg-slate-50 text-slate-900 font-sans">
        <Navbar />

        {/* SECTION 1: HERO HEADER (Dark Navy Theme - NPTEL Style) */}
        <section className="bg-gradient-to-r from-slate-950 via-slate-900 to-sky-950 pt-16 pb-16 border-b border-slate-800 text-white relative overflow-hidden">
          <div className="absolute top-0 left-0 w-32 h-2 bg-gradient-to-r from-sky-400 to-blue-600 transform -rotate-45 -translate-x-10 translate-y-6 opacity-40 pointer-events-none" />
          <div className="absolute top-0 right-0 w-48 h-2 bg-gradient-to-r from-amber-400 to-yellow-500 transform rotate-45 translate-x-12 translate-y-8 opacity-30 pointer-events-none" />

          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10 space-y-4">
            {/* Breadcrumb Trail */}
            <div className="flex items-center gap-2 text-xs font-mono text-slate-400 mb-2">
              <Link href="/" className="hover:text-white transition-colors">About</Link>
              <span>&gt;</span>
              <span className="text-sky-400 font-bold">Collaborations</span>
            </div>

            <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-sky-500/10 border border-sky-500/30 text-sky-400 text-xs font-mono font-bold uppercase tracking-wider">
              <Sparkles className="w-3.5 h-3.5" />
              <span>🤝 INDUSTRY &amp; ACADEMIC PARTNERSHIPS</span>
            </div>

            <h1 className="text-3xl sm:text-4xl md:text-5xl font-black font-heading text-white tracking-tight leading-tight uppercase">
              COLLABORATIONS
            </h1>

            <p className="text-slate-300 text-sm sm:text-base font-light leading-relaxed max-w-3xl">
              Al-Ameen Engineering College partners with leading industry and academic organizations to enhance student training, upskilling, and placement opportunities.
            </p>

            {/* Stat Badges */}
            <div className="flex flex-wrap items-center gap-3 pt-2">
              <span className="inline-flex items-center gap-1.5 px-3 py-1 rounded-md bg-slate-800/90 border border-slate-700 text-xs font-mono text-sky-300 font-semibold">
                <FileText className="w-3.5 h-3.5 text-sky-400" /> 📄 Active MoUs: 2
              </span>
              <span className="inline-flex items-center gap-1.5 px-3 py-1 rounded-md bg-slate-800/90 border border-slate-700 text-xs font-mono text-emerald-300 font-semibold">
                <Building className="w-3.5 h-3.5 text-emerald-400" /> 🏢 Partner Organizations: 2
              </span>
            </div>
          </div>
        </section>

        {/* MAIN CONTAINER */}
        <section className="py-16 max-w-4xl mx-auto px-4 md:px-6">
          <motion.div
            initial={{ opacity: 0, y: 15 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.3 }}
          >
            <Link
              href="/2026-mous/"
              className="p-8 md:p-10 rounded-3xl bg-white border border-slate-200 shadow-sm hover:shadow-md hover:border-sky-300 hover:scale-[1.01] transition-all duration-300 flex flex-col md:flex-row items-start md:items-center justify-between gap-6 group"
            >
              <div className="space-y-3 max-w-2xl">
                <div className="w-14 h-14 rounded-2xl bg-sky-50 text-sky-600 border border-sky-200 flex items-center justify-center shadow-2xs">
                  <Handshake className="w-7 h-7" />
                </div>
                <h2 className="text-2xl font-bold font-heading text-slate-900 group-hover:text-sky-600 transition-colors">
                  Memoranda of Understanding (MoUs)
                </h2>
                <p className="text-slate-600 text-sm leading-relaxed font-light">
                  View signed collaboration agreements with industry training partners including Besant Technologies and GyanMatrix Academy (digri.ai).
                </p>
              </div>

              <div className="inline-flex items-center gap-2 px-6 py-3 rounded-full bg-slate-900 text-white font-mono font-bold text-xs uppercase tracking-wider group-hover:bg-sky-600 transition-colors shrink-0 shadow-md">
                <span>View MoUs</span>
                <ArrowRight className="w-4 h-4 group-hover:translate-x-1 transition-transform" />
              </div>
            </Link>
          </motion.div>
        </section>

        <Footer />
        <AiAdmissionAssistant />
      </div>
    </SmoothScroll>
  );
}
