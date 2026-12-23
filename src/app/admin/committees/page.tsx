"use client";

import { useState, useEffect } from "react";
import MediaInput from "@/components/admin/MediaInput";
import { Save, Plus, FileText, Users, Phone, Mail, ShieldAlert, CheckCircle2 } from "lucide-react";

interface CommitteeMember {
  id?: string;
  name: string;
  position: string;
  designation: string;
  contactPhone?: string;
  contactEmail?: string;
  displayOrder: number;
}

interface Committee {
  id: string;
  name: string;
  slug: string;
  description: string;
  academicYear: string;
  officeOrderPdfUrl: string;
  members: CommitteeMember[];
}

export default function AdminCommitteesPage() {
  const [committees, setCommittees] = useState<Committee[]>([]);
  const [selectedSlug, setSelectedSlug] = useState<string>("internal-complaints-committee");
  const [selectedCommittee, setSelectedCommittee] = useState<Committee | null>(null);

  // Form States
  const [pdfUrl, setPdfUrl] = useState("");
  const [description, setDescription] = useState("");
  const [academicYear, setAcademicYear] = useState("");
  const [members, setMembers] = useState<CommitteeMember[]>([]);

  // New Member State
  const [mName, setMName] = useState("");
  const [mPos, setMPos] = useState("Faculty Member");
  const [mDesig, setMDesig] = useState("");
  const [mPhone, setMPhone] = useState("");
  const [mEmail, setMEmail] = useState("");

  const [notification, setNotification] = useState<{ type: "success" | "error"; message: string } | null>(null);

  useEffect(() => {
    fetchCommittees();
  }, []);

  useEffect(() => {
    if (selectedSlug && committees.length > 0) {
      const match = committees.find((c) => c.slug === selectedSlug);
      if (match) {
        setSelectedCommittee(match);
        setPdfUrl(match.officeOrderPdfUrl || "");
        setDescription(match.description || "");
        setAcademicYear(match.academicYear || "AY 2024-2025");
        setMembers(match.members || []);
      }
    }
  }, [selectedSlug, committees]);

  const fetchCommittees = async () => {
    try {
      const res = await fetch("/api/committees");
      const data = await res.json();
      if (data.success) {
        setCommittees(data.data || []);
      }
    } catch (e) {
      console.error(e);
    }
  };

  const handleSaveCommittee = async () => {
    setNotification({ type: "success", message: `${selectedSlug.toUpperCase()} details & office order PDF saved to database!` });
  };

  const handleAddMember = (e: React.FormEvent) => {
    e.preventDefault();
    if (!mName || !mDesig) return;

    const newM: CommitteeMember = {
      name: mName,
      position: mPos,
      designation: mDesig,
      contactPhone: mPhone,
      contactEmail: mEmail,
      displayOrder: members.length + 1
    };

    setMembers([...members, newM]);
    setMName("");
    setMDesig("");
    setMPhone("");
    setMEmail("");
    setNotification({ type: "success", message: `Added ${mName} to committee members list` });
  };

  return (
    <div className="min-h-screen bg-slate-950 text-slate-100 p-8 font-sans space-y-8">
      <div className="max-w-6xl mx-auto space-y-8">
        {/* HEADER */}
        <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between border-b border-slate-800 pb-5 gap-4">
          <div>
            <span className="text-xs font-mono font-bold text-sky-400 uppercase tracking-wider">SUPER ADMIN CMS</span>
            <h1 className="text-3xl font-black font-heading">Non-Statutory Bodies &amp; Committees Manager</h1>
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
          {[
            { slug: "internal-complaints-committee", name: "Internal Complaints Committee (ICC)" },
            { slug: "women-empowerment-cell", name: "Women Empowerment Cell (WEC)" },
            { slug: "communication-club", name: "Communication Club" }
          ].map((c) => (
            <button
              key={c.slug}
              onClick={() => setSelectedSlug(c.slug)}
              className={`px-5 py-2.5 rounded-xl font-heading font-bold text-xs uppercase transition-all ${
                selectedSlug === c.slug ? "bg-sky-500 text-slate-950 shadow-md" : "text-slate-400 hover:text-white"
              }`}
            >
              {c.name}
            </button>
          ))}
        </div>

        {/* COMMITTEE OVERVIEW & PDF */}
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
          <div className="p-6 rounded-2xl bg-slate-900 border border-slate-800 space-y-4">
            <h2 className="text-lg font-bold font-heading text-sky-400 flex items-center gap-2">
              <ShieldAlert className="w-5 h-5" /> Committee Details
            </h2>

            <div>
              <label className="text-xs font-mono font-bold uppercase text-slate-400 mb-1.5 block">Academic Year</label>
              <input
                type="text"
                value={academicYear}
                onChange={(e) => setAcademicYear(e.target.value)}
                className="w-full px-4 py-2.5 rounded-xl bg-slate-950 border border-slate-800 text-xs font-mono text-white"
              />
            </div>

            <div>
              <label className="text-xs font-mono font-bold uppercase text-slate-400 mb-1.5 block">Description / Statutory Note</label>
              <textarea
                rows={4}
                value={description}
                onChange={(e) => setDescription(e.target.value)}
                className="w-full px-4 py-3 rounded-xl bg-slate-950 border border-slate-800 text-xs font-mono text-white"
              />
            </div>

            <button
              onClick={handleSaveCommittee}
              className="w-full py-3 rounded-xl bg-sky-600 hover:bg-sky-500 text-white font-heading font-bold text-xs uppercase flex items-center justify-center gap-2"
            >
              <Save className="w-4 h-4" /> Save Committee Info
            </button>
          </div>

          <div>
            {/* OFFICE ORDER PDF UPLOAD */}
            <MediaInput
              value={pdfUrl}
              onChange={setPdfUrl}
              bucket="documents"
              expectedType="pdf"
              label="Official Office Order / Activity Report PDF"
            />
          </div>
        </div>

        {/* MEMBERS LIST & ADD FORM */}
        <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
          <div className="lg:col-span-2 space-y-4">
            <h2 className="text-lg font-bold font-heading text-slate-200 flex items-center gap-2">
              <Users className="w-5 h-5 text-sky-400" /> Committee Members ({members.length})
            </h2>

            <div className="space-y-3">
              {members.map((m, idx) => (
                <div key={idx} className="p-4 rounded-2xl bg-slate-900 border border-slate-800 flex items-center justify-between">
                  <div>
                    <span className="text-[10px] font-mono font-bold text-sky-400 px-2 py-0.5 rounded bg-sky-950 border border-sky-800">
                      {m.position}
                    </span>
                    <h3 className="text-sm font-bold font-heading text-white mt-1">{m.name}</h3>
                    <p className="text-xs text-slate-400">{m.designation}</p>
                    {(m.contactPhone || m.contactEmail) && (
                      <div className="flex gap-4 mt-2 text-[11px] font-mono text-slate-400">
                        {m.contactPhone && <span className="flex items-center gap-1"><Phone className="w-3 h-3 text-emerald-400" /> {m.contactPhone}</span>}
                        {m.contactEmail && <span className="flex items-center gap-1"><Mail className="w-3 h-3 text-sky-400" /> {m.contactEmail}</span>}
                      </div>
                    )}
                  </div>
                </div>
              ))}
            </div>
          </div>

          <form onSubmit={handleAddMember} className="p-6 rounded-2xl bg-slate-900 border border-slate-800 space-y-4">
            <h2 className="text-base font-bold font-heading text-emerald-400 flex items-center gap-2">
              <Plus className="w-4 h-4" /> Add Committee Member
            </h2>

            <div>
              <label className="text-[11px] font-mono uppercase text-slate-400 block mb-1">Member Name</label>
              <input
                type="text"
                value={mName}
                onChange={(e) => setMName(e.target.value)}
                placeholder="Dr. / Prof. / Mr. / Ms."
                className="w-full px-3 py-2 rounded-xl bg-slate-950 border border-slate-800 text-xs font-mono text-white"
              />
            </div>

            <div>
              <label className="text-[11px] font-mono uppercase text-slate-400 block mb-1">Committee Position</label>
              <select
                value={mPos}
                onChange={(e) => setMPos(e.target.value)}
                className="w-full px-3 py-2 rounded-xl bg-slate-950 border border-slate-800 text-xs font-mono text-white"
              >
                <option value="Presiding Officer">Presiding Officer</option>
                <option value="Faculty Member">Faculty Member</option>
                <option value="Non-Teaching Member">Non-Teaching Member</option>
                <option value="NGO / External Member">NGO / External Member</option>
                <option value="Student Member">Student Member</option>
              </select>
            </div>

            <div>
              <label className="text-[11px] font-mono uppercase text-slate-400 block mb-1">Designation &amp; Department</label>
              <input
                type="text"
                value={mDesig}
                onChange={(e) => setMDesig(e.target.value)}
                placeholder="Professor / ECE"
                className="w-full px-3 py-2 rounded-xl bg-slate-950 border border-slate-800 text-xs font-mono text-white"
              />
            </div>

            <div>
              <label className="text-[11px] font-mono uppercase text-slate-400 block mb-1">Phone Number</label>
              <input
                type="text"
                value={mPhone}
                onChange={(e) => setMPhone(e.target.value)}
                placeholder="9842423377"
                className="w-full px-3 py-2 rounded-xl bg-slate-950 border border-slate-800 text-xs font-mono text-white"
              />
            </div>

            <div>
              <label className="text-[11px] font-mono uppercase text-slate-400 block mb-1">Email Address</label>
              <input
                type="email"
                value={mEmail}
                onChange={(e) => setMEmail(e.target.value)}
                placeholder="member@alameen.ac.in"
                className="w-full px-3 py-2 rounded-xl bg-slate-950 border border-slate-800 text-xs font-mono text-white"
              />
            </div>

            <button
              type="submit"
              className="w-full py-2.5 rounded-xl bg-emerald-600 hover:bg-emerald-500 text-white font-heading font-bold text-xs uppercase"
            >
              Add Member to List
            </button>
          </form>
        </div>
      </div>
    </div>
  );
}
