"use client";

import Image from "next/image";
import Link from "next/link";
import SmoothScroll from "@/components/layout/SmoothScroll";
import Navbar from "@/components/layout/Navbar";
import Footer from "@/components/layout/Footer";
import AiAdmissionAssistant from "@/components/ai/AiAdmissionAssistant";
import { FileSpreadsheet, CheckCircle2, TrendingUp, TrendingDown, ArrowRight, Sparkles } from "lucide-react";
import { motion } from "framer-motion";

export default function AuditedStatementsLandingPage() {
  const statements = [
    {
      year: "2024",
      title: "Audited Statement 2024",
      period: "Financial Year Ended 31st March 2024",
      resultType: "Surplus",
      amount: "₹5,96,936.18",
      caName: "M. Mohammed Jalaludeen, FCA",
      url: "/audited-statement-2024/",
    },
    {
      year: "2023",
      title: "Audited Statement 2023",
      period: "Financial Year Ended 31st March 2023",
      resultType: "Surplus",
      amount: "₹15,31,640.30",
      caName: "M. Mohammed Jalaludeen, FCA",
      url: "/audited-statement-2023/",
    },
    {
      year: "2022",
      title: "Audited Statement 2022",
      period: "Financial Year Ended 31st March 2022",
      resultType: "Deficit",
      amount: "₹7,79,396.64",
      caName: "M. Mohamed Iqbal, FCA",
      url: "/audited-statement-2022/",
    },
  ];

  return (
    <SmoothScroll>
      <div className="min-h-screen bg-slate-50 text-slate-900 font-sans">
        <Navbar />

        {/* HERO HEADER (Dark Navy Theme - NPTEL Style) */}
        <section className="bg-gradient-to-r from-slate-950 via-slate-900 to-sky-950 pt-16 pb-16 border-b border-slate-800 text-white relative overflow-hidden">
          {/* Diagonal Accent Bars */}
          <div className="absolute top-0 left-0 w-32 h-2 bg-gradient-to-r from-sky-400 to-blue-600 transform -rotate-45 -translate-x-10 translate-y-6 opacity-40 pointer-events-none" />
          <div className="absolute top-0 right-0 w-48 h-2 bg-gradient-to-r from-amber-400 to-yellow-500 transform rotate-45 translate-x-12 translate-y-8 opacity-30 pointer-events-none" />

          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
            <div className="max-w-3xl space-y-4">
              {/* Breadcrumb Trail */}
              <div className="flex items-center gap-2 text-xs font-mono text-slate-400 mb-2">
                <Link href="/" className="hover:text-white transition-colors">About</Link>
                <span>&gt;</span>
                <span className="text-sky-400 font-bold">Audited Statements</span>
              </div>

              <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-sky-500/10 border border-sky-500/30 text-sky-400 text-xs font-mono font-bold uppercase tracking-wider">
                <Sparkles className="w-3.5 h-3.5" />
                <span>📄 FINANCIAL DISCLOSURES</span>
              </div>

              <h1 className="text-3xl sm:text-4xl md:text-5xl font-black font-heading text-white tracking-tight leading-tight uppercase">
                AUDITED <span className="text-sky-400">STATEMENTS</span>
              </h1>

              <p className="text-slate-300 text-sm sm:text-base font-light leading-relaxed">
                Annual Income &amp; Expenditure Statements and Balance Sheets of Al-Ameen Engineering College, published in the interest of financial transparency and accountability, certified by a Chartered Accountant.
              </p>

              {/* Stat Badges */}
              <div className="flex flex-wrap items-center gap-3 pt-2">
                <span className="inline-flex items-center gap-1.5 px-3 py-1 rounded-md bg-slate-800/90 border border-slate-700 text-xs font-mono text-sky-300 font-semibold">
                  <FileSpreadsheet className="w-3.5 h-3.5 text-sky-400" /> 📁 Years Available: 3
                </span>
                <span className="inline-flex items-center gap-1.5 px-3 py-1 rounded-md bg-slate-800/90 border border-slate-700 text-xs font-mono text-emerald-300 font-semibold">
                  <CheckCircle2 className="w-3.5 h-3.5 text-emerald-400" /> ✅ CA Certified
                </span>
              </div>
            </div>
          </div>
        </section>

        {/* 3 DOCUMENT CARDS GRID */}
        <section className="py-16 max-w-5xl mx-auto px-4 md:px-6">
          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            {statements.map((item, idx) => (
              <motion.div
                key={item.year}
                initial={{ opacity: 0, y: 15 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.3, delay: idx * 0.1 }}
              >
                <Link
                  href={item.url}
                  className="p-8 rounded-3xl bg-white border border-slate-200 shadow-sm hover:shadow-md hover:border-sky-300 hover:scale-[1.02] transition-all duration-300 flex flex-col justify-between h-full group"
                >
                  <div className="space-y-4">
                    <div className="flex items-center justify-between">
                      <span className="px-3 py-1 rounded-full bg-slate-900 text-amber-400 font-mono font-bold text-xs">
                        FY {item.year}
                      </span>
                      <span
                        className={`inline-flex items-center gap-1 px-2.5 py-0.5 rounded-full text-xs font-mono font-bold border ${
                          item.resultType === "Surplus"
                            ? "bg-emerald-50 text-emerald-700 border-emerald-300"
                            : "bg-amber-50 text-amber-700 border-amber-300"
                        }`}
                      >
                        {item.resultType === "Surplus" ? (
                          <TrendingUp className="w-3 h-3 text-emerald-600" />
                        ) : (
                          <TrendingDown className="w-3 h-3 text-amber-600" />
                        )}
                        {item.resultType}: {item.amount}
                      </span>
                    </div>

                    <h2 className="text-xl font-bold font-heading text-slate-900 group-hover:text-sky-600 transition-colors">
                      {item.title}
                    </h2>

                    <p className="text-slate-500 text-xs font-light leading-relaxed">
                      {item.period}
                    </p>

                    <div className="pt-2 border-t border-slate-100 text-[11px] font-mono text-slate-400">
                      Certifying CA: {item.caName}
                    </div>
                  </div>

                  <div className="pt-6 mt-4 border-t border-slate-100 flex items-center justify-between text-xs font-mono font-bold text-sky-600 group-hover:text-sky-700">
                    <span>View Statement</span>
                    <ArrowRight className="w-4 h-4 group-hover:translate-x-1 transition-transform" />
                  </div>
                </Link>
              </motion.div>
            ))}
          </div>
        </section>

        <Footer />
        <AiAdmissionAssistant />
      </div>
    </SmoothScroll>
  );
}
