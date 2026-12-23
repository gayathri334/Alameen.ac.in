"use client";

import Image from "next/image";
import Link from "next/link";
import SmoothScroll from "@/components/layout/SmoothScroll";
import Navbar from "@/components/layout/Navbar";
import Footer from "@/components/layout/Footer";
import AiAdmissionAssistant from "@/components/ai/AiAdmissionAssistant";
import { MapPin, Bus, Phone, Mail, Globe, ExternalLink, Sparkles, Navigation, Train, Plane } from "lucide-react";
import { motion } from "framer-motion";

export default function LocationPage() {
  const googleMapsPlaceUrl = "https://www.google.com/maps/place/Al-Ameen+Engineering+College+(Autonomous)/@11.270211,77.76087,187m/data=!3m1!1e3!4m6!3m5!1s0x3ba9654cc89b898f:0x288d55f2d41699b9!8m2!3d11.2702326!4d77.7605864!16s%2Fg%2F11b5wjhpph";

  return (
    <SmoothScroll>
      <div className="min-h-screen bg-slate-50 text-slate-900 font-sans">
        <Navbar />

        {/* SECTION 1: HERO HEADER (Dark Navy Theme - NPTEL Style) */}
        <section className="bg-gradient-to-r from-slate-950 via-slate-900 to-sky-950 pt-16 pb-16 border-b border-slate-800 text-white relative overflow-hidden">
          <div className="absolute top-0 left-0 w-32 h-2 bg-gradient-to-r from-sky-400 to-blue-600 transform -rotate-45 -translate-x-10 translate-y-6 opacity-40 pointer-events-none" />
          <div className="absolute top-0 right-0 w-48 h-2 bg-gradient-to-r from-amber-400 to-yellow-500 transform rotate-45 translate-x-12 translate-y-8 opacity-30 pointer-events-none" />

          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10 space-y-4">
            {/* Breadcrumb Trail */}
            <div className="flex items-center gap-2 text-xs font-mono text-slate-400 mb-2">
              <Link href="/" className="hover:text-white transition-colors">Home</Link>
              <span>&gt;</span>
              <Link href="/about" className="hover:text-white transition-colors">About</Link>
              <span>&gt;</span>
              <span className="text-sky-400 font-bold">Location &amp; Campus</span>
            </div>

            <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-sky-500/10 border border-sky-500/30 text-sky-400 text-xs font-mono font-bold uppercase tracking-wider">
              <MapPin className="w-3.5 h-3.5" />
              <span>📍 CAMPUS LOCATION</span>
            </div>

            <h1 className="text-3xl sm:text-4xl md:text-5xl font-black font-heading text-white tracking-tight leading-tight uppercase">
              FIND <span className="text-sky-400">US</span>
            </h1>

            <p className="text-slate-300 text-sm sm:text-base font-light leading-relaxed max-w-3xl">
              Al-Ameen Engineering College (Autonomous) is located in Nanjaiuthukuli, Erode District, Tamil Nadu — easily accessible by road with dedicated bus routes connecting nearby towns.
            </p>

            {/* Stat Badges */}
            <div className="flex flex-wrap items-center gap-3 pt-2">
              <span className="inline-flex items-center gap-1.5 px-3 py-1 rounded-md bg-slate-800/90 border border-slate-700 text-xs font-mono text-sky-300 font-semibold">
                📍 Erode District
              </span>
              <span className="inline-flex items-center gap-1.5 px-3 py-1 rounded-md bg-slate-800/90 border border-slate-700 text-xs font-mono text-emerald-300 font-semibold">
                <Bus className="w-3.5 h-3.5 text-emerald-400" /> 🚌 Bus Routes Available
              </span>
              <span className="inline-flex items-center gap-1.5 px-3 py-1 rounded-md bg-slate-800/90 border border-slate-700 text-xs font-mono text-amber-300 font-semibold">
                <Sparkles className="w-3.5 h-3.5 text-amber-400" /> 🏫 NAAC 'A' Grade Campus
              </span>
            </div>
          </div>
        </section>

        {/* MAIN CONTAINER */}
        <section className="py-12 max-w-7xl mx-auto px-4 md:px-6 space-y-12">
          {/* TWO COLUMN DESKTOP LAYOUT (MAP RIGHT, ADDRESS LEFT) */}
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
            {/* LEFT COLUMN: ADDRESS & QUICK INFO CARD */}
            <motion.div
              initial={{ opacity: 0, y: 15 }}
              animate={{ opacity: 1, y: 0 }}
              className="lg:col-span-5 p-8 rounded-3xl bg-white border border-slate-200 shadow-sm space-y-6"
            >
              <div className="flex items-center gap-3 border-b border-slate-100 pb-4">
                <div className="p-3 rounded-2xl bg-sky-50 text-sky-600 border border-sky-200">
                  <MapPin className="w-6 h-6" />
                </div>
                <div>
                  <span className="text-xs font-mono font-bold text-sky-600 uppercase">HEADQUARTERS &amp; CAMPUS</span>
                  <h2 className="text-2xl font-bold font-heading text-slate-900">Campus Address</h2>
                </div>
              </div>

              {/* ADDRESS BLOCK */}
              <div className="space-y-2 text-slate-800 text-sm md:text-base leading-relaxed font-medium">
                <p className="font-bold text-slate-900 font-heading">
                  Al-Ameen Engineering College (Autonomous)
                </p>
                <p className="text-slate-600 font-light">
                  Karundevanpalayam, Nanjaiuthukuli Post,<br />
                  Erode District, Tamil Nadu – 638104<br />
                  India
                </p>
              </div>

              {/* CONTACT QUICK INFO ROWS */}
              <div className="p-4 rounded-2xl bg-slate-50 border border-slate-200 space-y-2.5 text-xs md:text-sm font-mono text-slate-700">
                <div className="flex items-center gap-2.5">
                  <Phone className="w-4 h-4 text-sky-600 shrink-0" />
                  <span><strong>Phone:</strong> +91 424 2500354 / 2500355</span>
                </div>
                <div className="flex items-center gap-2.5">
                  <Mail className="w-4 h-4 text-sky-600 shrink-0" />
                  <span><strong>Email:</strong> <a href="mailto:alameenengg@yahoo.com" className="underline hover:text-sky-700">alameenengg@yahoo.com</a></span>
                </div>
                <div className="flex items-center gap-2.5">
                  <Globe className="w-4 h-4 text-sky-600 shrink-0" />
                  <span><strong>Web:</strong> <a href="https://www.alameen.ac.in" target="_blank" rel="noopener noreferrer" className="underline hover:text-sky-700">www.alameen.ac.in</a></span>
                </div>
              </div>

              {/* ACTION BUTTONS */}
              <div className="flex flex-col sm:flex-row gap-3 pt-2">
                <a
                  href={googleMapsPlaceUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="px-6 py-3 rounded-full bg-slate-900 text-white hover:bg-slate-800 font-bold font-heading text-xs uppercase tracking-wider inline-flex items-center justify-center gap-2 transition-colors shadow-md text-center"
                >
                  <Navigation className="w-4 h-4 text-amber-400" />
                  <span>Get Directions</span>
                  <ExternalLink className="w-3.5 h-3.5 text-slate-400" />
                </a>
              </div>
            </motion.div>

            {/* RIGHT COLUMN: EMBEDDED INTERACTIVE MAP */}
            <motion.div
              initial={{ opacity: 0, y: 15 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.1 }}
              className="lg:col-span-7 p-4 sm:p-6 rounded-3xl bg-white border border-slate-200 shadow-sm space-y-4"
            >
              <div className="w-full h-[450px] rounded-2xl overflow-hidden border border-slate-300 shadow-inner bg-slate-100 relative">
                <iframe
                  src="https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d3916.48007559288!2d77.7605864!3d11.2702326!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x3ba9654cc89b898f%3A0x288d55f2d41699b9!2sAl-Ameen%20Engineering%20College%20(Autonomous)!5e0!3m2!1sen!2sin!4v1700000000000!5m2!1sen!2sin"
                  width="100%"
                  height="100%"
                  style={{ border: 0 }}
                  allowFullScreen
                  loading="lazy"
                  referrerPolicy="no-referrer-when-downgrade"
                  title="Al-Ameen Engineering College Campus Google Map Location"
                  className="w-full h-full border-0"
                />
              </div>

              <p className="text-center text-xs font-mono text-slate-500">
                Tap or click the map above or{" "}
                <a href={googleMapsPlaceUrl} target="_blank" rel="noopener noreferrer" className="text-sky-600 font-bold underline hover:text-sky-700">
                  click here to open full directions in Google Maps
                </a>.
              </p>
            </motion.div>
          </div>

          {/* SECTION 4: HOW TO REACH / NEARBY LANDMARKS */}
          <div className="p-8 rounded-3xl bg-white border border-slate-200 shadow-sm space-y-6">
            <h2 className="text-xl font-bold font-heading text-slate-900 border-b border-slate-100 pb-3">
              How to Reach the Campus
            </h2>

            <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
              {/* Bus */}
              <div className="p-5 rounded-2xl bg-slate-50 border border-slate-200 space-y-2">
                <div className="flex items-center gap-2.5 text-sky-600 font-bold font-heading">
                  <Bus className="w-5 h-5" />
                  <span>Nearest Bus Stand</span>
                </div>
                <p className="text-xs md:text-sm text-slate-700 font-light leading-relaxed">
                  <strong>Erode Central Bus Stand</strong> (~12 km from campus). Frequent city buses and dedicated college buses connect the bus stand directly to Karundevanpalayam.
                </p>
              </div>

              {/* Train */}
              <div className="p-5 rounded-2xl bg-slate-50 border border-slate-200 space-y-2">
                <div className="flex items-center gap-2.5 text-amber-600 font-bold font-heading">
                  <Train className="w-5 h-5" />
                  <span>Nearest Railway Station</span>
                </div>
                <p className="text-xs md:text-sm text-slate-700 font-light leading-relaxed">
                  <strong>Erode Junction (ED)</strong> (~11 km from campus). Well connected with major express and superfast trains across South India. Taxis and buses are readily available outside the station.
                </p>
              </div>

              {/* Airport */}
              <div className="p-5 rounded-2xl bg-slate-50 border border-slate-200 space-y-2">
                <div className="flex items-center gap-2.5 text-purple-600 font-bold font-heading">
                  <Plane className="w-5 h-5" />
                  <span>Nearest Airport</span>
                </div>
                <p className="text-xs md:text-sm text-slate-700 font-light leading-relaxed">
                  <strong>Coimbatore International Airport (CJB)</strong> (~90 km from campus). Accessible via NH 544 (approx. 1.5 to 2 hours drive by taxi or bus).
                </p>
              </div>
            </div>
          </div>

          {/* SECTION 5: FOOTER NOTE */}
          <div className="text-center p-6 rounded-2xl bg-slate-100 border border-slate-200 text-xs md:text-sm text-slate-600 font-light">
            For campus visits or admission inquiries, please contact the Administrative Office at the numbers above.
          </div>
        </section>

        <Footer />
        <AiAdmissionAssistant />
      </div>
    </SmoothScroll>
  );
}
