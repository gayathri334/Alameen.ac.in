"use client";

import Image from "next/image";
import SmoothScroll from "@/components/layout/SmoothScroll";
import Navbar from "@/components/layout/Navbar";
import Footer from "@/components/layout/Footer";
import AiAdmissionAssistant from "@/components/ai/AiAdmissionAssistant";
import { Quote, Award, HeartHandshake, GraduationCap } from "lucide-react";
import { motion } from "framer-motion";

export default function CorrespondentMessagePage() {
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
              LEADERSHIP DESK
            </span>
            <h1 className="text-4xl md:text-6xl font-extrabold font-heading text-white uppercase tracking-tight">
              Correspondent's <span className="text-sky-400">Message</span>
            </h1>
            <p className="text-slate-300 text-sm md:text-base max-w-2xl mx-auto font-light leading-relaxed">
              Fostering higher education, empowering rural communities, and building a foundation for lifelong student success.
            </p>
          </div>
        </div>

        {/* MAIN CONTAINER */}
        <section className="py-16 max-w-4xl mx-auto px-4 md:px-6 space-y-12">
          {/* SECTION 2: PROFILE CARD (PHOTO + NAME + DESIGNATION) */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.4 }}
            className="p-8 md:p-10 rounded-3xl bg-white border border-slate-200 shadow-sm text-center space-y-4"
          >
            <div className="relative w-36 h-36 mx-auto rounded-full overflow-hidden shadow-xl border-4 border-slate-900 ring-4 ring-sky-400/30">
              <Image
                src="/images/correspondent_jaffarullah.jpg"
                alt="Alhaj A. K. Jaffarullah, B.Com - Secretary & Correspondent"
                fill
                sizes="144px"
                className="object-cover object-center"
                priority
              />
            </div>

            <div className="space-y-1 pt-2">
              <h2 className="text-2xl font-extrabold font-heading text-slate-900">
                Alhaj A. K. Jaffarullah, B.Com
              </h2>
              <p className="text-xs font-mono font-bold uppercase tracking-wider text-sky-600">
                Secretary &amp; Correspondent, Al-Ameen Educational &amp; Charitable Trust, Erode
              </p>
            </div>
          </motion.div>

          {/* SECTION 5: HIGHLIGHT STAT STRIP */}
          <motion.div
            initial={{ opacity: 0, scale: 0.98 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ duration: 0.4, delay: 0.15 }}
            className="p-6 rounded-2xl bg-gradient-to-r from-slate-950 via-slate-900 to-sky-950 text-white border border-slate-800 shadow-lg flex items-center justify-center gap-4 text-center"
          >
            <GraduationCap className="w-8 h-8 text-sky-400 shrink-0 hidden sm:block" />
            <div>
              <div className="text-xl md:text-2xl font-extrabold font-heading text-white">
                10,000+ Graduates
              </div>
              <div className="text-xs font-mono text-slate-300">
                Leading fulfilling lives nationally and internationally
              </div>
            </div>
          </motion.div>

          {/* SECTION 3: MESSAGE BODY */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.4, delay: 0.2 }}
            className="p-8 md:p-12 rounded-3xl bg-white border border-slate-200 shadow-sm relative space-y-6 text-slate-700 text-base md:text-lg leading-relaxed font-light"
          >
            <Quote className="w-12 h-12 text-sky-200 absolute top-6 left-6 -z-0 opacity-80" />

            <div className="relative z-10 space-y-6">
              <p className="first-letter:text-3xl first-letter:font-extrabold first-letter:font-heading first-letter:text-sky-600 font-medium text-slate-900">
                "Al-Ameen stands for 'trustworthy'. I believe that an organization's success is determined by the beneficial effects it has on society and the emotional fulfilment it offers to its stakeholders."
              </p>

              <p>
                Al-Ameen Educational and Charitable Trust (since 1984), a 100% charitable organization, has contributed substantially to the welfare of young and aspiring individuals by providing quality education and technical training to students from underprivileged backgrounds, empowering them to pursue their academic and professional aspirations.
              </p>

              <p>
                By the grace of the Almighty, over 10,000 graduates are currently leading fulfilling lives, both nationally and internationally. Alhamdulillah!
              </p>

              <p>
                Since education is a basic human need, it should be affordable and accessible to all. Our goal is to ensure that the cost of education never stands in the way of a student's academic aspirations.
              </p>

              <p className="font-semibold text-slate-900">
                Join us, and set the foundation for a successful and fulfilling career in your chosen field.
              </p>
            </div>

            {/* SECTION 4: SIGNATURE BLOCK */}
            <div className="pt-8 border-t border-slate-100 flex flex-col items-end text-right space-y-1">
              <div className="font-heading font-extrabold text-slate-900 text-lg">
                Alhaj A. K. Jaffarullah, B.Com
              </div>
              <div className="text-xs font-mono font-medium text-slate-500">
                Secretary and Correspondent,
              </div>
              <div className="text-xs font-mono text-slate-500">
                Al-Ameen Educational &amp; Charitable Trust, Erode
              </div>
            </div>
          </motion.div>
        </section>

        <Footer />
        <AiAdmissionAssistant />
      </div>
    </SmoothScroll>
  );
}
