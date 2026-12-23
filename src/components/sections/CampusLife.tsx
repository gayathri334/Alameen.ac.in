"use client";

import { motion } from "framer-motion";
import { BookOpen, Wifi, Dumbbell, Bus, Home, Coffee, Shield, Sparkles } from "lucide-react";

export default function CampusLife() {
  const facilities = [
    {
      icon: BookOpen,
      title: "Digital Library & E-Journals",
      desc: "Over 35,000+ volumes, IEEE e-journals, NPTEL video lectures, and quiet study zones.",
      color: "text-sky-600",
      bgColor: "bg-sky-50",
      borderColor: "border-sky-200",
    },
    {
      icon: Wifi,
      title: "1 Gbps Wi-Fi Campus",
      desc: "High-speed campus-wide fiber internet for student research, projects, and coding.",
      color: "text-blue-600",
      bgColor: "bg-blue-50",
      borderColor: "border-blue-200",
    },
    {
      icon: Home,
      title: "Modern Boys & Girls Hostels",
      desc: "Hygienic dining, 24/7 security, resident wardens, and comfortable living amenities.",
      color: "text-amber-600",
      bgColor: "bg-amber-50",
      borderColor: "border-amber-200",
    },
    {
      icon: Bus,
      title: "Fleet Transport Network",
      desc: "50+ college buses covering Erode, Tirupur, Karur, Namakkal, and Salem regions.",
      color: "text-emerald-600",
      bgColor: "bg-emerald-50",
      borderColor: "border-emerald-200",
    },
    {
      icon: Dumbbell,
      title: "Sports & Fitness Complex",
      desc: "Cricket stadium, basketball courts, volleyball, indoor games, and modern gymnasium.",
      color: "text-purple-600",
      bgColor: "bg-purple-50",
      borderColor: "border-purple-200",
    },
    {
      icon: Coffee,
      title: "Hygienic Multi-Cuisine Food Court",
      desc: "FSSAI certified cafeteria serving nutritious meals, fresh juices, and snacks daily.",
      color: "text-rose-600",
      bgColor: "bg-rose-50",
      borderColor: "border-rose-200",
    },
  ];

  return (
    <section className="py-24 bg-slate-50 border-t border-slate-200 relative transition-colors duration-200">
      <div className="max-w-7xl mx-auto px-4 md:px-6">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.3 }}
          transition={{ duration: 0.5, ease: "easeOut" }}
          className="text-center max-w-3xl mx-auto mb-16"
        >
          <span className="text-xs uppercase tracking-widest text-sky-600 font-bold flex items-center justify-center gap-1.5">
            <Sparkles className="w-4 h-4 text-amber-500" /> Student Ecosystem
          </span>
          <h2 className="text-3xl md:text-5xl font-extrabold font-heading text-slate-900 uppercase tracking-tight mt-2">
            Campus <span className="text-gradient-brand">Infrastructure</span>
          </h2>
          <p className="text-slate-600 text-sm md:text-base mt-4">
            State-of-the-art academic, sports, residential, and computational facilities fostering holistic growth.
          </p>
        </motion.div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
          {facilities.map((fac, idx) => {
            const Icon = fac.icon;
            return (
              <motion.div
                key={idx}
                initial={{ opacity: 0, y: 25 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, amount: 0.15 }}
                transition={{ duration: 0.5, delay: idx * 0.08, ease: "easeOut" }}
                className="p-8 rounded-3xl bg-white border border-slate-200 shadow-sm flex flex-col justify-between group transition-all duration-200 hover:shadow-md hover:-translate-y-1.5"
              >
                <div>
                  <div className="flex items-center justify-between mb-6">
                    <motion.div
                      initial={{ scale: 0.85 }}
                      whileInView={{ scale: [0.85, 1.08, 1] }}
                      viewport={{ once: true }}
                      transition={{ duration: 0.4, delay: idx * 0.08 + 0.15, ease: "easeOut" }}
                      className={`w-14 h-14 rounded-2xl ${fac.bgColor} ${fac.borderColor} border flex items-center justify-center group-hover:scale-105 transition-transform duration-200`}
                    >
                      <Icon className={`w-7 h-7 ${fac.color}`} />
                    </motion.div>
                    <Shield className="w-5 h-5 text-slate-300" />
                  </div>

                  <h3 className="text-lg font-bold font-heading text-slate-900 group-hover:text-sky-600 transition-colors duration-200">
                    {fac.title}
                  </h3>

                  <p className="text-xs text-slate-600 mt-3 font-light leading-relaxed">
                    {fac.desc}
                  </p>
                </div>
              </motion.div>
            );
          })}
        </div>
      </div>
    </section>
  );
}
