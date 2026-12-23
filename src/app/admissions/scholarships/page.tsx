"use client";

import { useState } from "react";
import Link from "next/link";
import SmoothScroll from "@/components/layout/SmoothScroll";
import Navbar from "@/components/layout/Navbar";
import Footer from "@/components/layout/Footer";
import {
  GraduationCap,
  Users,
  Landmark,
  Wheat,
  Globe,
  Award,
  Phone,
  Mail,
  CheckCircle2,
  HelpCircle,
  Sparkles,
  Info,
  IndianRupee,
  FileText,
} from "lucide-react";
import { COLLEGE_INFO } from "@/data/collegeData";

interface Scholarship {
  id: number;
  name: string;
  eligibility: string;
  incomeLimit: string;
  hosteller: string;
  dayScholar: string;
  icon: any;
  accentBg: string;
  accentText: string;
}

const SCHOLARSHIPS: Scholarship[] = [
  {
    id: 1,
    name: "Tamil Nadu Government First Graduate Scholarship",
    eligibility: "Admitted through TNEA counselling; first graduate in the family",
    incomeLimit: "No limit",
    hosteller: "₹25,000/year",
    dayScholar: "₹25,000/year",
    icon: GraduationCap,
    accentBg: "bg-sky-100 border-sky-200",
    accentText: "text-sky-700",
  },
  {
    id: 2,
    name: "Tamil Nadu Government BC & MBC Scholarship",
    eligibility: "Admitted through TNEA counselling",
    incomeLimit: "Less than ₹2 lakhs",
    hosteller: "₹5,000–6,000/year (credited to student's bank account)",
    dayScholar: "₹7,000–8,000/year (credited to student's bank account)",
    icon: Users,
    accentBg: "bg-amber-100 border-amber-200",
    accentText: "text-amber-700",
  },
  {
    id: 3,
    name: "Tamil Nadu Government SC & ST Scholarship",
    eligibility: "Admitted through TNEA counselling",
    incomeLimit: "Less than ₹2.5 lakhs (SC); less than ₹2 lakhs (SC-converted Christian)",
    hosteller: "₹50,000/year tuition (credited to college account) + ₹6,000/year maintenance (credited to student's account)",
    dayScholar: "₹14,000/year (credited to student's account)",
    icon: Landmark,
    accentBg: "bg-emerald-100 border-emerald-200",
    accentText: "text-emerald-700",
  },
  {
    id: 4,
    name: "Tamil Nadu Government Farmer Scholarship",
    eligibility: "Sons/daughters of farmers; father must hold a Farmer ID Card",
    incomeLimit: "—",
    hosteller: "₹5,000/year (credited to father's account)",
    dayScholar: "₹6,500/year (credited to father's account)",
    icon: Wheat,
    accentBg: "bg-lime-100 border-lime-200",
    accentText: "text-lime-700",
  },
  {
    id: 5,
    name: "National Scholarship",
    eligibility: "Students from minority communities (Muslims, Christians, etc.)",
    incomeLimit: "Less than ₹2 lakhs",
    hosteller: "₹25,000/year",
    dayScholar: "₹25,000/year",
    icon: Globe,
    accentBg: "bg-indigo-100 border-indigo-200",
    accentText: "text-indigo-700",
  },
];

