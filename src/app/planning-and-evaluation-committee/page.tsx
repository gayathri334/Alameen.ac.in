"use client";

import Image from "next/image";
import Link from "next/link";
import SmoothScroll from "@/components/layout/SmoothScroll";
import Navbar from "@/components/layout/Navbar";
import Footer from "@/components/layout/Footer";
import AiAdmissionAssistant from "@/components/ai/AiAdmissionAssistant";
import { Building2, Download } from "lucide-react";
import { motion } from "framer-motion";

export default function PlanningAndEvaluationCommitteePage() {
  const members = [
    { sno: 1, name: "Dr. A.M.J. Md Zubair Rahman", role: "Chairman", desig: "Principal", dept: "Principal Office" },
    { sno: 2, name: "Dr. M. Mohamed Musthafa", role: "Member Secretary", desig: "Vice Principal", dept: "Vice Principal Office" },
    { sno: 3, name: "Prof. V. Veeraramkumar", role: "Member", desig: "Professor", dept: "Management / Engineering" },
    { sno: 4, name: "Dr. N. Rameshkumar", role: "Member", desig: "Dean Administration", dept: "EEE" },
    { sno: 5, name: "Dr. O. Cyril Mathew", role: "Member", desig: "HOD / ECE", dept: "ECE" },
    { sno: 6, name: "Dr. R. Balusamy", role: "Member", desig: "HOD / MECH", dept: "Mechanical" },
    { sno: 7, name: "Dr. K. Sundareswari", role: "Member", desig: "HOD / S&H", dept: "Science & Humanities" },
    { sno: 8, name: "Dr. G. Balaji", role: "Member", desig: "Controller of Examinations", dept: "COE Office" },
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
              <span className="text-sky-400 font-bold">Planning &amp; Evaluation Committee</span>
            </div>

            <span className="text-xs uppercase tracking-widest text-indigo-400 font-bold font-mono">
              NON-STATUTORY BODY
            </span>
            <h1 className="text-3xl md:text-5xl font-extrabold font-heading text-white uppercase tracking-tight">
              Planning &amp; Evaluation <span className="text-indigo-400">Committee</span>
            </h1>
          </div>
        </div>

        {/* MAIN CONTENT */}
        <section className="py-12 max-w-6xl mx-auto px-4 md:px-6 space-y-12">
          {/* OVERVIEW */}
          <motion.div initial={{ opacity: 0, y: 15 }} animate={{ opacity: 1, y: 0 }} className="p-8 rounded-3xl bg-white border border-slate-200 shadow-sm space-y-4">
            <div className="flex items-center gap-3">
              <div className="p-3 rounded-2xl bg-indigo-50 text-indigo-600 border border-indigo-200">
                <Building2 className="w-6 h-6" />
              </div>
              <h2 className="text-xl font-bold font-heading text-slate-900">Mandate &amp; Objectives</h2>
            </div>
            <p className="text-slate-700 text-sm md:text-base leading-relaxed font-light">
              The Planning and Evaluation Committee (PEC) monitors students' academic performance, prepares documentation for NBA and NAAC accreditation, reviews teaching methodologies, software/equipment upgrades, and assesses infrastructure needs across departments.
            </p>
          </motion.div>

          {/* MEMBERS TABLE */}
          <div className="p-8 rounded-3xl bg-white border border-slate-200 shadow-sm space-y-6">
            <h2 className="text-xl font-bold font-heading text-slate-900 border-b border-slate-100 pb-3">
              Planning &amp; Evaluation Committee Members (AY 2023–24)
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
                      <tr key={m.sno} className="hover:bg-indigo-50/40 transition-colors">
                        <td className="p-4 text-center font-mono font-bold text-slate-500">{m.sno}</td>
                        <td className="p-4 font-bold text-slate-900">{m.name}</td>
                        <td className="p-4">
                          <span className={`px-2.5 py-1 rounded-md text-xs font-mono font-bold ${m.role === "Chairman" ? "bg-amber-100 text-amber-800" : m.role === "Member Secretary" ? "bg-sky-100 text-sky-800" : "bg-slate-100 text-slate-700"}`}>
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

          {/* PDF VIEWER */}
          <div className="p-8 rounded-3xl bg-white border border-slate-200 shadow-sm space-y-6">
            <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 border-b border-slate-100 pb-4">
              <div>
                <span className="text-xs font-mono font-bold text-indigo-600 uppercase">OFFICIAL DOCUMENT</span>
                <h2 className="text-xl font-bold font-heading text-slate-900 mt-0.5">
                  PEC Circular &amp; Minutes of Meeting — 06.02.2024
                </h2>
              </div>
              <a
                href="/documents/non-statutory/5_-Planning-and-Evaulation-Committee.pdf"
                download
                className="px-5 py-2.5 rounded-full bg-slate-900 text-white hover:bg-slate-800 font-bold font-heading text-xs uppercase tracking-wider inline-flex items-center gap-2 transition-colors shrink-0 shadow-md"
              >
                <Download className="w-4 h-4 text-amber-400" /> Download Document
              </a>
            </div>

            <div className="w-full h-[600px] rounded-2xl overflow-hidden border border-slate-300 bg-slate-100 shadow-inner">
              <iframe
                src="/documents/non-statutory/5_-Planning-and-Evaulation-Committee.pdf"
                className="w-full h-full border-0"
                title="Planning and Evaluation Committee Document PDF"
              />
            </div>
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
