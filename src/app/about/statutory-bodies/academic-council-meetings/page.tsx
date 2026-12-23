"use client";

import { useState } from "react";
import Image from "next/image";
import SmoothScroll from "@/components/layout/SmoothScroll";
import Navbar from "@/components/layout/Navbar";
import Footer from "@/components/layout/Footer";
import AiAdmissionAssistant from "@/components/ai/AiAdmissionAssistant";
import { GraduationCap, FileText, Download, ChevronDown, CheckCircle2, Users, Calendar } from "lucide-react";
import { motion, AnimatePresence } from "framer-motion";

export default function AcademicCouncilMeetingsPage() {
  const [detailsOpen, setDetailsOpen] = useState(true);
  const [membersOpen, setMembersOpen] = useState(false);
  const [agendaOpen, setAgendaOpen] = useState(false);

  return (
    <SmoothScroll>
      <div className="min-h-screen bg-slate-50 text-slate-900 font-sans">
        <Navbar />

        {/* HERO */}
        <div className="bg-slate-900 pt-16 pb-20 border-b border-slate-800 text-white">
          <div className="max-w-7xl mx-auto px-4 md:px-6 text-center space-y-4">
            <div className="flex justify-center mb-4">
              <Image
                src="/images/logo-seal.png"
                alt="Al-Ameen Engineering College Official Seal"
                width={112}
                height={112}
                className="w-24 h-24 md:w-28 md:h-28 object-contain drop-shadow-xl hover:scale-105 transition-transform"
                priority
              />
            </div>
            <span className="text-xs uppercase tracking-widest text-sky-400 font-bold font-mono">
              STATUTORY BODIES
            </span>
            <h1 className="text-4xl md:text-6xl font-extrabold font-heading text-white uppercase tracking-tight">
              Academic Council <span className="text-sky-400">Meetings</span>
            </h1>
            <p className="text-slate-300 text-sm md:text-base max-w-3xl mx-auto font-light leading-relaxed">
              The Academic Council reviews and ratifies academic regulations, curriculum, syllabi, and academic calendars across all programmes.
            </p>
          </div>
        </div>

        {/* MAIN CONTENT CONTAINER */}
        <section className="py-16 max-w-5xl mx-auto px-4 md:px-6 space-y-12">
          {/* DOCUMENT ARCHIVE TABLE */}
          <div className="p-8 rounded-3xl bg-white border border-slate-200 shadow-sm space-y-6">
            <div className="flex items-center justify-between border-b border-slate-100 pb-4">
              <div>
                <h2 className="text-2xl font-bold font-heading text-slate-900">Document Archive</h2>
                <p className="text-xs text-slate-500 mt-1 font-light">Official Academic Council meeting minutes and ratified regulations</p>
              </div>
              <span className="text-xs font-mono font-bold text-sky-700 bg-sky-50 px-3 py-1 rounded-full border border-sky-200">
                1 Record Archived
              </span>
            </div>

            <div className="overflow-hidden rounded-2xl border border-slate-200 shadow-xs">
              <div className="overflow-x-auto custom-scrollbar">
                <table className="w-full text-left border-collapse text-xs md:text-sm">
                  <thead>
                    <tr className="bg-slate-900 text-white font-heading font-bold uppercase tracking-wider">
                      <th className="p-4 w-24 text-center">Meeting No.</th>
                      <th className="p-4 w-32 whitespace-nowrap">Date</th>
                      <th className="p-4">Title</th>
                      <th className="p-4 w-48 text-right">Document</th>
                    </tr>
                  </thead>
                  <tbody className="divide-y divide-slate-200 font-medium">
                    <tr className="bg-white hover:bg-sky-50/60 transition-colors">
                      <td className="p-4 text-center font-mono font-bold text-slate-600">10</td>
                      <td className="p-4 font-mono font-bold text-slate-700 whitespace-nowrap">30.06.2026</td>
                      <td className="p-4 font-bold text-slate-900 font-heading">
                        Tenth Academic Council Meeting — Minutes
                      </td>
                      <td className="p-4 text-right whitespace-nowrap">
                        <div className="inline-flex items-center gap-2">
                          <a
                            href="/documents/statutory/10th-ACM-Minutes-1.pdf"
                            target="_blank"
                            rel="noopener noreferrer"
                            className="px-3 py-1 rounded-lg bg-sky-50 text-sky-700 hover:bg-sky-100 font-mono font-bold text-xs border border-sky-200 inline-flex items-center gap-1 transition-colors"
                          >
                            <FileText className="w-3.5 h-3.5" /> View PDF
                          </a>
                          <a
                            href="/documents/statutory/10th-ACM-Minutes-1.pdf"
                            download
                            className="px-3 py-1 rounded-lg bg-slate-900 text-white hover:bg-slate-800 font-mono font-bold text-xs inline-flex items-center gap-1 transition-colors"
                          >
                            <Download className="w-3.5 h-3.5 text-amber-400" /> Download
                          </a>
                        </div>
                      </td>
                    </tr>
                  </tbody>
                </table>
              </div>
            </div>
          </div>

          {/* FEATURED MEETING SUMMARY (10th Academic Council Meeting Accordion) */}
          <div className="p-8 rounded-3xl bg-white border border-slate-200 shadow-sm space-y-6">
            <div className="border-b border-slate-100 pb-4">
              <span className="text-xs font-mono font-bold uppercase tracking-wider text-sky-600">
                FEATURED MEETING RECORD
              </span>
              <h2 className="text-2xl font-bold font-heading text-slate-900 mt-1">
                10th Academic Council Meeting Summary
              </h2>
            </div>

            {/* ACCORDION 1: Meeting Details */}
            <div className="border border-slate-200 rounded-2xl overflow-hidden">
              <button
                onClick={() => setDetailsOpen(!detailsOpen)}
                className="w-full p-4 bg-slate-50 flex items-center justify-between font-heading font-bold text-sm text-slate-900 text-left hover:bg-slate-100/80 transition-colors"
              >
                <div className="flex items-center gap-2.5">
                  <Calendar className="w-4 h-4 text-sky-600" />
                  <span>Meeting Details &amp; Leadership</span>
                </div>
                <ChevronDown className={`w-4 h-4 text-slate-500 transition-transform duration-200 ${detailsOpen ? "rotate-180" : ""}`} />
              </button>

              <AnimatePresence>
                {detailsOpen && (
                  <motion.div
                    initial={{ opacity: 0, height: 0 }}
                    animate={{ opacity: 1, height: "auto" }}
                    exit={{ opacity: 0, height: 0 }}
                    className="p-5 border-t border-slate-200 bg-white space-y-4 text-xs md:text-sm font-light text-slate-700"
                  >
                    <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
                      <div className="p-3.5 rounded-xl bg-slate-50 border border-slate-200 space-y-1">
                        <span className="text-[11px] font-mono font-bold text-slate-400 uppercase block">Date &amp; Time</span>
                        <p className="font-bold text-slate-900 font-heading">30 June 2026 (Tuesday), 11:00 AM</p>
                      </div>
                      <div className="p-3.5 rounded-xl bg-slate-50 border border-slate-200 space-y-1">
                        <span className="text-[11px] font-mono font-bold text-slate-400 uppercase block">Chairman</span>
                        <p className="font-bold text-slate-900 font-heading">Dr. A.M.J. Md. Zubair Rahman, Principal</p>
                      </div>
                      <div className="p-3.5 rounded-xl bg-slate-50 border border-slate-200 space-y-1">
                        <span className="text-[11px] font-mono font-bold text-slate-400 uppercase block">Member Secretary</span>
                        <p className="font-bold text-slate-900 font-heading">Dr. G. Balaji, COE &amp; Dean – Academics</p>
                      </div>
                    </div>
                  </motion.div>
                )}
              </AnimatePresence>
            </div>

            {/* ACCORDION 2: Council Members */}
            <div className="border border-slate-200 rounded-2xl overflow-hidden">
              <button
                onClick={() => setMembersOpen(!membersOpen)}
                className="w-full p-4 bg-slate-50 flex items-center justify-between font-heading font-bold text-sm text-slate-900 text-left hover:bg-slate-100/80 transition-colors"
              >
                <div className="flex items-center gap-2.5">
                  <Users className="w-4 h-4 text-amber-600" />
                  <span>Council Members (Roster Grid)</span>
                </div>
                <ChevronDown className={`w-4 h-4 text-slate-500 transition-transform duration-200 ${membersOpen ? "rotate-180" : ""}`} />
              </button>

              <AnimatePresence>
                {membersOpen && (
                  <motion.div
                    initial={{ opacity: 0, height: 0 }}
                    animate={{ opacity: 1, height: "auto" }}
                    exit={{ opacity: 0, height: 0 }}
                    className="p-5 border-t border-slate-200 bg-white space-y-4 text-xs md:text-sm font-light text-slate-700"
                  >
                    <div className="space-y-3">
                      <div>
                        <span className="text-xs font-mono font-bold text-sky-600 uppercase block mb-1.5">Anna University Nominees</span>
                        <div className="flex flex-wrap gap-2">
                          <span className="px-3 py-1 rounded-full bg-slate-100 border border-slate-200 font-medium text-xs">Dr. S. Tharves Mohideen (Retd. Prof &amp; Head, Mech - GCE Erode)</span>
                          <span className="px-3 py-1 rounded-full bg-slate-100 border border-slate-200 font-medium text-xs">Dr. D. Murali (Professor, EEE - GCE Srirangam)</span>
                          <span className="px-3 py-1 rounded-full bg-slate-100 border border-slate-200 font-medium text-xs">Dr. V. Thirunavukkarasu (Principal - GCE Bargur)</span>
                        </div>
                      </div>

                      <div>
                        <span className="text-xs font-mono font-bold text-amber-600 uppercase block mb-1.5">External Experts</span>
                        <div className="flex flex-wrap gap-2">
                          <span className="px-3 py-1 rounded-full bg-slate-100 border border-slate-200 font-medium text-xs">Dr. K.A. Mohamed Junaid (Principal - RMK Engg College)</span>
                          <span className="px-3 py-1 rounded-full bg-slate-100 border border-slate-200 font-medium text-xs">Dr. R. Asokan (Principal - Kongunadu College of Engg)</span>
                          <span className="px-3 py-1 rounded-full bg-slate-100 border border-slate-200 font-medium text-xs">Dr. S. Anbukaruppusamy (Director-Admin - Excel Engg College)</span>
                          <span className="px-3 py-1 rounded-full bg-slate-100 border border-slate-200 font-medium text-xs">Dr. G. Singaravel (Head-IR - KSR College of Engg)</span>
                        </div>
                      </div>

                      <div>
                        <span className="text-xs font-mono font-bold text-emerald-600 uppercase block mb-1.5">Heads of Department (BoS Chairmen) &amp; Internal Members</span>
                        <div className="flex flex-wrap gap-2">
                          <span className="px-3 py-1 rounded-full bg-slate-100 border border-slate-200 font-medium text-xs">Dr. M. Mohamed Musthafa (CSE)</span>
                          <span className="px-3 py-1 rounded-full bg-slate-100 border border-slate-200 font-medium text-xs">Dr. N. Rameshkumar (EEE)</span>
                          <span className="px-3 py-1 rounded-full bg-slate-100 border border-slate-200 font-medium text-xs">Dr. O. Cyril Mathew (ECE)</span>
                          <span className="px-3 py-1 rounded-full bg-slate-100 border border-slate-200 font-medium text-xs">Prof. M. Santhose (Mechanical)</span>
                          <span className="px-3 py-1 rounded-full bg-slate-100 border border-slate-200 font-medium text-xs">Dr. K. Sundareswari (S&amp;H)</span>
                          <span className="px-3 py-1 rounded-full bg-slate-100 border border-slate-200 font-medium text-xs">Dr. P. Nalini (MBA)</span>
                          <span className="px-3 py-1 rounded-full bg-slate-100 border border-slate-200 font-medium text-xs">Mrs. A. Aafiya Thahaseen (CSE)</span>
                          <span className="px-3 py-1 rounded-full bg-slate-100 border border-slate-200 font-medium text-xs">Dr. A. Sathik Basha (EEE)</span>
                          <span className="px-3 py-1 rounded-full bg-slate-100 border border-slate-200 font-medium text-xs">Mr. T. Vimal Kumar (EEE)</span>
                          <span className="px-3 py-1 rounded-full bg-slate-100 border border-slate-200 font-medium text-xs">Mrs. R. Arul Mozhi (IT &amp; AD)</span>
                          <span className="px-3 py-1 rounded-full bg-slate-100 border border-slate-200 font-medium text-xs">Mr. M.S. Mohammed Musthaq (MBA)</span>
                        </div>
                      </div>
                    </div>
                  </motion.div>
                )}
              </AnimatePresence>
            </div>

            {/* ACCORDION 3: Key Agenda Items & Resolutions */}
            <div className="border border-slate-200 rounded-2xl overflow-hidden">
              <button
                onClick={() => setAgendaOpen(!agendaOpen)}
                className="w-full p-4 bg-slate-50 flex items-center justify-between font-heading font-bold text-sm text-slate-900 text-left hover:bg-slate-100/80 transition-colors"
              >
                <div className="flex items-center gap-2.5">
                  <CheckCircle2 className="w-4 h-4 text-emerald-600" />
                  <span>Key Agenda Items &amp; Resolutions</span>
                </div>
                <ChevronDown className={`w-4 h-4 text-slate-500 transition-transform duration-200 ${agendaOpen ? "rotate-180" : ""}`} />
              </button>

              <AnimatePresence>
                {agendaOpen && (
                  <motion.div
                    initial={{ opacity: 0, height: 0 }}
                    animate={{ opacity: 1, height: "auto" }}
                    exit={{ opacity: 0, height: 0 }}
                    className="p-5 border-t border-slate-200 bg-white space-y-3 text-xs md:text-sm font-light text-slate-700"
                  >
                    <ul className="space-y-2.5">
                      <li className="flex items-start gap-2.5">
                        <CheckCircle2 className="w-4 h-4 text-emerald-600 shrink-0 mt-0.5" />
                        <span>Ratified revised Academic Regulations: AEC-UG-R2023, AEC-PG-R2023 &amp; AEC-MBA-R2024, applicable for first-year UG &amp; PG students admitted in AY 2025–26 (per Anna University guidelines).</span>
                      </li>
                      <li className="flex items-start gap-2.5">
                        <CheckCircle2 className="w-4 h-4 text-emerald-600 shrink-0 mt-0.5" />
                        <span>Approved Board of Studies members for all departments.</span>
                      </li>
                      <li className="flex items-start gap-2.5">
                        <CheckCircle2 className="w-4 h-4 text-emerald-600 shrink-0 mt-0.5" />
                        <span>Approved Curriculum (UG: I–VIII Semesters; PG: I–IV Semesters) and Syllabi of I &amp; II Semester courses for all UG &amp; PG Programmes under new Academic Regulations 2026, applicable from AY 2026–27.</span>
                      </li>
                      <li className="flex items-start gap-2.5">
                        <CheckCircle2 className="w-4 h-4 text-emerald-600 shrink-0 mt-0.5" />
                        <span>Approved minutes of all Board of Studies meetings.</span>
                      </li>
                      <li className="flex items-start gap-2.5">
                        <CheckCircle2 className="w-4 h-4 text-emerald-600 shrink-0 mt-0.5" />
                        <span>Approved new Academic Regulations 2026: AEC-UG-R2026 &amp; AEC-PG-R2026, applicable for students admitted from AY 2026–27 onwards.</span>
                      </li>
                      <li className="flex items-start gap-2.5">
                        <CheckCircle2 className="w-4 h-4 text-emerald-600 shrink-0 mt-0.5" />
                        <span>Approved academic calendar and activities for AY 2026–27 (Odd Semester).</span>
                      </li>
                      <li className="flex items-start gap-2.5">
                        <CheckCircle2 className="w-4 h-4 text-emerald-600 shrink-0 mt-0.5" />
                        <span>Ratified the Panel of Examiners for all Boards, as recommended by respective department Boards of Studies.</span>
                      </li>
                    </ul>
                  </motion.div>
                )}
              </AnimatePresence>
            </div>
          </div>

          {/* ATTACHED DOCUMENT CARD */}
          <div className="p-6 md:p-8 rounded-3xl bg-slate-900 text-white border border-slate-800 shadow-xl flex flex-col md:flex-row items-center justify-between gap-6">
            <div className="flex items-center gap-4">
              <div className="p-3.5 rounded-2xl bg-amber-500/10 border border-amber-500/30 text-amber-400 shrink-0">
                <GraduationCap className="w-8 h-8" />
              </div>
              <div className="space-y-1">
                <h3 className="text-lg font-bold font-heading text-white">
                  10th Academic Council Meeting Minutes (PDF)
                </h3>
                <p className="text-xs font-mono text-slate-400">
                  Official ratified document • 3 pages • PDF Format
                </p>
              </div>
            </div>

            <div className="flex items-center gap-3 w-full md:w-auto">
              <a
                href="/documents/statutory/10th-ACM-Minutes-1.pdf"
                target="_blank"
                rel="noopener noreferrer"
                className="px-5 py-2.5 rounded-full bg-slate-800 text-white hover:bg-slate-700 font-bold font-heading text-xs uppercase tracking-wider transition-colors border border-slate-700 text-center w-1/2 md:w-auto"
              >
                View PDF
              </a>
              <a
                href="/documents/statutory/10th-ACM-Minutes-1.pdf"
                download
                className="px-5 py-2.5 rounded-full bg-sky-500 text-slate-950 hover:bg-sky-400 font-bold font-heading text-xs uppercase tracking-wider transition-colors text-center w-1/2 md:w-auto shadow-md"
              >
                Download PDF
              </a>
            </div>
          </div>
        </section>

        <Footer />
        <AiAdmissionAssistant />
      </div>
    </SmoothScroll>
  );
}
