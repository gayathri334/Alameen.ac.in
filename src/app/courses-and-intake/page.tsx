"use client";

import Image from "next/image";
import Link from "next/link";
import SmoothScroll from "@/components/layout/SmoothScroll";
import Navbar from "@/components/layout/Navbar";
import Footer from "@/components/layout/Footer";
import AiAdmissionAssistant from "@/components/ai/AiAdmissionAssistant";
import { GraduationCap, BookOpen, Microscope, Sparkles, CheckCircle2, ArrowRight, Download, Users } from "lucide-react";
import { motion } from "framer-motion";

export default function CoursesAndIntakePage() {
  const ugPrograms = [
    { sno: 1, name: "Computer Science & Engineering", degree: "B.E.", intake: 60 },
    { sno: 2, name: "Electronics & Communication Engineering", degree: "B.E.", intake: 30 },
    { sno: 3, name: "Electrical & Electronics Engineering", degree: "B.E.", intake: 30 },
    { sno: 4, name: "Information Technology", degree: "B.Tech.", intake: 30 },
    { sno: 5, name: "Artificial Intelligence & Data Science", degree: "B.Tech.", intake: 30 },
    { sno: 6, name: "Mechanical Engineering", degree: "B.E.", intake: 60 },
  ];

  const pgPrograms = [
    { sno: 1, name: "Computer Science & Engineering", degree: "M.E.", intake: 6 },
    { sno: 2, name: "Industrial Safety Engineering", degree: "M.E.*", intake: 18 },
    { sno: 3, name: "Master of Business Administration", degree: "MBA*", intake: 60 },
  ];

  const doctoralPrograms = [
    { sno: 1, name: "Electronics & Communication Engineering", degree: "Ph.D.", intake: "Based on Vacancy" },
  ];

  return (
    <SmoothScroll>
      <div className="min-h-screen bg-slate-50 text-slate-900 font-sans">
        <Navbar />

        {/* SECTION 1: HERO HEADER (Dark Navy Theme - NPTEL Style) */}
        <section className="bg-gradient-to-r from-slate-950 via-slate-900 to-sky-950 pt-16 pb-16 border-b border-slate-800 text-white relative overflow-hidden">
          {/* Subtle Diagonal Accent Bars */}
          <div className="absolute top-0 left-0 w-32 h-2 bg-gradient-to-r from-sky-400 to-blue-600 transform -rotate-45 -translate-x-10 translate-y-6 opacity-40 pointer-events-none" />
          <div className="absolute top-0 right-0 w-48 h-2 bg-gradient-to-r from-amber-400 to-yellow-500 transform rotate-45 translate-x-12 translate-y-8 opacity-30 pointer-events-none" />

          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10 space-y-4">
            {/* Breadcrumb Trail */}
            <div className="flex items-center gap-2 text-xs font-mono text-slate-400 mb-2">
              <Link href="/" className="hover:text-white transition-colors">About</Link>
              <span>&gt;</span>
              <span className="text-sky-400 font-bold">Courses &amp; Intake</span>
            </div>

            <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-sky-500/10 border border-sky-500/30 text-sky-400 text-xs font-mono font-bold uppercase tracking-wider">
              <Sparkles className="w-3.5 h-3.5" />
              <span>🎓 ACADEMIC PROGRAMS</span>
            </div>

            <h1 className="text-3xl sm:text-4xl md:text-5xl font-black font-heading text-white tracking-tight leading-tight uppercase">
              COURSES &amp; <span className="text-sky-400">INTAKE</span>
            </h1>

            <p className="text-slate-300 text-sm sm:text-base font-light leading-relaxed max-w-3xl">
              Explore our AICTE-approved undergraduate, postgraduate, and doctoral programs offered at Al-Ameen Engineering College, affiliated to Anna University, Chennai.
            </p>

            {/* Stat Badges */}
            <div className="flex flex-wrap items-center gap-3 pt-2">
              <span className="inline-flex items-center gap-1.5 px-3 py-1 rounded-md bg-slate-800/90 border border-slate-700 text-xs font-mono text-sky-300 font-semibold">
                📘 UG Programs: 6
              </span>
              <span className="inline-flex items-center gap-1.5 px-3 py-1 rounded-md bg-slate-800/90 border border-slate-700 text-xs font-mono text-amber-300 font-semibold">
                🎓 PG Programs: 3
              </span>
              <span className="inline-flex items-center gap-1.5 px-3 py-1 rounded-md bg-slate-800/90 border border-slate-700 text-xs font-mono text-emerald-300 font-semibold">
                🔬 Doctoral Programs: 1
              </span>
              <span className="inline-flex items-center gap-1.5 px-3 py-1 rounded-md bg-slate-800/90 border border-slate-700 text-xs font-mono text-purple-300 font-semibold">
                <Users className="w-3.5 h-3.5 text-purple-400" /> 👥 Total Intake: 294+
              </span>
            </div>
          </div>
        </section>

        {/* MAIN CONTAINER */}
        <section className="py-12 max-w-5xl mx-auto px-4 md:px-6 space-y-12">
          {/* SECTION 2: UNDERGRADUATE PROGRAMS */}
          <motion.div initial={{ opacity: 0, y: 15 }} animate={{ opacity: 1, y: 0 }} className="p-8 rounded-3xl bg-white border border-slate-200 shadow-sm space-y-6">
            <div className="flex items-center gap-3 border-b border-slate-100 pb-4">
              <div className="p-3 rounded-2xl bg-sky-50 text-sky-600 border border-sky-200">
                <BookOpen className="w-6 h-6" />
              </div>
              <div>
                <span className="text-xs font-mono font-bold text-sky-600 uppercase">DEGREE PROGRAMS</span>
                <h2 className="text-2xl font-bold font-heading text-slate-900">UNDERGRADUATE PROGRAMS (B.E. / B.Tech.)</h2>
              </div>
            </div>

            <div className="overflow-hidden rounded-2xl border border-slate-200 shadow-xs">
              <div className="overflow-x-auto custom-scrollbar">
                <table className="w-full text-left border-collapse text-xs md:text-sm">
                  <thead>
                    <tr className="bg-slate-900 text-white font-heading font-bold uppercase tracking-wider">
                      <th className="p-4 w-16 text-center">S.No</th>
                      <th className="p-4">Course Name</th>
                      <th className="p-4 w-28">Degree</th>
                      <th className="p-4 w-28 text-center">Approved Intake</th>
                    </tr>
                  </thead>
                  <tbody className="divide-y divide-slate-200 font-medium">
                    {ugPrograms.map((c) => (
                      <tr key={c.sno} className="hover:bg-sky-50/40 transition-colors">
                        <td className="p-4 text-center font-mono font-bold text-slate-500">{c.sno}</td>
                        <td className="p-4 font-bold text-slate-900 font-heading">{c.name}</td>
                        <td className="p-4">
                          <span className="px-2.5 py-1 rounded-md text-xs font-mono font-bold bg-sky-100 text-sky-800 border border-sky-200">
                            {c.degree}
                          </span>
                        </td>
                        <td className="p-4 text-center font-mono font-bold text-slate-900 text-base">{c.intake}</td>
                      </tr>
                    ))}
                    <tr className="bg-slate-900 text-white font-heading font-bold">
                      <td colSpan={3} className="p-4 text-right uppercase tracking-wider text-xs">Total UG Intake</td>
                      <td className="p-4 text-center font-mono text-base text-amber-400">240</td>
                    </tr>
                  </tbody>
                </table>
              </div>
            </div>
          </motion.div>

          {/* SECTION 3: POSTGRADUATE PROGRAMS */}
          <motion.div initial={{ opacity: 0, y: 15 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: 0.1 }} className="p-8 rounded-3xl bg-white border border-slate-200 shadow-sm space-y-6">
            <div className="flex items-center gap-3 border-b border-slate-100 pb-4">
              <div className="p-3 rounded-2xl bg-amber-50 text-amber-600 border border-amber-200">
                <GraduationCap className="w-6 h-6" />
              </div>
              <div>
                <span className="text-xs font-mono font-bold text-amber-600 uppercase">ADVANCED DEGREES</span>
                <h2 className="text-2xl font-bold font-heading text-slate-900">POSTGRADUATE PROGRAMS (M.E. / MBA)</h2>
              </div>
            </div>

            <div className="overflow-hidden rounded-2xl border border-slate-200 shadow-xs">
              <div className="overflow-x-auto custom-scrollbar">
                <table className="w-full text-left border-collapse text-xs md:text-sm">
                  <thead>
                    <tr className="bg-slate-900 text-white font-heading font-bold uppercase tracking-wider">
                      <th className="p-4 w-16 text-center">S.No</th>
                      <th className="p-4">Course Name</th>
                      <th className="p-4 w-28">Degree</th>
                      <th className="p-4 w-28 text-center">Approved Intake</th>
                    </tr>
                  </thead>
                  <tbody className="divide-y divide-slate-200 font-medium">
                    {pgPrograms.map((c) => (
                      <tr key={c.sno} className="hover:bg-amber-50/40 transition-colors">
                        <td className="p-4 text-center font-mono font-bold text-slate-500">{c.sno}</td>
                        <td className="p-4 font-bold text-slate-900 font-heading">{c.name}</td>
                        <td className="p-4">
                          <span className="px-2.5 py-1 rounded-md text-xs font-mono font-bold bg-amber-100 text-amber-800 border border-amber-200">
                            {c.degree}
                          </span>
                        </td>
                        <td className="p-4 text-center font-mono font-bold text-slate-900 text-base">{c.intake}</td>
                      </tr>
                    ))}
                    <tr className="bg-slate-900 text-white font-heading font-bold">
                      <td colSpan={3} className="p-4 text-right uppercase tracking-wider text-xs">Total PG Intake</td>
                      <td className="p-4 text-center font-mono text-base text-amber-400">84</td>
                    </tr>
                  </tbody>
                </table>
              </div>
            </div>

            <p className="text-xs text-slate-500 font-light italic">
              * Subject to AICTE/university approval for the respective academic year.
            </p>
          </motion.div>

          {/* SECTION 4: DOCTORAL PROGRAM */}
          <motion.div initial={{ opacity: 0, y: 15 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: 0.2 }} className="p-8 rounded-3xl bg-white border border-slate-200 shadow-sm space-y-6">
            <div className="flex items-center gap-3 border-b border-slate-100 pb-4">
              <div className="p-3 rounded-2xl bg-emerald-50 text-emerald-600 border border-emerald-200">
                <Microscope className="w-6 h-6" />
              </div>
              <div>
                <span className="text-xs font-mono font-bold text-emerald-600 uppercase">RESEARCH DEGREES</span>
                <h2 className="text-2xl font-bold font-heading text-slate-900">DOCTORAL PROGRAM (Ph.D.)</h2>
              </div>
            </div>

            <div className="overflow-hidden rounded-2xl border border-slate-200 shadow-xs">
              <div className="overflow-x-auto custom-scrollbar">
                <table className="w-full text-left border-collapse text-xs md:text-sm">
                  <thead>
                    <tr className="bg-slate-900 text-white font-heading font-bold uppercase tracking-wider">
                      <th className="p-4 w-16 text-center">S.No</th>
                      <th className="p-4">Course Name</th>
                      <th className="p-4 w-28">Degree</th>
                      <th className="p-4 w-44 text-center">Approved Intake</th>
                    </tr>
                  </thead>
                  <tbody className="divide-y divide-slate-200 font-medium">
                    {doctoralPrograms.map((c) => (
                      <tr key={c.sno} className="hover:bg-emerald-50/40 transition-colors">
                        <td className="p-4 text-center font-mono font-bold text-slate-500">{c.sno}</td>
                        <td className="p-4 font-bold text-slate-900 font-heading">{c.name}</td>
                        <td className="p-4">
                          <span className="px-2.5 py-1 rounded-md text-xs font-mono font-bold bg-emerald-100 text-emerald-800 border border-emerald-200">
                            {c.degree}
                          </span>
                        </td>
                        <td className="p-4 text-center font-mono font-bold text-slate-700 text-xs">{c.intake}</td>
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>
            </div>

            <p className="text-xs text-slate-500 font-light">
              Note: Admission to the Ph.D. program is subject to research seat vacancy and Anna University norms.
            </p>
          </motion.div>

          {/* SECTION 5: SUMMARY INFO STRIP */}
          <div className="p-6 rounded-2xl bg-gradient-to-r from-slate-900 to-sky-950 text-white border border-slate-800 flex flex-wrap items-center justify-around gap-4 text-center font-mono text-xs md:text-sm font-bold">
            <span className="flex items-center gap-2">
              <CheckCircle2 className="w-4 h-4 text-emerald-400" /> AICTE Approved
            </span>
            <span className="text-slate-600 hidden sm:inline">•</span>
            <span className="flex items-center gap-2">
              <CheckCircle2 className="w-4 h-4 text-sky-400" /> Anna University Affiliated
            </span>
            <span className="text-slate-600 hidden sm:inline">•</span>
            <span className="flex items-center gap-2">
              <CheckCircle2 className="w-4 h-4 text-amber-400" /> NAAC 'A' Grade
            </span>
            <span className="text-slate-600 hidden sm:inline">•</span>
            <span className="flex items-center gap-2 text-purple-300">
              <CheckCircle2 className="w-4 h-4 text-purple-400" /> TNEA Code: 2652
            </span>
          </div>

          {/* SECTION 6: CALL TO ACTION */}
          <div className="p-8 md:p-10 rounded-3xl bg-white border border-slate-200 shadow-sm text-center space-y-6">
            <h2 className="text-2xl font-bold font-heading text-slate-900">Ready to Begin Your Journey at Al-Ameen?</h2>
            <p className="text-slate-600 text-sm max-w-xl mx-auto font-light leading-relaxed">
              Applications are now open for the 2026–2027 Academic Session. Explore our admission requirements or download our complete course brochure.
            </p>
            <div className="flex flex-col sm:flex-row items-center justify-center gap-4 pt-2">
              <Link
                href="/admissions"
                className="w-full sm:w-auto px-8 py-3.5 rounded-full bg-slate-900 text-white hover:bg-slate-800 font-bold font-heading text-xs uppercase tracking-wider inline-flex items-center justify-center gap-2 shadow-md transition-colors"
              >
                <span>Apply for Admission 2026</span>
                <ArrowRight className="w-4 h-4 text-amber-400" />
              </Link>
              <Link
                href="/al-ameen-e-brochure"
                className="w-full sm:w-auto px-8 py-3.5 rounded-full bg-slate-100 text-slate-900 hover:bg-slate-200 font-bold font-heading text-xs uppercase tracking-wider inline-flex items-center justify-center gap-2 border border-slate-200 transition-colors"
              >
                <Download className="w-4 h-4 text-sky-600" />
                <span>Download Course Brochure</span>
              </Link>
            </div>
          </div>
        </section>

        <Footer />
        <AiAdmissionAssistant />
      </div>
    </SmoothScroll>
  );
}
