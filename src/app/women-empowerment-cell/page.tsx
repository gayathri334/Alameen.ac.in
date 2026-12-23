"use client";

import Image from "next/image";
import Link from "next/link";
import SmoothScroll from "@/components/layout/SmoothScroll";
import Navbar from "@/components/layout/Navbar";
import Footer from "@/components/layout/Footer";
import AiAdmissionAssistant from "@/components/ai/AiAdmissionAssistant";
import { Users, Download, Sparkles, CheckCircle2 } from "lucide-react";
import { motion } from "framer-motion";

export default function WomenEmpowermentCellPage() {
  const members = [
    { sno: 1, name: "Dr. K. Sundareswari", role: "Chairman", desig: "HOD / S&H", dept: "Science & Humanities" },
    { sno: 2, name: "Dr. A. Agalya", role: "Member Secretary", desig: "Prof / S&H", dept: "Science & Humanities" },
    { sno: 3, name: "Ms. S. Sangeetha", role: "Member", desig: "AP / CSE", dept: "Computer Science" },
    { sno: 4, name: "Mrs. A. Aafiya Thahaseen", role: "Member", desig: "AP / CSE", dept: "Computer Science" },
    { sno: 5, name: "Mrs. Y. Devakumari", role: "Member", desig: "AP / S&H", dept: "Science & Humanities" },
    { sno: 6, name: "Mrs. R. Suguna", role: "Member", desig: "AP / S&H", dept: "Science & Humanities" },
  ];

  const highlights = [
    "Republic Day recreation events organized for female students & staff (52 participants).",
    "Pudhumai Penn scheme appreciation certificates distributed to 21 eligible female students.",
    "International Women's Day Celebration with guest lectures and cultural events (118 participants).",
    "Awareness campaign conducted on Girl Students Scholarships & Higher Education Opportunities.",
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
              <span className="text-sky-400 font-bold">Women Empowerment Cell</span>
            </div>

            <span className="text-xs uppercase tracking-widest text-purple-400 font-bold font-mono">
              NON-STATUTORY BODY
            </span>
            <h1 className="text-3xl md:text-5xl font-extrabold font-heading text-white uppercase tracking-tight">
              Women Empowerment <span className="text-purple-400">Cell</span>
            </h1>
          </div>
        </div>

        {/* MAIN CONTENT */}
        <section className="py-12 max-w-6xl mx-auto px-4 md:px-6 space-y-12">
          {/* OVERVIEW */}
          <motion.div initial={{ opacity: 0, y: 15 }} animate={{ opacity: 1, y: 0 }} className="p-8 rounded-3xl bg-white border border-slate-200 shadow-sm space-y-4">
            <div className="flex items-center gap-3">
              <div className="p-3 rounded-2xl bg-purple-50 text-purple-600 border border-purple-200">
                <Users className="w-6 h-6" />
              </div>
              <h2 className="text-xl font-bold font-heading text-slate-900">Mandate &amp; Objectives</h2>
            </div>
            <p className="text-slate-700 text-sm md:text-base leading-relaxed font-light">
              The Women Empowerment Cell (WEC) promotes women's safety, welfare, equality, and empowerment on campus through awareness programs, leadership seminars, scholarship guidance, and recreational activities for female students and staff.
            </p>
          </motion.div>

          {/* MEMBERS TABLE */}
          <div className="p-8 rounded-3xl bg-white border border-slate-200 shadow-sm space-y-6">
            <h2 className="text-xl font-bold font-heading text-slate-900 border-b border-slate-100 pb-3">
              Women Empowerment Cell Members (AY 2023–24)
            </h2>
            <div className="overflow-hidden rounded-2xl border border-slate-200 shadow-xs">
              <div className="overflow-x-auto custom-scrollbar">
                <table className="w-full text-left border-collapse text-xs md:text-sm">
                  <thead>
                    <tr className="bg-slate-900 text-white font-heading font-bold uppercase tracking-wider">
                      <th className="p-4 w-16 text-center">S.No</th>
                      <th className="p-4">Name of Member</th>
                      <th className="p-4">Designation / Role</th>
                      <th className="p-4">Department</th>
                    </tr>
                  </thead>
                  <tbody className="divide-y divide-slate-200 font-medium">
                    {members.map((m) => (
                      <tr key={m.sno} className="hover:bg-purple-50/40 transition-colors">
                        <td className="p-4 text-center font-mono font-bold text-slate-500">{m.sno}</td>
                        <td className="p-4 font-bold text-slate-900">{m.name}</td>
                        <td className="p-4">
                          <span className={`px-2.5 py-1 rounded-md text-xs font-mono font-bold ${m.role === "Chairman" ? "bg-amber-100 text-amber-800" : "bg-purple-100 text-purple-800"}`}>
                            {m.role} ({m.desig})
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

          {/* ACTIVITIES HIGHLIGHTS BOX */}
          <div className="p-8 rounded-3xl bg-purple-900 text-white border border-purple-800 shadow-xl space-y-4">
            <div className="flex items-center gap-2 text-xs font-mono font-bold text-purple-300 uppercase">
              <Sparkles className="w-4 h-4 text-amber-400" /> Key Activities Highlights (2023–24)
            </div>
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 pt-2">
              {highlights.map((h, i) => (
                <div key={i} className="flex items-start gap-3 p-4 rounded-2xl bg-purple-950/60 border border-purple-700/50 text-xs md:text-sm text-purple-100 font-light">
                  <CheckCircle2 className="w-4 h-4 text-amber-400 shrink-0 mt-0.5" />
                  <span>{h}</span>
                </div>
              ))}
            </div>
          </div>

          {/* PDF VIEWER CARD */}
          <div className="p-8 rounded-3xl bg-white border border-slate-200 shadow-sm space-y-6">
            <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 border-b border-slate-100 pb-4">
              <div>
                <span className="text-xs font-mono font-bold text-purple-600 uppercase">OFFICIAL DOCUMENT</span>
                <h2 className="text-xl font-bold font-heading text-slate-900 mt-0.5">
                  WEC Activity Report, Circulars &amp; Minutes of Meeting — AY 2023-24
                </h2>
                <p className="text-xs font-mono text-slate-400 mt-0.5">
                  Official report • 8 pages • PDF Format
                </p>
              </div>
              <a
                href="/documents/non-statutory/6_-Women-Empowerment-Cell.pdf"
                download
                className="px-5 py-2.5 rounded-full bg-slate-900 text-white hover:bg-slate-800 font-bold font-heading text-xs uppercase tracking-wider inline-flex items-center gap-2 transition-colors shrink-0 shadow-md"
              >
                <Download className="w-4 h-4 text-amber-400" /> Download Document
              </a>
            </div>

            <div className="w-full h-[650px] rounded-2xl overflow-hidden border border-slate-300 bg-slate-100 shadow-inner relative">
              <iframe
                src="/documents/non-statutory/6_-Women-Empowerment-Cell.pdf"
                className="w-full h-full border-0"
                title="Women Empowerment Cell Document PDF"
              />
            </div>
            <p className="text-center text-xs font-mono text-slate-500">
              Preview unavailable in browser?{" "}
              <a
                href="/documents/non-statutory/6_-Women-Empowerment-Cell.pdf"
                download
                className="text-purple-600 font-bold underline hover:text-purple-700"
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
