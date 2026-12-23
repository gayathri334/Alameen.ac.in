"use client";

import Image from "next/image";
import Link from "next/link";
import SmoothScroll from "@/components/layout/SmoothScroll";
import Navbar from "@/components/layout/Navbar";
import Footer from "@/components/layout/Footer";
import AiAdmissionAssistant from "@/components/ai/AiAdmissionAssistant";
import { MessageSquare, Download, Calendar, Users, Award } from "lucide-react";
import { motion } from "framer-motion";

export default function CommunicationClubPage() {
  const members = [
    { sno: 1, name: "Dr. K. Sundareswari", desig: "HOD / S&H", role: "Faculty Coordinator", dept: "Science & Humanities" },
    { sno: 2, name: "Mr. E.R. Srinivasan", desig: "Proprietor, Milton English Academy", role: "Industry Expert", dept: "External" },
    { sno: 3, name: "Mrs. R. Suguna", desig: "AP / English", role: "Trainer & Member", dept: "Science & Humanities" },
    { sno: 4, name: "Mr. S. Balasubramaniam", desig: "AP / English", role: "Trainer & Member", dept: "Science & Humanities" },
    { sno: 5, name: "Mrs. A. Sahana Parveen", desig: "AP / English", role: "Trainer & Member", dept: "Science & Humanities" },
    { sno: 6, name: "Ms. C. Dharanya", desig: "AP / English", role: "Trainer & Member", dept: "Science & Humanities" },
  ];

  return (
    <SmoothScroll>
      <div className="min-h-screen bg-slate-50 text-slate-900 font-sans">
        <Navbar />

        {/* HEADER */}
        <div className="bg-gradient-to-r from-slate-950 via-slate-900 to-sky-950 pt-16 pb-16 border-b border-slate-800 text-white relative overflow-hidden">
          <div className="max-w-7xl mx-auto px-4 md:px-6 space-y-4">
            <div className="flex items-center gap-2 text-xs font-mono text-slate-400 mb-2">
              <Link href="/" className="hover:text-white transition-colors">Home</Link>
              <span>&gt;</span>
              <Link href="/about" className="hover:text-white transition-colors">About</Link>
              <span>&gt;</span>
              <Link href="/non-statutory-bodies" className="hover:text-white transition-colors">Non-Statutory Bodies</Link>
              <span>&gt;</span>
              <span className="text-sky-400 font-bold">Communication Club</span>
            </div>

            <span className="text-xs uppercase tracking-widest text-teal-400 font-bold font-mono">
              NON-STATUTORY BODY
            </span>
            <h1 className="text-3xl md:text-5xl font-extrabold font-heading text-white uppercase tracking-tight">
              Communication <span className="text-teal-400">Club</span>
            </h1>
          </div>
        </div>

        {/* MAIN CONTENT */}
        <section className="py-12 max-w-6xl mx-auto px-4 md:px-6 space-y-12">
          {/* OVERVIEW */}
          <motion.div initial={{ opacity: 0, y: 15 }} animate={{ opacity: 1, y: 0 }} className="p-8 rounded-3xl bg-white border border-slate-200 shadow-sm space-y-4">
            <div className="flex items-center gap-3">
              <div className="p-3 rounded-2xl bg-teal-50 text-teal-600 border border-teal-200">
                <MessageSquare className="w-6 h-6" />
              </div>
              <h2 className="text-xl font-bold font-heading text-slate-900">Mandate &amp; Objectives</h2>
            </div>
            <p className="text-slate-700 text-sm md:text-base leading-relaxed font-light">
              The Communication Club conducts intensive training programs to help students build essential English communication, public speaking, technical writing, listening comprehension, and interview presentation skills to thrive in global careers.
            </p>

            {/* PROGRAM HIGHLIGHT BOX */}
            <div className="p-4 rounded-2xl bg-teal-50 border border-teal-200 text-xs md:text-sm text-slate-800 space-y-1 font-light">
              <span className="font-bold text-teal-900 font-mono block">Featured Training Program:</span>
              <p>
                <strong>"Communication Skill Training"</strong> conducted from 05.09.2024 to 12.09.2024 for first-year engineering students by Milton English Academy &amp; AEC Department of English.
              </p>
            </div>
          </motion.div>

          {/* MEMBERS TABLE */}
          <div className="p-8 rounded-3xl bg-white border border-slate-200 shadow-sm space-y-6">
            <h2 className="text-xl font-bold font-heading text-slate-900 border-b border-slate-100 pb-3">
              Communication Club Coordinators &amp; Trainers
            </h2>
            <div className="overflow-hidden rounded-2xl border border-slate-200 shadow-xs">
              <div className="overflow-x-auto custom-scrollbar">
                <table className="w-full text-left border-collapse text-xs md:text-sm">
                  <thead>
                    <tr className="bg-slate-900 text-white font-heading font-bold uppercase tracking-wider">
                      <th className="p-4 w-16 text-center">S.No</th>
                      <th className="p-4">Name of Member</th>
                      <th className="p-4">Designation</th>
                      <th className="p-4">Club Role</th>
                      <th className="p-4">Department</th>
                    </tr>
                  </thead>
                  <tbody className="divide-y divide-slate-200 font-medium">
                    {members.map((m) => (
                      <tr key={m.sno} className="hover:bg-teal-50/40 transition-colors">
                        <td className="p-4 text-center font-mono font-bold text-slate-500">{m.sno}</td>
                        <td className="p-4 font-bold text-slate-900">{m.name}</td>
                        <td className="p-4 text-slate-700">{m.desig}</td>
                        <td className="p-4">
                          <span className="px-2.5 py-1 rounded-md text-xs font-mono font-bold bg-teal-100 text-teal-800">
                            {m.role}
                          </span>
                        </td>
                        <td className="p-4 text-slate-600">{m.dept}</td>
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>
            </div>
          </div>

          {/* PDF VIEWER CARD */}
          <div className="p-8 rounded-3xl bg-white border border-slate-200 shadow-sm space-y-6">
            <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 border-b border-slate-100 pb-4">
              <div>
                <span className="text-xs font-mono font-bold text-teal-600 uppercase">OFFICIAL DOCUMENT</span>
                <h2 className="text-xl font-bold font-heading text-slate-900 mt-0.5">
                  Communication Club — Activity Report, Circulars &amp; Session Photos (AY 2024-25)
                </h2>
                <p className="text-xs font-mono text-slate-400 mt-0.5">
                  Communication Training Program • 05/09/2024 – 12/09/2024
                </p>
              </div>
              <a
                href="/documents/non-statutory/7_-Communication-Club.pdf"
                download
                className="px-5 py-2.5 rounded-full bg-slate-900 text-white hover:bg-slate-800 font-bold font-heading text-xs uppercase tracking-wider inline-flex items-center gap-2 transition-colors shrink-0 shadow-md"
              >
                <Download className="w-4 h-4 text-amber-400" /> DOWNLOAD DOCUMENT
              </a>
            </div>

            <div className="w-full h-[650px] rounded-2xl overflow-hidden border border-slate-300 bg-slate-100 shadow-inner relative">
              <iframe
                src="/documents/non-statutory/7_-Communication-Club.pdf"
                className="w-full h-full border-0"
                title="Communication Club Document PDF"
              />
            </div>
            <p className="text-center text-xs font-mono text-slate-500">
              Preview unavailable in browser?{" "}
              <a
                href="/documents/non-statutory/7_-Communication-Club.pdf"
                download
                className="text-teal-600 font-bold underline hover:text-teal-700"
              >
                Click Download Document to view it directly
              </a>.
            </p>
          </div>

          {/* FOOTER NOTE */}
          <div className="text-center p-6 rounded-2xl bg-slate-100 border border-slate-200 text-xs md:text-sm text-slate-600 font-light">
            For queries, contact the Committee Secretary via the Principal's Office.
          </div>
        </section>

        <Footer />
        <AiAdmissionAssistant />
      </div>
    </SmoothScroll>
  );
}
