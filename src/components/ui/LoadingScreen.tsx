"use client";

import { useEffect, useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import Image from "next/image";
import { Award, ShieldCheck } from "lucide-react";

export default function LoadingScreen() {
  const [loading, setLoading] = useState(true);
  const [progress, setProgress] = useState(0);

  useEffect(() => {
    const timer = setInterval(() => {
      setProgress((prev) => {
        if (prev >= 100) {
          clearInterval(timer);
          setTimeout(() => setLoading(false), 500);
          return 100;
        }
        return prev + 5;
      });
    }, 40);

    return () => clearInterval(timer);
  }, []);

  return (
    <AnimatePresence>
      {loading && (
        <motion.div
          initial={{ opacity: 1 }}
          exit={{ opacity: 0, transition: { duration: 0.8, ease: "easeInOut" } }}
          className="fixed inset-0 z-50 flex flex-col items-center justify-center bg-slate-950 text-white"
        >
          {/* Animated Emblem Ring */}
          <div className="relative flex items-center justify-center mb-8">
            <motion.div
              animate={{ rotate: 360 }}
              transition={{ repeat: Infinity, duration: 8, ease: "linear" }}
              className="absolute w-32 h-32 rounded-full border-2 border-dashed border-sky-500/40"
            />
            <motion.div
              animate={{ scale: [0.95, 1.05, 0.95] }}
              transition={{ repeat: Infinity, duration: 2, ease: "easeInOut" }}
              className="w-24 h-24 rounded-full bg-slate-900 border border-sky-500/30 flex items-center justify-center p-2 shadow-2xl shadow-sky-500/30"
            >
              <Image
                src="/images/logo-seal.png"
                alt="Al-Ameen Engineering College Official Seal"
                width={80}
                height={80}
                className="w-full h-full object-contain"
                priority
              />
            </motion.div>
          </div>

          {/* Title & Subtitle */}
          <motion.h1
            initial={{ opacity: 0, y: 10 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.2 }}
            className="text-2xl md:text-3xl font-bold font-heading tracking-wider uppercase bg-gradient-to-r from-white via-sky-200 to-sky-400 bg-clip-text text-transparent text-center"
          >
            Al-Ameen Engineering College
          </motion.h1>

          <motion.p
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ delay: 0.4 }}
            className="text-xs md:text-sm text-slate-400 mt-2 font-light tracking-widest uppercase flex items-center gap-2"
          >
            <ShieldCheck className="w-4 h-4 text-emerald-400" /> Autonomous Institution • Erode, TN
          </motion.p>

          {/* Progress Bar & Counter */}
          <div className="w-64 h-1.5 bg-slate-800 rounded-full mt-8 overflow-hidden relative">
            <motion.div
              className="h-full bg-gradient-to-r from-sky-500 via-blue-500 to-amber-500"
              style={{ width: `${progress}%` }}
              transition={{ ease: "easeOut" }}
            />
          </div>

          <motion.span className="text-xs text-sky-400 font-mono mt-3">
            {progress}% INITIALIZING EXPERIENCES
          </motion.span>
        </motion.div>
      )}
    </AnimatePresence>
  );
}
