"use client";

import { motion } from "framer-motion";
import { Award, Users, Building2, ShieldCheck, Zap } from "lucide-react";
import { COLLEGE_INFO } from "@/data/collegeData";

export default function StatsSection() {
  const stats = [
    {
      icon: Award,
      value: "2009",
      label: "Year Established",
      desc: "15+ Years of Academic Leadership in Erode District",
      color: "text-sky-600",
    },
    {
      icon: Users,
      value: "3,500+",
      label: "Engineering Graduates",
      desc: "Serving in Wipro, Capgemini, Infosys & Global Firms",
      color: "text-amber-600",
    },
    {
      icon: Building2,
      value: "11+",
      label: "Specialized Departments",
      desc: "AI&DS, CSE, IT, ECE, EEE, Mech, Civil, MBA, ISE",
      color: "text-emerald-600",
    },
    {
      icon: Zap,
      value: COLLEGE_INFO.counselingCode,
      label: "TNEA Counseling Code",
      desc: "Anna University Autonomous Direct & Quota Admissions",
      color: "text-purple-600",
    },
  ];

  return (
    <section className="py-20 bg-slate-50 border-t border-b border-slate-200 relative transition-colors duration-200">
      <div className="max-w-7xl mx-auto px-4 md:px-6">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.3 }}
          transition={{ duration: 0.5, ease: "easeOut" }}
          className="text-center max-w-3xl mx-auto mb-16"
        >
          <span className="text-xs uppercase tracking-widest text-sky-600 font-bold">Institutional Excellence</span>
          <h2 className="text-3xl md:text-5xl font-extrabold font-heading text-slate-900 uppercase tracking-tight mt-2">
            Why Choose <span className="text-gradient-brand">Al-Ameen</span>
          </h2>
          <p className="text-slate-600 text-sm md:text-base mt-4">
            Autonomous curriculum designed directly with industry leaders to ensure every graduate is future-ready.
          </p>
        </motion.div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
          {stats.map((stat, idx) => {
            const Icon = stat.icon;
            return (
              <motion.div
                key={idx}
                initial={{ opacity: 0, y: 25 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, amount: 0.2 }}
                transition={{ duration: 0.5, delay: idx * 0.09, ease: "easeOut" }}
                className="p-6 rounded-2xl bg-white border border-slate-200 shadow-sm flex flex-col justify-between group transition-all duration-200 hover:shadow-md hover:-translate-y-1.5"
              >
                <div className="flex items-center justify-between mb-6">
                  <motion.div
                    initial={{ scale: 0.85 }}
                    whileInView={{ scale: [0.85, 1.08, 1] }}
                    viewport={{ once: true }}
                    transition={{ duration: 0.4, delay: idx * 0.09 + 0.15, ease: "easeOut" }}
                    className="w-12 h-12 rounded-xl bg-slate-50 border border-slate-200 flex items-center justify-center group-hover:scale-105 transition-transform duration-200"
                  >
                    <Icon className={`w-6 h-6 ${stat.color}`} />
                  </motion.div>
                  <ShieldCheck className="w-5 h-5 text-slate-400" />
                </div>

                <div>
                  <span className={`text-4xl font-extrabold font-heading ${stat.color} block mb-1`}>
                    {stat.value}
                  </span>
                  <h3 className="text-base font-bold text-slate-900 font-heading">{stat.label}</h3>
                  <p className="text-xs text-slate-600 mt-2 font-light leading-relaxed">{stat.desc}</p>
                </div>
              </motion.div>
            );
          })}
        </div>
      </div>
    </section>
  );
}
