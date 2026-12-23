"use client";

import { motion } from "framer-motion";
import { Quote, Star, UserCheck } from "lucide-react";
import { TESTIMONIALS } from "@/data/collegeData";

export default function TestimonialsSection() {
  return (
    <section className="py-24 bg-white border-t border-slate-200 relative transition-colors duration-200">
      <div className="max-w-7xl mx-auto px-4 md:px-6">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.3 }}
          transition={{ duration: 0.5, ease: "easeOut" }}
          className="text-center max-w-3xl mx-auto mb-16"
        >
          <span className="text-xs uppercase tracking-widest text-sky-600 font-bold flex items-center justify-center gap-1.5">
            <UserCheck className="w-4 h-4 text-sky-600" /> Alumni Voice
          </span>
          <h2 className="text-3xl md:text-5xl font-extrabold font-heading text-slate-900 uppercase tracking-tight mt-2">
            Student <span className="text-gradient-brand">Success Stories</span>
          </h2>
          <p className="text-slate-600 text-sm md:text-base mt-4">
            Hear directly from Al-Ameen engineering graduates working in leading MNCs and core industries.
          </p>
        </motion.div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
          {TESTIMONIALS.map((t, idx) => (
            <motion.div
              key={idx}
              initial={{ opacity: 0, y: 25 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, amount: 0.2 }}
              transition={{ duration: 0.5, delay: idx * 0.09, ease: "easeOut" }}
              className="p-8 rounded-3xl bg-slate-50 border border-slate-200 shadow-sm flex flex-col justify-between group transition-all duration-200 hover:bg-white hover:shadow-md hover:-translate-y-1.5"
            >
              <div>
                <div className="flex items-center justify-between mb-6">
                  <Quote className="w-8 h-8 text-sky-500/40 group-hover:text-sky-600 transition-colors" />
                  <div className="flex items-center gap-1 text-amber-400">
                    {[...Array(5)].map((_, i) => (
                      <Star key={i} className="w-3.5 h-3.5 fill-current" />
                    ))}
                  </div>
                </div>

                <p className="text-xs text-slate-700 italic leading-relaxed font-light">
                  "{t.quote}"
                </p>
              </div>

              <div className="mt-8 pt-6 border-t border-slate-200 flex items-center gap-3.5">
                <motion.div
                  initial={{ scale: 0.9 }}
                  whileInView={{ scale: [0.9, 1.05, 1] }}
                  viewport={{ once: true }}
                  transition={{ duration: 0.4, delay: idx * 0.09 + 0.15, ease: "easeOut" }}
                  className="w-11 h-11 rounded-full bg-gradient-to-tr from-sky-600 to-blue-700 flex items-center justify-center text-white font-bold text-base font-heading shrink-0 shadow-sm"
                >
                  {t.author.charAt(0)}
                </motion.div>
                <div>
                  <h3 className="font-bold font-heading text-slate-900 text-sm">{t.author}</h3>
                  <p className="text-[11px] text-sky-600 font-semibold">{t.role}</p>
                  <span className="text-[10px] text-slate-500 font-mono block mt-0.5">{t.batch}</span>
                </div>
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
