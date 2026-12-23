"use client";

import Link from "next/link";
import { motion } from "framer-motion";
import SmoothScroll from "@/components/layout/SmoothScroll";
import Navbar from "@/components/layout/Navbar";
import Footer from "@/components/layout/Footer";
import {
  FileText,
  CheckCircle2,
  Phone,
  Mail,
  ShieldCheck,
  BookOpen,
  Award,
  HelpCircle,
  FileCheck2,
  Wrench,
  Check,
} from "lucide-react";
import { COLLEGE_INFO } from "@/data/collegeData";

export default function AdmissionNormsPage() {
  const academicMarks = [
    { id: 1, community: "General Category (OC)", marks: "45.00%" },
    { id: 2, community: "Backward Class including Backward Class Muslim (BC / BCM)", marks: "40.00%" },
    { id: 3, community: "MBC & DNC (Most Backward Class & Denotified Communities)", marks: "40.00%" },
    { id: 4, community: "SC / SCA / ST (Scheduled Castes / SC Arunthathiyar / Scheduled Tribes)", marks: "40.00%" },
  ];

  const vocationalMarks = [
    { id: 1, community: "General Category (OC)", marks: "45.00%" },
    { id: 2, community: "Backward Class including Backward Class Muslim (BC / BCM)", marks: "40.00%" },
    { id: 3, community: "MBC & DNC (Most Backward Class & Denotified Communities)", marks: "40.00%" },
    { id: 4, community: "SC / SCA / ST (Scheduled Castes / SC Arunthathiyar / Scheduled Tribes)", marks: "40.00%" },
  ];

  const vocationalCourses = [
    { code: "2921", name: "Basic Mechanical Engineering" },
    { code: "2922", name: "Basic Electrical Engineering" },
    { code: "2923", name: "Basic Electronics Engineering" },
    { code: "2924", name: "Basic Civil Engineering" },
    { code: "2925", name: "Basic Automobile Engineering" },
    { code: "2926", name: "Textile Technology" },
  ];

  const requiredDocuments = [
    { id: 1, text: "10th Standard Mark Sheet" },
    { id: 2, text: "HSC First Year (+1) Mark Sheet" },
    { id: 3, text: "HSC Second Year (+2) / Equivalent Mark Sheet" },
    { id: 4, text: "Transfer Certificate (TC)" },
    { id: 5, text: "Details of Government School study from 6th to 12th Standard for 7.5% Government School Students Reservation" },
    { id: 6, text: "Permanent Community Certificate for ST, SC, SCA, MBC & DNC, BC, and BCM (Permanent Card or digitally signed e-Certificate)" },
    { id: 7, text: "Nativity Certificate (in electronic form / digitally signed e-Certificate, if applicable)" },
    { id: 8, text: "Income Certificate (if applicable)" },
    { id: 9, text: "First Graduate Certificate (digitally signed e-Certificate) and First Graduate Joint Declaration (if applicable)" },
    { id: 10, text: "Sri Lankan Tamil Refugee Certificate (if applicable)" },
  ];

  const specialReservations = [
    "(i) Relevant certificates for Son/Daughter of Ex-servicemen with Parent's Discharge Certificate & ID Card",
    "(ii) Differently-abled persons should bring a Medical Certificate obtained from a Medical Board (consisting of 3 doctors)",
    "(iii) Eminent Sportspersons should submit all sports achievement certificates with necessary forms",
  ];

  return (
    <SmoothScroll>
      <div className="min-h-screen bg-slate-50 text-slate-900 font-sans flex flex-col justify-between">
        <div>
          {/* Global Navbar */}
          <Navbar />

          {/* Hero Banner Section */}
          <section className="bg-slate-900 text-white border-b border-slate-800 py-10 md:py-14 relative overflow-hidden">
            <div className="absolute inset-0 bg-[linear-gradient(to_right,#1e293b_1px,transparent_1px),linear-gradient(to_bottom,#1e293b_1px,transparent_1px)] bg-[size:4rem_4rem] [mask-image:radial-gradient(ellipse_60%_50%_at_50%_0%,#000_70%,transparent_100%)] opacity-40 pointer-events-none" />
            <div className="absolute -top-24 right-1/4 w-96 h-96 bg-sky-500/15 rounded-full blur-3xl pointer-events-none" />

            <div className="max-w-7xl mx-auto px-4 md:px-6 relative z-10">
              <div className="text-center max-w-3xl mx-auto">
                <div className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full bg-sky-950/80 border border-sky-800/60 text-sky-400 text-xs font-semibold uppercase tracking-wider mb-4 shadow-sm">
                  <ShieldCheck className="w-4 h-4 text-sky-400" />
                  <span>ELIGIBILITY &amp; QUALIFYING NORMS</span>
                </div>

                <h1 className="font-heading font-extrabold text-2xl sm:text-3xl md:text-4xl lg:text-5xl text-white tracking-tight uppercase leading-tight">
                  ADMISSION <span className="text-sky-400">NORMS</span>
                </h1>

                <p className="text-sm md:text-base text-slate-300 mt-4 leading-relaxed font-light">
                  Eligibility criteria for B.E. / B.Tech. degree admissions at Al-Ameen Engineering College, as per Anna University and Tamil Nadu Government norms.
                </p>

                <div className="flex flex-wrap items-center justify-center gap-4 mt-6 text-xs text-slate-300 font-medium">
                  <span className="flex items-center gap-1.5 bg-slate-800/80 px-3 py-1.5 rounded-lg border border-slate-700/60">
                    <Award className="w-4 h-4 text-amber-400" /> Anna University Approved Criteria
                  </span>
                  <span className="flex items-center gap-1.5 bg-slate-800/80 px-3 py-1.5 rounded-lg border border-slate-700/60">
                    <CheckCircle2 className="w-4 h-4 text-emerald-400" /> TNEA Counseling &amp; Direct Seats
                  </span>
                </div>
              </div>
            </div>
          </section>

          {/* Main Content Area */}
          <section className="py-12 md:py-16 max-w-7xl mx-auto px-4 md:px-6 space-y-12 md:space-y-16">
            
            {/* SECTION 1: QUALIFYING EXAMINATIONS AND ELIGIBILITY */}
            <div className="bg-white rounded-2xl border border-slate-200/90 p-6 md:p-8 shadow-sm">
              <div className="flex items-center gap-3 mb-6">
                <div className="p-3 bg-sky-100 text-sky-800 rounded-xl shrink-0">
                  <BookOpen className="w-6 h-6 text-sky-700" />
                </div>
                <div>
                  <h2 className="font-heading font-extrabold text-xl md:text-2xl text-slate-900 uppercase tracking-tight">
                    Qualifying Examinations and Eligibility
                  </h2>
                  <p className="text-xs md:text-sm text-slate-500 mt-0.5">
                    Minimum cut-off percentage guidelines for Academic &amp; Vocational streams
                  </p>
                </div>
              </div>

              {/* Sub-Section 1: Academic Stream */}
              <div className="space-y-4">
                <p className="text-xs md:text-sm text-slate-700 font-medium leading-relaxed bg-slate-50 p-4 rounded-xl border border-slate-200/70">
                  A pass in the HSC (Academic: both +1 and +2) or its equivalent with a minimum average percentage as given below:
                </p>

                {/* Academic Stream Table */}
                <div className="overflow-x-auto rounded-xl border border-slate-200/90 shadow-2xs">
                  <table className="w-full text-left text-xs md:text-sm border-collapse">
                    <thead>
                      <tr className="bg-slate-900 text-white font-heading font-bold uppercase text-[11px] md:text-xs tracking-wider">
                        <th className="py-3.5 px-4 md:px-6 w-16 text-center border-r border-slate-800">S.No</th>
                        <th className="py-3.5 px-4 md:px-6 border-r border-slate-800">Community</th>
                        <th className="py-3.5 px-4 md:px-6 text-right">
                          Minimum Average Marks (Mathematics, Physics &amp; Chemistry in +2)
                        </th>
                      </tr>
                    </thead>
                    <tbody className="divide-y divide-slate-200 text-slate-800">
                      {academicMarks.map((row, idx) => (
                        <tr key={row.id} className={idx % 2 === 0 ? "bg-white" : "bg-slate-50/70"}>
                          <td className="py-3.5 px-4 md:px-6 font-mono font-bold text-center border-r border-slate-200 text-slate-500">
                            {row.id}
                          </td>
                          <td className="py-3.5 px-4 md:px-6 font-medium border-r border-slate-200">
                            {row.community}
                          </td>
                          <td className="py-3.5 px-4 md:px-6 font-mono font-extrabold text-right text-sky-700">
                            {row.marks}
                          </td>
                        </tr>
                      ))}
                    </tbody>
                  </table>
                </div>
              </div>

              {/* Centered OR Divider */}
              <div className="my-8 flex items-center justify-center relative">
                <div className="absolute inset-0 flex items-center">
                  <div className="w-full border-t border-slate-200"></div>
                </div>
                <div className="relative bg-slate-900 text-white font-extrabold font-heading text-xs px-6 py-2 rounded-full uppercase tracking-widest shadow-md">
                  OR
                </div>
              </div>

              {/* Sub-Section 2: Vocational Stream */}
              <div className="space-y-4">
                <p className="text-xs md:text-sm text-slate-700 font-medium leading-relaxed bg-slate-50 p-4 rounded-xl border border-slate-200/70">
                  A pass in any one of the HSC (Vocational Subject: both +1 and +2) as given below with any one of the Engineering related subjects namely Mathematics, Physics or Chemistry:
                </p>

                {/* Vocational Stream Table */}
                <div className="overflow-x-auto rounded-xl border border-slate-200/90 shadow-2xs">
                  <table className="w-full text-left text-xs md:text-sm border-collapse">
                    <thead>
                      <tr className="bg-slate-900 text-white font-heading font-bold uppercase text-[11px] md:text-xs tracking-wider">
                        <th className="py-3.5 px-4 md:px-6 w-16 text-center border-r border-slate-800">S.No</th>
                        <th className="py-3.5 px-4 md:px-6 border-r border-slate-800">Community</th>
                        <th className="py-3.5 px-4 md:px-6 text-right">
                          A Pass with Minimum Average Marks in Related Subjects, Vocational Theory &amp; Practicals
                        </th>
                      </tr>
                    </thead>
                    <tbody className="divide-y divide-slate-200 text-slate-800">
                      {vocationalMarks.map((row, idx) => (
                        <tr key={row.id} className={idx % 2 === 0 ? "bg-white" : "bg-slate-50/70"}>
                          <td className="py-3.5 px-4 md:px-6 font-mono font-bold text-center border-r border-slate-200 text-slate-500">
                            {row.id}
                          </td>
                          <td className="py-3.5 px-4 md:px-6 font-medium border-r border-slate-200">
                            {row.community}
                          </td>
                          <td className="py-3.5 px-4 md:px-6 font-mono font-extrabold text-right text-sky-700">
                            {row.marks}
                          </td>
                        </tr>
                      ))}
                    </tbody>
                  </table>
                </div>
              </div>
            </div>

            {/* SECTION 2: VOCATIONAL COURSES ELIGIBLE FOR B.E. / B.TECH. */}
            <div className="bg-white rounded-2xl border border-slate-200/90 p-6 md:p-8 shadow-sm">
              <div className="flex items-center gap-3 mb-6">
                <div className="p-3 bg-amber-100 text-amber-800 rounded-xl shrink-0">
                  <Wrench className="w-6 h-6 text-amber-700" />
                </div>
                <div>
                  <h2 className="font-heading font-extrabold text-xl md:text-2xl text-slate-900 uppercase tracking-tight">
                    Vocational Courses Eligible for B.E. / B.Tech. Degree Admissions
                  </h2>
                  <p className="text-xs md:text-sm text-slate-500 mt-0.5">
                    HSC Vocational Groups eligible for Direct Engineering Admissions
                  </p>
                </div>
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4">
                {vocationalCourses.map((v) => (
                  <div
                    key={v.code}
                    className="flex items-center gap-3.5 p-4 rounded-xl bg-slate-50 hover:bg-sky-50/80 border border-slate-200/80 hover:border-sky-300 transition-all duration-200 group"
                  >
                    <span className="bg-slate-900 group-hover:bg-sky-600 text-sky-400 group-hover:text-white font-mono font-extrabold text-xs px-2.5 py-1 rounded-lg border border-slate-800 shrink-0 transition-colors shadow-2xs">
                      {v.code}
                    </span>
                    <span className="font-heading font-bold text-xs md:text-sm text-slate-900 group-hover:text-sky-800 transition-colors">
                      {v.name}
                    </span>
                  </div>
                ))}
              </div>
            </div>

            {/* SECTION 3: ORIGINAL CERTIFICATES TO BE SUBMITTED DURING ADMISSION */}
            <div className="bg-white rounded-2xl border border-slate-200/90 p-6 md:p-8 shadow-sm">
              <div className="flex items-center gap-3 mb-6">
                <div className="p-3 bg-emerald-100 text-emerald-800 rounded-xl shrink-0">
                  <FileCheck2 className="w-6 h-6 text-emerald-700" />
                </div>
                <div>
                  <h2 className="font-heading font-extrabold text-xl md:text-2xl text-slate-900 uppercase tracking-tight">
                    Original Certificates to be Submitted During Admission
                  </h2>
                  <p className="text-xs md:text-sm text-slate-500 mt-0.5">
                    Checklist of mandatory documents required for verification at the time of admission
                  </p>
                </div>
              </div>

              {/* Numbered Document Checklist */}
              <div className="space-y-3">
                {requiredDocuments.map((doc) => (
                  <div
                    key={doc.id}
                    className="flex items-start gap-3.5 p-4 rounded-xl bg-slate-50/70 border border-slate-200/80 hover:border-slate-300 transition-colors"
                  >
                    <div className="w-6 h-6 rounded-full bg-slate-900 text-sky-400 font-mono text-xs font-bold flex items-center justify-center shrink-0 mt-0.5">
                      {doc.id}
                    </div>
                    <span className="text-xs md:text-sm text-slate-800 font-medium leading-relaxed">
                      {doc.text}
                    </span>
                  </div>
                ))}

                {/* Item 11: Special Reservation Sub-list */}
                <div className="p-4 md:p-5 rounded-xl bg-sky-50/80 border border-sky-200/80 space-y-3">
                  <div className="flex items-start gap-3.5">
                    <div className="w-6 h-6 rounded-full bg-sky-700 text-white font-mono text-xs font-bold flex items-center justify-center shrink-0 mt-0.5">
                      11
                    </div>
                    <span className="text-xs md:text-sm text-sky-950 font-extrabold font-heading">
                      Candidates who have applied for Special Reservation:
                    </span>
                  </div>

                  <div className="pl-9 space-y-2.5 text-xs md:text-sm text-slate-800 font-medium">
                    {specialReservations.map((subItem, idx) => (
                      <div key={idx} className="flex items-start gap-2 bg-white/90 p-3 rounded-lg border border-sky-100 shadow-2xs">
                        <Check className="w-4 h-4 text-sky-600 shrink-0 mt-0.5" />
                        <span className="leading-relaxed">{subItem}</span>
                      </div>
                    ))}
                  </div>
                </div>
              </div>
            </div>

            {/* CLOSING CTA INFO BOX */}
            <div className="bg-slate-900 text-white rounded-2xl p-6 md:p-8 border border-slate-800 shadow-xl flex flex-col md:flex-row items-start md:items-center justify-between gap-6">
              <div className="flex items-start gap-4">
                <div className="p-3 bg-sky-950 text-sky-400 rounded-xl shrink-0 mt-0.5 border border-sky-800/60">
                  <HelpCircle className="w-6 h-6" />
                </div>
                <div>
                  <h3 className="font-heading font-extrabold text-base md:text-lg text-white">
                    Need Further Clarification on Eligibility?
                  </h3>
                  <p className="text-xs sm:text-sm text-slate-300 font-light mt-1 leading-relaxed">
                    For direct admission counseling or eligibility queries, please contact the Al-Ameen Admissions Office at{" "}
                    <strong className="font-semibold text-sky-400">{COLLEGE_INFO.phone}</strong> or email{" "}
                    <strong className="font-semibold text-sky-400">{COLLEGE_INFO.email}</strong>.
                  </p>
                </div>
              </div>

              <div className="flex flex-wrap items-center gap-3 shrink-0 w-full md:w-auto">
                <a
                  href={`tel:${COLLEGE_INFO.phone}`}
                  className="flex-1 md:flex-initial inline-flex items-center justify-center gap-2 bg-sky-600 hover:bg-sky-500 text-white font-semibold text-xs px-5 py-3 rounded-xl shadow-lg transition-colors"
                >
                  <Phone className="w-4 h-4 text-white" />
                  <span>Call Admissions Office</span>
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
