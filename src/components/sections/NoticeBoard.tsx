"use client";

import { useState, useEffect } from "react";
import { motion } from "framer-motion";
import {
  Bell,
  FileText,
  Calendar,
  ExternalLink,
  Download,
  ShieldCheck,
  Award,
} from "lucide-react";
import { NOTICES as FALLBACK_NOTICES, INSTITUTIONAL_DOCUMENTS as FALLBACK_DOCS } from "@/data/collegeData";
import { NoticeItem, DisclosureDocument } from "@/lib/contentStore";

export default function NoticeBoard() {
  const [filter, setFilter] = useState<string>("ALL");
  const [notices, setNotices] = useState<NoticeItem[]>([]);
  const [disclosures, setDisclosures] = useState<DisclosureDocument[]>([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    fetch("/api/admin/content")
      .then((res) => res.json())
      .then((data) => {
        if (data.notices && Array.isArray(data.notices)) {
          const publishedNotices = data.notices
            .filter((n: NoticeItem) => !n.status || n.status === "published")
            .sort((a: NoticeItem, b: NoticeItem) => (a.priority || 0) - (b.priority || 0));
          setNotices(publishedNotices);
        } else {
          setNotices(FALLBACK_NOTICES as any);
        }

        if (data.disclosures && Array.isArray(data.disclosures)) {
          const publishedDisclosures = data.disclosures
            .filter((d: DisclosureDocument) => !d.status || d.status === "published")
            .sort((a: DisclosureDocument, b: DisclosureDocument) => (a.priority || 0) - (b.priority || 0));
          setDisclosures(publishedDisclosures);
        } else {
          setDisclosures(
            FALLBACK_DOCS.map((doc, i) => ({
              id: `fallback-${i}`,
              title: doc.title,
              category: "Statutory",
              url: doc.url,
              priority: i + 1,
              status: "published",
            }))
          );
        }

        setLoading(false);
      })
      .catch(() => {
        setNotices(FALLBACK_NOTICES as any);
        setDisclosures(
          FALLBACK_DOCS.map((doc, i) => ({
            id: `fallback-${i}`,
            title: doc.title,
            category: "Statutory",
            url: doc.url,
            priority: i + 1,
            status: "published",
          }))
        );
        setLoading(false);
      });
  }, []);

  const filteredNotices = notices.filter((n) => {
    if (filter === "ALL") return true;
    return n.category.toUpperCase() === filter;
  });

  return (
    <section className="py-24 bg-white border-t border-slate-200 relative transition-colors duration-200" id="notice-board">
      <div className="max-w-7xl mx-auto px-4 md:px-6">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12">
          {/* Column 1: Announcements & Notice Board (8 Cols) */}
          <div className="lg:col-span-8">
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, amount: 0.3 }}
              transition={{ duration: 0.5, ease: "easeOut" }}
              className="flex flex-col sm:flex-row sm:items-center justify-between mb-8 gap-4"
            >
              <div>
                <span className="text-xs uppercase tracking-widest text-sky-600 font-bold flex items-center gap-1.5">
                  <Bell className="w-4 h-4 text-sky-600 animate-pulse-subtle" /> Official Circulars
                </span>
                <h2 className="text-2xl md:text-4xl font-extrabold font-heading text-slate-900 uppercase tracking-tight mt-1">
                  Notice <span className="text-gradient-brand">Board</span>
                </h2>
              </div>

              {/* Filter Tabs */}
              <div className="flex flex-wrap items-center gap-1.5 bg-slate-100 p-1.5 rounded-xl border border-slate-200">
                {["ALL", "GRADUATION", "ACADEMIC", "EXAM"].map((cat) => (
                  <button
                    key={cat}
                    onClick={() => setFilter(cat)}
                    className={`px-3 py-1.5 rounded-lg text-[11px] font-bold uppercase tracking-wider transition-all duration-200 ${
                      filter === cat
                        ? "bg-slate-900 text-white shadow"
                        : "text-slate-600 hover:text-slate-900"
                    }`}
                  >
                    {cat}
                  </button>
                ))}
              </div>
            </motion.div>

            {/* Notice List */}
            {loading ? (
              <div className="p-8 text-center bg-slate-50 rounded-2xl border border-slate-200 text-xs text-slate-500 font-mono">
                Loading official circulars...
              </div>
            ) : filteredNotices.length === 0 ? (
              <div className="p-8 text-center bg-slate-50 rounded-2xl border border-slate-200 text-xs text-slate-500 font-medium">
                No active notices published under this category currently.
              </div>
            ) : (
              <div className="space-y-4">
                {filteredNotices.map((notice, idx) => (
                  <motion.div
                    key={notice.id}
                    initial={{ opacity: 0, x: -15 }}
                    whileInView={{ opacity: 1, x: 0 }}
                    viewport={{ once: true, amount: 0.2 }}
                    transition={{ duration: 0.4, delay: idx * 0.07, ease: "easeOut" }}
                    className="p-5 rounded-2xl bg-slate-50 border border-slate-200 hover:bg-white hover:border-sky-300 hover:shadow-md transition-all duration-200 group"
                  >
                    <div className="flex items-start justify-between gap-4">
                      <div className="flex-1">
                        <div className="flex items-center gap-2.5 flex-wrap mb-2">
                          {notice.isNew && (
                            <span className="bg-amber-500 text-slate-950 font-bold text-[10px] uppercase px-2.5 py-0.5 rounded-full font-mono animate-pulse-subtle shadow-2xs">
                              NEW
                            </span>
                          )}
                          <span className="bg-sky-100 text-sky-800 text-[10px] font-semibold px-2.5 py-0.5 rounded-full border border-sky-200">
                            {notice.category}
                          </span>
                          <span className="text-slate-500 text-xs flex items-center gap-1">
                            <Calendar className="w-3.5 h-3.5" /> {notice.date}
                          </span>
                        </div>

                        <h3 className="text-base font-bold font-heading text-slate-900 group-hover:text-sky-600 transition-colors leading-snug">
                          {notice.title}
                        </h3>
                      </div>

                      {notice.link && (
                        <a
                          href={notice.link}
                          target="_blank"
                          rel="noopener noreferrer"
                          className="p-2.5 rounded-xl bg-white border border-slate-200 text-slate-600 group-hover:text-sky-600 group-hover:border-sky-300 group-hover:bg-sky-50 transition-all duration-200 shrink-0"
                          title="Download Document PDF / Open Link"
                        >
                          <Download className="w-4 h-4" />
                        </a>
                      )}
                    </div>
                  </motion.div>
                ))}
              </div>
            )}
          </div>

          {/* Column 2: Institutional Downloads & Mandatory Disclosures (4 Cols) */}
          <div className="lg:col-span-4">
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, amount: 0.3 }}
              transition={{ duration: 0.5, delay: 0.1, ease: "easeOut" }}
              className="p-7 rounded-3xl bg-slate-50 border border-slate-200 sticky top-28 shadow-sm"
            >
              <div className="flex items-center gap-2 mb-6">
                <FileText className="w-5 h-5 text-amber-600" />
                <h3 className="text-xl font-bold font-heading text-slate-900 uppercase tracking-tight">
                  Mandatory Disclosures
                </h3>
              </div>

              <p className="text-xs text-slate-600 mb-6 font-light leading-relaxed">
                Official NAAC SSR, AICTE approvals, RTI reports, and institutional governance handbooks.
              </p>

              <div className="space-y-3">
                {disclosures.map((doc) => (
                  <a
                    key={doc.id}
                    href={doc.url}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="statutory-doc-btn flex items-center justify-between p-3.5 rounded-xl transition-all duration-200 group text-xs shadow-2xs hover:scale-[1.01]"
                  >
                    <span className="statutory-doc-title font-medium truncate pr-2 flex items-center gap-2">
                      <ShieldCheck className="w-3.5 h-3.5 text-sky-400 shrink-0" />
                      <span className="truncate">{doc.title}</span>
                    </span>
                    <ExternalLink className="w-3.5 h-3.5 text-slate-400 group-hover:text-amber-300 shrink-0" />
                  </a>
                ))}
              </div>

              <div className="mt-8 p-4 rounded-2xl bg-amber-50 border border-amber-200/80 flex items-center gap-3">
                <Award className="w-8 h-8 text-amber-600 shrink-0" />
                <div>
                  <span className="text-xs font-bold text-amber-950 block">NAAC Accredited Grade</span>
                  <span className="text-[11px] text-amber-800">SSR &amp; Quality Assurance Reports</span>
                </div>
              </div>
            </motion.div>
          </div>
        </div>
      </div>
    </section>
  );
}
