"use client";

import { useState, useEffect } from "react";
import SmoothScroll from "@/components/layout/SmoothScroll";
import Navbar from "@/components/layout/Navbar";
import Footer from "@/components/layout/Footer";
import AiAdmissionAssistant from "@/components/ai/AiAdmissionAssistant";
import { Building2, GraduationCap, Award, TrendingUp, BarChart3, Calendar } from "lucide-react";
import { motion } from "framer-motion";

export default function PlacementStatisticsPage() {
  const verifiedStats = [
    { year: "2023 - 2024", companies: 39, eligible: 127, placed: 114, highestPkg: "8" },
    { year: "2022 - 2023", companies: 18, eligible: 116, placed: 110, highestPkg: "8" },
    { year: "2021 - 2022", companies: 26, eligible: 121, placed: 113, highestPkg: "8" },
    { year: "2020 - 2021", companies: 30, eligible: 255, placed: 231, highestPkg: "12" },
  ];

  // Chart 1 max scale: 45
  const maxCompanies = 45;
  // Chart 2 max scale: 300
  const maxStudents = 300;

  // Counter State
  const [counts, setCounts] = useState({
    companies: 0,
    students: 0,
    pkg: 0,
    rate: 0,
  });

  useEffect(() => {
    const timer = setTimeout(() => {
      setCounts({
        companies: 113,
        students: 568,
        pkg: 12,
        rate: 90,
      });
    }, 200);
    return () => clearTimeout(timer);
  }, []);

  return (
    <SmoothScroll>
      <div className="min-h-screen bg-slate-50 text-slate-900 font-sans">
        <Navbar />

        {/* SECTION 1: HERO BANNER */}
        <div className="bg-gradient-to-r from-slate-950 via-slate-900 to-sky-950 pt-20 pb-24 border-b border-slate-800 text-white relative overflow-hidden">
          {/* Subtle Accent Stripe Bars (Diagonal Light-Blue Bars) */}
          <div className="absolute -top-12 -left-12 w-64 h-64 bg-sky-500/10 rounded-full blur-3xl pointer-events-none" />
          <div className="absolute top-0 left-0 w-32 h-2 bg-gradient-to-r from-sky-400 to-blue-600 transform -rotate-45 -translate-x-10 translate-y-6 opacity-40 pointer-events-none" />
          <div className="absolute top-0 right-0 w-32 h-2 bg-gradient-to-l from-sky-400 to-blue-600 transform rotate-45 translate-x-10 translate-y-6 opacity-40 pointer-events-none" />
          <div className="absolute -bottom-16 -right-16 w-80 h-80 bg-blue-600/10 rounded-full blur-3xl pointer-events-none" />

          <div className="max-w-7xl mx-auto px-4 md:px-6 text-center space-y-4 relative z-10">
            <div className="inline-flex items-center gap-2 px-3.5 py-1 rounded-full bg-sky-500/10 border border-sky-400/30 text-sky-400 text-xs font-mono font-bold uppercase tracking-widest">
              <TrendingUp className="w-3.5 h-3.5" /> Performance Dashboard
            </div>
            
            <h1 className="text-4xl md:text-6xl font-extrabold font-heading text-white uppercase tracking-tight">
              PLACEMENT <span className="text-sky-400">STATISTICS</span>
            </h1>

            {/* Gold / Blue Accent Divider Line */}
            <div className="flex items-center justify-center gap-2 pt-1 pb-1">
              <div className="h-[2px] w-12 bg-gradient-to-r from-transparent to-amber-400" />
              <div className="h-[3px] w-20 bg-gradient-to-r from-sky-400 to-amber-400 rounded-full" />
              <div className="h-[2px] w-12 bg-gradient-to-l from-transparent to-amber-400" />
            </div>

            <p className="text-slate-300 text-sm md:text-base max-w-2xl mx-auto font-light leading-relaxed">
              Empowering Careers, Building Futures
            </p>
          </div>
        </div>

        {/* MAIN CONTENT AREA */}
        <section className="py-16 max-w-7xl mx-auto px-4 md:px-6 space-y-16">
          {/* SECTION 2: YEAR-WISE PLACEMENT TRACK RECORD (VERIFIED DATA TABLE) */}
          <div className="p-6 md:p-8 rounded-3xl bg-white border border-slate-200 shadow-sm space-y-6">
            <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 border-b border-slate-100 pb-4">
              <div>
                <h2 className="text-2xl font-bold font-heading text-slate-900 flex items-center gap-2.5">
                  <BarChart3 className="w-6 h-6 text-sky-600" /> Year-Wise Placement Track Record
                </h2>
                <p className="text-xs text-slate-500 mt-1">
                  Verified statistics across academic sessions 2020–2021 to 2023–2024
                </p>
              </div>
              <span className="text-xs font-mono font-bold text-sky-700 bg-sky-50 px-3.5 py-1.5 rounded-full border border-sky-200 shrink-0 self-start sm:self-auto">
                Verified Records
              </span>
            </div>

            {/* Table Container */}
            <div className="overflow-hidden rounded-2xl border border-slate-200 shadow-xs">
              <div className="overflow-x-auto">
                <table className="w-full text-left border-collapse text-xs md:text-sm">
                  <thead>
                    <tr className="bg-slate-900 text-white font-heading font-bold uppercase tracking-wider">
                      <th className="p-4 rounded-tl-2xl">Academic Year</th>
                      <th className="p-4">Companies Visited</th>
                      <th className="p-4">Eligible Students</th>
                      <th className="p-4">Students Placed</th>
                      <th className="p-4 text-right rounded-tr-2xl">Highest Package (LPA)</th>
                    </tr>
                  </thead>
                  <tbody className="divide-y divide-slate-200/80 font-medium">
                    {verifiedStats.map((row, idx) => (
                      <tr
                        key={row.year}
                        className={`transition-colors hover:bg-sky-50/50 ${
                          idx % 2 === 0 ? "bg-white" : "bg-slate-50/70"
                        }`}
                      >
                        <td className="p-4 font-bold text-slate-900 font-heading">
                          <div className="flex items-center gap-2">
                            <Calendar className="w-4 h-4 text-sky-600 shrink-0" />
                            <span>{row.year}</span>
                          </div>
                        </td>
                        <td className="p-4 font-mono font-bold text-slate-700">
                          {row.companies}
                        </td>
                        <td className="p-4 font-mono font-bold text-slate-700">
                          {row.eligible}
                        </td>
                        <td className="p-4 font-mono font-extrabold text-emerald-600">
                          {row.placed}
                        </td>
                        <td className="p-4 text-right font-mono font-extrabold text-amber-600">
                          ₹{row.highestPkg} LPA
                        </td>
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>
            </div>
          </div>

          {/* SECTION 3: VISUAL ANALYTICS (TWO CHARTS SIDE BY SIDE) */}
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
            {/* Chart 1: Total Companies Visited */}
            <div className="p-6 md:p-8 rounded-3xl bg-white border border-slate-200 shadow-sm space-y-6 flex flex-col justify-between">
              <div>
                <div className="flex items-center justify-between border-b border-slate-100 pb-3">
                  <h3 className="text-lg font-bold font-heading text-slate-900 flex items-center gap-2">
                    <Building2 className="w-5 h-5 text-amber-500" /> Total Companies Visited
                  </h3>
                  <span className="text-[11px] font-mono text-slate-400">Scale: 0–45</span>
                </div>
                <p className="text-xs text-slate-500 mt-2">
                  Number of corporate recruiters visiting campus per academic year
                </p>
              </div>

              {/* Animated Bar Chart */}
              <div className="pt-6 pb-2 px-2">
                <div className="h-64 flex items-end justify-between gap-4 border-b border-slate-200 pb-2">
                  {verifiedStats.map((item) => {
                    const heightPct = (item.companies / maxCompanies) * 100;
                    return (
                      <div key={item.year} className="flex-1 flex flex-col items-center gap-2 group relative">
                        {/* Value Label Top */}
                        <motion.span
                          initial={{ opacity: 0, y: 10 }}
                          whileInView={{ opacity: 1, y: 0 }}
                          viewport={{ once: true }}
                          className="text-xs font-mono font-extrabold text-amber-600 bg-amber-50 px-2 py-0.5 rounded border border-amber-200 shadow-2xs"
                        >
                          {item.companies}
                        </motion.span>
                        {/* Bar */}
                        <div className="w-full bg-slate-100 rounded-t-xl h-48 flex items-end p-1">
                          <motion.div
                            initial={{ height: 0 }}
                            whileInView={{ height: `${heightPct}%` }}
                            viewport={{ once: true }}
                            transition={{ duration: 0.8, ease: "easeOut" }}
                            className="w-full bg-gradient-to-t from-amber-500 to-amber-400 rounded-t-lg shadow-md group-hover:from-amber-400 group-hover:to-amber-300 transition-colors"
                          />
                        </div>
                        {/* X Axis Label */}
                        <span className="text-[11px] font-mono font-bold text-slate-600 mt-2">
                          {item.year.replace(" - ", "-")}
                        </span>
                      </div>
                    );
                  })}
                </div>
              </div>
            </div>

            {/* Chart 2: Eligible vs Placed Students */}
            <div className="p-6 md:p-8 rounded-3xl bg-white border border-slate-200 shadow-sm space-y-6 flex flex-col justify-between">
              <div>
                <div className="flex items-center justify-between border-b border-slate-100 pb-3">
                  <h3 className="text-lg font-bold font-heading text-slate-900 flex items-center gap-2">
                    <GraduationCap className="w-5 h-5 text-sky-600" /> Eligible vs Placed Students
                  </h3>
                  <div className="flex items-center gap-3 text-[11px] font-mono font-bold">
                    <span className="flex items-center gap-1">
                      <span className="w-2.5 h-2.5 rounded-full bg-sky-500" /> Eligible
                    </span>
                    <span className="flex items-center gap-1">
                      <span className="w-2.5 h-2.5 rounded-full bg-rose-500" /> Placed
                    </span>
                  </div>
                </div>
                <p className="text-xs text-slate-500 mt-2">
                  Grouped comparison of eligible candidates vs successfully placed graduates
                </p>
              </div>

              {/* Grouped Bar Chart */}
              <div className="pt-6 pb-2 px-2">
                <div className="h-64 flex items-end justify-between gap-4 border-b border-slate-200 pb-2">
                  {verifiedStats.map((item) => {
                    const eligibleHeight = (item.eligible / maxStudents) * 100;
                    const placedHeight = (item.placed / maxStudents) * 100;

                    return (
                      <div key={item.year} className="flex-1 flex flex-col items-center gap-2 group relative">
                        {/* Pair Bar Container */}
                        <div className="w-full bg-slate-100 rounded-t-xl h-48 flex items-end justify-center gap-1 p-1">
                          {/* Eligible Bar */}
                          <div className="w-1/2 flex flex-col items-center h-full justify-end group/bar">
                            <motion.span
                              initial={{ opacity: 0 }}
                              whileInView={{ opacity: 1 }}
                              viewport={{ once: true }}
                              className="text-[10px] font-mono font-bold text-sky-600 mb-1"
                            >
                              {item.eligible}
                            </motion.span>
                            <motion.div
                              initial={{ height: 0 }}
                              whileInView={{ height: `${eligibleHeight}%` }}
                              viewport={{ once: true }}
                              transition={{ duration: 0.8, ease: "easeOut" }}
                              className="w-full bg-gradient-to-t from-sky-600 to-sky-400 rounded-t-md shadow-xs"
                              title={`Eligible: ${item.eligible}`}
                            />
                          </div>

                          {/* Placed Bar */}
                          <div className="w-1/2 flex flex-col items-center h-full justify-end group/bar">
                            <motion.span
                              initial={{ opacity: 0 }}
                              whileInView={{ opacity: 1 }}
                              viewport={{ once: true }}
                              className="text-[10px] font-mono font-bold text-rose-600 mb-1"
                            >
                              {item.placed}
                            </motion.span>
                            <motion.div
                              initial={{ height: 0 }}
                              whileInView={{ height: `${placedHeight}%` }}
                              viewport={{ once: true }}
                              transition={{ duration: 0.8, ease: "easeOut" }}
                              className="w-full bg-gradient-to-t from-rose-600 to-rose-400 rounded-t-md shadow-xs"
                              title={`Placed: ${item.placed}`}
                            />
                          </div>
                        </div>

                        {/* X Axis Label */}
                        <span className="text-[11px] font-mono font-bold text-slate-600 mt-2">
                          {item.year.replace(" - ", "-")}
                        </span>
                      </div>
                    );
                  })}
                </div>
              </div>
            </div>
          </div>

          {/* SECTION 4: KEY HIGHLIGHTS STRIP */}
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
            {/* Stat 1 */}
            <div className="p-6 rounded-3xl bg-slate-900 text-white border border-slate-800 shadow-xl space-y-3 relative overflow-hidden group">
              <div className="p-3 rounded-2xl bg-amber-500/10 text-amber-400 border border-amber-500/20 w-fit">
                <Building2 className="w-6 h-6" />
              </div>
              <div>
                <div className="text-3xl font-black font-heading font-mono text-amber-400">
                  {counts.companies} Companies
                </div>
                <p className="text-xs text-slate-300 font-light mt-1">
                  Total companies visited (4-year cumulative)
                </p>
              </div>
            </div>

            {/* Stat 2 */}
            <div className="p-6 rounded-3xl bg-slate-900 text-white border border-slate-800 shadow-xl space-y-3 relative overflow-hidden group">
              <div className="p-3 rounded-2xl bg-emerald-500/10 text-emerald-400 border border-emerald-500/20 w-fit">
                <GraduationCap className="w-6 h-6" />
              </div>
              <div>
                <div className="text-3xl font-black font-heading font-mono text-emerald-400">
                  {counts.students} Students
                </div>
                <p className="text-xs text-slate-300 font-light mt-1">
                  Total placements (4-year cumulative)
                </p>
              </div>
            </div>

            {/* Stat 3 */}
            <div className="p-6 rounded-3xl bg-slate-900 text-white border border-slate-800 shadow-xl space-y-3 relative overflow-hidden group">
              <div className="p-3 rounded-2xl bg-sky-500/10 text-sky-400 border border-sky-500/20 w-fit">
                <Award className="w-6 h-6" />
              </div>
              <div>
                <div className="text-3xl font-black font-heading font-mono text-sky-400">
                  ₹{counts.pkg} LPA
                </div>
                <p className="text-xs text-slate-300 font-light mt-1">
                  Highest package offered
                </p>
              </div>
            </div>

            {/* Stat 4 */}
            <div className="p-6 rounded-3xl bg-slate-900 text-white border border-slate-800 shadow-xl space-y-3 relative overflow-hidden group">
              <div className="p-3 rounded-2xl bg-purple-500/10 text-purple-400 border border-purple-500/20 w-fit">
                <TrendingUp className="w-6 h-6" />
              </div>
              <div>
                <div className="text-3xl font-black font-heading font-mono text-purple-400">
                  {counts.rate}%+
                </div>
                <p className="text-xs text-slate-300 font-light mt-1">
                  Average placement conversion rate
                </p>
              </div>
            </div>
          </div>

          {/* Footnote */}
          <div className="text-center border-t border-slate-200 pt-6">
            <p className="text-xs font-mono text-slate-500">
              * Data compiled from Placement Cell records • Last updated: July 2026
            </p>
          </div>
        </section>

        <Footer />
        <AiAdmissionAssistant />
      </div>
    </SmoothScroll>
  );
}
