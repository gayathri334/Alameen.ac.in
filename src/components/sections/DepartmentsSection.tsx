"use client";

import { useState } from "react";
import { motion } from "framer-motion";
import Link from "next/link";
import {
  BrainCircuit,
  Code,
  Globe,
  Cpu,
  Zap,
  Wrench,
  Building2,
  Briefcase,
  ShieldCheck,
  ArrowRight,
  Users,
  FlaskConical,
} from "lucide-react";
import { DEPARTMENTS } from "@/data/collegeData";

const iconMap: Record<string, any> = {
  BrainCircuit,
  Code,
  Globe,
  Cpu,
  Zap,
  Wrench,
  Building2,
  Briefcase,
  ShieldCheck,
};

export default function DepartmentsSection() {
  const [activeCategory, setActiveCategory] = useState<"ALL" | "UG" | "PG">("ALL");

  const filtered = DEPARTMENTS.filter((d) => {
    if (activeCategory === "UG") return !d.name.startsWith("M.E.") && !d.name.includes("Master");
    if (activeCategory === "PG") return d.name.startsWith("M.E.") || d.name.includes("Master");
    return true;
  });

  return (
    <section className="py-24 bg-white relative overflow-hidden transition-colors duration-200">
      <div className="max-w-7xl mx-auto px-4 md:px-6">
        {/* Header */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.3 }}
          transition={{ duration: 0.5, ease: "easeOut" }}
          className="flex flex-col md:flex-row md:items-end justify-between mb-16 gap-6"
        >
          <div>
            <span className="text-xs uppercase tracking-widest text-sky-600 font-bold">Academic Spectrum</span>
            <h2 className="text-3xl md:text-5xl font-extrabold font-heading text-slate-900 uppercase tracking-tight mt-2">
              Our <span className="text-gradient-brand">Departments</span>
            </h2>
            <p className="text-slate-600 text-sm mt-3 max-w-xl">
              Cutting-edge autonomous curricula offering UG & PG degrees accredited by AICTE and affiliated to Anna University.
            </p>
          </div>

          {/* Filter Tabs */}
          <div className="flex items-center gap-2 bg-slate-100 p-1.5 rounded-2xl border border-slate-200 self-start md:self-auto">
            {(["ALL", "UG", "PG"] as const).map((tab) => (
              <button
                key={tab}
                onClick={() => setActiveCategory(tab)}
                className={`px-4 py-2 rounded-xl text-xs font-semibold uppercase tracking-wider transition-all duration-200 ${
                  activeCategory === tab
                    ? "bg-sky-600 text-white shadow-lg shadow-sky-600/30"
                    : "text-slate-600 hover:text-slate-900"
                }`}
              >
                {tab === "ALL" ? "All Programs" : tab === "UG" ? "Undergraduate" : "Postgraduate"}
              </button>
            ))}
          </div>
        </motion.div>

        {/* Department Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
          {filtered.map((dept, idx) => {
            const Icon = iconMap[dept.icon] || Code;
            return (
              <motion.div
                key={dept.id}
                initial={{ opacity: 0, y: 25 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, amount: 0.15 }}
                transition={{ duration: 0.5, delay: idx * 0.08, ease: "easeOut" }}
                className="p-7 rounded-3xl bg-slate-50 border border-slate-200 shadow-sm flex flex-col justify-between group relative overflow-hidden transition-all duration-200 hover:bg-white hover:shadow-md hover:-translate-y-1.5"
              >
                {/* Accent Top Border */}
                <div className="absolute top-0 left-0 right-0 h-1 bg-gradient-to-r from-sky-500 via-blue-500 to-amber-500 opacity-0 group-hover:opacity-100 transition-opacity duration-200" />

                <div>
                  <div className="flex items-center justify-between mb-6">
                    <motion.div
                      initial={{ scale: 0.85 }}
                      whileInView={{ scale: [0.85, 1.08, 1] }}
                      viewport={{ once: true }}
                      transition={{ duration: 0.4, delay: idx * 0.08 + 0.15, ease: "easeOut" }}
                      className="w-14 h-14 rounded-2xl bg-sky-50 border border-sky-200 flex items-center justify-center group-hover:scale-105 transition-transform duration-200"
                    >
                      <Icon className="w-7 h-7 text-sky-600" />
                    </motion.div>
                    <span className="text-xs bg-white text-sky-700 font-mono font-bold px-3 py-1 rounded-full border border-slate-200">
                      {dept.code}
                    </span>
                  </div>

                  <h3 className="text-xl font-bold font-heading text-slate-900 group-hover:text-sky-600 transition-colors duration-200">
                    {dept.name}
                  </h3>

                  <p className="text-xs text-slate-600 mt-3 font-light leading-relaxed line-clamp-3">
                    {dept.description}
                  </p>

                  <div className="mt-6 pt-6 border-t border-slate-200 space-y-2.5 text-xs text-slate-700">
                    <div className="flex items-center justify-between">
                      <span className="text-slate-500 flex items-center gap-1.5">
                        <Users className="w-3.5 h-3.5 text-sky-600" /> Intake Capacity:
                      </span>
                      <span className="font-semibold text-slate-900">{dept.intake} Seats / Year</span>
                    </div>

                    <div className="flex items-center justify-between">
                      <span className="text-slate-500 flex items-center gap-1.5">
                        <FlaskConical className="w-3.5 h-3.5 text-amber-600" /> Labs:
                      </span>
                      <span className="font-medium text-slate-700">{dept.labs.length} Research Suites</span>
                    </div>
                  </div>
                </div>

                <div className="mt-8 pt-4">
                  <Link
                    href={`/departments/${dept.slug}`}
                    className="inline-flex items-center gap-2 text-xs font-semibold text-sky-600 group-hover:text-sky-700 hover:gap-3 transition-all duration-200"
                  >
                    <span>Explore Department Details</span>
                    <ArrowRight className="w-4 h-4" />
                  </Link>
                </div>
              </motion.div>
            );
          })}
        </div>
      </div>
    </section>
  );
}
