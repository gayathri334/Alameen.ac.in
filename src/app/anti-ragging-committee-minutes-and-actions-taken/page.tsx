"use client";

import Image from "next/image";
import Link from "next/link";
import SmoothScroll from "@/components/layout/SmoothScroll";
import Navbar from "@/components/layout/Navbar";
import Footer from "@/components/layout/Footer";
import AiAdmissionAssistant from "@/components/ai/AiAdmissionAssistant";
import { ShieldAlert, Download } from "lucide-react";
import { motion } from "framer-motion";

export default function AntiRaggingCommitteePage() {
  const arcMembers = [
    { sno: 1, name: "Dr. A.M.J. MD Zubair Rahman", role: "Chairman", desig: "Principal", contact: "9677794947 / principal@alameen.ac.in" },
    { sno: 2, name: "Dr. M. Mohamed Musthafa", role: "Member Secretary", desig: "Vice Principal", contact: "9715309000 / profmusthafa@alameen.ac.in" },
    { sno: 3, name: "Mr. A. Mohamed Safiyullah", role: "Member", desig: "Administrative Officer", contact: "9677761786 / ao@alameen.ac.in" },
    { sno: 4, name: "Dr. N. Ramesh Kumar", role: "Member", desig: "Dean / A&A", contact: "9842022458 / nrameshkumar@alameen.ac.in" },
    { sno: 5, name: "Dr. K. Sundareswari", role: "Member", desig: "HOD / S&H", contact: "9489364132 / ksundareswari@alameen.ac.in" },
    { sno: 6, name: "Dr. O. Cyril Mathew", role: "Member", desig: "HOD / ECE", contact: "9944403439 / ocyrilmathew@alameen.ac.in" },
    { sno: 7, name: "Prof. M. Santhose", role: "Member", desig: "ASP / MECH", contact: "9842582823 / msanthose@alameen.ac.in" },
  ];

  const arsMembers = [
    { sno: 1, name: "Dr. M. Mohamed Musthafa", role: "Member Secretary", desig: "Vice Principal", contact: "9715309000 / profmusthafa@alameen.ac.in" },
    { sno: 2, name: "Dr. N. Ramesh Kumar", role: "Member", desig: "Dean / A&A", contact: "9842022458 / nrameshkumar@alameen.ac.in" },
    { sno: 3, name: "Dr. K. Sundareswari", role: "Member", desig: "HOD / S&H", contact: "9489364132 / ksundareswari@alameen.ac.in" },
    { sno: 4, name: "Mrs. A. Aafiya Thahaseen", role: "Member", desig: "AP / CSE", contact: "8122571174 / aafiyathahaseen@alameen.ac.in" },
    { sno: 5, name: "Mr. M. Mohamed Idris", role: "Member", desig: "Physical Director", contact: "9345284446 / mmohamedidris@alameen.ac.in" },
    { sno: 6, name: "Mr. J.S. Javith Saleem", role: "Member", desig: "AP / MECH & Deputy Warden", contact: "99415 58655 / jsaleem@alameen.ac.in" },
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
              <span className="text-sky-400 font-bold">Anti-Ragging Committee</span>
            </div>

            <span className="text-xs uppercase tracking-widest text-rose-400 font-bold font-mono">
              NON-STATUTORY BODY
            </span>
            <h1 className="text-3xl md:text-5xl font-extrabold font-heading text-white uppercase tracking-tight">
              Anti-Ragging <span className="text-rose-400">Committee &amp; Squad</span>
            </h1>
          </div>
        </div>

        {/* MAIN CONTENT */}
        <section className="py-12 max-w-6xl mx-auto px-4 md:px-6 space-y-12">
          {/* OVERVIEW */}
          <motion.div initial={{ opacity: 0, y: 15 }} animate={{ opacity: 1, y: 0 }} className="p-8 rounded-3xl bg-white border border-slate-200 shadow-sm space-y-4">
            <div className="flex items-center gap-3">
              <div className="p-3 rounded-2xl bg-rose-50 text-rose-600 border border-rose-200">
                <ShieldAlert className="w-6 h-6" />
              </div>
              <h2 className="text-xl font-bold font-heading text-slate-900">Mandate &amp; Zero-Tolerance Policy</h2>
            </div>
            <p className="text-slate-700 text-sm md:text-base leading-relaxed font-light">
              In compliance with UGC norms, Al-Ameen Engineering College has formed the Anti-Ragging Committee (ARC) and Anti-Ragging Squad (ARS) for the academic year 2024–2025 to prevent any form of ragging on campus, hostels, canteens, and transportation.
            </p>
          </motion.div>

          {/* TABLE 1: ARC */}
          <div className="p-8 rounded-3xl bg-white border border-slate-200 shadow-sm space-y-6">
            <h2 className="text-xl font-bold font-heading text-slate-900 border-b border-slate-100 pb-3">
              Anti-Ragging Committee (ARC) Members (AY 2024–25)
            </h2>
            <div className="overflow-hidden rounded-2xl border border-slate-200 shadow-xs">
              <div className="overflow-x-auto custom-scrollbar">
                <table className="w-full text-left border-collapse text-xs md:text-sm">
                  <thead>
                    <tr className="bg-slate-900 text-white font-heading font-bold uppercase tracking-wider">
                      <th className="p-4 w-16 text-center">S.No</th>
                      <th className="p-4">Name of Member</th>
                      <th className="p-4">Designation</th>
                      <th className="p-4">Role</th>
                      <th className="p-4">Contact Details</th>
                    </tr>
                  </thead>
                  <tbody className="divide-y divide-slate-200 font-medium">
                    {arcMembers.map((m) => (
                      <tr key={m.sno} className="hover:bg-rose-50/40 transition-colors">
                        <td className="p-4 text-center font-mono font-bold text-slate-500">{m.sno}</td>
                        <td className="p-4 font-bold text-slate-900">{m.name}</td>
                        <td className="p-4 text-slate-700">{m.desig}</td>
                        <td className="p-4">
                          <span className={`px-2.5 py-1 rounded-md text-xs font-mono font-bold ${m.role === "Chairman" ? "bg-amber-100 text-amber-800" : "bg-slate-100 text-slate-700"}`}>
                            {m.role}
                          </span>
                        </td>
                        <td className="p-4 font-mono text-xs text-slate-600">{m.contact}</td>
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>
            </div>
          </div>

          {/* TABLE 2: ARS */}
          <div className="p-8 rounded-3xl bg-white border border-slate-200 shadow-sm space-y-6">
            <h2 className="text-xl font-bold font-heading text-slate-900 border-b border-slate-100 pb-3">
              Anti-Ragging Squad (ARS) Members (AY 2024–25)
            </h2>
            <div className="overflow-hidden rounded-2xl border border-slate-200 shadow-xs">
              <div className="overflow-x-auto custom-scrollbar">
                <table className="w-full text-left border-collapse text-xs md:text-sm">
                  <thead>
                    <tr className="bg-slate-900 text-white font-heading font-bold uppercase tracking-wider">
                      <th className="p-4 w-16 text-center">S.No</th>
                      <th className="p-4">Name of Member</th>
                      <th className="p-4">Designation</th>
                      <th className="p-4">Role</th>
                      <th className="p-4">Contact Details</th>
                    </tr>
                  </thead>
                  <tbody className="divide-y divide-slate-200 font-medium">
                    {arsMembers.map((m) => (
                      <tr key={m.sno} className="hover:bg-rose-50/40 transition-colors">
                        <td className="p-4 text-center font-mono font-bold text-slate-500">{m.sno}</td>
                        <td className="p-4 font-bold text-slate-900">{m.name}</td>
                        <td className="p-4 text-slate-700">{m.desig}</td>
                        <td className="p-4">
                          <span className="px-2.5 py-1 rounded-md text-xs font-mono font-bold bg-rose-100 text-rose-800">
                            {m.role}
                          </span>
                        </td>
                        <td className="p-4 font-mono text-xs text-slate-600">{m.contact}</td>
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
                <span className="text-xs font-mono font-bold text-rose-600 uppercase">OFFICIAL DOCUMENT</span>
                <h2 className="text-xl font-bold font-heading text-slate-900 mt-0.5">
                  Anti-Ragging Committee Minutes, Action Taken Report &amp; Squad Duty Roster — AY 2024-25
                </h2>
              </div>
              <a
                href="/documents/non-statutory/2_-Anti-Ragging-Committee-Minutes-Action-Taken.pdf"
                download
                className="px-5 py-2.5 rounded-full bg-slate-900 text-white hover:bg-slate-800 font-bold font-heading text-xs uppercase tracking-wider inline-flex items-center gap-2 transition-colors shrink-0 shadow-md"
              >
                <Download className="w-4 h-4 text-amber-400" /> Download PDF
              </a>
            </div>

            <div className="w-full h-[600px] rounded-2xl overflow-hidden border border-slate-300 bg-slate-100 shadow-inner">
              <iframe
                src="/documents/non-statutory/2_-Anti-Ragging-Committee-Minutes-Action-Taken.pdf"
                className="w-full h-full border-0"
                title="Anti Ragging Committee Minutes PDF"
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
