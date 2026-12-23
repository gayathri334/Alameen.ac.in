"use client";

import Image from "next/image";
import Link from "next/link";
import SmoothScroll from "@/components/layout/SmoothScroll";
import Navbar from "@/components/layout/Navbar";
import Footer from "@/components/layout/Footer";
import AiAdmissionAssistant from "@/components/ai/AiAdmissionAssistant";
import { ShieldCheck, GraduationCap, BookOpen, Calculator, ArrowRight } from "lucide-react";
import { motion } from "framer-motion";

export default function StatutoryBodiesHubPage() {
  const cards = [
    {
      id: "governing-bodies",
      title: "Governing Bodies",
      description: "Meeting notifications, agendas, and ratified minutes of the institution's Governing Body.",
      icon: ShieldCheck,
      color: "sky",
      url: "/about/statutory-bodies/governing-bodies",
    },
    {
      id: "academic-council",
      title: "Academic Council Meetings",
      description: "Minutes of Academic Council meetings covering curriculum approvals and academic regulations.",
      icon: GraduationCap,
      color: "amber",
      url: "/about/statutory-bodies/academic-council-meetings",
    },
    {
      id: "board-of-studies",
      title: "Board of Studies Meetings",
      description: "Department-wise Board of Studies minutes covering curriculum, syllabi, and academic recommendations.",
      icon: BookOpen,
      color: "emerald",
      url: "/about/statutory-bodies/board-of-studies-meeting",
    },
    {
      id: "finance-committee",
      title: "Finance Committee Meetings",
      description: "Minutes of Finance Committee meetings covering budget approvals and financial governance.",
      icon: Calculator,
      color: "purple",
      url: "/about/statutory-bodies/finance-committee-meetings",
    },
  ];

  const getIconBadge = (color: string) => {
    switch (color) {
      case "sky":
        return "bg-sky-50 text-sky-600 border-sky-200";
      case "amber":
        return "bg-amber-50 text-amber-600 border-amber-200";
      case "emerald":
        return "bg-emerald-50 text-emerald-600 border-emerald-200";
      case "purple":
        return "bg-purple-50 text-purple-600 border-purple-200";
      default:
        return "bg-slate-100 text-slate-700 border-slate-200";
    }
  };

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
              GOVERNANCE
            </span>
            <h1 className="text-4xl md:text-6xl font-extrabold font-heading text-white uppercase tracking-tight">
              Statutory <span className="text-sky-400">Bodies</span>
            </h1>
            <p className="text-slate-300 text-sm md:text-base max-w-2xl mx-auto font-light leading-relaxed">
              Official governance records — Governing Body, Academic Council, Board of Studies, and Finance Committee meetings.
            </p>
          </div>
        </div>

        {/* NAVIGATION CARDS GRID (2x2 Desktop) */}
        <section className="py-16 max-w-6xl mx-auto px-4 md:px-6">
          <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
            {cards.map((card, idx) => {
              const IconComp = card.icon;
              return (
                <motion.div
                  key={card.id}
                  initial={{ opacity: 0, y: 15 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true }}
                  transition={{ duration: 0.3, delay: idx * 0.1 }}
                >
                  <Link
                    href={card.url}
                    className="p-8 rounded-3xl bg-white border border-slate-200 shadow-sm hover:shadow-md hover:border-sky-300 hover:scale-[1.01] transition-all duration-300 flex flex-col justify-between h-full group"
                  >
                    <div className="space-y-4">
                      <div
                        className={`w-14 h-14 rounded-2xl border flex items-center justify-center shadow-2xs ${getIconBadge(
                          card.color
                        )}`}
                      >
                        <IconComp className="w-7 h-7" />
                      </div>

                      <h2 className="text-2xl font-bold font-heading text-slate-900 group-hover:text-sky-600 transition-colors">
                        {card.title}
                      </h2>

                      <p className="text-slate-600 text-sm leading-relaxed font-light">
                        {card.description}
                      </p>
                    </div>

                    <div className="pt-6 border-t border-slate-100 flex items-center gap-2 text-xs font-mono font-bold text-sky-600 group-hover:text-sky-700">
                      <span>View Records</span>
                      <ArrowRight className="w-4 h-4 group-hover:translate-x-1 transition-transform" />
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
