"use client";

import Image from "next/image";
import Link from "next/link";
import SmoothScroll from "@/components/layout/SmoothScroll";
import Navbar from "@/components/layout/Navbar";
import Footer from "@/components/layout/Footer";
import AiAdmissionAssistant from "@/components/ai/AiAdmissionAssistant";
import { Handshake, FileText, Download, CheckCircle2, Building2, Calendar, Sparkles } from "lucide-react";
import { motion } from "framer-motion";

export default function MoUsPage() {
  const mouCards = [
    {
      id: "besant",
      partner: "Besant Technologies",
      location: "Chennai & Bangalore",
      category: "Software Training & Placement",
      signedDate: "13 February 2026",
      effectiveDate: "13 February 2026",
      validUntil: "13 February 2031 (5 years)",
      representedBy: "Magesh N, General Manager, Besant Technologies",
      purpose: "Provides free technical training and placement assistance to students in domains such as Core Java, Software Testing, and Database Management, with joint curriculum development and campus recruitment support.",
      logoText: "BT",
    },
    {
      id: "gyanmatrix",
      partner: "GyanMatrix Academy Pvt. Ltd. (digri.ai)",
      location: "Coimbatore",
      category: "Academic Alliance — Upskilling Platform",
      signedDate: "24 March 2026",
      effectiveDate: "24 March 2026",
      validUntil: "5 years from effective date",
      representedBy: "Vasanth G, Co-Founder, GyanMatrix Academy Pvt. Ltd.",
      departmentsCovered: "CSE, IT, AI & Data Science",
      purpose: "Implementation of the digri.ai upskilling platform providing students with a digital learning profile, proctored assessments, integrated planner, lab-record downloads, and internship opportunities for deserving students; includes subsidized industry-led training, workshops, and FDPs.",
      logoText: "GMX",
    },
  ];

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
              <Link href="/collaborations" className="hover:text-white transition-colors">Collaborations</Link>
              <span>&gt;</span>
              <span className="text-sky-400 font-bold">MoUs</span>
            </div>

            <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-sky-500/10 border border-sky-500/30 text-sky-400 text-xs font-mono font-bold uppercase tracking-wider">
              <Sparkles className="w-3.5 h-3.5" />
              <span>📄 MEMORANDA OF UNDERSTANDING</span>
            </div>

            <h1 className="text-3xl sm:text-4xl md:text-5xl font-black font-heading text-white tracking-tight leading-tight uppercase">
              MOUS &amp; INDUSTRY <span className="text-sky-400">PARTNERSHIPS</span>
            </h1>

            <p className="text-slate-300 text-sm sm:text-base font-light leading-relaxed max-w-3xl">
              Formal collaboration agreements between Al-Ameen Engineering College and industry/academic partners for training, upskilling, and placement support.
            </p>

            {/* Stat Badges */}
            <div className="flex flex-wrap items-center gap-3 pt-2">
              <span className="inline-flex items-center gap-1.5 px-3 py-1 rounded-md bg-slate-800/90 border border-slate-700 text-xs font-mono text-sky-300 font-semibold">
                <Handshake className="w-3.5 h-3.5 text-sky-400" /> 🤝 Total MoUs: 2
              </span>
              <span className="inline-flex items-center gap-1.5 px-3 py-1 rounded-md bg-slate-800/90 border border-slate-700 text-xs font-mono text-amber-300 font-semibold">
                <Calendar className="w-3.5 h-3.5 text-amber-400" /> 📅 Latest: 2026
              </span>
            </div>
          </div>
        </section>

        {/* MAIN CONTAINER */}
        <section className="py-12 max-w-5xl mx-auto px-4 md:px-6 space-y-12">
          {/* SECTION 2: PARTNER CARDS GRID */}
          <div className="space-y-6">
            <h2 className="text-2xl font-bold font-heading text-slate-900 border-b border-slate-200 pb-3">
              Active Industry &amp; Academic Partnerships
            </h2>

            <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
              {mouCards.map((card, idx) => (
                <motion.div
                  key={card.id}
                  initial={{ opacity: 0, y: 15 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true }}
                  transition={{ duration: 0.3, delay: idx * 0.1 }}
                  className="p-8 rounded-3xl bg-white border border-slate-200 shadow-sm space-y-5 flex flex-col justify-between"
                >
                  <div className="space-y-4">
                    {/* Header Row */}
                    <div className="flex items-start justify-between gap-3">
                      <div className="w-12 h-12 rounded-2xl bg-sky-900 text-sky-300 font-mono font-bold flex items-center justify-center text-sm border border-sky-800 shrink-0">
                        {card.logoText}
                      </div>
                      <span className="inline-flex items-center gap-1 px-3 py-1 rounded-full bg-emerald-50 text-emerald-700 border border-emerald-300 text-xs font-mono font-bold shrink-0">
                        <CheckCircle2 className="w-3.5 h-3.5 text-emerald-600" /> Active
                      </span>
                    </div>

                    <div>
                      <span className="text-[11px] font-mono font-bold uppercase tracking-wider text-sky-600">
                        {card.category}
                      </span>
                      <h3 className="text-xl font-bold font-heading text-slate-900 leading-snug mt-0.5">
                        {card.partner}
                      </h3>
                      <p className="text-xs font-mono text-slate-400 mt-0.5">{card.location}</p>
                    </div>

                    <div className="p-3.5 rounded-xl bg-slate-50 border border-slate-200 space-y-1 text-xs font-mono text-slate-700">
                      <div><strong>Signed Date:</strong> {card.signedDate}</div>
                      <div><strong>Valid Until:</strong> {card.validUntil}</div>
                      {card.departmentsCovered && (
                        <div><strong>Depts Covered:</strong> {card.departmentsCovered}</div>
                      )}
                    </div>

                    <p className="text-slate-600 text-xs md:text-sm leading-relaxed font-light">
                      {card.purpose}
                    </p>
                  </div>

                  <div className="pt-4 border-t border-slate-100 text-[11px] font-mono text-slate-500">
                    <strong>Represented By:</strong> {card.representedBy}
                  </div>
                </motion.div>
              ))}
            </div>
          </div>

          {/* SECTION 3: DOCUMENT VIEWER */}
          <div className="p-8 rounded-3xl bg-white border border-slate-200 shadow-sm space-y-6">
            <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 border-b border-slate-100 pb-4">
              <div>
                <span className="text-xs font-mono font-bold text-sky-600 uppercase">EXECUTED AGREEMENTS</span>
                <h2 className="text-xl font-bold font-heading text-slate-900 mt-0.5">
                  Signed MoU Documents — 2026
                </h2>
                <p className="text-xs font-mono text-slate-400 mt-0.5">
                  Besant Technologies (Pages 1–3) • GyanMatrix Academy (Pages 4–8)
                </p>
              </div>
              <a
                href="/documents/collaborations/MOU-s-1.pdf"
                download
                className="px-5 py-2.5 rounded-full bg-slate-900 text-white hover:bg-slate-800 font-bold font-heading text-xs uppercase tracking-wider inline-flex items-center gap-2 transition-colors shrink-0 shadow-md"
              >
                <Download className="w-4 h-4 text-amber-400" /> Download PDF
              </a>
            </div>

            <div className="w-full h-[700px] rounded-2xl overflow-hidden border border-slate-300 bg-slate-100 shadow-inner">
              <iframe
                src="/documents/collaborations/MOU-s-1.pdf"
                className="w-full h-full border-0"
                title="Signed MoU Documents PDF"
              />
            </div>
          </div>

          {/* SECTION 4: FOOTER NOTE */}
          <div className="text-center p-6 rounded-2xl bg-slate-100 border border-slate-200 text-xs md:text-sm text-slate-600 font-light">
            All MoUs are formally signed and sealed by authorized representatives of Al-Ameen Engineering College and the respective partner organizations. For collaboration inquiries, contact the Principal's Office.
          </div>
        </section>

        <Footer />
        <AiAdmissionAssistant />
      </div>
    </SmoothScroll>
  );
}
