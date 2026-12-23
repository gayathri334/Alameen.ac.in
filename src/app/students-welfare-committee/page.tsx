"use client";

import Image from "next/image";
import Link from "next/link";
import SmoothScroll from "@/components/layout/SmoothScroll";
import Navbar from "@/components/layout/Navbar";
import Footer from "@/components/layout/Footer";
import AiAdmissionAssistant from "@/components/ai/AiAdmissionAssistant";
import { HeartHandshake, Download } from "lucide-react";
import { motion } from "framer-motion";

export default function StudentsWelfareCommitteePage() {
  const members = [
    { sno: 1, name: "Dr. A.M.J. MD Zubair Rahman", desig: "Chairman / Principal", dept: "Principal Office" },
    { sno: 2, name: "Dr. M. Mohamed Musthafa", desig: "Member Secretary", dept: "Vice Principal Office" },
    { sno: 3, name: "Mr. A. Sathik Basha", desig: "Faculty Member — ASP/EEE", dept: "EEE" },
    { sno: 4, name: "Mr. J.S. Javith Saleem", desig: "Faculty Member — AP/MECH", dept: "Mechanical" },
    { sno: 5, name: "Mr. B. Balajee", desig: "Faculty Member — AP/EEE", dept: "EEE" },
    { sno: 6, name: "Mrs. J. Manimekalai", desig: "Faculty Member — AP/S&H", dept: "Science & Humanities" },
    { sno: 7, name: "Mrs. A. Aafiya Thahaseen", desig: "Faculty Member — AP/CSE", dept: "CSE" },
    { sno: 8, name: "Mr. M. Mohammed Thariq", desig: "Faculty Member — AP/CIVIL", dept: "Civil" },
    { sno: 9, name: "Mr. MD Gufran Uddin", desig: "Student Member — IV CSE", dept: "CSE" },
    { sno: 10, name: "Mr. Ashok Kumar L", desig: "Student Member — IV CSE", dept: "CSE" },
    { sno: 11, name: "Mr. Rosenafeela Banu A", desig: "Student Member — IV EEE", dept: "EEE" },
    { sno: 12, name: "Ms. Nazia Furheen N", desig: "Student Member — III ECE", dept: "ECE" },
    { sno: 13, name: "Mr. Akkim S", desig: "Student Member — IV MECH", dept: "Mechanical" },
    { sno: 14, name: "Ms. Aafrinbanu M", desig: "Student Member — IV IT", dept: "Information Tech" },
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
              <span className="text-sky-400 font-bold">Students Welfare Committee</span>
            </div>

            <span className="text-xs uppercase tracking-widest text-emerald-400 font-bold font-mono">
              NON-STATUTORY BODY
            </span>
            <h1 className="text-3xl md:text-5xl font-extrabold font-heading text-white uppercase tracking-tight">
              Students Welfare <span className="text-emerald-400">Committee</span>
            </h1>
          </div>
        </div>

        {/* MAIN CONTENT */}
        <section className="py-12 max-w-6xl mx-auto px-4 md:px-6 space-y-12">
          {/* OVERVIEW */}
          <motion.div initial={{ opacity: 0, y: 15 }} animate={{ opacity: 1, y: 0 }} className="p-8 rounded-3xl bg-white border border-slate-200 shadow-sm space-y-4">
            <div className="flex items-center gap-3">
              <div className="p-3 rounded-2xl bg-emerald-50 text-emerald-600 border border-emerald-200">
                <HeartHandshake className="w-6 h-6" />
              </div>
              <h2 className="text-xl font-bold font-heading text-slate-900">Mandate &amp; Objectives</h2>
            </div>
            <p className="text-slate-700 text-sm md:text-base leading-relaxed font-light">
              The Student Welfare Committee (SWC) addresses student welfare issues and devises tactics to promote the overall well-being, co-curricular involvement, self-learning, psychological support, and club activities for students at Al-Ameen Engineering College.
            </p>
          </motion.div>

          {/* MEMBERS TABLE */}
          <div className="p-8 rounded-3xl bg-white border border-slate-200 shadow-sm space-y-6">
            <h2 className="text-xl font-bold font-heading text-slate-900 border-b border-slate-100 pb-3">
              Students Welfare Committee Members (AY 2023–24)
            </h2>
            <div className="overflow-hidden rounded-2xl border border-slate-200 shadow-xs">
              <div className="overflow-x-auto custom-scrollbar">
                <table className="w-full text-left border-collapse text-xs md:text-sm">
                  <thead>
                    <tr className="bg-slate-900 text-white font-heading font-bold uppercase tracking-wider">
                      <th className="p-4 w-16 text-center">S.No</th>
                      <th className="p-4">Name of Member</th>
                      <th className="p-4">Designation / Category</th>
                      <th className="p-4">Department</th>
                    </tr>
                  </thead>
                  <tbody className="divide-y divide-slate-200 font-medium">
                    {members.map((m) => (
                      <tr key={m.sno} className="hover:bg-emerald-50/40 transition-colors">
                        <td className="p-4 text-center font-mono font-bold text-slate-500">{m.sno}</td>
                        <td className="p-4 font-bold text-slate-900">{m.name}</td>
                        <td className="p-4">
                          <span className={`px-2.5 py-1 rounded-md text-xs font-mono font-bold ${m.desig.includes("Student") ? "bg-sky-100 text-sky-800" : m.desig.includes("Chairman") ? "bg-amber-100 text-amber-800" : "bg-emerald-100 text-emerald-800"}`}>
                            {m.desig}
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
                <span className="text-xs font-mono font-bold text-emerald-600 uppercase">OFFICIAL DOCUMENT</span>
                <h2 className="text-xl font-bold font-heading text-slate-900 mt-0.5">
                  SWC Circular, Minutes of Meeting (08.01.2024) &amp; Attendance
                </h2>
              </div>
              <a
                href="/documents/non-statutory/4_-Students-Welfare-Committee.pdf"
                download
                className="px-5 py-2.5 rounded-full bg-slate-900 text-white hover:bg-slate-800 font-bold font-heading text-xs uppercase tracking-wider inline-flex items-center gap-2 transition-colors shrink-0 shadow-md"
              >
                <Download className="w-4 h-4 text-amber-400" /> Download Document
              </a>
            </div>

            <div className="w-full h-[600px] rounded-2xl overflow-hidden border border-slate-300 bg-slate-100 shadow-inner">
              <iframe
                src="/documents/non-statutory/4_-Students-Welfare-Committee.pdf"
                className="w-full h-full border-0"
                title="Students Welfare Committee Document PDF"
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
