"use client";

import { useState, useEffect } from "react";
import MediaInput from "@/components/admin/MediaInput";
import SafeImage from "@/components/ui/SafeImage";
import { Plus, Award, Briefcase, TrendingUp, CheckCircle2 } from "lucide-react";

interface PlacementStat {
  id?: string;
  academicYear: string;
  studentsPlaced: number;
  highestPackage: number;
  averagePackage: number;
}

interface Recruiter {
  id?: string;
  companyName: string;
  logoUrl: string;
  displayOrder: number;
}

export default function AdminPlacementsPage() {
  const [stats, setStats] = useState<PlacementStat[]>([
    { academicYear: "2024-2025", studentsPlaced: 185, highestPackage: 8.5, averagePackage: 4.2 },
    { academicYear: "2023-2024", studentsPlaced: 172, highestPackage: 7.8, averagePackage: 3.8 },
    { academicYear: "2022-2023", studentsPlaced: 160, highestPackage: 7.0, averagePackage: 3.6 }
  ]);

  const [recruiters, setRecruiters] = useState<Recruiter[]>([
    { companyName: "Besant Technologies", logoUrl: "https://besanttechnologies.com/wp-content/uploads/2020/01/besant-logo.png", displayOrder: 1 },
    { companyName: "GyanMatrix", logoUrl: "https://gyanmatrix.com/wp-content/uploads/2021/04/gmx-logo.png", displayOrder: 2 },
    { companyName: "Foxconn", logoUrl: "https://upload.wikimedia.org/wikipedia/commons/e/e1/Foxconn_logo.svg", displayOrder: 3 }
  ]);

  // Form state
  const [companyName, setCompanyName] = useState("");
  const [logoUrl, setLogoUrl] = useState("");
  const [notification, setNotification] = useState<{ type: "success" | "error"; message: string } | null>(null);

  const handleAddRecruiter = (e: React.FormEvent) => {
    e.preventDefault();
    if (!companyName || !logoUrl) return;

    const newR: Recruiter = {
      companyName,
      logoUrl,
      displayOrder: recruiters.length + 1
    };

    setRecruiters([...recruiters, newR]);
    setCompanyName("");
    setLogoUrl("");
    setNotification({ type: "success", message: `Added ${companyName} to corporate recruiters list!` });
  };

  return (
    <div className="min-h-screen bg-slate-950 text-slate-100 p-8 font-sans space-y-8">
      <div className="max-w-6xl mx-auto space-y-8">
        {/* HEADER */}
        <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between border-b border-slate-800 pb-5 gap-4">
          <div>
            <span className="text-xs font-mono font-bold text-sky-400 uppercase tracking-wider">SUPER ADMIN CMS</span>
            <h1 className="text-3xl font-black font-heading">Placement Statistics &amp; Recruiters Manager</h1>
          </div>
        </div>

        {notification && (
          <div className="p-4 rounded-2xl bg-emerald-950/80 border border-emerald-500/50 text-emerald-200 text-xs font-mono flex items-center justify-between">
            <div className="flex items-center gap-2">
              <CheckCircle2 className="w-5 h-5 text-emerald-400" />
              <span>{notification.message}</span>
            </div>
            <button onClick={() => setNotification(null)} className="text-slate-400 hover:text-white">Dismiss</button>
          </div>
        )}

        {/* PLACEMENT STATS OVERVIEW */}
        <div className="space-y-4">
          <h2 className="text-lg font-bold font-heading text-sky-400 flex items-center gap-2">
            <TrendingUp className="w-5 h-5" /> Yearly Placement Performance Statistics
          </h2>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
            {stats.map((s, idx) => (
              <div key={idx} className="p-5 rounded-2xl bg-slate-900 border border-slate-800 space-y-2">
                <span className="text-[10px] font-mono font-bold text-sky-400 px-2 py-0.5 rounded bg-sky-950 border border-sky-800">{s.academicYear}</span>
                <div className="flex items-baseline justify-between pt-1">
                  <span className="text-2xl font-black font-heading text-white">{s.studentsPlaced}</span>
                  <span className="text-xs font-mono text-slate-400">Students Placed</span>
                </div>
                <div className="flex justify-between text-xs font-mono text-slate-400 pt-2 border-t border-slate-800/80">
                  <span>Highest: <strong className="text-emerald-400">{s.highestPackage} LPA</strong></span>
                  <span>Avg: <strong className="text-sky-400">{s.averagePackage} LPA</strong></span>
                </div>
              </div>
            ))}
          </div>
        </div>

        {/* RECRUITERS MANAGER */}
        <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
          <div className="lg:col-span-2 space-y-4">
            <h2 className="text-lg font-bold font-heading text-slate-200 flex items-center gap-2">
              <Briefcase className="w-5 h-5 text-sky-400" /> Corporate Recruiter Partners ({recruiters.length})
            </h2>
            <div className="grid grid-cols-2 sm:grid-cols-3 gap-4">
              {recruiters.map((r, idx) => (
                <div key={idx} className="p-4 rounded-2xl bg-slate-900 border border-slate-800 space-y-3 text-center">
                  <div className="w-full h-20 rounded-xl bg-slate-950 flex items-center justify-center p-2 relative overflow-hidden border border-slate-800">
                    <SafeImage src={r.logoUrl} alt={r.companyName} fill className="object-contain p-2" />
                  </div>
                  <h3 className="text-xs font-bold font-heading text-slate-200 truncate">{r.companyName}</h3>
                </div>
              ))}
            </div>
          </div>

          <form onSubmit={handleAddRecruiter} className="p-6 rounded-2xl bg-slate-900 border border-slate-800 space-y-4">
            <h2 className="text-base font-bold font-heading text-emerald-400 flex items-center gap-2">
              <Plus className="w-4 h-4" /> Add Recruiter Partner
            </h2>

            <div>
              <label className="text-[11px] font-mono uppercase text-slate-400 block mb-1">Company Name</label>
              <input
                type="text"
                value={companyName}
                onChange={(e) => setCompanyName(e.target.value)}
                placeholder="e.g. Infosys / Wipro"
                className="w-full px-3 py-2 rounded-xl bg-slate-950 border border-slate-800 text-xs font-mono text-white"
              />
            </div>

            <MediaInput
              value={logoUrl}
              onChange={setLogoUrl}
              bucket="gallery"
              expectedType="image"
              label="Company Logo (Upload or External URL)"
            />

            <button
              type="submit"
              className="w-full py-2.5 rounded-xl bg-emerald-600 hover:bg-emerald-500 text-white font-heading font-bold text-xs uppercase"
            >
              Save Recruiter Partner
            </button>
          </form>
        </div>
      </div>
    </div>
  );
}
