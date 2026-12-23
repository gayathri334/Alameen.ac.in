"use client";

import { useState, useMemo } from "react";
import SmoothScroll from "@/components/layout/SmoothScroll";
import Navbar from "@/components/layout/Navbar";
import Footer from "@/components/layout/Footer";
import AiAdmissionAssistant from "@/components/ai/AiAdmissionAssistant";
import {
  GraduationCap,
  Search,
  Download,
  ArrowLeft,
  ArrowRight,
  Building2,
  Users,
  Award,
  ChevronUp,
  ChevronDown,
  Filter,
} from "lucide-react";
import Link from "next/link";
import { PLACED_STUDENTS_BATCH_DATA, DepartmentPlacementGroup, PlacedStudentRecord } from "@/data/placedStudentsData";
import { notFound } from "next/navigation";

interface BatchYearPageProps {
  params: {
    "batch-year": string;
  };
}

export default function BatchYearPage({ params }: BatchYearPageProps) {
  const batchSlug = params["batch-year"];
  const batchData = PLACED_STUDENTS_BATCH_DATA[batchSlug];

  if (!batchData) {
    notFound();
  }

  const [activeDept, setActiveDept] = useState<string>("ALL");
  const [searchQuery, setSearchQuery] = useState<string>("");
  const [sortField, setSortField] = useState<"name" | "package" | "company">("package");
  const [sortDirection, setSortDirection] = useState<"asc" | "desc">("desc");

  const depts = batchData.departments;

  // Filter & Sort helper
  const processedDepartments = useMemo(() => {
    return depts.map((deptGroup) => {
      let filtered = deptGroup.records.filter((rec) => {
        const query = searchQuery.toLowerCase();
        return (
          rec.name.toLowerCase().includes(query) ||
          rec.company.toLowerCase().includes(query) ||
          (rec.regNo && rec.regNo.toLowerCase().includes(query))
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

      return {
        ...deptGroup,
        filteredRecords: filtered,
      };
    });
  }, [depts, searchQuery, sortField, sortDirection]);

  // Navigation Slugs
  const batchOrder = ["2017-2021", "2018-2022", "2019-2023", "2020-2024", "2021-2025"];
  const currentIdx = batchOrder.indexOf(batchSlug);
  const prevBatch = currentIdx > 0 ? batchOrder[currentIdx - 1] : null;
  const nextBatch = currentIdx < batchOrder.length - 1 ? batchOrder[currentIdx + 1] : null;

  const toggleSort = (field: "name" | "package" | "company") => {
    if (sortField === field) {
      setSortDirection((prev) => (prev === "asc" ? "desc" : "asc"));
    } else {
      setSortField(field);
      setSortDirection("desc");
    }
  };

  const getPackageBadgeClass = (lpa: number) => {
    if (lpa >= 3.0) {
      return "bg-emerald-50 text-emerald-700 border-emerald-300 font-extrabold";
    } else if (lpa >= 2.0) {
      return "bg-sky-50 text-sky-700 border-sky-300 font-bold";
    } else {
      return "bg-slate-100 text-slate-700 border-slate-300 font-medium";
    }
  };

  return (
    <SmoothScroll>
      <div className="min-h-screen bg-slate-50 text-slate-900 font-sans">
        <Navbar />

        {/* HERO BANNER */}
        <div className="bg-gradient-to-r from-slate-950 via-slate-900 to-sky-950 pt-20 pb-20 border-b border-slate-800 text-white relative overflow-hidden">
          <div className="max-w-7xl mx-auto px-4 md:px-6 space-y-4">
            {/* Breadcrumb */}
            <div className="flex items-center gap-2 text-xs font-mono text-slate-400">
              <Link href="/placements/placed-students" className="hover:text-sky-400 transition-colors">
                Placed Students
              </Link>
              <span>/</span>
              <span className="text-sky-400 font-bold">{batchData.batchLabel}</span>
            </div>

            <h1 className="text-3xl md:text-5xl font-extrabold font-heading text-white uppercase tracking-tight">
              Batch <span className="text-sky-400">{batchData.batchLabel}</span> Placement Records
            </h1>

            {/* Summary Stat Strip */}
            <div className="grid grid-cols-2 sm:grid-cols-4 gap-4 pt-4">
              <div className="p-4 rounded-2xl bg-slate-900/90 border border-slate-800 flex items-center gap-3">
                <div className="p-2.5 rounded-xl bg-sky-500/10 text-sky-400">
                  <Users className="w-5 h-5" />
                </div>
                <div>
                  <div className="text-lg font-black font-mono text-white">{batchData.totalPlaced}</div>
                  <div className="text-[11px] text-slate-400">Total Students Placed</div>
                </div>
              </div>

              <div className="p-4 rounded-2xl bg-slate-900/90 border border-slate-800 flex items-center gap-3">
                <div className="p-2.5 rounded-xl bg-amber-500/10 text-amber-400">
                  <Award className="w-5 h-5" />
                </div>
                <div>
                  <div className="text-lg font-black font-mono text-amber-400">{batchData.highestPackage}</div>
                  <div className="text-[11px] text-slate-400">Highest Package</div>
                </div>
              </div>

              <div className="p-4 rounded-2xl bg-slate-900/90 border border-slate-800 flex items-center gap-3">
                <div className="p-2.5 rounded-xl bg-emerald-500/10 text-emerald-400">
                  <Building2 className="w-5 h-5" />
                </div>
                <div>
                  <div className="text-lg font-black font-mono text-emerald-400 truncate max-w-[110px]">{batchData.topCompany}</div>
                  <div className="text-[11px] text-slate-400">Top Recruiter</div>
                </div>
              </div>

              <div className="p-4 rounded-2xl bg-slate-900/90 border border-slate-800 flex items-center gap-3">
                <div className="p-2.5 rounded-xl bg-purple-500/10 text-purple-400">
                  <GraduationCap className="w-5 h-5" />
                </div>
                <div>
                  <div className="text-lg font-black font-mono text-purple-400">{depts.length}</div>
                  <div className="text-[11px] text-slate-400">Departments</div>
                </div>
              </div>
            </div>
          </div>
        </div>

        {/* STICKY BAR: DEPARTMENT TABS & SEARCH */}
        <div className="sticky top-20 z-30 bg-slate-900/98 backdrop-blur-md border-b border-slate-800 py-3.5 px-4 md:px-6">
          <div className="max-w-7xl mx-auto flex flex-col sm:flex-row items-center justify-between gap-4">
            {/* Horizontal Department Tabs */}
            <div className="flex items-center gap-2 overflow-x-auto w-full sm:w-auto custom-scrollbar pb-1 sm:pb-0">
              <button
                onClick={() => setActiveDept("ALL")}
                className={`px-4 py-1.5 rounded-full text-xs font-bold font-heading transition-all cursor-pointer whitespace-nowrap border ${
                  activeDept === "ALL"
                    ? "bg-sky-500 text-slate-950 border-sky-400 shadow-md"
                    : "bg-slate-800 text-slate-300 border-slate-700 hover:text-white"
                }`}
              >
                All Departments
              </button>
              {depts.map((d) => (
                <button
                  key={d.deptCode}
                  onClick={() => {
                    setActiveDept(d.deptCode);
                    const el = document.getElementById(`dept-${d.deptCode}`);
                    if (el) el.scrollIntoView({ behavior: "smooth" });
                  }}
                  className={`px-4 py-1.5 rounded-full text-xs font-bold font-heading transition-all cursor-pointer whitespace-nowrap border ${
                    activeDept === d.deptCode
                      ? "bg-sky-500 text-slate-950 border-sky-400 shadow-md"
                      : "bg-slate-800 text-slate-300 border-slate-700 hover:text-white"
                  }`}
                >
                  {d.deptCode} ({d.totalPlaced})
                </button>
              ))}
            </div>

            {/* Global Search Input */}
            <div className="relative w-full sm:w-72">
              <Search className="w-4 h-4 text-slate-400 absolute left-3 top-1/2 -translate-y-1/2" />
              <input
                type="text"
                placeholder="Search name or company..."
                value={searchQuery}
                onChange={(e) => setSearchQuery(e.target.value)}
                className="w-full bg-slate-950 border border-slate-700 text-slate-200 text-xs rounded-full pl-9 pr-4 py-1.5 focus:outline-none focus:border-sky-400 transition-colors placeholder:text-slate-500"
              />
            </div>
          </div>
        </div>

        {/* DEPARTMENT TABLES SECTION */}
        <section className="py-16 max-w-7xl mx-auto px-4 md:px-6 space-y-16">
          {processedDepartments.map((deptGroup) => {
            if (activeDept !== "ALL" && activeDept !== deptGroup.deptCode) return null;

            return (
              <div
                key={deptGroup.deptCode}
                id={`dept-${deptGroup.deptCode}`}
                className="scroll-mt-36 p-6 md:p-8 rounded-3xl bg-white border border-slate-200 shadow-sm space-y-6"
              >
                {/* Department Header */}
                <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 border-b border-slate-100 pb-4">
                  <div>
                    <h2 className="text-xl font-bold font-heading text-slate-900">
                      {deptGroup.deptName}
                    </h2>
                    <p className="text-xs text-slate-500 mt-0.5">
                      Batch {batchData.batchLabel} Placement Roster
                    </p>
                  </div>
                  <span className="text-xs font-mono font-bold text-sky-700 bg-sky-50 px-3.5 py-1.5 rounded-full border border-sky-200 shrink-0 self-start sm:self-auto">
                    {deptGroup.totalPlaced} Placed Graduates
                  </span>
                </div>

                {/* Table Container */}
                <div className="overflow-hidden rounded-2xl border border-slate-200 shadow-xs">
                  <div className="overflow-x-auto">
                    <table className="w-full text-left border-collapse text-xs md:text-sm">
                      <thead>
                        <tr className="bg-slate-900 text-white font-heading font-bold uppercase tracking-wider">
                          <th className="p-4 w-16">S.No</th>
                          <th className="p-4">Register No.</th>
                          <th
                            className="p-4 cursor-pointer hover:text-sky-400 transition-colors"
                            onClick={() => toggleSort("name")}
                          >
                            <div className="flex items-center gap-1.5">
                              <span>Student Name</span>
                              {sortField === "name" && (
                                sortDirection === "asc" ? <ChevronUp className="w-4 h-4" /> : <ChevronDown className="w-4 h-4" />
                              )}
                            </div>
                          </th>
                          <th
                            className="p-4 cursor-pointer hover:text-sky-400 transition-colors"
                            onClick={() => toggleSort("company")}
                          >
                            <div className="flex items-center gap-1.5">
                              <span>Recruiting Company</span>
                              {sortField === "company" && (
                                sortDirection === "asc" ? <ChevronUp className="w-4 h-4" /> : <ChevronDown className="w-4 h-4" />
                              )}
                            </div>
                          </th>
                          <th
                            className="p-4 text-right cursor-pointer hover:text-sky-400 transition-colors"
                            onClick={() => toggleSort("package")}
                          >
                            <div className="flex items-center justify-end gap-1.5">
                              <span>Package (LPA)</span>
                              {sortField === "package" && (
                                sortDirection === "asc" ? <ChevronUp className="w-4 h-4" /> : <ChevronDown className="w-4 h-4" />
                              )}
                            </div>
                          </th>
                        </tr>
                      </thead>
                      <tbody className="divide-y divide-slate-200 font-medium">
                        {deptGroup.filteredRecords.length > 0 ? (
                          deptGroup.filteredRecords.map((rec, i) => (
                            <tr
                              key={i}
                              className={`transition-colors hover:bg-sky-50/60 ${
                                i % 2 === 0 ? "bg-white" : "bg-slate-50/70"
                              }`}
                            >
                              <td className="p-4 font-mono font-bold text-slate-500">
                                {rec.sNo || i + 1}
                              </td>
                              <td className="p-4 font-mono font-bold text-slate-700">
                                {rec.regNo || "—"}
                              </td>
                              <td className="p-4 font-bold text-slate-900 font-heading">
                                {rec.name}
                              </td>
                              <td className="p-4 font-semibold text-slate-800">
                                {rec.company}
                              </td>
                              <td className="p-4 text-right">
                                <span
                                  className={`inline-block px-3 py-1 rounded-full text-xs font-mono border ${getPackageBadgeClass(
                                    rec.packageLpa
                                  )}`}
                                >
                                  {rec.packageText}
                                </span>
                              </td>
                            </tr>
                          ))
                        ) : (
                          <tr>
                            <td colSpan={5} className="p-8 text-center text-slate-500 font-light text-xs">
                              No placement records found matching "{searchQuery}".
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

          {/* PAGE FOOTER: PDF DOWNLOAD & PREV/NEXT BATCH NAVIGATION */}
          <div className="p-8 rounded-3xl bg-slate-900 text-white border border-slate-800 space-y-8 shadow-xl">
            <div className="flex flex-col sm:flex-row items-center justify-between gap-6 border-b border-slate-800 pb-6">
              <div className="space-y-1 text-center sm:text-left">
                <h3 className="text-lg font-bold font-heading">Official Batch Roster PDF</h3>
                <p className="text-xs text-slate-400 font-light">
                  Download authenticated placement report for Batch {batchData.batchLabel}.
                </p>
              </div>
              <a
                href={batchData.pdfUrl || "#"}
                download
                className="inline-flex items-center gap-2 px-6 py-3 rounded-full bg-slate-800 text-sky-400 border border-sky-500/30 hover:bg-sky-500 hover:text-slate-950 text-xs font-bold uppercase tracking-wider transition-all cursor-pointer shrink-0"
              >
                <Download className="w-4 h-4" /> Download Full List (PDF)
              </a>
            </div>

            <div className="flex items-center justify-between gap-4">
              {prevBatch ? (
                <Link
                  href={`/placements/placed-students/${prevBatch}`}
                  className="inline-flex items-center gap-2 text-xs font-bold font-heading text-slate-300 hover:text-sky-400 transition-colors"
                >
                  <ArrowLeft className="w-4 h-4" /> Batch {prevBatch.replace("-", "–")}
                </Link>
              ) : (
                <div />
              )}

              <Link
                href="/placements/placed-students"
                className="text-xs font-mono font-bold text-sky-400 hover:underline"
              >
                View All Batches
              </Link>

              {nextBatch ? (
                <Link
                  href={`/placements/placed-students/${nextBatch}`}
                  className="inline-flex items-center gap-2 text-xs font-bold font-heading text-slate-300 hover:text-sky-400 transition-colors"
                >
                  Batch {nextBatch.replace("-", "–")} <ArrowRight className="w-4 h-4" />
                </Link>
              ) : (
                <div />
              )}
            </div>
          </div>
        </section>

        <Footer />
        <AiAdmissionAssistant />
      </div>
    </SmoothScroll>
  );
}
