"use client";

import Image from "next/image";
import Link from "next/link";
import SmoothScroll from "@/components/layout/SmoothScroll";
import Navbar from "@/components/layout/Navbar";
import Footer from "@/components/layout/Footer";
import AiAdmissionAssistant from "@/components/ai/AiAdmissionAssistant";
import { FileSpreadsheet, Download, TrendingUp, CheckCircle2, AlertCircle } from "lucide-react";
import { motion } from "framer-motion";

export default function AuditedStatement2023Page() {
  return (
    <SmoothScroll>
      <div className="min-h-screen bg-slate-50 text-slate-900 font-sans">
        <Navbar />

        {/* SECTION 1: HERO (Dark Navy Theme - NPTEL Style) */}
        <section className="bg-gradient-to-r from-slate-950 via-slate-900 to-sky-950 pt-16 pb-16 border-b border-slate-800 text-white relative overflow-hidden">
          <div className="absolute top-0 left-0 w-32 h-2 bg-gradient-to-r from-sky-400 to-blue-600 transform -rotate-45 -translate-x-10 translate-y-6 opacity-40 pointer-events-none" />
          <div className="absolute top-0 right-0 w-48 h-2 bg-gradient-to-r from-amber-400 to-yellow-500 transform rotate-45 translate-x-12 translate-y-8 opacity-30 pointer-events-none" />

          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10 space-y-4">
            {/* Breadcrumb */}
            <div className="flex items-center gap-2 text-xs font-mono text-slate-400 mb-2">
              <Link href="/" className="hover:text-white transition-colors">About</Link>
              <span>&gt;</span>
              <Link href="/audited-statements" className="hover:text-white transition-colors">Audited Statements</Link>
              <span>&gt;</span>
              <span className="text-sky-400 font-bold">2023</span>
            </div>

            <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-sky-500/10 border border-sky-500/30 text-sky-400 text-xs font-mono font-bold uppercase tracking-wider">
              <FileSpreadsheet className="w-3.5 h-3.5" />
              <span>📄 AUDITED STATEMENT</span>
            </div>

            <h1 className="text-3xl sm:text-4xl md:text-5xl font-black font-heading text-white tracking-tight leading-tight uppercase">
              AUDITED STATEMENT <span className="text-sky-400">2023</span>
            </h1>

            <p className="text-slate-300 text-sm sm:text-base font-light leading-relaxed max-w-3xl">
              Certified Income and Expenditure Statement and Balance Sheet of Al-Ameen Engineering College for the year ended 2023.
            </p>

            {/* Stat Badges */}
            <div className="flex flex-wrap items-center gap-3 pt-2">
              <span className="inline-flex items-center gap-1.5 px-3 py-1 rounded-md bg-slate-800/90 border border-slate-700 text-xs font-mono text-slate-300 font-semibold">
                📁 Pages: 5
              </span>
              <span className="inline-flex items-center gap-1.5 px-3 py-1 rounded-md bg-slate-800/90 border border-slate-700 text-xs font-mono text-emerald-300 font-semibold">
                <CheckCircle2 className="w-3.5 h-3.5 text-emerald-400" /> ✅ Status: Audited &amp; Certified
              </span>
              <span className="inline-flex items-center gap-1.5 px-3 py-1 rounded-md bg-emerald-500/10 border border-emerald-500/30 text-xs font-mono text-emerald-300 font-semibold">
                <TrendingUp className="w-3.5 h-3.5 text-emerald-400" /> 📊 Result: Surplus of ₹15,31,640.30
              </span>
            </div>
          </div>
        </section>

        {/* MAIN CONTAINER */}
        <section className="py-12 max-w-5xl mx-auto px-4 md:px-6 space-y-12">
          {/* SECTION 2: FINANCIAL SUMMARY PANEL */}
          <motion.div initial={{ opacity: 0, y: 15 }} animate={{ opacity: 1, y: 0 }} className="p-8 rounded-3xl bg-white border border-slate-200 shadow-sm space-y-6">
            <div className="border-b border-slate-100 pb-3 flex flex-col sm:flex-row sm:items-center justify-between gap-2">
              <h2 className="text-xl font-bold font-heading text-slate-900">Financial Summary (FY 2022–23)</h2>
              <span className="text-xs font-mono text-slate-500">Certified by M. Mohammed Jalaludeen, FCA (M.No: 016147)</span>
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
              <div className="p-5 rounded-2xl bg-emerald-50/60 border border-emerald-200 space-y-1">
                <span className="text-xs font-mono font-bold text-emerald-700 uppercase block">Total Income</span>
                <p className="text-2xl font-black font-heading text-emerald-950">₹4,02,36,919.32</p>
              </div>

              <div className="p-5 rounded-2xl bg-slate-100 border border-slate-200 space-y-1">
                <span className="text-xs font-mono font-bold text-slate-700 uppercase block">Total Expenditure</span>
                <p className="text-2xl font-black font-heading text-slate-950">₹3,87,05,279.02</p>
              </div>

              <div className="p-5 rounded-2xl bg-emerald-50 border border-emerald-300 space-y-1">
                <span className="text-xs font-mono font-bold text-emerald-700 uppercase block">Net Result (Surplus)</span>
                <p className="text-xl font-black font-heading text-emerald-950">Income over Expenditure</p>
                <p className="text-xs font-mono font-bold text-emerald-700">₹15,31,640.30</p>
              </div>
            </div>

            <p className="text-xs text-slate-500 font-light flex items-center gap-1.5">
              <AlertCircle className="w-4 h-4 text-slate-400 shrink-0" />
              <span>Figures summarized from the certified statement below. Refer to the full document for the complete, itemized breakdown.</span>
            </p>
          </motion.div>

          {/* SECTION 3: DOCUMENT VIEWER */}
          <div className="p-8 rounded-3xl bg-white border border-slate-200 shadow-sm space-y-6">
            <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 border-b border-slate-100 pb-4">
              <div>
                <span className="text-xs font-mono font-bold text-sky-600 uppercase">CERTIFIED FINANCIAL DOCUMENT</span>
                <h2 className="text-xl font-bold font-heading text-slate-900 mt-0.5">
                  Income &amp; Expenditure Statement and Balance Sheet — Year Ended 2023
                </h2>
              </div>
              <a
                href="/documents/audited-statements/3.-Audited-Statement-2023-4.pdf"
                download
                className="px-5 py-2.5 rounded-full bg-slate-900 text-white hover:bg-slate-800 font-bold font-heading text-xs uppercase tracking-wider inline-flex items-center gap-2 transition-colors shrink-0 shadow-md"
              >
                <Download className="w-4 h-4 text-amber-400" /> Download PDF
              </a>
            </div>

            <div className="w-full h-[700px] rounded-2xl overflow-hidden border border-slate-300 bg-slate-100 shadow-inner relative">
              <iframe
                src="/documents/audited-statements/3.-Audited-Statement-2023-4.pdf"
                className="w-full h-full border-0"
                title="Audited Statement 2023 PDF"
              />
            </div>
            <p className="text-center text-xs font-mono text-slate-500">
              Unable to preview this document in your browser?{" "}
              <a
                href="/documents/audited-statements/3.-Audited-Statement-2023-4.pdf"
                download
                className="text-sky-600 font-bold underline hover:text-sky-700"
              >
                Click Download PDF to view it directly
              </a>.
            </p>
          </div>

          {/* SECTION 4: FOOTER NOTE */}
          <div className="text-center p-6 rounded-2xl bg-slate-100 border border-slate-200 text-xs md:text-sm text-slate-600 font-light">
            This statement has been audited and certified by a Chartered Accountant on behalf of Al-Ameen Educational and Charitable Trust. For queries, contact the Administrative Office.
          </div>
        </section>

        <Footer />
        <AiAdmissionAssistant />
      </div>
    </SmoothScroll>
  );
}
