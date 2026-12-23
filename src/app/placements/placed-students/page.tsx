"use client";

import { useState, useMemo } from "react";
import SmoothScroll from "@/components/layout/SmoothScroll";
import Navbar from "@/components/layout/Navbar";
import Footer from "@/components/layout/Footer";
import AiAdmissionAssistant from "@/components/ai/AiAdmissionAssistant";
import {
  GraduationCap,
  Search,
  Building2,
  Users,
  Award,
  ChevronUp,
  ChevronDown,
  Info,
  CheckCircle2,
} from "lucide-react";
import { EXACT_PLACED_STUDENTS, ExactDeptPlacement } from "@/data/exactPlacedStudentsData";

export default function PlacedStudentsPage() {
  const batchSlugs = ["2017-2021", "2018-2022", "2019-2023", "2020-2024", "2021-2025"];
  const [selectedBatch, setSelectedBatch] = useState<string>("2017-2021");
  const [selectedDept, setSelectedDept] = useState<string>("ALL");
  const [searchQuery, setSearchQuery] = useState<string>("");
  const [sortField, setSortField] = useState<"name" | "package" | "company">("package");
  const [sortDirection, setSortDirection] = useState<"asc" | "desc">("desc");

  const currentBatchData = EXACT_PLACED_STUDENTS[selectedBatch];

  // Reset department & search when switching batch
  const handleBatchChange = (slug: string) => {
    setSelectedBatch(slug);
    setSelectedDept("ALL");
    setSearchQuery("");
  };

  const toggleSort = (field: "name" | "package" | "company") => {
    if (sortField === field) {
      setSortDirection((prev) => (prev === "asc" ? "desc" : "asc"));
    } else {
      setSortField(field);
      setSortDirection("desc");
    }
  };

  const getPackageStyle = (lpa: number) => {
    if (lpa >= 3.0) {
      return "text-emerald-700 font-extrabold bg-emerald-50 border-emerald-200";
    } else {
      return "text-amber-800 font-bold bg-amber-50/80 border-amber-200";
    }
  };

  return (
    <SmoothScroll>
      <div className="min-h-screen bg-slate-50 text-slate-900 font-sans">
        <Navbar />

        {/* SECTION 1: HERO BANNER */}
        <div className="bg-gradient-to-r from-slate-950 via-slate-900 to-sky-950 pt-20 pb-20 border-b border-slate-800 text-white relative overflow-hidden">
          <div className="max-w-7xl mx-auto px-4 md:px-6 text-center space-y-4 relative z-10">
            <div className="inline-flex items-center gap-2 px-3.5 py-1 rounded-full bg-sky-500/10 border border-sky-500/30 text-sky-400 text-xs font-mono font-bold uppercase tracking-wider">
              <GraduationCap className="w-3.5 h-3.5" /> STUDENT SUCCESS RECORDS
            </div>
            <h1 className="text-4xl md:text-6xl font-extrabold font-heading text-white uppercase tracking-tight">
              MEET OUR <span className="text-sky-400">PLACED ACHIEVERS</span>
            </h1>
            <p className="text-slate-300 text-xs md:text-sm max-w-2xl mx-auto font-light leading-relaxed">
              Celebrating our students placed across Tier-1 software giants, core engineering MNCs, and corporate houses — batch by batch.
            </p>
          </div>
        </div>

        {/* SECTION 2: BATCH YEAR SELECTOR (PILL TABS) */}
        <div className="sticky top-20 z-30 bg-slate-900/98 backdrop-blur-md border-b border-slate-800 py-3.5 px-4 md:px-6">
          <div className="max-w-7xl mx-auto flex flex-col md:flex-row items-center justify-between gap-4">
            {/* Batch Pill Tabs */}
            <div
              className="flex items-center gap-2 overflow-x-auto w-full md:w-auto custom-scrollbar pb-1 md:pb-0"
              role="tablist"
              aria-label="Batch Year Selection"
            >
              {batchSlugs.map((slug) => {
                const batch = EXACT_PLACED_STUDENTS[slug];
                const isActive = selectedBatch === slug;
                return (
                  <button
                    key={slug}
                    role="tab"
                    aria-selected={isActive}
                    onClick={() => handleBatchChange(slug)}
                    className={`px-5 py-2 rounded-full text-xs font-bold font-heading transition-all cursor-pointer whitespace-nowrap border ${
                      isActive
                        ? "bg-sky-500 text-slate-950 border-sky-400 shadow-md font-extrabold"
                        : "bg-slate-800 text-slate-300 border-slate-700 hover:text-white hover:border-slate-500"
                    }`}
                  >
                    Batch {batch.batchLabel}
                  </button>
                );
              })}
            </div>

            {/* Global Search Input (only if batch is compiled) */}
            {currentBatchData?.isCompiled && (
              <div className="relative w-full md:w-72">
                <Search className="w-4 h-4 text-slate-400 absolute left-3.5 top-1/2 -translate-y-1/2" />
                <input
                  type="text"
                  placeholder="Search by name or company..."
                  value={searchQuery}
                  onChange={(e) => setSearchQuery(e.target.value)}
                  className="w-full bg-slate-950 border border-slate-700 text-slate-200 text-xs rounded-full pl-9 pr-4 py-2 focus:outline-none focus:border-sky-400 transition-colors placeholder:text-slate-500"
                />
              </div>
            )}
          </div>
        </div>

        {/* MAIN CONTENT AREA */}
        <section className="py-16 max-w-7xl mx-auto px-4 md:px-6 space-y-12">
          {/* SECTION 5: UNCOMPILED PLACEHOLDER STATE FOR 2020-2024 & 2021-2025 */}
          {!currentBatchData?.isCompiled ? (
            <div className="p-12 md:p-16 rounded-3xl bg-white border border-slate-200 shadow-sm text-center space-y-4 max-w-2xl mx-auto">
              <div className="w-16 h-16 rounded-2xl bg-amber-50 text-amber-600 border border-amber-200 flex items-center justify-center mx-auto">
                <Info className="w-8 h-8" />
              </div>
              <h3 className="text-xl font-bold font-heading text-slate-900">
                Batch {currentBatchData.batchLabel} Placement Verification In Progress
              </h3>
              <p className="text-xs md:text-sm text-slate-600 font-light leading-relaxed">
                Placement records for this batch are currently being compiled and verified by the AEC Training &amp; Placement Cell and will be published shortly.
              </p>
            </div>
          ) : (
            <>
              {/* SECTION 3: DEPARTMENT SUB-TABS (WITHIN BATCH) */}
              <div className="flex items-center gap-2 overflow-x-auto pb-2 custom-scrollbar">
                <span className="text-xs font-bold text-slate-500 font-heading shrink-0 mr-1">
                  Department Filter:
                </span>
                <button
                  onClick={() => setSelectedDept("ALL")}
                  className={`px-4 py-1.5 rounded-full text-xs font-bold font-heading transition-all cursor-pointer whitespace-nowrap border ${
                    selectedDept === "ALL"
                      ? "bg-slate-900 text-white border-slate-800 shadow-xs"
                      : "bg-white text-slate-700 border-slate-200 hover:bg-slate-100"
                  }`}
                >
                  All Departments ({currentBatchData.totalPlaced})
                </button>

                {currentBatchData.departments.map((dept) => (
                  <button
                    key={dept.deptCode}
                    onClick={() => setSelectedDept(dept.deptCode)}
                    className={`px-4 py-1.5 rounded-full text-xs font-bold font-heading transition-all cursor-pointer whitespace-nowrap border ${
                      selectedDept === dept.deptCode
                        ? "bg-slate-900 text-white border-slate-800 shadow-xs"
                        : "bg-white text-slate-700 border-slate-200 hover:bg-slate-100"
                    }`}
                  >
                    {dept.deptCode} ({dept.totalPlaced})
                  </button>
                ))}
              </div>

              {/* SECTION 4: DEPARTMENT TABLES */}
              <div className="space-y-12">
                {currentBatchData.departments.map((deptGroup) => {
                  if (selectedDept !== "ALL" && selectedDept !== deptGroup.deptCode) return null;

                  // Filter & Sort
                  const filtered = deptGroup.records.filter((rec) => {
                    const q = searchQuery.toLowerCase();
                    return (
                      rec.name.toLowerCase().includes(q) ||
                      rec.company.toLowerCase().includes(q) ||
                      rec.regNo.toLowerCase().includes(q)
                    );
                  });

                  filtered.sort((a, b) => {
                    if (sortField === "package") {
                      return sortDirection === "desc"
                        ? b.packageLpa - a.packageLpa
                        : a.packageLpa - b.packageLpa;
                    } else if (sortField === "name") {
                      return sortDirection === "desc"
                        ? b.name.localeCompare(a.name)
                        : a.name.localeCompare(b.name);
                    } else {
                      return sortDirection === "desc"
                        ? b.company.localeCompare(a.company)
                        : a.company.localeCompare(b.company);
                    }
                  });

                  return (
                    <div
                      key={deptGroup.deptCode}
                      className="p-6 md:p-8 rounded-3xl bg-white border border-slate-200 shadow-sm space-y-6"
                    >
                      {/* Department Summary Strip Header */}
                      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 border-b border-slate-100 pb-4">
                        <div>
                          <h2 className="text-xl font-bold font-heading text-slate-900">
                            {deptGroup.deptName}
                          </h2>
                          <p className="text-xs text-slate-500 mt-0.5 font-light">
                            Official verified student placement roster for Batch {currentBatchData.batchLabel}
                          </p>
                        </div>

                        <div className="flex items-center gap-2 shrink-0">
                          <span className="text-xs font-mono font-bold text-sky-700 bg-sky-50 px-3 py-1 rounded-full border border-sky-200">
                            Total Placed: {deptGroup.totalPlaced}
                          </span>
                          <span className="text-xs font-mono font-bold text-amber-700 bg-amber-50 px-3 py-1 rounded-full border border-amber-200">
                            Highest Package: {deptGroup.highestPackage}
                          </span>
                        </div>
                      </div>

                      {/* Sticky Table Container */}
                      <div className="overflow-hidden rounded-2xl border border-slate-200 shadow-xs">
                        <div className="overflow-x-auto custom-scrollbar">
                          <table className="w-full text-left border-collapse text-xs md:text-sm">
                            <thead>
                              <tr className="bg-slate-900 text-white font-heading font-bold uppercase tracking-wider">
                                <th className="p-4 w-16 text-center">S.No</th>
                                <th className="p-4 whitespace-nowrap">Register No.</th>
                                <th
                                  className="p-4 cursor-pointer hover:text-sky-400 transition-colors whitespace-nowrap"
                                  onClick={() => toggleSort("name")}
                                >
                                  <div className="flex items-center gap-1.5">
                                    <span>Name of the Student</span>
                                    {sortField === "name" && (
                                      sortDirection === "asc" ? <ChevronUp className="w-4 h-4 text-sky-400" /> : <ChevronDown className="w-4 h-4 text-sky-400" />
                                    )}
                                  </div>
                                </th>
                                <th
                                  className="p-4 cursor-pointer hover:text-sky-400 transition-colors whitespace-nowrap"
                                  onClick={() => toggleSort("company")}
                                >
                                  <div className="flex items-center gap-1.5">
                                    <span>Company Name</span>
                                    {sortField === "company" && (
                                      sortDirection === "asc" ? <ChevronUp className="w-4 h-4 text-sky-400" /> : <ChevronDown className="w-4 h-4 text-sky-400" />
                                    )}
                                  </div>
                                </th>
                                <th
                                  className="p-4 text-right cursor-pointer hover:text-sky-400 transition-colors whitespace-nowrap"
                                  onClick={() => toggleSort("package")}
                                >
                                  <div className="flex items-center justify-end gap-1.5">
                                    <span>Package</span>
                                    {sortField === "package" && (
                                      sortDirection === "asc" ? <ChevronUp className="w-4 h-4 text-sky-400" /> : <ChevronDown className="w-4 h-4 text-sky-400" />
                                    )}
                                  </div>
                                </th>
                              </tr>
                            </thead>
                            <tbody className="divide-y divide-slate-200 font-medium">
                              {filtered.length > 0 ? (
                                filtered.map((row, idx) => (
                                  <tr
                                    key={idx}
                                    className={`transition-colors hover:bg-sky-50/60 ${
                                      idx % 2 === 0 ? "bg-white" : "bg-slate-50/70"
                                    }`}
                                  >
                                    <td className="p-4 text-center font-mono font-bold text-slate-500">
                                      {row.sNo}
                                    </td>
                                    <td className="p-4 font-mono font-bold text-slate-700 whitespace-nowrap">
                                      {row.regNo}
                                    </td>
                                    <td className="p-4 font-bold text-slate-900 font-heading">
                                      {row.name}
                                    </td>
                                    <td className="p-4 font-bold text-slate-800 font-heading">
                                      <div className="flex items-center gap-2">
                                        <div className="w-6 h-6 rounded-md bg-slate-900 text-sky-400 text-[10px] font-black font-mono flex items-center justify-center shrink-0 border border-slate-800">
                                          {row.company[0]}
                                        </div>
                                        <span>{row.company}</span>
                                      </div>
                                    </td>
                                    <td className="p-4 text-right whitespace-nowrap">
                                      <span
                                        className={`inline-block px-3 py-1 rounded-full text-xs font-mono border ${getPackageStyle(
                                          row.packageLpa
                                        )}`}
                                      >
                                        {row.packageText}
                                      </span>
                                    </td>
                                  </tr>
                                ))
                              ) : (
                                <tr>
                                  <td colSpan={5} className="p-8 text-center text-slate-500 font-light text-xs">
                                    No student records found matching "{searchQuery}".
                                  </td>
                                </tr>
                              )}
                            </tbody>
                          </table>
                        </div>
                      </div>
                    </div>
                  );
                })}
              </div>

              {/* FOOTNOTE */}
              <div className="text-center pt-4">
                <p className="text-xs font-mono text-slate-500">
                  * Records maintained by AEC Training &amp; Placement Cell
                </p>
              </div>
            </>
          )}
        </section>

        <Footer />
        <AiAdmissionAssistant />
      </div>
    </SmoothScroll>
  );
}
