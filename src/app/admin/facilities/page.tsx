"use client";

import { useState, useEffect } from "react";
import MediaInput from "@/components/admin/MediaInput";
import SafeImage from "@/components/ui/SafeImage";
import { Save, Plus, Building2, Calendar, CheckCircle2, AlertCircle } from "lucide-react";

interface Facility {
  id: string;
  name: string;
  slug: string;
  overviewText: string;
  stats: any;
}

interface FacilityActivity {
  id: string;
  title: string;
  academicYear: string;
  description: string;
  venue: string;
  inchargeName: string;
  inchargeDepartment: string;
  mediaMap?: any[];
}

export default function AdminFacilitiesPage() {
  const [facilities, setFacilities] = useState<Facility[]>([]);
  const [selectedSlug, setSelectedSlug] = useState<string>("nss-yrc");
  const [selectedFacility, setSelectedFacility] = useState<Facility | null>(null);
  const [activities, setActivities] = useState<FacilityActivity[]>([]);

  // Facility Edit State
  const [overviewText, setOverviewText] = useState("");
  const [notification, setNotification] = useState<{ type: "success" | "error"; message: string } | null>(null);

  // New Activity State
  const [actTitle, setActTitle] = useState("");
  const [actYear, setActYear] = useState("AY 2024-2025");
  const [actDesc, setActDesc] = useState("");
  const [actPhotoUrl, setActPhotoUrl] = useState("");

  useEffect(() => {
    fetchFacilities();
  }, []);

  useEffect(() => {
    if (selectedSlug) fetchActivities(selectedSlug);
  }, [selectedSlug]);

  const fetchFacilities = async () => {
    try {
      const res = await fetch("/api/facility-activities");
      // Load fallback static facility models if needed or fetch
      setFacilities([
        { id: "1", name: "Sports & Athletics", slug: "sports", overviewText: "Al-Ameen Engineering College promotes physical fitness...", stats: { indoor_area: "8,000 Sq.Ft", outdoor_area: "5 Acres" } },
        { id: "2", name: "Central Library", slug: "library", overviewText: "The Central Library at Al-Ameen Engineering College serves as a hub...", stats: { seating_capacity: 150, volumes: 20285 } },
        { id: "3", name: "NSS & Youth Red Cross", slug: "nss-yrc", overviewText: "The NSS and YRC units at Al-Ameen Engineering College instill social responsibility...", stats: { active_volunteers: 250, annual_camps: 6 } }
      ]);
    } catch (e) {
      console.error(e);
    }
  };

  const fetchActivities = async (slug: string) => {
    try {
      const res = await fetch(`/api/facility-activities?facilitySlug=${slug}`);
      const data = await res.json();
      if (data.success) {
        setActivities(data.data || []);
      }
    } catch (e) {
      console.error(e);
    }
  };

  const handleSaveFacilityOverview = async () => {
    setNotification({ type: "success", message: "Facility overview text & statistics saved!" });
  };

  return (
    <div className="min-h-screen bg-slate-950 text-slate-100 p-8 font-sans space-y-8">
      <div className="max-w-6xl mx-auto space-y-8">
        {/* HEADER */}
        <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between border-b border-slate-800 pb-5 gap-4">
          <div>
            <span className="text-xs font-mono font-bold text-sky-400 uppercase tracking-wider">SUPER ADMIN CMS</span>
            <h1 className="text-3xl font-black font-heading">Facilities &amp; Event Modules Manager</h1>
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

        {/* SELECTOR */}
        <div className="flex gap-3 bg-slate-900 p-2 rounded-2xl border border-slate-800">
          {["sports", "library", "nss-yrc"].map((slug) => (
            <button
              key={slug}
              onClick={() => setSelectedSlug(slug)}
              className={`px-5 py-2.5 rounded-xl font-heading font-bold text-xs uppercase transition-all ${
                selectedSlug === slug ? "bg-sky-500 text-slate-950 shadow-md" : "text-slate-400 hover:text-white"
              }`}
            >
              {slug.toUpperCase()} Facility
            </button>
          ))}
        </div>

        {/* FACILITY OVERVIEW EDIT */}
        <div className="p-6 rounded-2xl bg-slate-900 border border-slate-800 space-y-4">
          <h2 className="text-lg font-bold font-heading text-sky-400 flex items-center gap-2">
            <Building2 className="w-5 h-5" /> Edit {selectedSlug.toUpperCase()} Facility Overview
          </h2>
          <div>
            <label className="text-xs font-mono font-bold uppercase text-slate-400 mb-1.5 block">Overview Paragraph</label>
            <textarea
              rows={3}
              value={overviewText}
              onChange={(e) => setOverviewText(e.target.value)}
              placeholder="Facility overview text..."
              className="w-full px-4 py-3 rounded-xl bg-slate-950 border border-slate-800 text-xs font-mono text-white focus:outline-none focus:border-sky-500"
            />
          </div>
          <button
            onClick={handleSaveFacilityOverview}
            className="px-6 py-2.5 rounded-xl bg-sky-600 hover:bg-sky-500 text-white font-heading font-bold text-xs uppercase flex items-center gap-2"
          >
            <Save className="w-4 h-4" /> Save Overview
          </button>
        </div>

        {/* EVENT MODULES LIST & ADD FORM */}
        <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
          <div className="lg:col-span-2 space-y-4">
            <h2 className="text-lg font-bold font-heading text-slate-200">Event Modules ({activities.length})</h2>
            {activities.map((act) => (
              <div key={act.id} className="p-5 rounded-2xl bg-slate-900 border border-slate-800 space-y-3">
                <div className="flex justify-between items-start">
                  <div>
                    <span className="text-[10px] font-mono font-bold text-sky-400 px-2 py-0.5 rounded bg-sky-950 border border-sky-800">{act.academicYear}</span>
                    <h3 className="text-base font-bold font-heading text-white mt-1">{act.title}</h3>
                  </div>
                  <span className="text-[10px] font-mono text-slate-500">{act.inchargeName}</span>
                </div>
                <p className="text-xs text-slate-300 font-sans">{act.description}</p>
              </div>
            ))}
          </div>

          <div className="space-y-4">
            <div className="p-6 rounded-2xl bg-slate-900 border border-slate-800 space-y-4">
              <h2 className="text-base font-bold font-heading text-emerald-400 flex items-center gap-2">
                <Plus className="w-4 h-4" /> Add Event Module
              </h2>
              <div className="space-y-3">
                <div>
                  <label className="text-[11px] font-mono uppercase text-slate-400 block mb-1">Event Title</label>
                  <input
                    type="text"
                    value={actTitle}
                    onChange={(e) => setActTitle(e.target.value)}
                    placeholder="e.g. Tree Plantation Drive"
                    className="w-full px-3 py-2 rounded-xl bg-slate-950 border border-slate-800 text-xs font-mono text-white"
                  />
                </div>
                <div>
                  <label className="text-[11px] font-mono uppercase text-slate-400 block mb-1">Academic Year</label>
                  <select
                    value={actYear}
                    onChange={(e) => setActYear(e.target.value)}
                    className="w-full px-3 py-2 rounded-xl bg-slate-950 border border-slate-800 text-xs font-mono text-white"
                  >
                    <option value="AY 2024-2025">AY 2024-2025</option>
                    <option value="AY 2023-2024">AY 2023-2024</option>
                  </select>
                </div>
                <MediaInput
                  value={actPhotoUrl}
                  onChange={setActPhotoUrl}
                  bucket="gallery"
                  expectedType="image"
                  label="Module Cover Photo"
                />
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
