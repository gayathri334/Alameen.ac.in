"use client";

import { useRef, useState, useEffect } from "react";
import { motion, useInView } from "framer-motion";
import Link from "next/link";
import { TrendingUp, DollarSign, Building, ArrowRight, UserCheck } from "lucide-react";
import { PLACEMENT_STATS, TOP_PLACED_STUDENTS, RECRUITERS } from "@/data/collegeData";

function CountUpNumber({
  target,
  decimals = 0,
  duration = 1.8,
  delay = 0,
  prefix = "",
  suffix = "",
}: {
  target: number;
  decimals?: number;
  duration?: number;
  delay?: number;
  prefix?: string;
  suffix?: string;
}) {
  const ref = useRef<HTMLSpanElement>(null);
  const isInView = useInView(ref, { once: true, amount: 0.3 });
  const [value, setValue] = useState(0);

  useEffect(() => {
    if (!isInView) return;

    let animationFrameId: number;
    let startTime: number | null = null;

    const timeoutId = setTimeout(() => {
      const step = (timestamp: number) => {
        if (!startTime) startTime = timestamp;
        const progress = Math.min((timestamp - startTime) / (duration * 1000), 1);
        const easeOut = 1 - Math.pow(1 - progress, 3);
        const currentVal = easeOut * target;

        setValue(currentVal);

        if (progress < 1) {
          animationFrameId = requestAnimationFrame(step);
        }
      };

      animationFrameId = requestAnimationFrame(step);
    }, delay);

    return () => {
      clearTimeout(timeoutId);
      if (animationFrameId) cancelAnimationFrame(animationFrameId);
    };
  }, [isInView, target, decimals, duration, delay]);

  const formattedValue = value.toFixed(decimals);

  return (
    <span ref={ref} className="inline-block">
      {prefix}
      {formattedValue}
      {suffix}
    </span>
  );
}

