"use client";

import { useState } from "react";
import Image from "next/image";
import SmoothScroll from "@/components/layout/SmoothScroll";
import Navbar from "@/components/layout/Navbar";
import Footer from "@/components/layout/Footer";
import AiAdmissionAssistant from "@/components/ai/AiAdmissionAssistant";
import { BookOpen, FileText, Download, ChevronDown, CheckCircle2, Users, Calendar } from "lucide-react";
import { motion, AnimatePresence } from "framer-motion";

export default function BoardOfStudiesMeetingPage() {
  const [activeDeptTab, setActiveDeptTab] = useState<string>("MECH");

  const deptData: Record<
    string,
    {
      title: string;
      meetingNo: string;
      date: string;
      venue: string;
      chairman: string;
      members: string[];
      resolutions: string[];
    }
  > = {
    MECH: {
      title: "Mechanical Engineering",
      meetingNo: "07",
      date: "29.01.2024 (Monday), 10:00 AM",
      venue: "Conference Hall",
      chairman: "Dr. R. Balusamy, Professor & Head/Mechanical",
      members: [
        "Dr. T. Sekar (Anna University Nominee, GCT Coimbatore)",
        "Dr. P. Ponnusamy (Subject Expert, VIT Vellore)",
        "Dr. M. Chandrasekaran (Subject Expert, VISTAS Chennai)",
        "Mr. R. Loganathan (Industry Representative)",
        "Mr. N. Mohamed Fahim (Alumni)",
        "AEC Faculty: Mr. M. Santhose, Mr. P.L. Srenatthan, Mr. M. Mohideen Batcha, Mr. N. Naveen Kumar, Mr. H. Mohammed Aslam, Mr. J.S. Javith Saleem, Mr. K.K. Kavin, Mr. M. Surendran, Mr. M. Veerakumar",
      ],
      resolutions: [
        "Recommended new programme M.E. (Industrial Safety Engineering) from AY 2024–25.",
        "Recommended reduction of seats from 60 to 30 in B.E. Mechanical Engineering.",
        "Reviewed and recommended Curriculum & Syllabus for M.E. Industrial Safety Engineering (R-2023), incorporating additions: Research Methodology & IPR, Open Elective/Swayam course, Industrial Safety Assessment Internship, Universal Human Values, AI-related course, minimum 6 book references.",
        "Recommended panel of examiners to Academic Council.",
      ],
    },
    CSE: {
      title: "Computer Science and Engineering",
      meetingNo: "07",
      date: "02.02.2024 (Friday), 11:00 AM",
      venue: "Seminar Hall",
      chairman: "Dr. M. Mohamed Musthafa, HOD/CSE",
      members: [
        "Dr. A. Saradha (Anna University Nominee)",
        "Dr. K. Vanitha & Dr. V. Sivakumar (Subject Experts)",
        "Mr. Anjen Fernando (Industry Rep., Aggregate Intelligence India)",
        "Mr. S. Mohammed Masuk Navith (Alumni, Hexaware Technologies)",
        "AEC Faculty: 18 faculty members across CSE, IT, and AI&DS",
      ],
      resolutions: [
        "Reviewed and recommended refined Curriculum & Syllabi (R2023) for B.E. CSE, B.Tech. IT, B.Tech. AI&DS, and M.E. CSE.",
        "Approved Higher Semester Results (Nov/Dec 2023).",
        "Approved Transfer/Readmission candidate course adjustments.",
        "Approved B.E./B.Tech. Honours/Minors eligible candidates and vertical course details.",
        "Approved Panel of Examiners.",
        "Approved Value-Added Courses, NPTEL courses, in-plant training, and internships.",
        "Approved course exemptions for students with additional earned credits.",
        "Recommended increased placement training and greater student participation in Symposiums, Workshops, NPTEL, and Hackathons.",
      ],
    },
    ECE: {
      title: "Electronics and Communication Engineering",
      meetingNo: "07",
      date: "02.02.2024 (Friday), 11:00 AM",
      venue: "Conference Hall",
      chairman: "Dr. O. Cyril Mathew, HOD/ECE",
      members: [
        "Dr. R. Valarmathi (Anna University Nominee)",
        "Capt. Dr. K.P. Sridhar & Dr. J. Aravinth (Subject Experts)",
        "Mr. M. Amarnath Karthic (Industry Rep., Embuzz Technology)",
        "Mr. S. Syed Althaf (Alumni)",
        "AEC Faculty: 10 faculty members",
      ],
      resolutions: [
        "Reviewed and recommended refined Curriculum & Syllabi (R2023) for B.E. ECE.",
        "Approved Higher Semester Results (Nov/Dec 2023).",
        "Approved Transfer/Readmission course adjustments and Honours/Minors eligibility.",
        "Approved Panel of Examiners and Value-Added Course activities.",
        "Noted submission of Self-Assessment Report (SAR) for NBA; 7 Ph.D. part-time scholars completed coursework, 3 new scholars registered (Jan 2024).",
      ],
    },
    EEE: {
      title: "Electrical and Electronics Engineering",
      meetingNo: "07",
      date: "02.02.2024 (Friday), 2:30 PM",
      venue: "Conference Hall",
      chairman: "Dr. N. Rameshkumar, HOD/EEE",
      members: [
        "Dr. B. Baby Priya (Anna University Nominee)",
        "Dr. M. Siva Ramkumar & Dr. K. Selvakumar (Subject Experts)",
        "Mr. S. Vigneshwaran (Industry Rep.)",
        "Mr. M. Thirumoorthi (Alumni)",
        "AEC Faculty: 8 faculty members",
      ],
      resolutions: [
        "Reviewed and recommended refined Curriculum & Syllabi (R2023) for B.E. EEE, incorporating Microgrid, Machine Learning, and AI-related courses.",
        "Approved Higher Semester Results (Nov/Dec 2023), Transfer/Readmission adjustments, Honours/Minors eligibility, Panel of Examiners, and Value-Added Course activities.",
        "Noted submission of Self-Assessment Report (SAR) for NBA programme.",
      ],
    },
    SH: {
      title: "Science and Humanities",
      meetingNo: "07",
      date: "02.02.2024 (Friday), 2:00 PM",
      venue: "Conference Hall",
      chairman: "Dr. K. Sundareswari, HOD/S&H",
      members: [
        "Dr. S. Ayyappan (Anna University Nominee)",
        "Dr. M. Deivanayaki & Dr. T.S. Boopathi (Subject Experts)",
        "Mr. E.R. Srinivasan (Industry Rep., Milton English Academy)",
        "Mr. S. Murugesan (Alumni, TNEB)",
        "AEC Faculty: 14 faculty members across Math, Physics, Chemistry, and English",
      ],
      resolutions: [
        "Reviewed and recommended refined Curriculum & Syllabi (R2023) across English, Mathematics, Chemistry, EVS, and Physics — including updated textbooks, Z-transform inclusion, revised battery/fuel-cell topics, added conducting polymers, and CO–PO mapping review.",
        "Approved Higher Semester Results and Panel of Examiners.",
        "Noted UHV-1 (Universal Human Values) conducted for first-year students (16.08.23–05.09.23).",
        "Noted Content Beyond Syllabus: 6-day Communication Skill Training by Yardstick Digital Coimbatore.",
        "Noted student achievements: 86 students completed IIT Bombay placement prep; Creators Club Expo; Math-Fest for National Mathematics Day.",
        "Noted faculty achievements: 45 FDP/Workshop/Seminar certificates; 3 NPTEL certificates (Jul–Oct 2023).",
      ],
    },
    MBA: {
      title: "Master of Business Administration (MBA)",
      meetingNo: "01",
      date: "07.02.2024 (Wednesday), 9:30 AM",
      venue: "Conference Hall",
      chairman: "Dr. P. Nalini, Professor & Head/MBA",
      members: [
        "Dr. M. Senthil (Anna University Nominee)",
        "Dr. D. Muruganandam & Dr. D. Kumaresan (Subject Experts)",
        "Er. Chandra Kishore M (Industry Rep., Chanku Constructions)",
        "Mr. D. Kavin (Alumni, Naga Limited)",
        "AEC Faculty: 2 faculty members",
      ],
      resolutions: [
        "Reviewed and recommended Curriculum & Syllabi for M.B.A. (R2023), adapted from Anna University's 2021 curriculum, capped at 95 total credits.",
        "Agreed to incorporate emerging business areas (Artificial Intelligence, Supply Chain Management) in future syllabus revisions.",
        "Recommended physical infrastructure improvements for a better environmental learning centre.",
      ],
    },
  };

  const activeData = deptData[activeDeptTab];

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
              Board of Studies <span className="text-sky-400">Meetings</span>
            </h1>
            <p className="text-slate-300 text-sm md:text-base max-w-3xl mx-auto font-light leading-relaxed">
              Department-wise Board of Studies meetings reviewing curriculum, syllabi, and academic recommendations for each programme.
            </p>
          </div>
        </div>

        {/* MAIN CONTENT CONTAINER */}
        <section className="py-16 max-w-5xl mx-auto px-4 md:px-6 space-y-10">
          {/* DEPARTMENT TAB SELECTOR */}
          <div className="bg-white p-3 rounded-2xl border border-slate-200 shadow-sm">
            <div className="flex items-center gap-2 overflow-x-auto custom-scrollbar pb-1">
              {[
                { code: "MECH", name: "Mechanical" },
                { code: "CSE", name: "CSE & IT" },
                { code: "ECE", name: "ECE" },
                { code: "EEE", name: "EEE" },
                { code: "SH", name: "Science & Humanities" },
                { code: "MBA", name: "MBA" },
              ].map((tab) => (
                <button
                  key={tab.code}
                  onClick={() => setActiveDeptTab(tab.code)}
                  className={`px-5 py-2.5 rounded-xl text-xs font-bold font-heading transition-all whitespace-nowrap cursor-pointer border ${
                    activeDeptTab === tab.code
                      ? "bg-slate-900 text-white border-slate-800 shadow-sm"
                      : "bg-slate-50 text-slate-700 border-slate-200 hover:bg-slate-100"
                  }`}
                >
                  {tab.name}
                </button>
              ))}
            </div>
          </div>

          {/* DEPARTMENT MEETING SUMMARY CARD */}
          <AnimatePresence mode="wait">
            <motion.div
              key={activeDeptTab}
              initial={{ opacity: 0, y: 10 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -10 }}
              transition={{ duration: 0.2 }}
              className="p-8 rounded-3xl bg-white border border-slate-200 shadow-sm space-y-6"
            >
              <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 border-b border-slate-100 pb-4">
                <div>
                  <span className="text-xs font-mono font-bold uppercase tracking-wider text-emerald-600">
                    BOARD OF STUDIES • MEETING NO. {activeData.meetingNo}
                  </span>
                  <h2 className="text-2xl font-bold font-heading text-slate-900 mt-1">
                    {activeData.title}
                  </h2>
                </div>
                <span className="text-xs font-mono font-bold text-slate-600 bg-slate-100 px-3 py-1.5 rounded-full border border-slate-200 shrink-0">
                  {activeData.date}
                </span>
              </div>

              {/* DETAILS & CHAIRMAN */}
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                <div className="p-4 rounded-2xl bg-slate-50 border border-slate-200 space-y-1">
                  <span className="text-[11px] font-mono font-bold text-slate-400 uppercase block">Board Chairman</span>
                  <p className="font-bold text-slate-900 font-heading text-xs md:text-sm">{activeData.chairman}</p>
                </div>
                <div className="p-4 rounded-2xl bg-slate-50 border border-slate-200 space-y-1">
                  <span className="text-[11px] font-mono font-bold text-slate-400 uppercase block">Venue</span>
                  <p className="font-bold text-slate-900 font-heading text-xs md:text-sm">{activeData.venue}</p>
                </div>
              </div>

              {/* MEMBERS */}
              <div className="space-y-2">
                <span className="text-xs font-mono font-bold text-slate-400 uppercase block">Board Members</span>
                <div className="flex flex-wrap gap-2">
                  {activeData.members.map((m, i) => (
                    <span key={i} className="px-3 py-1.5 rounded-xl bg-slate-50 border border-slate-200 text-xs font-medium text-slate-700">
                      {m}
                    </span>
                  ))}
                </div>
              </div>

              {/* RESOLUTIONS */}
              <div className="space-y-3 pt-2">
                <span className="text-xs font-mono font-bold text-emerald-600 uppercase block">Key Resolutions &amp; Recommendations</span>
                <ul className="space-y-2">
                  {activeData.resolutions.map((res, i) => (
                    <li key={i} className="flex items-start gap-2.5 text-xs md:text-sm font-light text-slate-700">
                      <CheckCircle2 className="w-4 h-4 text-emerald-600 shrink-0 mt-0.5" />
                      <span>{res}</span>
                    </li>
                  ))}
                </ul>
              </div>
            </motion.div>
          </AnimatePresence>

          {/* ATTACHED COMBINED DOCUMENT CARD */}
          <div className="p-6 md:p-8 rounded-3xl bg-slate-900 text-white border border-slate-800 shadow-xl flex flex-col md:flex-row items-center justify-between gap-6">
            <div className="flex items-center gap-4">
              <div className="p-3.5 rounded-2xl bg-emerald-500/10 border border-emerald-500/30 text-emerald-400 shrink-0">
                <BookOpen className="w-8 h-8" />
              </div>
              <div className="space-y-1">
                <h3 className="text-lg font-bold font-heading text-white">
                  Full Board of Studies Minutes (All Departments PDF)
                </h3>
                <p className="text-xs font-mono text-slate-400">
                  Combined official document • 21 pages • All 6 Departments
                </p>
              </div>
            </div>

            <div className="flex items-center gap-3 w-full md:w-auto">
              <a
                href="/documents/statutory/7TH-BOS-MOM.pdf"
                target="_blank"
                rel="noopener noreferrer"
                className="px-5 py-2.5 rounded-full bg-slate-800 text-white hover:bg-slate-700 font-bold font-heading text-xs uppercase tracking-wider transition-colors border border-slate-700 text-center w-1/2 md:w-auto"
              >
                View PDF
              </a>
              <a
                href="/documents/statutory/7TH-BOS-MOM.pdf"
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
