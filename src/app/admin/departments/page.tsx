"use client";

import { useState, useEffect } from "react";
import MediaInput from "@/components/admin/MediaInput";
import SafeImage from "@/components/ui/SafeImage";
import { BookOpen, UserCheck, Plus, ShieldCheck, CheckCircle2, Lock } from "lucide-react";

interface Department {
  id: string;
  name: string;
  shortCode: string;
  slug: string;
  hodName: string;
  description: string;
}

interface Course {
  id: string;
  courseCode: string;
  name: string;
  semester: number;
  credits: number;
  category: string;
  regulation: string;
}

interface FacultyMember {
  id: string;
  name: string;
  designation: string;
  qualification: string;
  photoUrl: string | null;
  isHod: boolean;
}

export default function AdminDepartmentsPage() {
  const [departments, setDepartments] = useState<Department[]>([
    { id: "1", name: "Artificial Intelligence and Data Science", shortCode: "AI&DS", slug: "artificial-intelligence-and-data-science", hodName: "Dr. K. Sundareswari", description: "AI&DS department..." },
    { id: "2", name: "Computer Science & Engineering", shortCode: "CSE", slug: "computer-science-engineering", hodName: "Dr. A. Agalya", description: "CSE department..." },
    { id: "3", name: "Information Technology", shortCode: "IT", slug: "information-technology", hodName: "Prof. S. Sangeetha", description: "IT department..." },
    { id: "4", name: "Electronics & Communication Engineering", shortCode: "ECE", slug: "electronics-communication-engineering", hodName: "Dr. M. Senthil", description: "ECE department..." }
  ]);

  const [selectedDeptId, setSelectedDeptId] = useState<string>("1");
  const [currentRole, setCurrentRole] = useState<string>("super_admin");
  const [assignedDepartmentId, setAssignedDepartmentId] = useState<string | null>(null);

  // Form states
  const [hodName, setHodName] = useState("");
  const [description, setDescription] = useState("");
  const [facName, setFacName] = useState("");
  const [facDesig, setFacDesig] = useState("");
  const [facQual, setFacQual] = useState("");
  const [facPhoto, setFacPhoto] = useState("");

  const [notification, setNotification] = useState<{ type: "success" | "error"; message: string } | null>(null);

  const selectedDept = departments.find((d) => d.id === selectedDeptId);
  const isEditingAllowed = currentRole === "super_admin" || assignedDepartmentId === selectedDeptId;

  const handleSaveDepartment = () => {
    if (!isEditingAllowed) {
      setNotification({ type: "error", message: "ACCESS DENIED: Department Admins can only modify their assigned department!" });
      return;
    }
    setNotification({ type: "success", message: `Updated ${selectedDept?.shortCode} Department details & HOD info!` });
  };

  return (
    <div className="min-h-screen bg-slate-950 text-slate-100 p-8 font-sans space-y-8">
      <div className="max-w-6xl mx-auto space-y-8">
        {/* HEADER & ROLE SIMULATION */}
        <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between border-b border-slate-800 pb-5 gap-4">
          <div>
            <span className="text-xs font-mono font-bold text-sky-400 uppercase tracking-wider">SUPER ADMIN CMS</span>
            <h1 className="text-3xl font-black font-heading">Departments, R2023 Curriculum &amp; Faculty Manager</h1>
          </div>

          <div className="flex items-center gap-3 bg-slate-900 p-2 rounded-2xl border border-slate-800 text-xs font-mono">
            <span className="text-slate-400 font-bold uppercase">Role Simulation:</span>
            <button
              onClick={() => { setCurrentRole("super_admin"); setAssignedDepartmentId(null); }}
              className={`px-3 py-1.5 rounded-xl font-bold ${currentRole === "super_admin" ? "bg-sky-500 text-slate-950" : "text-slate-400"}`}
            >
              Super Admin
            </button>
            <button
              onClick={() => { setCurrentRole("department_admin"); setAssignedDepartmentId("3"); }}
              className={`px-3 py-1.5 rounded-xl font-bold ${currentRole === "department_admin" ? "bg-amber-500 text-slate-950" : "text-slate-400"}`}
            >
              IT Dept Admin
            </button>
          </div>
        </div>

        {notification && (
          <div className={`p-4 rounded-2xl border text-xs font-mono flex items-center justify-between ${
            notification.type === "success" ? "bg-emerald-950/80 border-emerald-500/50 text-emerald-200" : "bg-rose-950/80 border-rose-500/50 text-rose-200"
          }`}>
            <div className="flex items-center gap-2">
              <CheckCircle2 className="w-5 h-5 text-emerald-400" />
              <span>{notification.message}</span>
            </div>
            <button onClick={() => setNotification(null)} className="text-slate-400 hover:text-white">Dismiss</button>
          </div>
        )}

        {/* DEPARTMENT TABS */}
        <div className="flex gap-3 bg-slate-900 p-2 rounded-2xl border border-slate-800">
          {departments.map((d) => (
            <button
              key={d.id}
              onClick={() => setSelectedDeptId(d.id)}
              className={`px-5 py-2.5 rounded-xl font-heading font-bold text-xs uppercase transition-all flex items-center gap-2 ${
                selectedDeptId === d.id ? "bg-sky-500 text-slate-950 shadow-md" : "text-slate-400 hover:text-white"
              }`}
            >
              {d.shortCode}
              {currentRole === "department_admin" && assignedDepartmentId !== d.id && (
                <Lock className="w-3.5 h-3.5 text-rose-400" />
              )}
            </button>
          ))}
        </div>

        {/* ACCESS CONTROL BANNER */}
        {!isEditingAllowed && (
          <div className="p-4 rounded-2xl bg-rose-950/80 border border-rose-800 text-rose-200 text-xs font-mono flex items-center gap-2">
            <Lock className="w-5 h-5 text-rose-400" />
            <span>ROLE RESTRICTION: You are viewing in Read-Only Mode. As an IT Department Admin, you can only make changes to the IT Department.</span>
          </div>
        )}

        {/* DEPARTMENT EDIT FORM */}
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
          <div className="p-6 rounded-2xl bg-slate-900 border border-slate-800 space-y-4">
            <h2 className="text-lg font-bold font-heading text-sky-400 flex items-center gap-2">
              <ShieldCheck className="w-5 h-5" /> {selectedDept?.name} ({selectedDept?.shortCode})
            </h2>

            <div>
              <label className="text-xs font-mono font-bold uppercase text-slate-400 mb-1.5 block">HOD Name</label>
              <input
                type="text"
                disabled={!isEditingAllowed}
                value={hodName || selectedDept?.hodName || ""}
                onChange={(e) => setHodName(e.target.value)}
                className="w-full px-4 py-2.5 rounded-xl bg-slate-950 border border-slate-800 text-xs font-mono text-white disabled:opacity-50"
              />
            </div>

            <div>
              <label className="text-xs font-mono font-bold uppercase text-slate-400 mb-1.5 block">Department Description</label>
              <textarea
                rows={4}
                disabled={!isEditingAllowed}
                value={description || selectedDept?.description || ""}
                onChange={(e) => setDescription(e.target.value)}
                className="w-full px-4 py-3 rounded-xl bg-slate-950 border border-slate-800 text-xs font-mono text-white disabled:opacity-50"
              />
            </div>

            <button
              onClick={handleSaveDepartment}
              disabled={!isEditingAllowed}
              className="w-full py-3 rounded-xl bg-sky-600 hover:bg-sky-500 text-white font-heading font-bold text-xs uppercase disabled:opacity-40"
            >
              Save Department Info
            </button>
          </div>

          {/* FACULTY ADD FORM */}
          <div className="p-6 rounded-2xl bg-slate-900 border border-slate-800 space-y-4">
            <h2 className="text-base font-bold font-heading text-emerald-400 flex items-center gap-2">
              <UserCheck className="w-5 h-5" /> Add Faculty Member
            </h2>

            <div>
              <label className="text-[11px] font-mono uppercase text-slate-400 block mb-1">Faculty Name</label>
              <input
                type="text"
                disabled={!isEditingAllowed}
                value={facName}
                onChange={(e) => setFacName(e.target.value)}
                placeholder="Dr. / Prof. Name"
                className="w-full px-3 py-2 rounded-xl bg-slate-950 border border-slate-800 text-xs font-mono text-white disabled:opacity-50"
              />
            </div>

            <div>
              <label className="text-[11px] font-mono uppercase text-slate-400 block mb-1">Designation</label>
              <input
                type="text"
                disabled={!isEditingAllowed}
                value={facDesig}
                onChange={(e) => setFacDesig(e.target.value)}
                placeholder="Assistant Professor / Associate Professor"
                className="w-full px-3 py-2 rounded-xl bg-slate-950 border border-slate-800 text-xs font-mono text-white disabled:opacity-50"
              />
            </div>

            <MediaInput
              value={facPhoto}
              onChange={setFacPhoto}
              bucket="faculty-photos"
              expectedType="image"
              label="Faculty Photo (Upload or External URL)"
            />

            <button
              disabled={!isEditingAllowed}
              className="w-full py-2.5 rounded-xl bg-emerald-600 hover:bg-emerald-500 text-white font-heading font-bold text-xs uppercase disabled:opacity-40"
            >
              Save Faculty Member
            </button>
          </div>
        </div>
      </div>
    </div>
  );
}
