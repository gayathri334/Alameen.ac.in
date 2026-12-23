"use client";

import { useState, useEffect } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { Search, X, BookOpen, Download, Building, FileText, ArrowRight } from "lucide-react";
import { DEPARTMENTS, NOTICES, INSTITUTIONAL_DOCUMENTS } from "@/data/collegeData";

export default function SmartSearch() {
  const [isOpen, setIsOpen] = useState(false);
  const [query, setQuery] = useState("");

  // Keyboard shortcut Ctrl+K or Cmd+K
  useEffect(() => {
    const handleKeyDown = (e: KeyboardEvent) => {
      if ((e.ctrlKey || e.metaKey) && e.key === "k") {
        e.preventDefault();
        setIsOpen((prev) => !prev);
      }
    };

    window.addEventListener("keydown", handleKeyDown);
    return () => window.removeEventListener("keydown", handleKeyDown);
  }, []);

  const filteredDepts = DEPARTMENTS.filter(
    (d) =>
      d.name.toLowerCase().includes(query.toLowerCase()) ||
      d.code.toLowerCase().includes(query.toLowerCase()) ||
      d.description.toLowerCase().includes(query.toLowerCase())
  );

  const filteredNotices = NOTICES.filter((n) =>
    n.title.toLowerCase().includes(query.toLowerCase())
  );

  const filteredDocs = INSTITUTIONAL_DOCUMENTS.filter((doc) =>
    doc.title.toLowerCase().includes(query.toLowerCase())
  );

  const totalResults = filteredDepts.length + filteredNotices.length + filteredDocs.length;

  return (
    <>
      {/* Search Bar Trigger Button (Compact Fixed Width) */}
      <button
        onClick={() => setIsOpen(true)}
        className="nav-search-trigger h-9 lg:h-10 w-36 sm:w-44 lg:w-48 px-3 flex items-center justify-between rounded-xl transition-all duration-200 text-xs font-sans shrink-0 group focus:outline-none focus:ring-2 focus:ring-sky-500/20 focus:border-sky-400 cursor-pointer"
        aria-label="Quick Search"
      >
        <div className="flex items-center gap-2 truncate">
          <Search className="w-3.5 h-3.5 sm:w-4 sm:h-4 search-icon shrink-0" />
          <span className="truncate font-medium">Quick Search...</span>
        </div>
        <kbd className="hidden sm:inline-flex items-center justify-center text-[10px] font-mono font-semibold px-1.5 py-0.5 rounded border shrink-0 ml-1 shadow-2xs">
          ⌘K
        </kbd>
      </button>

      {/* Modal Overlay */}
      <AnimatePresence>
        {isOpen && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            onClick={() => setIsOpen(false)}
            className="fixed inset-0 z-50 bg-slate-900/50 backdrop-blur-sm flex items-start justify-center pt-16 md:pt-24 px-4"
          >
            <motion.div
              initial={{ scale: 0.96, y: -12 }}
              animate={{ scale: 1, y: 0 }}
              exit={{ scale: 0.96, y: -12 }}
              transition={{ duration: 0.18, ease: "easeOut" }}
              onClick={(e) => e.stopPropagation()}
              className="w-full max-w-2xl bg-white rounded-2xl shadow-2xl border border-slate-200/90 overflow-hidden flex flex-col max-h-[82vh]"
            >
              {/* Search Bar Input Top Strip */}
              <div className="p-4 sm:p-5 border-b border-slate-100 bg-white flex items-center gap-3.5">
                <Search className="w-5 h-5 text-sky-600 shrink-0" />
                <input
                  autoFocus
                  type="text"
                  placeholder="Search departments, NAAC reports, placement statistics, PDFs..."
                  value={query}
                  onChange={(e) => setQuery(e.target.value)}
                  className="flex-1 bg-transparent text-sm md:text-base text-slate-900 placeholder-slate-400 font-medium focus:outline-none"
                />
                {query && (
                  <button
                    onClick={() => setQuery("")}
                    className="text-xs text-slate-400 hover:text-slate-600 font-mono px-1.5 py-0.5 rounded bg-slate-100 hover:bg-slate-200"
                  >
                    Clear
                  </button>
                )}
                <button
                  onClick={() => setIsOpen(false)}
                  className="p-1.5 text-slate-400 hover:text-slate-700 hover:bg-slate-100 rounded-lg transition-colors"
                  aria-label="Close search modal"
                >
                  <X className="w-5 h-5" />
                </button>
              </div>

              {/* Results Container */}
              <div className="p-4 sm:p-5 overflow-y-auto space-y-6 flex-1 text-xs">
                {totalResults === 0 && (
                  <div className="text-center py-12 px-4 text-slate-500">
                    <p className="font-bold text-slate-700 text-sm font-heading">No matching results found for "{query}"</p>
                    <p className="text-xs mt-1.5 font-light text-slate-500">Try searching for "AI&DS", "NAAC", "Placement", or "COE"</p>
                  </div>
                )}

                {/* Section 1: Academic Departments */}
                {filteredDepts.length > 0 && (
                  <div>
                    <h4 className="text-[11px] uppercase tracking-wider text-slate-500 font-bold mb-3 flex items-center gap-2">
                      <Building className="w-4 h-4 text-sky-600 shrink-0" /> Academic Departments
                    </h4>
                    <div className="space-y-2">
                      {filteredDepts.map((d) => (
                        <a
                          key={d.id}
                          href={`/departments/${d.slug}`}
                          onClick={() => setIsOpen(false)}
                          className="group flex items-center justify-between p-3.5 sm:p-4 rounded-xl bg-slate-50/70 hover:bg-sky-50/80 border border-slate-200/80 hover:border-sky-200 transition-all duration-200 text-slate-900 cursor-pointer"
                        >
                          <div className="flex-1 pr-3">
                            <div className="flex items-center gap-2.5 flex-wrap">
                              <span className="font-bold text-sm text-slate-900 font-heading group-hover:text-sky-700 transition-colors">
                                {d.name}
                              </span>
                              <span className="text-[10px] bg-sky-100 text-sky-800 font-mono font-bold px-2 py-0.5 rounded-md border border-sky-200/80 shrink-0">
                                {d.code}
                              </span>
                            </div>
                            <p className="text-[11px] text-slate-600 line-clamp-1 mt-1 font-light leading-relaxed">
                              {d.description}
                            </p>
                          </div>
                          <ArrowRight className="w-4 h-4 text-slate-400 group-hover:text-sky-600 group-hover:translate-x-1 transition-all shrink-0 ml-2" />
                        </a>
                      ))}
                    </div>
                  </div>
                )}

                {/* Section 2: Institutional Downloads & Reports */}
                {filteredDocs.length > 0 && (
                  <div>
                    <h4 className="text-[11px] uppercase tracking-wider text-slate-500 font-bold mb-3 flex items-center gap-2">
                      <Download className="w-4 h-4 text-amber-600 shrink-0" /> Institutional Downloads & Reports
                    </h4>
                    <div className="space-y-2">
                      {filteredDocs.map((doc, idx) => (
                        <a
                          key={idx}
                          href={doc.url}
                          target="_blank"
                          rel="noopener noreferrer"
                          className="group flex items-center justify-between p-3.5 sm:p-4 rounded-xl bg-slate-50/70 hover:bg-amber-50/80 border border-slate-200/80 hover:border-amber-200 transition-all duration-200 text-slate-900 cursor-pointer"
                        >
                          <span className="font-semibold text-xs md:text-sm text-slate-900 group-hover:text-amber-800 transition-colors flex items-center gap-2.5">
                            <FileText className="w-4 h-4 text-amber-600 shrink-0" /> {doc.title}
                          </span>
                          <span className="text-[10px] text-amber-700 bg-amber-100 font-mono font-bold px-2.5 py-0.5 rounded border border-amber-200/80 shrink-0 ml-3">
                            PDF
                          </span>
                        </a>
                      ))}
                    </div>
                  </div>
                )}

                {/* Section 3: Announcements & Notices */}
                {filteredNotices.length > 0 && (
                  <div>
                    <h4 className="text-[11px] uppercase tracking-wider text-slate-500 font-bold mb-3 flex items-center gap-2">
                      <BookOpen className="w-4 h-4 text-emerald-600 shrink-0" /> Announcements & Notices
                    </h4>
                    <div className="space-y-2">
                      {filteredNotices.map((n) => (
                        <a
                          key={n.id}
                          href={n.link || "#"}
                          onClick={() => setIsOpen(false)}
                          className="group flex items-center justify-between p-3.5 sm:p-4 rounded-xl bg-slate-50/70 hover:bg-emerald-50/80 border border-slate-200/80 hover:border-emerald-200 transition-all duration-200 text-slate-900 cursor-pointer"
                        >
                          <div>
                            <p className="font-semibold text-xs md:text-sm text-slate-900 group-hover:text-emerald-800 transition-colors">
                              {n.title}
                            </p>
                            <span className="text-[10px] text-slate-500 font-medium mt-0.5 block">
                              {n.date} • {n.category}
                            </span>
                          </div>
                          <ArrowRight className="w-4 h-4 text-slate-400 group-hover:text-emerald-600 group-hover:translate-x-1 transition-all shrink-0 ml-3" />
                        </a>
                      ))}
                    </div>
                  </div>
                )}
              </div>

              {/* Bottom Quick Help Bar */}
              <div className="px-5 py-3 bg-slate-50 border-t border-slate-100 flex items-center justify-between text-[11px] text-slate-500 font-medium">
                <span>Press <kbd className="font-mono bg-white border border-slate-200 px-1.5 py-0.5 rounded shadow-2xs text-slate-700">ESC</kbd> to close</span>
                <span className="text-sky-600 font-semibold">{totalResults} Results Found</span>
              </div>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    </>
  );
}
