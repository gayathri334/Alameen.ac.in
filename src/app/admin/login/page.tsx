"use client";

import { useState, useEffect } from "react";
import Image from "next/image";
import { useRouter } from "next/navigation";
import { motion } from "framer-motion";
import { ShieldCheck, Lock, Eye, EyeOff, KeyRound, AlertCircle, Sparkles, ArrowRight } from "lucide-react";

export default function AdminLoginPage() {
  const router = useRouter();
  const [email, setEmail] = useState("geetorus@gmail.com");
  const [password, setPassword] = useState("");
  const [showPassword, setShowPassword] = useState(false);
  const [loading, setLoading] = useState(false);
  const [errorMsg, setErrorMsg] = useState<string | null>(null);

  // Auto-check if already logged in
  useEffect(() => {
    fetch("/api/admin/auth-check")
      .then((res) => res.json())
      .then((data) => {
        if (data.authenticated) {
          router.push("/admin/dashboard");
        }
      })
      .catch(() => {});
  }, [router]);

  const handleLogin = async (e: React.FormEvent) => {
    e.preventDefault();
    setLoading(true);
    setErrorMsg(null);

    try {
      const res = await fetch("/api/admin/login", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ email, password }),
      });

      const data = await res.json();

      if (!res.ok) {
        setErrorMsg(data.error || "Invalid credentials. Please verify email and password.");
        setLoading(false);
        return;
      }

      // Success -> Redirect to Admin Dashboard
      router.push("/admin/dashboard");
    } catch (err) {
      setErrorMsg("Failed to connect to authentication server. Please try again.");
      setLoading(false);
    }
  };

  return (
    <div className="min-h-screen bg-slate-950 text-white font-sans flex flex-col justify-between relative overflow-hidden">
      {/* Ambient Background Accents */}
      <div className="absolute inset-0 bg-[linear-gradient(to_right,#1e293b_1px,transparent_1px),linear-gradient(to_bottom,#1e293b_1px,transparent_1px)] bg-[size:4rem_4rem] [mask-image:radial-gradient(ellipse_60%_50%_at_50%_40%,#000_70%,transparent_100%)] opacity-30 pointer-events-none" />
      <div className="absolute top-1/4 left-1/2 -translate-x-1/2 w-96 h-96 bg-sky-500/10 rounded-full blur-3xl pointer-events-none" />

      {/* Top Header Strip */}
      <header className="border-b border-slate-800/80 bg-slate-900/60 backdrop-blur-md px-6 py-4 relative z-10 flex items-center justify-between">
        <div className="flex items-center gap-3">
          <Image
            src="/images/logo-seal.png"
            alt="Al-Ameen Engineering College Crest Logo"
            width={38}
            height={38}
            className="w-9 h-9 object-contain"
          />
          <div>
            <span className="font-algerian text-2xl font-black tracking-[0.14em] uppercase block leading-none select-none drop-shadow-md">
              <span className="text-white">A</span>
              <span className="text-sky-400">E</span>
              <span className="text-white">C</span>
            </span>
            <span className="text-[10px] text-slate-400 font-mono tracking-wider uppercase block mt-1">
              Super Admin Portal
            </span>
          </div>
        </div>

        <a
          href="/"
          className="text-xs text-slate-400 hover:text-white transition-colors flex items-center gap-1 font-medium"
        >
          Return to Portal <ArrowRight className="w-3.5 h-3.5 text-sky-400" />
        </a>
      </header>

      {/* Main Login Card Area */}
      <main className="flex-1 flex items-center justify-center p-4 relative z-10 my-8">
        <motion.div
          initial={{ opacity: 0, y: 16 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.35, ease: "easeOut" }}
          className="w-full max-w-md bg-slate-900/90 border border-slate-800 rounded-3xl p-6 sm:p-8 shadow-2xl backdrop-blur-xl relative overflow-hidden"
        >
          {/* Decorative Top Accent Line */}
          <div className="absolute top-0 left-0 right-0 h-1 bg-gradient-to-r from-sky-500 via-blue-500 to-indigo-500" />

          {/* Logo & Header Info */}
          <div className="text-center mb-8">
            <div className="w-16 h-16 rounded-2xl bg-sky-950/80 border border-sky-800/80 flex items-center justify-center mx-auto mb-4 shadow-inner">
              <ShieldCheck className="w-8 h-8 text-sky-400" />
            </div>

            <div className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-sky-500/10 border border-sky-500/20 text-sky-400 text-[11px] font-mono font-bold uppercase tracking-wider mb-2">
              <Sparkles className="w-3 h-3" /> Geetorus Technologies CMS
            </div>

            <h1 className="font-heading font-extrabold text-2xl text-white uppercase tracking-tight">
              SUPER ADMIN ACCESS
            </h1>
            <p className="text-xs text-slate-400 font-light mt-1">
              Authorized content management system for Al-Ameen Engineering College
            </p>
          </div>

          {/* Error Alert Box */}
          {errorMsg && (
            <motion.div
              initial={{ opacity: 0, y: -8 }}
              animate={{ opacity: 1, y: 0 }}
              className="mb-6 p-4 rounded-xl bg-rose-950/60 border border-rose-800/80 text-rose-300 text-xs flex items-start gap-3"
            >
              <AlertCircle className="w-4 h-4 text-rose-400 shrink-0 mt-0.5" />
              <span className="leading-relaxed font-medium">{errorMsg}</span>
            </motion.div>
          )}

          {/* Login Form */}
          <form onSubmit={handleLogin} className="space-y-5 text-xs">
            <div>
              <label className="block text-slate-300 font-bold mb-2 uppercase tracking-wider text-[11px]">
                Admin Account Email *
              </label>
              <input
                required
                type="email"
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                placeholder="geetorus@gmail.com"
                className="w-full bg-slate-950 border border-slate-800 rounded-xl px-4 py-3 text-white placeholder-slate-500 focus:outline-none focus:border-sky-500 font-mono text-xs transition-colors"
              />
            </div>

            <div>
              <label className="block text-slate-300 font-bold mb-2 uppercase tracking-wider text-[11px]">
                Security Password *
              </label>
              <div className="relative">
                <input
                  required
                  type={showPassword ? "text" : "password"}
                  value={password}
                  onChange={(e) => setPassword(e.target.value)}
                  placeholder="Enter super admin password"
                  className="w-full bg-slate-950 border border-slate-800 rounded-xl pl-4 pr-10 py-3 text-white placeholder-slate-500 focus:outline-none focus:border-sky-500 font-mono text-xs transition-colors"
                />
                <button
                  type="button"
                  onClick={() => setShowPassword(!showPassword)}
                  className="absolute right-3 top-1/2 -translate-y-1/2 text-slate-400 hover:text-white p-1 transition-colors"
                  title={showPassword ? "Hide password" : "Show password"}
                >
                  {showPassword ? <EyeOff className="w-4 h-4" /> : <Eye className="w-4 h-4" />}
                </button>
              </div>
            </div>

            {/* Submit Button */}
            <button
              type="submit"
              disabled={loading}
              className="w-full btn-shimmer bg-gradient-to-r from-sky-600 to-blue-600 hover:from-sky-500 hover:to-blue-500 text-white font-extrabold font-heading text-xs py-3.5 rounded-xl shadow-lg shadow-sky-600/30 active:scale-[0.99] transition-all flex items-center justify-center gap-2 cursor-pointer disabled:opacity-50"
            >
              {loading ? (
                <span>Authenticating Credentials...</span>
              ) : (
                <>
                  <KeyRound className="w-4 h-4 text-amber-300" />
                  <span>Authenticate &amp; Launch Portal</span>
                </>
              )}
            </button>
          </form>

          {/* Security Disclaimer Note */}
          <div className="mt-8 pt-5 border-t border-slate-800/80 text-center">
            <p className="text-[11px] text-slate-500 font-mono flex items-center justify-center gap-1.5">
              <Lock className="w-3 h-3 text-sky-400" /> Authorized personnel only • End-to-end encrypted session
            </p>
          </div>
        </motion.div>
      </main>

      {/* Bottom Footer */}
      <footer className="py-4 px-6 border-t border-slate-800/60 text-center text-xs text-slate-500 relative z-10">
        Designed &amp; Managed by <strong className="text-slate-400">Geetorus Technologies</strong>
      </footer>
    </div>
  );
}
