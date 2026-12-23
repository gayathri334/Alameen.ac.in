"use client";

import { useState, useEffect } from "react";
import SmoothScroll from "@/components/layout/SmoothScroll";
import Navbar from "@/components/layout/Navbar";
import Footer from "@/components/layout/Footer";
import AiAdmissionAssistant from "@/components/ai/AiAdmissionAssistant";
import { NOTICES as FALLBACK_NOTICES } from "@/data/collegeData";
import { Calendar, Download, ExternalLink, ShieldCheck, GraduationCap, FileText } from "lucide-react";
import { NoticeItem, CoePortalEntry, INITIAL_COE_PORTALS } from "@/lib/contentStore";

export default function COEPage() {
  const [examNotices, setExamNotices] = useState<NoticeItem[]>([]);
  const [coePortals, setCoePortals] = useState<CoePortalEntry[]>([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    fetch("/api/admin/content")
      .then((res) => res.json())
      .then((data) => {
        if (data.notices && Array.isArray(data.notices)) {
          const published = data.notices
            .filter(
              (n: NoticeItem) =>
                (!n.status || n.status === "published") &&
                (n.category === "Exam" || n.category === "Academic")
            )
            .sort((a: NoticeItem, b: NoticeItem) => (a.priority || 0) - (b.priority || 0));
          setExamNotices(published);
        } else {
          setExamNotices(FALLBACK_NOTICES.filter((n) => n.category === "Exam" || n.category === "Academic") as any);
        }

        if (data.coePortals && Array.isArray(data.coePortals)) {
          const publishedPortals = data.coePortals
            .filter((p: CoePortalEntry) => !p.status || p.status === "published")
            .sort((a: CoePortalEntry, b: CoePortalEntry) => (a.priority || 0) - (b.priority || 0));
          setCoePortals(publishedPortals);
        } else {
          setCoePortals(INITIAL_COE_PORTALS);
        }

        setLoading(false);
      })
      .catch(() => {
        setExamNotices(FALLBACK_NOTICES.filter((n) => n.category === "Exam" || n.category === "Academic") as any);
        setCoePortals(INITIAL_COE_PORTALS);
        setLoading(false);
      });
  }, []);

  return (
    <SmoothScroll>
      <div className="min-h-screen bg-slate-50 text-slate-900 font-sans">
        <Navbar />

        {/* Hero Banner (Brand Header) */}
        <div className="bg-slate-900 pt-16 pb-20 border-b border-slate-800 text-white">
          <div className="max-w-7xl mx-auto px-4 md:px-6 text-center">
            <span className="text-xs uppercase tracking-widest text-sky-400 font-bold">Autonomous Examination Cell</span>
            <h1 className="text-4xl md:text-6xl font-extrabold font-heading text-white uppercase tracking-tight mt-2">
              Controller of <span className="text-sky-400">Examinations</span>
            </h1>
            <p className="text-slate-300 text-sm md:text-base max-w-2xl mx-auto mt-4 font-light">
              Autonomous Assessment, End Semester Examination Schedules, Result Portal &amp; Academic Calendar.
            </p>
          </div>
        </div>

        {/* Content Section */}
        <section className="py-20 max-w-7xl mx-auto px-4 md:px-6 grid grid-cols-1 lg:grid-cols-3 gap-12">
          {/* Main Notices (2 Cols) */}
          <div className="lg:col-span-2 space-y-8">
            <div className="p-8 rounded-3xl bg-white border border-slate-200 shadow-sm">
              <div className="flex items-center justify-between mb-6 flex-wrap gap-2">
                <h2 className="text-2xl font-bold font-heading text-slate-900 flex items-center gap-2">
                  <Calendar className="w-6 h-6 text-sky-600" /> Examination Circulars &amp; Timetables
                </h2>
                <span className="text-xs font-mono font-bold text-sky-700 bg-sky-50 px-3 py-1 rounded-lg border border-sky-200">
                  {examNotices.length} Active Circulars
                </span>
              </div>

              {loading ? (
                <div className="p-6 text-center text-xs text-slate-500 font-mono">Loading exam timetables...</div>
              ) : examNotices.length === 0 ? (
                <div className="p-6 text-center text-xs text-slate-500 font-medium">No published exam circulars at this time.</div>
              ) : (
                <div className="space-y-4">
                  {examNotices.map((n) => (
                    <div key={n.id} className="p-5 rounded-2xl bg-slate-50 border border-slate-200 flex items-center justify-between hover:bg-white transition-colors group">
                      <div className="space-y-1">
                        <div className="flex items-center gap-2">
                          {n.isNew && (
                            <span className="bg-amber-500 text-slate-950 font-bold text-[10px] uppercase px-2 py-0.5 rounded font-mono">
                              NEW
                            </span>
                          )}
                          <span className="text-[10px] bg-sky-50 text-sky-700 font-mono px-2.5 py-0.5 rounded border border-sky-200">
                            {n.category}
                          </span>
                          <span className="text-[11px] text-slate-500 font-mono">{n.date}</span>
                        </div>
                        <h3 className="font-bold text-sm text-slate-900 font-heading group-hover:text-sky-600 transition-colors">
                          {n.title}
                        </h3>
                      </div>

                      {n.link && (
                        <a
                          href={n.link}
                          target="_blank"
                          rel="noopener noreferrer"
                          className="p-3 bg-white hover:bg-sky-600 text-slate-700 hover:text-white rounded-xl border border-slate-200 transition-all shadow-sm shrink-0"
                          title="Download Timetable PDF"
                        >
                          <Download className="w-4 h-4" />
                        </a>
                      )}
                    </div>
                  ))}
                </div>
              )}
            </div>
          </div>

          {/* Quick Portals Sidebar (1 Col) */}
          <div className="space-y-6">
            <div className="p-6 rounded-3xl bg-white border border-slate-200 shadow-sm space-y-4">
              <h3 className="text-sm font-bold uppercase tracking-wider text-slate-900 flex items-center justify-between">
                <span>COE Quick Portals</span>
                <span className="text-[10px] font-mono text-sky-600 font-bold">{coePortals.length} Portals</span>
              </h3>

              <div className="space-y-2.5">
                {coePortals.map((portal) => (
                  <a
                    key={portal.id}
                    href={portal.url}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="flex items-center justify-between p-3.5 rounded-xl bg-slate-50 hover:bg-sky-50 border border-slate-200 hover:border-sky-300 text-xs text-slate-900 font-medium transition-all group shadow-2xs"
                  >
                    <div className="flex items-center gap-2 truncate pr-2">
                      <FileText className="w-4 h-4 text-sky-600 shrink-0" />
                      <span className="truncate group-hover:text-sky-600">{portal.title}</span>
                    </div>
                    <ExternalLink className="w-3.5 h-3.5 text-slate-400 group-hover:text-sky-600 shrink-0" />
                  </a>
                ))}
              </div>
            </div>
          </div>
        </section>

        <Footer />
        <AiAdmissionAssistant />
      </div>
    </SmoothScroll>
  );
}
