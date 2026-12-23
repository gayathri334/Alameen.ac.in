"use client";

import Image from "next/image";
import Link from "next/link";
import SmoothScroll from "@/components/layout/SmoothScroll";
import Navbar from "@/components/layout/Navbar";
import Footer from "@/components/layout/Footer";
import AiAdmissionAssistant from "@/components/ai/AiAdmissionAssistant";
import {
  ShieldAlert,
  ShieldCheck,
  Award,
  Users,
  Building2,
  HeartHandshake,
  MessageSquare,
  FileText,
  ArrowRight,
  Sparkles,
} from "lucide-react";
import { motion } from "framer-motion";

export default function NonStatutoryBodiesLandingPage() {
  const committees = [
    {
      id: "grievance-redressal",
      title: "Grievance Redressal Committee",
      purpose: "Addresses individual and collective grievances of students and staff per AICTE regulations.",
      icon: ShieldCheck,
      color: "sky",
      url: "/grievance-redressal-committee-minutes/",
    },
    {
      id: "anti-ragging",
      title: "Anti-Ragging Committee",
      purpose: "Formed in compliance with UGC norms to prevent ragging and maintain a safe campus.",
      icon: ShieldAlert,
      color: "rose",
      url: "/anti-ragging-committee-minutes-and-actions-taken/",
    },
    {
      id: "discipline",
      title: "Discipline Committee",
      purpose: "Monitors student code of conduct, duty rosters, and ensures a peaceful campus environment.",
      icon: Award,
      color: "amber",
      url: "/discipline-committee-minutes-and-actions-taken/",
    },
    {
      id: "students-welfare",
      title: "Students Welfare Committee",
      purpose: "Focuses on student well-being, co-curricular development, and campus welfare initiatives.",
      icon: HeartHandshake,
      color: "emerald",
      url: "/students-welfare-committee/",
    },
    {
      id: "planning-evaluation",
      title: "Planning & Evaluation Committee",
      purpose: "Monitors academic performance, NBA documentation, and reviews teaching methodologies.",
      icon: Building2,
      color: "indigo",
      url: "/planning-and-evaluation-committee/",
    },
    {
      id: "women-empowerment",
      title: "Women Empowerment Cell",
      purpose: "Promotes female safety, welfare, Pudhumai Penn scheme, and awareness activities.",
      icon: Users,
      color: "purple",
      url: "/women-empowerment-cell/",
    },
    {
      id: "communication-club",
      title: "Communication Club",
      purpose: "Conducts soft skills training to enhance English communication, speaking, and writing.",
      icon: MessageSquare,
      color: "teal",
      url: "/communication-club/",
    },
    {
      id: "internal-complaints",
      title: "Internal Complaints Committee (ICC)",
      purpose: "Redresses complaints regarding sexual harassment of women employees and students per UGC/AICTE norms.",
      icon: FileText,
      color: "red",
      url: "/internal-complaints-committee/",
    },
  ];

  const getIconBadge = (color: string) => {
    switch (color) {
      case "sky":
        return "bg-sky-50 text-sky-600 border-sky-200";
      case "rose":
      case "red":
        return "bg-rose-50 text-rose-600 border-rose-200";
      case "amber":
        return "bg-amber-50 text-amber-600 border-amber-200";
      case "emerald":
        return "bg-emerald-50 text-emerald-600 border-emerald-200";
      case "indigo":
        return "bg-indigo-50 text-indigo-600 border-indigo-200";
      case "purple":
        return "bg-purple-50 text-purple-600 border-purple-200";
      case "teal":
        return "bg-teal-50 text-teal-600 border-teal-200";
      default:
        return "bg-slate-100 text-slate-700 border-slate-200";
    }
  };

  return (
    <SmoothScroll>
      <div className="min-h-screen bg-slate-50 text-slate-900 font-sans">
        <Navbar />

        {/* HERO HEADER */}
        <div className="bg-gradient-to-r from-slate-950 via-slate-900 to-sky-950 pt-16 pb-20 border-b border-slate-800 text-white relative overflow-hidden">
          <div className="max-w-7xl mx-auto px-4 md:px-6 text-center space-y-4 relative z-10">
            {/* Breadcrumb Trail */}
            <div className="flex items-center justify-center gap-2 text-xs font-mono text-slate-400 mb-2">
              <Link href="/" className="hover:text-white transition-colors">Home</Link>
              <span>&gt;</span>
              <Link href="/about" className="hover:text-white transition-colors">About</Link>
              <span>&gt;</span>
              <span className="text-sky-400 font-bold">Non-Statutory Bodies</span>
            </div>

            <div className="flex justify-center mb-2">
              <Image
                src="/images/logo-seal.png"
                alt="Al-Ameen Engineering College Official Seal"
                width={112}
                height={112}
                className="w-24 h-24 md:w-28 md:h-28 object-contain drop-shadow-xl hover:scale-105 transition-transform"
                priority
              />
            </div>

            <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-sky-500/10 border border-sky-500/30 text-sky-400 text-xs font-mono font-bold uppercase tracking-wider">
              <Sparkles className="w-3.5 h-3.5" />
              <span>INSTITUTIONAL GOVERNANCE</span>
            </div>

            <h1 className="text-4xl md:text-6xl font-extrabold font-heading text-white uppercase tracking-tight">
              NON-STATUTORY <span className="text-sky-400">BODIES</span>
            </h1>

            <p className="text-slate-300 text-sm md:text-base max-w-2xl mx-auto font-light leading-relaxed">
              Committees and cells that support student welfare, discipline, and institutional governance beyond statutory requirements.
            </p>
          </div>
        </div>

        {/* 8 COMMITTEES GRID */}
        <section className="py-16 max-w-7xl mx-auto px-4 md:px-6">
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
            {committees.map((item, idx) => {
              const IconComp = item.icon;
              return (
                <motion.div
                  key={item.id}
                  initial={{ opacity: 0, y: 15 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true }}
                  transition={{ duration: 0.3, delay: idx * 0.05 }}
                >
                  <Link
                    href={item.url}
                    className="p-6 rounded-3xl bg-white border border-slate-200 shadow-sm hover:shadow-md hover:border-sky-300 hover:scale-[1.02] transition-all duration-300 flex flex-col justify-between h-full group"
                  >
                    <div className="space-y-4">
                      <div
                        className={`w-12 h-12 rounded-2xl border flex items-center justify-center shadow-2xs ${getIconBadge(
                          item.color
                        )}`}
                      >
                        <IconComp className="w-6 h-6" />
                      </div>

                      <h2 className="text-lg font-bold font-heading text-slate-900 group-hover:text-sky-600 transition-colors leading-snug">
                        {item.title}
                      </h2>

                      <p className="text-slate-600 text-xs leading-relaxed font-light">
                        {item.purpose}
                      </p>
                    </div>

                    <div className="pt-4 mt-4 border-t border-slate-100 flex items-center gap-1.5 text-xs font-mono font-bold text-sky-600 group-hover:text-sky-700">
                      <span>View Details</span>
                      <ArrowRight className="w-3.5 h-3.5 group-hover:translate-x-1 transition-transform" />
                    </div>
                  </Link>
                </motion.div>
              );
            })}
          </div>
        </section>

        <Footer />
        <AiAdmissionAssistant />
      </div>
    </SmoothScroll>
  );
}