export default function ScholarshipsPage() {
  return (
    <SmoothScroll>
      <div className="min-h-screen bg-slate-50 text-slate-900 font-sans flex flex-col justify-between">
        <div>
          {/* Global Navbar */}
          <Navbar />

          {/* Hero Banner */}
          <section className="bg-slate-900 text-white border-b border-slate-800 py-10 md:py-14 relative overflow-hidden">
            <div className="absolute inset-0 bg-[linear-gradient(to_right,#1e293b_1px,transparent_1px),linear-gradient(to_bottom,#1e293b_1px,transparent_1px)] bg-[size:4rem_4rem] [mask-image:radial-gradient(ellipse_60%_50%_at_50%_0%,#000_70%,transparent_100%)] opacity-40 pointer-events-none" />
            <div className="absolute -top-24 right-1/4 w-96 h-96 bg-sky-500/15 rounded-full blur-3xl pointer-events-none" />

            <div className="max-w-7xl mx-auto px-4 md:px-6 relative z-10">
              <div className="text-center max-w-3xl mx-auto">
                <div className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full bg-sky-950/80 border border-sky-800/60 text-sky-400 text-xs font-semibold uppercase tracking-wider mb-4 shadow-sm">
                  <Award className="w-4 h-4 text-sky-400" />
                  <span>Financial Assistance Programs</span>
                </div>

                <h1 className="font-heading font-extrabold text-2xl sm:text-3xl md:text-4xl lg:text-5xl text-white tracking-tight uppercase leading-tight">
                  SCHOLARSHIPS &amp; <span className="text-sky-400">FINANCIAL AID</span>
                </h1>

                <p className="text-sm md:text-base text-slate-300 mt-4 leading-relaxed font-light">
                  Government and institutional scholarship schemes available for eligible students at Al-Ameen Engineering College.
                </p>

                <div className="flex flex-wrap items-center justify-center gap-4 mt-6 text-xs text-slate-300 font-medium">
                  <span className="flex items-center gap-1.5 bg-slate-800/80 px-3 py-1.5 rounded-lg border border-slate-700/60">
                    <IndianRupee className="w-4 h-4 text-emerald-400" /> Up to ₹50,000/year
                  </span>
                  <span className="flex items-center gap-1.5 bg-slate-800/80 px-3 py-1.5 rounded-lg border border-slate-700/60">
                    <CheckCircle2 className="w-4 h-4 text-sky-400" /> Government &amp; National Schemes
                  </span>
                </div>
              </div>
            </div>
          </section>

          {/* Main Content */}
          <section className="py-12 md:py-16 max-w-7xl mx-auto px-4 md:px-6 space-y-12 md:space-y-16">

            {/* Intro Note Box */}
            <div className="bg-white rounded-2xl border border-slate-200/90 p-5 md:p-6 shadow-sm flex items-start gap-4">
              <div className="p-2.5 bg-sky-100 text-sky-700 rounded-xl shrink-0 mt-0.5">
                <Info className="w-5 h-5" />
              </div>
              <p className="text-xs md:text-sm text-slate-700 font-medium leading-relaxed">
                The following scholarships are available to eligible students admitted through TNEA Anna University counselling. Amounts and eligibility are subject to Tamil Nadu Government and National Scholarship norms and may be revised annually.
              </p>
            </div>

            {/* Scholarship Table Card */}
            <div className="bg-white rounded-2xl border border-slate-200/90 p-6 md:p-8 shadow-sm">
              <div className="flex items-center gap-3 mb-6">
                <div className="p-3 bg-sky-100 text-sky-800 rounded-xl shrink-0">
                  <Award className="w-6 h-6 text-sky-700" />
                </div>
                <div>
                  <h2 className="font-heading font-extrabold text-xl md:text-2xl text-slate-900 uppercase tracking-tight">
                    Available Scholarship Schemes
                  </h2>
                  <p className="text-xs md:text-sm text-slate-500 mt-0.5">
                    Government and national scholarship programs for TNEA-admitted students
                  </p>
                </div>
              </div>

              {/* Desktop Table (hidden on mobile) */}
              <div className="hidden lg:block overflow-x-auto rounded-xl border border-slate-200/90 shadow-2xs">
                <table className="w-full text-left text-xs md:text-sm border-collapse">
                  <thead>
                    <tr className="bg-slate-900 text-white font-heading font-bold uppercase text-[11px] tracking-wider">
                      <th className="py-3.5 px-4 w-14 text-center border-r border-slate-800">S.No</th>
                      <th className="py-3.5 px-4 border-r border-slate-800 min-w-[200px]">Name of the Scholarship</th>
                      <th className="py-3.5 px-4 border-r border-slate-800 min-w-[180px]">Eligibility</th>
                      <th className="py-3.5 px-4 border-r border-slate-800 min-w-[140px]">Annual Income Limit of Parents</th>
                      <th className="py-3.5 px-4 border-r border-slate-800 min-w-[180px]">Scholarship Amount — Hosteller</th>
                      <th className="py-3.5 px-4 min-w-[180px]">Scholarship Amount — Day Scholar</th>
                    </tr>
                  </thead>
                  <tbody className="divide-y divide-slate-200 text-slate-800">
                    {SCHOLARSHIPS.map((s, idx) => {
                      const IconComp = s.icon;
                      return (
                        <tr key={s.id} className={idx % 2 === 0 ? "bg-white" : "bg-slate-50/70"}>
                          <td className="py-4 px-4 font-mono font-bold text-center border-r border-slate-200 text-slate-500">
                            {s.id}
                          </td>
                          <td className="py-4 px-4 border-r border-slate-200">
                            <div className="flex items-start gap-2.5">
                              <div className={`w-7 h-7 rounded-lg ${s.accentBg} border flex items-center justify-center shrink-0 mt-0.5`}>
                                <IconComp className={`w-3.5 h-3.5 ${s.accentText}`} />
                              </div>
                              <span className="font-heading font-bold text-slate-900 leading-snug">{s.name}</span>
                            </div>
                          </td>
                          <td className="py-4 px-4 font-medium border-r border-slate-200 text-slate-700 leading-snug">
                            {s.eligibility}
                          </td>
                          <td className="py-4 px-4 font-semibold border-r border-slate-200 text-slate-800">
                            {s.incomeLimit}
                          </td>
                          <td className="py-4 px-4 font-mono font-extrabold text-sky-700 border-r border-slate-200 leading-snug">
                            {s.hosteller}
                          </td>
                          <td className="py-4 px-4 font-mono font-extrabold text-sky-700 leading-snug">
                            {s.dayScholar}
                          </td>
                        </tr>
                      );
                    })}
                  </tbody>
                </table>
              </div>

              {/* Mobile Stacked Cards (visible only on mobile/tablet) */}
              <div className="lg:hidden space-y-4">
                {SCHOLARSHIPS.map((s) => {
                  const IconComp = s.icon;
                  return (
                    <div
                      key={s.id}
                      className="bg-slate-50/70 rounded-xl border border-slate-200/90 p-4 space-y-3"
                    >
                      {/* Card Header */}
                      <div className="flex items-start gap-3">
                        <div className={`w-10 h-10 rounded-xl ${s.accentBg} border flex items-center justify-center shrink-0`}>
                          <IconComp className={`w-5 h-5 ${s.accentText}`} />
                        </div>
                        <div>
                          <span className="font-mono text-[10px] text-slate-400 font-bold">#{s.id}</span>
                          <h3 className="font-heading font-extrabold text-sm text-slate-900 leading-snug mt-0.5">
                            {s.name}
                          </h3>
                        </div>
                      </div>

                      {/* Card Detail Rows */}
                      <div className="space-y-2 text-xs">
                        <div className="flex items-start gap-2 bg-white rounded-lg p-3 border border-slate-200/80">
                          <span className="font-bold text-slate-500 shrink-0 w-24">Eligibility:</span>
                          <span className="text-slate-800 font-medium leading-snug">{s.eligibility}</span>
                        </div>
                        <div className="flex items-start gap-2 bg-white rounded-lg p-3 border border-slate-200/80">
                          <span className="font-bold text-slate-500 shrink-0 w-24">Income Limit:</span>
                          <span className="text-slate-800 font-semibold">{s.incomeLimit}</span>
                        </div>
                        <div className="grid grid-cols-2 gap-2">
                          <div className="bg-white rounded-lg p-3 border border-slate-200/80 text-center">
                            <span className="block text-[10px] font-bold text-slate-400 uppercase tracking-wider mb-1">Hosteller</span>
                            <span className="font-mono font-extrabold text-sky-700 text-xs leading-snug">{s.hosteller}</span>
                          </div>
                          <div className="bg-white rounded-lg p-3 border border-slate-200/80 text-center">
                            <span className="block text-[10px] font-bold text-slate-400 uppercase tracking-wider mb-1">Day Scholar</span>
                            <span className="font-mono font-extrabold text-sky-700 text-xs leading-snug">{s.dayScholar}</span>
                          </div>
                        </div>
                      </div>
                    </div>
                  );
                })}
              </div>

              {/* Footnote */}
              <div className="mt-6 bg-slate-50 rounded-xl p-4 border border-slate-200/80 flex items-start gap-3">
                <FileText className="w-4 h-4 text-slate-400 shrink-0 mt-0.5" />
                <p className="text-[11px] md:text-xs text-slate-500 font-medium leading-relaxed italic">
                  Amounts are indicative and subject to change as per Government of Tamil Nadu and National Scholarship guidelines. Students should verify current figures with the college Scholarship Cell.
                </p>
              </div>
            </div>

            {/* CTA Banner: Need Help Applying? */}
            <div className="bg-slate-900 text-white rounded-2xl p-6 md:p-8 border border-slate-800 shadow-xl flex flex-col md:flex-row items-start md:items-center justify-between gap-6">
              <div className="flex items-start gap-4">
                <div className="p-3 bg-sky-950 text-sky-400 rounded-xl shrink-0 mt-0.5 border border-sky-800/60">
                  <HelpCircle className="w-6 h-6" />
                </div>
                <div>
                  <h3 className="font-heading font-extrabold text-base md:text-lg text-white">
                    Need Help Applying for a Scholarship?
                  </h3>
                  <p className="text-xs sm:text-sm text-slate-300 font-light mt-1 leading-relaxed">
                    The Al-Ameen Scholarship Cell assists eligible students with application forms, document verification, and submission tracking. Reach out for guidance at{" "}
                    <strong className="font-semibold text-sky-400">{COLLEGE_INFO.phone}</strong> or email{" "}
                    <strong className="font-semibold text-sky-400">{COLLEGE_INFO.email}</strong>.
                  </p>
                </div>
              </div>

              <div className="flex flex-wrap items-center gap-3 shrink-0 w-full md:w-auto">
                <a
                  href={`tel:${COLLEGE_INFO.phone}`}
                  className="flex-1 md:flex-initial btn-shimmer inline-flex items-center justify-center gap-2 bg-gradient-to-r from-sky-600 to-blue-600 hover:from-sky-500 hover:to-blue-500 text-white font-semibold text-xs px-5 py-3 rounded-xl shadow-lg shadow-sky-600/30 hover:shadow-sky-500/40 transition-all"
                >
                  <Phone className="w-4 h-4 text-white" />
                  <span>Contact Scholarship Cell</span>
                </a>
                <a
                  href={`mailto:${COLLEGE_INFO.email}`}
                  className="flex-1 md:flex-initial inline-flex items-center justify-center gap-2 bg-slate-800 hover:bg-slate-700 text-slate-200 font-semibold text-xs px-5 py-3 rounded-xl border border-slate-700 transition-colors"
                >
                  <Mail className="w-4 h-4 text-sky-400" />
                  <span>Email Support</span>
                </a>
              </div>
            </div>

          </section>
        </div>

        {/* Global Footer */}
        <Footer />
      </div>
    </SmoothScroll>
  );
}
