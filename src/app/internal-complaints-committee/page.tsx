"use client";

import Image from "next/image";
import Link from "next/link";
import SmoothScroll from "@/components/layout/SmoothScroll";
import Navbar from "@/components/layout/Navbar";
import Footer from "@/components/layout/Footer";
import AiAdmissionAssistant from "@/components/ai/AiAdmissionAssistant";
import { FileText, Download, Phone, Mail, MessageSquare } from "lucide-react";
import { motion } from "framer-motion";

export default function InternalComplaintsCommitteePage() {
  const members = [
    { sno: 1, name: "Dr. A.M.J. MD Zubair Rahman", desig: "Executive Authority", role: "Principal", dept: "Principal Office" },
    { sno: 2, name: "Dr. P. Nalini", desig: "Presiding Officer", role: "Prof / MBA", dept: "MBA" },
    { sno: 3, name: "Mrs. Y. Devakumari", desig: "Faculty Member", role: "AP / S&H", dept: "Science & Humanities" },
    { sno: 4, name: "Mrs. J. Manimekalai", desig: "Faculty Member", role: "AP / S&H", dept: "Science & Humanities" },
    { sno: 5, name: "Mr. Mohamed Iqbal (Reg M.No: 211727)", desig: "Executive Authority Nominee", role: "Chartered Accountant", dept: "External Expert" },
    { sno: 6, name: "Ms. J. Mohammadha Sofia", desig: "Non-Teaching Faculty", role: "Lab Inst / ECE", dept: "ECE" },
    { sno: 7, name: "Mr. K. Murkesan", desig: "Non-Teaching Faculty", role: "Estate Officer", dept: "Estate Office" },
    { sno: 8, name: "Afross D", desig: "Student Representative", role: "II AI-DS (Female)", dept: "AI & DS" },
    { sno: 9, name: "Ayesha Yaseera M", desig: "Student Representative", role: "II CSE (Female)", dept: "CSE" },
    { sno: 10, name: "Minnila K", desig: "Student Representative", role: "III ECE (Female)", dept: "ECE" },
    { sno: 11, name: "Ahamed Rashid B", desig: "Student Representative", role: "III IT (Male)", dept: "Information Tech" },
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
              <span className="text-sky-400 font-bold">Internal Complaints Committee</span>
            </div>

            <span className="text-xs uppercase tracking-widest text-rose-400 font-bold font-mono">
              NON-STATUTORY BODY
            </span>
            <h1 className="text-3xl md:text-5xl font-extrabold font-heading text-white uppercase tracking-tight">
              Internal Complaints <span className="text-rose-400">Committee (ICC)</span>
            </h1>
          </div>
        </div>

        {/* MAIN CONTENT */}
        <section className="py-12 max-w-6xl mx-auto px-4 md:px-6 space-y-12">
          {/* OVERVIEW */}
          <motion.div initial={{ opacity: 0, y: 15 }} animate={{ opacity: 1, y: 0 }} className="p-8 rounded-3xl bg-white border border-slate-200 shadow-sm space-y-4">
            <div className="flex items-center gap-3">
              <div className="p-3 rounded-2xl bg-rose-50 text-rose-600 border border-rose-200">
                <FileText className="w-6 h-6" />
              </div>
              <h2 className="text-xl font-bold font-heading text-slate-900">Mandate &amp; Regulatory Compliance</h2>
            </div>
            <p className="text-slate-700 text-sm md:text-base leading-relaxed font-light">
              As per UGC (2015) and AICTE (2016) regulations on prevention of sexual harassment, Al-Ameen Engineering College has constituted the Internal Complaints Committee (ICC) to redress complaints regarding sexual harassment of women employees and students, ensuring gender equity and a dignified environment.
            </p>

            {/* ADDITIONAL INFO BOX */}
            <div className="p-4 rounded-2xl bg-rose-50 border border-rose-200 text-xs md:text-sm text-slate-800 space-y-2">
              <div className="flex flex-wrap items-center gap-x-6 gap-y-2 font-mono">
                <span className="flex items-center gap-1.5 text-rose-950 font-bold">
                  <Phone className="w-4 h-4 text-rose-600" /> Whatsapp / Call: Dr. P. Nalini (Presiding Officer) — 9976313135
                </span>
                <span className="flex items-center gap-1.5 text-rose-950 font-bold">
                  <Mail className="w-4 h-4 text-rose-600" /> Email:{" "}
                  <a href="mailto:icc@alameen.ac.in" className="underline hover:text-rose-700">
                    icc@alameen.ac.in
                  </a>
                </span>
              </div>
              <p className="text-slate-600 text-xs font-light pt-1">
                📌 <strong>Physical Drop Box:</strong> Confidential complaint boxes are available in each department's HOD Cabin and Principal Room.
              </p>
            </div>
          </motion.div>

          {/* MEMBERS TABLE */}
          <div className="p-8 rounded-3xl bg-white border border-slate-200 shadow-sm space-y-6">
            <h2 className="text-xl font-bold font-heading text-slate-900 border-b border-slate-100 pb-3">
              Internal Complaints Committee Members (AY 2024–25)
            </h2>
            <div className="overflow-hidden rounded-2xl border border-slate-200 shadow-xs">
              <div className="overflow-x-auto custom-scrollbar">
                <table className="w-full text-left border-collapse text-xs md:text-sm">
                  <thead>
                    <tr className="bg-slate-900 text-white font-heading font-bold uppercase tracking-wider">
                      <th className="p-4 w-16 text-center">S.No</th>
                      <th className="p-4">Name of Member</th>
                      <th className="p-4">Designation / Role</th>
                      <th className="p-4">Category / Dept</th>
                    </tr>
                  </thead>
                  <tbody className="divide-y divide-slate-200 font-medium">
                    {members.map((m) => (
                      <tr key={m.sno} className="hover:bg-rose-50/40 transition-colors">
                        <td className="p-4 text-center font-mono font-bold text-slate-500">{m.sno}</td>
                        <td className="p-4 font-bold text-slate-900">{m.name}</td>
                        <td className="p-4">
                          <span className={`px-2.5 py-1 rounded-md text-xs font-mono font-bold ${m.desig.includes("Presiding Officer") ? "bg-rose-100 text-rose-800" : m.desig.includes("Executive Authority") ? "bg-amber-100 text-amber-800" : "bg-slate-100 text-slate-700"}`}>
                            {m.desig} ({m.role})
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
                <span className="text-xs font-mono font-bold text-rose-600 uppercase">OFFICIAL DOCUMENT</span>
                <h2 className="text-xl font-bold font-heading text-slate-900 mt-0.5">
                  Internal Complaints Committee (ICC) — Constitution &amp; Committee Members (AY 2024-25)
                </h2>
                <p className="text-xs font-mono text-slate-400 mt-0.5">
                  Office Order No. AEC/ICC/2024-25/001 • Effective 23.10.2024
                </p>
              </div>
              <a
                href="/documents/non-statutory/ICC-COMMITTEE-2024-2.pdf"
                download
                className="px-5 py-2.5 rounded-full bg-slate-900 text-white hover:bg-slate-800 font-bold font-heading text-xs uppercase tracking-wider inline-flex items-center gap-2 transition-colors shrink-0 shadow-md"
              >
                <Download className="w-4 h-4 text-amber-400" /> DOWNLOAD DOCUMENT
              </a>
            </div>

            <div className="w-full h-[650px] rounded-2xl overflow-hidden border border-slate-300 bg-slate-100 shadow-inner relative">
              <iframe
                src="/documents/non-statutory/ICC-COMMITTEE-2024-2.pdf"
                className="w-full h-full border-0"
                title="Internal Complaints Committee Document PDF"
              />
            </div>
            <p className="text-center text-xs font-mono text-slate-500">
              Preview unavailable in browser?{" "}
              <a
                href="/documents/non-statutory/ICC-COMMITTEE-2024-2.pdf"
                download
                className="text-rose-600 font-bold underline hover:text-rose-700"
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