export default function PlacementShowcase() {
  const latestStat = PLACEMENT_STATS[0];

  return (
    <section className="py-24 bg-slate-50 border-t border-slate-200 relative transition-colors duration-200">
      <div className="max-w-7xl mx-auto px-4 md:px-6">
        {/* Header */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.3 }}
          transition={{ duration: 0.5, ease: "easeOut" }}
          className="text-center max-w-3xl mx-auto mb-16"
        >
          <span className="text-xs uppercase tracking-widest text-amber-600 font-bold">Career & Industry Hub</span>
          <h2 className="text-3xl md:text-5xl font-extrabold font-heading text-slate-900 uppercase tracking-tight mt-2">
            Placement <span className="text-gradient-gold">Excellence</span>
          </h2>
          <p className="text-slate-600 text-sm md:text-base mt-4">
            Al-Ameen maintains a stellar track record of Tier-1 placements across leading IT MNCs, Core Engineering corporations, and tech startups.
          </p>
        </motion.div>

        {/* Stats Highlight Grid */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-6 mb-16">
          <motion.div
            initial={{ opacity: 0, y: 25, scale: 0.97 }}
            whileInView={{ opacity: 1, y: 0, scale: 1 }}
            viewport={{ once: true, amount: 0.2 }}
            transition={{ duration: 0.5, delay: 0 }}
            className="p-8 rounded-3xl border border-sky-200 bg-white text-center shadow-sm hover:shadow-md hover:-translate-y-1.5 transition-all duration-200"
          >
            <motion.div
              initial={{ scale: 0.85 }}
              whileInView={{ scale: [0.85, 1.08, 1] }}
              viewport={{ once: true }}
              transition={{ duration: 0.4, delay: 0.15 }}
              className="w-14 h-14 rounded-2xl bg-sky-50 border border-sky-200 flex items-center justify-center mx-auto mb-4"
            >
              <TrendingUp className="w-7 h-7 text-sky-600" />
            </motion.div>
            <span className="text-4xl md:text-5xl font-extrabold font-heading text-slate-900">
              <CountUpNumber target={latestStat.placedCount} suffix="+" duration={1.8} delay={0} />
            </span>
            <h3 className="text-sm font-bold text-sky-700 mt-2 uppercase tracking-wider">Students Placed ({latestStat.year})</h3>
            <p className="text-xs text-slate-600 mt-2">Consistent placement record across all engineering streams.</p>
          </motion.div>

          <motion.div
            initial={{ opacity: 0, y: 25, scale: 0.97 }}
            whileInView={{ opacity: 1, y: 0, scale: 1 }}
            viewport={{ once: true, amount: 0.2 }}
            transition={{ duration: 0.5, delay: 0.12 }}
            className="p-8 rounded-3xl border border-amber-200 bg-white text-center shadow-sm hover:shadow-md hover:-translate-y-1.5 transition-all duration-200"
          >
            <motion.div
              initial={{ scale: 0.85 }}
              whileInView={{ scale: [0.85, 1.08, 1] }}
              viewport={{ once: true }}
              transition={{ duration: 0.4, delay: 0.25 }}
              className="w-14 h-14 rounded-2xl bg-amber-50 border border-amber-200 flex items-center justify-center mx-auto mb-4"
            >
              <DollarSign className="w-7 h-7 text-amber-600" />
            </motion.div>
            <span className="text-4xl md:text-5xl font-extrabold font-heading text-amber-600">
              <CountUpNumber target={parseFloat(latestStat.highestPackage)} suffix=" LPA" duration={1.8} delay={120} />
            </span>
            <h3 className="text-sm font-bold text-amber-700 mt-2 uppercase tracking-wider">Highest Package Offered</h3>
            <p className="text-xs text-slate-600 mt-2">
              Average Package:{" "}
              <CountUpNumber target={parseFloat(latestStat.avgPackage)} decimals={1} suffix=" LPA" duration={1.8} delay={120} />
            </p>
          </motion.div>

          <motion.div
            initial={{ opacity: 0, y: 25, scale: 0.97 }}
            whileInView={{ opacity: 1, y: 0, scale: 1 }}
            viewport={{ once: true, amount: 0.2 }}
            transition={{ duration: 0.5, delay: 0.24 }}
            className="p-8 rounded-3xl border border-emerald-200 bg-white text-center shadow-sm hover:shadow-md hover:-translate-y-1.5 transition-all duration-200"
          >
            <motion.div
              initial={{ scale: 0.85 }}
              whileInView={{ scale: [0.85, 1.08, 1] }}
              viewport={{ once: true }}
              transition={{ duration: 0.4, delay: 0.35 }}
              className="w-14 h-14 rounded-2xl bg-emerald-50 border border-emerald-200 flex items-center justify-center mx-auto mb-4"
            >
              <Building className="w-7 h-7 text-emerald-600" />
            </motion.div>
            <span className="text-4xl md:text-5xl font-extrabold font-heading text-emerald-600">
              <CountUpNumber target={latestStat.companiesCount} suffix="+" duration={1.8} delay={240} />
            </span>
            <h3 className="text-sm font-bold text-emerald-700 mt-2 uppercase tracking-wider">Visiting Companies</h3>
            <p className="text-xs text-slate-600 mt-2">Wipro, Capgemini, TCS, Infosys, Altiostar & more.</p>
          </motion.div>
        </div>

        {/* Top Placed Alumni Showcase */}
        <div className="mb-16">
          <div className="flex items-center justify-between mb-8">
            <h3 className="text-xl font-bold font-heading text-slate-900 flex items-center gap-2">
              <UserCheck className="w-5 h-5 text-sky-600" /> Placed Students Spotlight
            </h3>
            <Link href="/placement" className="text-xs text-sky-600 hover:text-sky-700 flex items-center gap-1 font-semibold">
              View All Alumni Placements <ArrowRight className="w-4 h-4" />
            </Link>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
            {TOP_PLACED_STUDENTS.slice(0, 4).map((student, idx) => (
              <motion.div
                key={idx}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, amount: 0.2 }}
                transition={{ duration: 0.45, delay: idx * 0.08 }}
                className="p-6 rounded-2xl bg-white border border-slate-200 shadow-sm flex flex-col justify-between hover:shadow-md hover:-translate-y-1 transition-all duration-200"
              >
                <div>
                  <motion.div
                    initial={{ scale: 0.9 }}
                    whileInView={{ scale: [0.9, 1.05, 1] }}
                    viewport={{ once: true }}
                    transition={{ duration: 0.4, delay: idx * 0.08 + 0.15 }}
                    className="w-12 h-12 rounded-xl bg-gradient-to-tr from-sky-600 to-blue-700 flex items-center justify-center text-white font-bold text-lg font-heading mb-4 shadow-sm"
                  >
                    {student.name.charAt(0)}
                  </motion.div>
                  <h4 className="font-bold font-heading text-slate-900 text-base">{student.name}</h4>
                  <p className="text-xs text-amber-600 font-semibold mt-0.5">{student.company}</p>
                </div>
                <div className="mt-4 pt-4 border-t border-slate-200 flex items-center justify-between text-[11px] text-slate-600">
                  <span>{student.department}</span>
                  <span className="bg-slate-100 text-slate-700 px-2 py-0.5 rounded border border-slate-200">{student.batch}</span>
                </div>
              </motion.div>
            ))}
          </div>
        </div>

        {/* Placement Excellence — Key Recruiting Partners Scrolling Marquee */}
        <div className="pt-10 border-t border-slate-200">
          <div className="text-center max-w-2xl mx-auto mb-10">
            <span className="text-xs uppercase tracking-widest text-sky-600 font-bold">
              Tier-1 Corporate Partnerships
            </span>
            <h3 className="text-2xl md:text-3xl font-extrabold font-heading text-slate-900 uppercase tracking-tight mt-1">
              Placement Excellence — <span className="text-sky-600">Our Key Recruiting Partners</span>
            </h3>
            <p className="text-slate-600 text-xs md:text-sm mt-2">
              Leading MNCs, tech giants, and core engineering corporations hiring Al-Ameen talent
            </p>
          </div>

          {/* Marquee Wrapper with Vignette Gradient Fade Masks */}
          <div className="relative w-full overflow-hidden py-4 group">
            {/* Left Vignette Fade Mask */}
            <div className="marquee-mask-left absolute left-0 top-0 bottom-0 w-20 sm:w-32 md:w-48 z-10 pointer-events-none" />

            {/* Right Vignette Fade Mask */}
            <div className="marquee-mask-right absolute right-0 top-0 bottom-0 w-20 sm:w-32 md:w-48 z-10 pointer-events-none" />

            {/* Infinite Auto-Scrolling Strip (Duplicated array for 100% seamless loop) */}
            <div className="animate-marquee flex items-center gap-6 sm:gap-8 md:gap-9">
              {[...RECRUITERS, ...RECRUITERS].map((r, i) => (
                <div
                  key={i}
                  className="flex-shrink-0 w-44 h-24 sm:w-56 sm:h-30 md:w-64 md:h-36 bg-white rounded-2xl shadow-sm hover:shadow-md border border-slate-200 flex items-center justify-center p-4 sm:p-5 md:p-6 transition-all duration-250 ease-out transform hover:-translate-y-1 hover:border-sky-400 group/card cursor-pointer"
                >
                  <img
                    src={r.logoUrl}
                    alt={r.name}
                    className="max-h-12 sm:max-h-14 md:max-h-16 max-w-[88%] w-auto h-auto object-contain opacity-100 transition-transform duration-250 ease-out group-hover/card:scale-108"
                  />
                </div>
              ))}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
