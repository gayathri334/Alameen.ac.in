"use client";

import { useState, useEffect } from "react";
import Link from "next/link";
import Image from "next/image";
import { COLLEGE_INFO, DEPARTMENTS, INSTITUTIONAL_DOCUMENTS as FALLBACK_DOCS } from "@/data/collegeData";
import { MapPin, Phone, Mail, Award, CheckCircle2, Download } from "lucide-react";
import { DisclosureDocument } from "@/lib/contentStore";

export default function Footer() {
  const [docs, setDocs] = useState<Array<{ title: string; url: string }>>([]);

  useEffect(() => {
    fetch("/api/admin/content")
      .then((res) => res.json())
      .then((data) => {
        if (data.disclosures && Array.isArray(data.disclosures)) {
          const published = data.disclosures
            .filter((d: DisclosureDocument) => !d.status || d.status === "published")
            .sort((a: DisclosureDocument, b: DisclosureDocument) => (a.priority || 0) - (b.priority || 0));
          setDocs(published.map((d: DisclosureDocument) => ({ title: d.title, url: d.url })));
        } else {
          setDocs(FALLBACK_DOCS);
        }
      })
      .catch(() => {
        setDocs(FALLBACK_DOCS);
      });
  }, []);

  const displayDocs = docs.length > 0 ? docs.slice(0, 3) : FALLBACK_DOCS.slice(0, 3);

  return (
    <footer className="bg-slate-950 border-t border-slate-800/80 text-slate-400 font-sans pt-16 pb-12 relative overflow-hidden">
      {/* Background Accent Lines */}
      <div className="absolute inset-0 bg-[linear-gradient(to_right,#1e293b_1px,transparent_1px),linear-gradient(to_bottom,#1e293b_1px,transparent_1px)] bg-[size:4rem_4rem] [mask-image:radial-gradient(ellipse_60%_50%_at_50%_0%,#000_70%,transparent_100%)] opacity-20 pointer-events-none" />

      <div className="max-w-7xl mx-auto px-4 md:px-6 relative z-10">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-10 pb-12 border-b border-slate-800/80 text-xs">
          {/* Column 1: Brand Info */}
          <div className="space-y-4">
            <Link
              href="/"
              className="flex items-center gap-3 group"
              aria-label="Al-Ameen Engineering College (AEC), Erode (Autonomous)"
            >
              <Image
                src="/images/logo-seal.png"
                alt="Al-Ameen Engineering College Crest Logo"
                width={48}
                height={48}
                className="w-12 h-12 object-contain shrink-0 group-hover:scale-105 transition-transform"
              />
              <div>
                <span className="font-algerian text-3xl font-black tracking-[0.14em] uppercase block leading-none select-none drop-shadow-md">
                  <span className="text-white">A</span>
                  <span className="text-sky-400">E</span>
                  <span className="text-white">C</span>
                </span>
                <span className="text-[10px] text-sky-400 font-mono tracking-wider block mt-1">
                  An Autonomous Institution • TNEA: {COLLEGE_INFO.counselingCode}
                </span>
              </div>
            </Link>

            <p className="text-slate-400 text-xs leading-relaxed font-light">
              <strong className="text-slate-200 font-semibold">Al-Ameen Engineering College</strong> — Approved by AICTE, New Delhi and affiliated to Anna University, Chennai. Dedicated to engineering education excellence, cutting-edge research, and 100% career placement.
            </p>

            <div className="flex flex-wrap gap-2 text-[10px] font-semibold text-slate-300 pt-1">
              <span className="bg-slate-900 border border-slate-800 px-2.5 py-1 rounded-md">Autonomous</span>
              <span className="bg-slate-900 border border-slate-800 px-2.5 py-1 rounded-md text-amber-400">NAAC Accredited</span>
              <span className="bg-slate-900 border border-slate-800 px-2.5 py-1 rounded-md">AICTE Approved</span>
              <span className="bg-slate-900 border border-slate-800 px-2.5 py-1 rounded-md">Anna University Affiliated</span>
            </div>
          </div>

          {/* Column 2: Quick Links */}
          <div className="space-y-3">
            <h3 className="font-heading font-extrabold text-sm text-white uppercase tracking-wider">
              Quick Navigation
            </h3>
            <ul className="space-y-2 text-slate-300">
              <li><Link href="/" className="hover:text-sky-400 transition-colors">Home</Link></li>
              <li><Link href="/about" className="hover:text-sky-400 transition-colors">About Institution</Link></li>
              <li><Link href="/admissions" className="hover:text-sky-400 transition-colors">Admissions 2026</Link></li>
              <li><Link href="/placement" className="hover:text-sky-400 transition-colors">Placement Cell</Link></li>
              <li><Link href="/coe" className="hover:text-sky-400 transition-colors">COE Exam Cell</Link></li>
              <li><Link href="/gallery" className="hover:text-sky-400 transition-colors">Photo Gallery</Link></li>
            </ul>
          </div>

          {/* Column 3: Academic Programs */}
          <div className="space-y-3">
            <h3 className="font-heading font-extrabold text-sm text-white uppercase tracking-wider">
              Academic Programs
            </h3>
            <ul className="space-y-2 text-slate-300">
              {DEPARTMENTS.slice(0, 6).map((d) => (
                <li key={d.id}>
                  <Link href={`/departments/${d.slug}`} className="hover:text-sky-400 transition-colors truncate block">
                    {d.name} ({d.code})
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          {/* Column 4: Statutory & Contact Info */}
          <div className="space-y-3">
            <h3 className="font-heading font-extrabold text-sm text-white uppercase tracking-wider">
              Statutory &amp; Contact
            </h3>
            <div className="space-y-2.5 text-slate-300">
              <p className="flex items-start gap-2">
                <MapPin className="w-3.5 h-3.5 text-sky-400 shrink-0 mt-0.5" />
                <span>{COLLEGE_INFO.location}</span>
              </p>
              <p className="flex items-center gap-2">
                <Phone className="w-3.5 h-3.5 text-sky-400 shrink-0" />
                <span>{COLLEGE_INFO.phone}</span>
              </p>
              <p className="flex items-center gap-2">
                <Mail className="w-3.5 h-3.5 text-sky-400 shrink-0" />
                <span>{COLLEGE_INFO.email}</span>
              </p>
            </div>

            <div className="pt-2">
              <span className="text-[10px] text-amber-400 font-semibold block mb-1">Downloads:</span>
              <div className="space-y-1">
                {displayDocs.map((doc, i) => (
                  <a
                    key={i}
                    href={doc.url}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="hover:text-sky-300 flex items-center gap-1 text-[11px]"
                  >
                    <Download className="w-3 h-3 text-amber-400 shrink-0" /> <span className="truncate">{doc.title}</span>
                  </a>
                ))}
              </div>
            </div>
          </div>
        </div>

        {/* Bottom Bar */}
        <div className="pt-8 flex flex-col md:flex-row items-center justify-between gap-4 text-[11px] text-slate-500">
          <p>© {new Date().getFullYear()} {COLLEGE_INFO.name}. All Rights Reserved.</p>
          <div className="flex items-center gap-4">
            <Link
              href="/admin/login"
              className="inline-flex items-center gap-1.5 text-[11px] text-slate-500 hover:text-sky-400 hover:underline transition-colors duration-200 group cursor-pointer"
              title="Geetorus Technologies — Super Admin Portal Access"
            >
              <span>Designed by <strong className="font-semibold text-slate-400 group-hover:text-sky-400">Geetorus Technologies</strong></span>
            </Link>
          </div>
        </div>
      </div>
    </footer>
  );
}
