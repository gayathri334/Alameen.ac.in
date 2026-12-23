"use client";

import Image from "next/image";
import Link from "next/link";
import SmoothScroll from "@/components/layout/SmoothScroll";
import Navbar from "@/components/layout/Navbar";
import Footer from "@/components/layout/Footer";
import AiAdmissionAssistant from "@/components/ai/AiAdmissionAssistant";
import { ShieldCheck, FileText, Download, Mail, Phone, ExternalLink } from "lucide-react";
import { motion } from "framer-motion";

export default function GrievanceRedressalCommitteePage() {
  const members = [
    { sno: 1, name: "Dr. A.M.J. MD Zubair Rahman", designation: "Principal", role: "Chairman", dept: "Principal Office" },
    { sno: 2, name: "Dr. N. Rameshkumar", designation: "Dean (Administration)", role: "Member Secretary", dept: "Administration / EEE" },
    { sno: 3, name: "Dr. A. Sathik Basha", designation: "ASP / EEE", role: "Member", dept: "EEE" },
    { sno: 4, name: "Mrs. J. Manimekalai", designation: "AP / S&H", role: "Member", dept: "Science & Humanities" },
    { sno: 5, name: "Mrs. Y. Devakumari", designation: "AP / S&H", role: "Member", dept: "Science & Humanities" },
    { sno: 6, name: "Mr. N. Jafarulla", designation: "AP / S&H", role: "Member", dept: "Science & Humanities" },
    { sno: 7, name: "Mr. M.S. Mohammed Musthaq", designation: "AP / MECH", role: "Member", dept: "Mechanical" },
    { sno: 8, name: "Mr. K. Murukesan", designation: "Estate Officer", role: "Member", dept: "Estate Office" },
    { sno: 9, name: "Mr. Mohammed Aadam H F", designation: "Student Representative", role: "Student Representative", dept: "II Year / AD" },
  ];

  return (
    <SmoothScroll>
      <div className="min-h-screen bg-slate-50 text-slate-900 font-sans">
        <Navbar />

        {/* SECTION 1: HEADER */}
        <div className="bg-gradient-to-r from-slate-950 via-slate-900 to-sky-950 pt-16 pb-16 border-b border-slate-800 text-white relative overflow-hidden">
          <div className="max-w-7xl mx-auto px-4 md:px-6 space-y-4">
            {/* Breadcrumb */}
            <div className="flex items-center gap-2 text-xs font-mono text-slate-400 mb-2">
              <Link href="/" className="hover:text-white transition-colors">Home</Link>
              <span>&gt;</span>
              <Link href="/about" className="hover:text-white transition-colors">About</Link>
              <span>&gt;</span>
              <Link href="/non-statutory-bodies" className="hover:text-white transition-colors">Non-Statutory Bodies</Link>
              <span>&gt;</span>
              <span className="text-sky-400 font-bold">Grievance Redressal Committee</span>
            </div>

            <span className="text-xs uppercase tracking-widest text-sky-400 font-bold font-mono">
              NON-STATUTORY BODY
            </span>
            <h1 className="text-3xl md:text-5xl font-extrabold font-heading text-white uppercase tracking-tight">
              Grievance Redressal <span className="text-sky-400">Committee</span>
            </h1>
          </div>
        </div>

        {/* MAIN CONTAINER */}
        <section className="py-12 max-w-6xl mx-auto px-4 md:px-6 space-y-12">
          {/* SECTION 2: OVERVIEW */}
          <motion.div
            initial={{ opacity: 0, y: 15 }}
            animate={{ opacity: 1, y: 0 }}
            className="p-8 rounded-3xl bg-white border border-slate-200 shadow-sm space-y-4"
          >
            <div className="flex items-center gap-3">
              <div className="p-3 rounded-2xl bg-sky-50 text-sky-600 border border-sky-200">
                <ShieldCheck className="w-6 h-6" />
              </div>
              <h2 className="text-xl font-bold font-heading text-slate-900">Committee Mandate &amp; Objective</h2>
            </div>
            <p className="text-slate-700 text-sm md:text-base leading-relaxed font-light">
              The Grievance Redressal Committee (GRC) addresses individual and collective grievances of AEC's stakeholders as per AICTE regulation F.NO 1-101/AICTE/PGRC/Regulation/2019. The Principal leads the committee, and all necessary actions and GRC conclusions are conveyed to the complainant as needed.
            </p>

            {/* ADDITIONAL INFO BOX */}
            <div className="p-4 rounded-2xl bg-sky-50/80 border border-sky-200 text-xs md:text-sm text-slate-800 space-y-2">
              <div className="flex flex-wrap items-center gap-x-6 gap-y-2 font-mono">
                <span className="flex items-center gap-1.5 text-sky-900 font-bold">
                  <ExternalLink className="w-4 h-4 text-sky-600" /> Grievance Portal:{" "}
                  <a href="https://alameen.ac.in/student-form/" target="_blank" rel="noopener noreferrer" className="underline hover:text-sky-700">
                    alameen.ac.in/student-form/
                  </a>
                </span>
                <span className="flex items-center gap-1.5 text-sky-900 font-bold">
                  <Mail className="w-4 h-4 text-sky-600" /> Email:{" "}
                  <a href="mailto:grievancecell@alameen.ac.in" className="underline hover:text-sky-700">
                    grievancecell@alameen.ac.in
                  </a>
                </span>
                <span className="flex items-center gap-1.5 text-sky-900 font-bold">
                  <Phone className="w-4 h-4 text-sky-600" /> Contact: Dr. N. Ramesh Kumar (Dean, Admin) — 9842022458
                </span>
              </div>
            </div>
          </motion.div>

          {/* SECTION 3: COMMITTEE MEMBERS TABLE */}
          <div className="p-8 rounded-3xl bg-white border border-slate-200 shadow-sm space-y-6">
            <h2 className="text-xl font-bold font-heading text-slate-900 border-b border-slate-100 pb-3">
              Committee Members (AY 2024–25)
            </h2>

            <div className="overflow-hidden rounded-2xl border border-slate-200 shadow-xs">
              <div className="overflow-x-auto custom-scrollbar">
                <table className="w-full text-left border-collapse text-xs md:text-sm">
                  <thead>
                    <tr className="bg-slate-900 text-white font-heading font-bold uppercase tracking-wider">
                      <th className="p-4 w-16 text-center">S.No</th>
                      <th className="p-4">Name of Member</th>
                      <th className="p-4">Designation / Role</th>
                      <th className="p-4">Department / Office</th>
                    </tr>
                  </thead>
                  <tbody className="divide-y divide-slate-200 font-medium">
                    {members.map((m) => (
                      <tr key={m.sno} className="hover:bg-sky-50/50 transition-colors">
                        <td className="p-4 text-center font-mono font-bold text-slate-500">{m.sno}</td>
                        <td className="p-4 font-bold text-slate-900">{m.name}</td>
                        <td className="p-4">
                          <span className={`px-2.5 py-1 rounded-md text-xs font-mono font-bold ${m.role === "Chairman" ? "bg-amber-100 text-amber-800 border border-amber-300" : m.role === "Member Secretary" ? "bg-sky-100 text-sky-800 border border-sky-300" : "bg-slate-100 text-slate-700"}`}>
                            {m.role} ({m.designation})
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

          {/* SECTION 4: MINUTES & REPORTS (EMBEDDED PDF VIEWER) */}
          <div className="p-8 rounded-3xl bg-white border border-slate-200 shadow-sm space-y-6">
            <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 border-b border-slate-100 pb-4">
              <div>
                <span className="text-xs font-mono font-bold text-sky-600 uppercase">DOCUMENTS &amp; MINUTES</span>
                <h2 className="text-xl font-bold font-heading text-slate-900 mt-0.5">
                  GRC Minutes &amp; Action Taken Report — Meeting held 27.08.2024
                </h2>
              </div>
              <a
                href="/documents/non-statutory/1_-Grievance-Redressal-Committee-Minutes.pdf"
                download
                className="px-5 py-2.5 rounded-full bg-slate-900 text-white hover:bg-slate-800 font-bold font-heading text-xs uppercase tracking-wider inline-flex items-center gap-2 transition-colors shrink-0 shadow-md"
              >
                <Download className="w-4 h-4 text-amber-400" /> Download PDF
              </a>
            </div>

            <div className="w-full h-[600px] rounded-2xl overflow-hidden border border-slate-300 bg-slate-100 shadow-inner">
              <iframe
                src="/documents/non-statutory/1_-Grievance-Redressal-Committee-Minutes.pdf"
                className="w-full h-full border-0"
                title="Grievance Redressal Committee Minutes PDF"
              />
            </div>
          </div>

          {/* SECTION 5: FOOTER NOTE */}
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
