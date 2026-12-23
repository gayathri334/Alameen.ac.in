"use client";

import Image from "next/image";
import SmoothScroll from "@/components/layout/SmoothScroll";
import Navbar from "@/components/layout/Navbar";
import Footer from "@/components/layout/Footer";
import AiAdmissionAssistant from "@/components/ai/AiAdmissionAssistant";
import { Eye, Target } from "lucide-react";
import { motion } from "framer-motion";

export default function AboutVisionMissionPage() {
  const recognitionLogos = [
    {
      id: "aec",
      name: "Al-Ameen Engineering College",
      image: "/images/logo-seal.png",
      url: "https://alameen.ac.in",
      alt: "Al-Ameen Engineering College Official Crest Seal Logo",
    },
    {
      id: "naac",
      name: "NAAC Accreditation",
      image: "/images/accreditations/naac.jpg",
      url: "https://www.naac.gov.in",
      alt: "National Assessment and Accreditation Council (NAAC) Logo",
    },
    {
      id: "ugc",
      name: "UGC Recognition",
      image: "/images/accreditations/ugc.jpg",
      url: "https://www.ugc.gov.in",
      alt: "University Grants Commission (UGC) Ashoka Chakra Emblem Logo",
    },
    {
      id: "anna",
      name: "Anna University Affiliation",
      image: "/images/accreditations/anna_university.jpg",
      url: "https://www.annauniv.edu",
      alt: "Anna University Chennai Official Logo",
    },
    {
      id: "aicte",
      name: "AICTE Approval",
      image: "/images/accreditations/aicte.jpg",
      url: "https://www.aicte-india.org",
      alt: "All India Council for Technical Education (AICTE) Logo",
    },
  ];

  return (
    <SmoothScroll>
      <div className="min-h-screen bg-slate-50 text-slate-900 font-sans">
        <Navbar />

        {/* SECTION 1: HERO / PAGE HEADER */}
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
              INSTITUTIONAL COMMITMENT
            </span>
            <h1 className="text-4xl md:text-6xl font-extrabold font-heading text-white uppercase tracking-tight">
              VISION AND <span className="text-sky-400">MISSION</span>
            </h1>
            <p className="text-slate-300 text-sm md:text-base max-w-2xl mx-auto font-light leading-relaxed">
              Guiding our academic excellence, holistic education, and socio-economic empowerment across Engineering, Technology, and allied disciplines.
            </p>
          </div>
        </div>

        {/* MAIN CONTAINER */}
        <section className="py-16 max-w-7xl mx-auto px-4 md:px-6 space-y-16">
          {/* SECTION 2: VISION & MISSION CARDS (TWO-COLUMN, ICON-TOPPED) */}
          <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
            {/* Card 1 — Institution Vision */}
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.4 }}
              className="p-8 md:p-10 rounded-3xl bg-white border border-slate-200 shadow-sm space-y-5 flex flex-col justify-between"
            >
              <div className="space-y-4">
                <div className="w-14 h-14 rounded-2xl bg-sky-50 border border-sky-200 flex items-center justify-center shadow-xs">
                  <Eye className="w-7 h-7 text-sky-600" />
                </div>
                <h2 className="text-2xl font-bold font-heading text-slate-900">
                  Institution Vision
                </h2>
                <p className="text-slate-700 text-sm md:text-base leading-relaxed font-light">
                  To be a multi-disciplinary Institute of academic excellence in Engineering, Technology and allied fields for uplifting the under-privileged and rural; inculcating brotherhood and positivism among its students.
                </p>
              </div>
              <div className="pt-4 border-t border-slate-100 text-xs font-mono text-sky-600 font-semibold">
                • Al-Ameen Institutional Vision Statement
              </div>
            </motion.div>

            {/* Card 2 — Institution Mission */}
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.4, delay: 0.15 }}
              className="p-8 md:p-10 rounded-3xl bg-white border border-slate-200 shadow-sm space-y-5 flex flex-col justify-between"
            >
              <div className="space-y-4">
                <div className="w-14 h-14 rounded-2xl bg-amber-50 border border-amber-200 flex items-center justify-center shadow-xs">
                  <Target className="w-7 h-7 text-amber-600" />
                </div>
                <h2 className="text-2xl font-bold font-heading text-slate-900">
                  Institution Mission
                </h2>
                <p className="text-slate-700 text-sm md:text-base leading-relaxed font-light">
                  To groom confident, wholesome students with social consciousness and values, by endeavoring experiences for the ever-changing world of work.
                </p>
              </div>
              <div className="pt-4 border-t border-slate-100 text-xs font-mono text-amber-600 font-semibold">
                • Al-Ameen Institutional Mission Statement
              </div>
            </motion.div>
          </div>

          {/* SECTION 3: ACCREDITATIONS & AFFILIATIONS LOGO STRIP */}
          <div className="p-8 md:p-12 rounded-3xl bg-white border border-slate-200 shadow-sm space-y-8 text-center">
            <div>
              <span className="text-xs font-mono font-bold uppercase tracking-widest text-slate-400">
                OFFICIAL RECOGNITION BODIES
              </span>
              <h3 className="text-xl font-bold font-heading text-slate-900 mt-1">
                Accreditations &amp; Affiliations
              </h3>
            </div>

            {/* 5-Logo Strip (Uniform 96x96px Containers, Clickable Verification Pages) */}
            <div className="flex flex-wrap items-center justify-center gap-6 md:gap-8">
              {recognitionLogos.map((logo) => (
                <a
                  key={logo.id}
                  href={logo.url}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="w-24 h-24 p-3 rounded-2xl bg-white border border-slate-200 shadow-sm hover:shadow-md hover:border-sky-300 hover:scale-105 transition-all duration-300 flex items-center justify-center group"
                  title={`Verify ${logo.name}`}
                >
                  <img
                    src={logo.image}
                    alt={logo.alt}
                    className="w-full h-full object-contain filter group-hover:brightness-105 transition-all"
                  />
                </a>
              ))}
            </div>

            <p className="text-xs font-mono text-slate-500">
              * Click on any seal to open official accreditation verification pages in a new tab.
            </p>
          </div>
        </section>

        <Footer />
        <AiAdmissionAssistant />
      </div>
    </SmoothScroll>
  );
}
