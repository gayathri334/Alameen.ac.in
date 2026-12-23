"use client";

import Image from "next/image";
import SmoothScroll from "@/components/layout/SmoothScroll";
import Navbar from "@/components/layout/Navbar";
import Footer from "@/components/layout/Footer";
import AiAdmissionAssistant from "@/components/ai/AiAdmissionAssistant";
import { ShieldCheck, Users, MapPin, Mail, Phone, Award, Star } from "lucide-react";
import { motion } from "framer-motion";

export default function BoardOfTrusteesPage() {
  const executiveMembers = [
    { name: "Alhaj H.A. Md. Hasan Ali, B.Com", designation: "President", isSenior: true },
    { name: "Alhaj A.K. Jaffarullah", designation: "Secretary & Correspondent", isSenior: true },
    { name: "Alhaj Dr. S.A. Mohamed Abdul Nassir, M.B.B.S., M.D. (Pediatrics)", designation: "Treasurer", isSenior: false },
    { name: "Alhaj A. Iskandar, B.Tech", designation: "Vice-President", isSenior: false },
    { name: "Alhaj S.A. Mohamed Ali", designation: "Vice-President", isSenior: false },
    { name: "Alhaj A.S. Mohamed Haris, MBA", designation: "Vice-President", isSenior: false },
    { name: "Alhaj K.S. Sheik Meeran", designation: "Vice-President", isSenior: false },
    { name: "Alhaj Abdul Qadir A. Rahman Buhari", designation: "Honorary Vice-President", isSenior: false },
    { name: "Alhaj S. Sadiq Ali, B.Com", designation: "Joint Secretary", isSenior: false },
    { name: "Alhaj Dr. A. Atheeb, M.D., D.M. (Cardio)", designation: "Joint Secretary", isSenior: false },
    { name: "Janab J. Mohamed Wasim, M.C.A", designation: "Joint Treasurer", isSenior: false },
  ];

  const lifeMembers = [
    { name: "Alhaj A.S. Hameed", designation: "Executive Member Nominee" },
    { name: "Alhaj G. Muhammad Thaj Muhyideen, B.Tech", designation: "Executive Member Nominee" },
    { name: "Alhaj K.M. Mohamed Shameem, B.E., M.S", designation: "Executive Member Nominee" },
    { name: "Alhaj S.H. Mohamed Usman Ali", designation: "Life Member" },
    { name: "Alhaj Dr. K.M. Abul Hasan, M.B.B.S., M.S., M.Ch.", designation: "Life Member" },
    { name: "Janab Dawood Mohamed (alias) Saleem", designation: "Life Member" },
    { name: "Janab E.A.P. Akbar", designation: "Life Member" },
    { name: "Janab K. Mohamed Hyder", designation: "Life Member" },
    { name: "Alhaj A. Shahul Hameed", designation: "Life Member" },
    { name: "Prof. Dr. M.S. Zunaith Ahamed, MBA, Ph.D.", designation: "Life Member" },
    { name: "Haji H.A. Mohamed Hafeel, MBA", designation: "Life Member" },
    { name: "Haji M. Mohammed Yasir, M.S", designation: "Life Member" },
    { name: "Alhaj S. Ahmed Khalid, MBA", designation: "Life Member" },
    { name: "Janab Dr. M. Mohammed Ismail Matheen, M.D., D.M. (Neuro)", designation: "Life Member" },
    { name: "Moulana H. Abdul Wahid Dawoodi", designation: "Life Member" },
    { name: "Alhaj S. Siraj Ali", designation: "Life Member" },
    { name: "Alhaj A.S.M. Muhammad Hammad, B.Tech", designation: "Life Member" },
  ];

  const getInitials = (name: string) => {
    const clean = name.replace(/(Alhaj|Janab|Haji|Prof\.|Dr\.|Moulana)/g, "").trim();
    const parts = clean.split(" ").filter(Boolean);
    if (parts.length >= 2) {
      return (parts[0][0] + parts[parts.length - 1][0]).toUpperCase();
    }
    return clean.slice(0, 2).toUpperCase();
  };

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
              GOVERNANCE
            </span>
            <h1 className="text-4xl md:text-6xl font-extrabold font-heading text-white uppercase tracking-tight">
              Board of <span className="text-sky-400">Trustees</span>
            </h1>
            <p className="text-slate-300 text-sm md:text-base max-w-2xl mx-auto font-light leading-relaxed">
              Al-Ameen Educational and Charitable Trust — the guiding body behind our institution's mission and growth.
            </p>
          </div>
        </div>

        {/* MAIN CONTENT AREA */}
        <section className="py-16 max-w-7xl mx-auto px-4 md:px-6 space-y-16">
          {/* SECTION 2: TRUST OVERVIEW */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.4 }}
            className="max-w-4xl mx-auto p-8 md:p-12 rounded-3xl bg-white border border-slate-200 shadow-sm space-y-4 text-center"
          >
            <span className="text-xs font-mono font-bold uppercase tracking-wider text-sky-600">
              TRUST FOUNDATION
            </span>
            <h2 className="text-2xl md:text-3xl font-extrabold font-heading text-slate-900">
              Al-Ameen Educational and Charitable Trust
            </h2>
            <p className="text-slate-700 text-sm md:text-base leading-relaxed font-light">
              Al-Ameen Educational and Charitable Trust, Erode, is committed to providing quality education and fostering social responsibility among the youth. Established with a vision to empower students through knowledge, discipline, and ethical values, the Trust manages a range of educational institutions that contribute to academic excellence and community development. Guided by a strong commitment to service and progress, the Trust continues to create opportunities for students, especially from rural backgrounds, to achieve success in their chosen fields.
            </p>
          </motion.div>

          {/* SECTION 3: EXECUTIVE MEMBERS */}
          <div className="space-y-8">
            <div className="text-center space-y-1">
              <span className="text-xs font-mono font-bold uppercase tracking-widest text-sky-600">
                TRUST LEADERSHIP
              </span>
              <h2 className="text-3xl font-extrabold font-heading text-slate-900">
                Executive Members
              </h2>
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
              {executiveMembers.map((member, idx) => (
                <motion.div
                  key={idx}
                  initial={{ opacity: 0, y: 15 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true }}
                  transition={{ duration: 0.3, delay: idx * 0.05 }}
                  className={`p-6 rounded-2xl bg-white border shadow-sm hover:shadow-md hover:scale-[1.02] transition-all duration-300 relative space-y-4 ${
                    member.isSenior
                      ? "border-amber-300 border-t-4 border-t-amber-500 bg-gradient-to-b from-amber-50/40 to-white"
                      : "border-slate-200"
                  }`}
                >
                  {member.isSenior && (
                    <span className="absolute top-3 right-3 text-[10px] font-mono font-bold bg-amber-500/10 text-amber-700 border border-amber-300 px-2 py-0.5 rounded-full flex items-center gap-1">
                      <Star className="w-3 h-3 fill-amber-400 text-amber-500" /> Leadership
                    </span>
                  )}

                  <div className="flex items-center gap-3.5">
                    <div
                      className={`w-12 h-12 rounded-xl flex items-center justify-center font-mono font-bold text-sm shrink-0 shadow-2xs border ${
                        member.isSenior
                          ? "bg-slate-900 text-amber-400 border-slate-800"
                          : "bg-sky-50 text-sky-600 border-sky-200"
                      }`}
                    >
                      {getInitials(member.name)}
                    </div>
                    <div>
                      <h3 className="font-bold font-heading text-slate-900 text-sm leading-snug">
                        {member.name}
                      </h3>
                      <p
                        className={`text-xs font-mono font-bold uppercase tracking-wider mt-0.5 ${
                          member.isSenior ? "text-amber-600" : "text-sky-600"
                        }`}
                      >
                        {member.designation}
                      </p>
                    </div>
                  </div>
                </motion.div>
              ))}
            </div>
          </div>

          {/* SECTION 4: LIFE MEMBERS */}
          <div className="space-y-8">
            <div className="text-center space-y-1">
              <span className="text-xs font-mono font-bold uppercase tracking-widest text-slate-400">
                DISTINGUISHED TRUSTEES
              </span>
              <h2 className="text-3xl font-extrabold font-heading text-slate-900">
                Life Members
              </h2>
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-5">
              {lifeMembers.map((member, idx) => (
                <motion.div
                  key={idx}
                  initial={{ opacity: 0, y: 15 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true }}
                  transition={{ duration: 0.25, delay: idx * 0.03 }}
                  className="p-5 rounded-2xl bg-white border border-slate-200 shadow-sm hover:shadow-md hover:scale-[1.01] transition-all duration-300 flex items-center gap-3.5"
                >
                  <div className="w-10 h-10 rounded-xl bg-slate-100 text-slate-700 border border-slate-200 flex items-center justify-center font-mono font-bold text-xs shrink-0">
                    {getInitials(member.name)}
                  </div>
                  <div>
                    <h3 className="font-bold font-heading text-slate-900 text-xs md:text-sm leading-snug">
                      {member.name}
                    </h3>
                    <p
                      className={`text-[11px] font-mono font-bold uppercase tracking-wider mt-0.5 ${
                        member.designation.includes("Nominee")
                          ? "text-emerald-600"
                          : "text-slate-500"
                      }`}
                    >
                      {member.designation}
                    </p>
                  </div>
                </motion.div>
              ))}
            </div>
          </div>

          {/* SECTION 5: ADMINISTRATIVE OFFICE / CONTACT CARD */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.4 }}
            className="p-8 md:p-10 rounded-3xl bg-slate-900 text-white border border-slate-800 shadow-xl space-y-6"
          >
            <div className="border-b border-slate-800 pb-4">
              <span className="text-xs font-mono font-bold uppercase tracking-widest text-sky-400">
                HEADQUARTERS
              </span>
              <h2 className="text-2xl font-extrabold font-heading text-white mt-1">
                Administrative Office
              </h2>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
              {/* Address */}
              <div className="flex items-start gap-3.5">
                <div className="p-2.5 rounded-xl bg-sky-500/10 border border-sky-500/30 text-sky-400 shrink-0">
                  <MapPin className="w-5 h-5" />
                </div>
                <div className="space-y-1">
                  <span className="text-xs font-mono font-bold uppercase text-slate-400 block">
                    Campus Address
                  </span>
                  <p className="text-xs md:text-sm text-slate-200 leading-relaxed font-light">
                    Al-Ameen Engineering College Campus, Karundevanpalayam, Nanjai Uthukkuli Post, Erode – 638104, Tamil Nadu
                  </p>
                </div>
              </div>

              {/* Email */}
              <div className="flex items-start gap-3.5">
                <div className="p-2.5 rounded-xl bg-amber-500/10 border border-amber-500/30 text-amber-400 shrink-0">
                  <Mail className="w-5 h-5" />
                </div>
                <div className="space-y-1">
                  <span className="text-xs font-mono font-bold uppercase text-slate-400 block">
                    Email Contact
                  </span>
                  <a
                    href="mailto:alameenpoly_erd@yahoo.com"
                    className="text-xs md:text-sm text-amber-300 hover:text-amber-200 font-mono font-medium transition-colors block break-all"
                  >
                    alameenpoly_erd@yahoo.com
                  </a>
                </div>
              </div>

              {/* Phone */}
              <div className="flex items-start gap-3.5">
                <div className="p-2.5 rounded-xl bg-emerald-500/10 border border-emerald-500/30 text-emerald-400 shrink-0">
                  <Phone className="w-5 h-5" />
                </div>
                <div className="space-y-1">
                  <span className="text-xs font-mono font-bold uppercase text-slate-400 block">
                    Telephone / Mobile
                  </span>
                  <div className="text-xs md:text-sm text-emerald-300 font-mono font-medium space-y-1">
                    <a href="tel:04242500254" className="hover:text-emerald-200 block">
                      0424 – 2500254
                    </a>
                    <a href="tel:+919677761786" className="hover:text-emerald-200 block">
                      +91 96777 61786
                    </a>
                  </div>
                </div>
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
