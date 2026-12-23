"use client";

import { useState } from "react";
import { UserPlus, Shield, Key, CheckCircle2, UserCheck, UserX } from "lucide-react";

interface AdminUser {
  id: string;
  name: string;
  email: string;
  role: "super_admin" | "department_admin" | "editor" | "viewer";
  departmentName?: string;
  isActive: boolean;
}

export default function AdminUsersPage() {
  const [admins, setAdmins] = useState<AdminUser[]>([
    { id: "1", name: "Super Administrator", email: "admin@alameen.ac.in", role: "super_admin", isActive: true },
    { id: "2", name: "Dr. K. Sundareswari", email: "aids.admin@alameen.ac.in", role: "department_admin", departmentName: "AI&DS", isActive: true },
    { id: "3", name: "Prof. S. Sangeetha", email: "it.admin@alameen.ac.in", role: "department_admin", departmentName: "IT", isActive: true }
  ]);

  const [name, setName] = useState("");
  const [email, setEmail] = useState("");
  const [role, setRole] = useState<any>("department_admin");
  const [password, setPassword] = useState("");
  const [notification, setNotification] = useState<{ type: "success" | "error"; message: string } | null>(null);

  const handleCreateAdmin = (e: React.FormEvent) => {
    e.preventDefault();
    if (!name || !email || !password) return;

    const newA: AdminUser = {
      id: String(admins.length + 1),
      name,
      email,
      role,
      departmentName: role === "department_admin" ? "AI&DS" : undefined,
      isActive: true
    };

    setAdmins([...admins, newA]);
    setName("");
    setEmail("");
    setPassword("");
    setNotification({ type: "success", message: `Admin account created for ${name} (${role})!` });
  };

  const toggleActive = (id: string) => {
    setAdmins(admins.map(a => a.id === id ? { ...a, isActive: !a.isActive } : a));
    setNotification({ type: "success", message: "Admin status toggled successfully." });
  };

  return (
    <div className="min-h-screen bg-slate-950 text-slate-100 p-8 font-sans space-y-8">
      <div className="max-w-6xl mx-auto space-y-8">
        {/* HEADER */}
        <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between border-b border-slate-800 pb-5 gap-4">
          <div>
            <span className="text-xs font-mono font-bold text-sky-400 uppercase tracking-wider">SUPER ADMIN SETTINGS</span>
            <h1 className="text-3xl font-black font-heading">Admin &amp; Roles Management</h1>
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

        <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
          {/* ADMIN ACCOUNTS LIST */}
          <div className="lg:col-span-2 space-y-4">
            <h2 className="text-lg font-bold font-heading text-slate-200 flex items-center gap-2">
              <Shield className="w-5 h-5 text-sky-400" /> System Admin Accounts ({admins.length})
            </h2>

            <div className="space-y-3">
              {admins.map((a) => (
                <div key={a.id} className="p-5 rounded-2xl bg-slate-900 border border-slate-800 flex items-center justify-between">
                  <div className="space-y-1">
                    <div className="flex items-center gap-2">
                      <span className="px-2 py-0.5 rounded bg-sky-950 border border-sky-800 text-[10px] font-mono text-sky-400 uppercase font-bold">
                        {a.role}
                      </span>
                      {a.departmentName && <span className="text-[10px] font-mono text-amber-400">[{a.departmentName} Dept]</span>}
                    </div>
                    <h3 className="text-base font-bold font-heading text-white">{a.name}</h3>
                    <p className="text-xs font-mono text-slate-400">{a.email}</p>
                  </div>

                  <button
                    onClick={() => toggleActive(a.id)}
                    className={`px-3 py-1.5 rounded-xl font-mono text-xs font-bold flex items-center gap-1.5 ${
                      a.isActive ? "bg-emerald-950 text-emerald-400 border border-emerald-800" : "bg-rose-950 text-rose-400 border border-rose-800"
                    }`}
                  >
                    {a.isActive ? <UserCheck className="w-3.5 h-3.5" /> : <UserX className="w-3.5 h-3.5" />}
                    {a.isActive ? "Active" : "Deactivated"}
                  </button>
                </div>
              ))}
            </div>
          </div>

          {/* CREATE ADMIN FORM */}
          <form onSubmit={handleCreateAdmin} className="p-6 rounded-2xl bg-slate-900 border border-slate-800 space-y-4">
            <h2 className="text-base font-bold font-heading text-emerald-400 flex items-center gap-2">
              <UserPlus className="w-4 h-4" /> Create Admin Account
            </h2>

            <div>
              <label className="text-[11px] font-mono uppercase text-slate-400 block mb-1">Full Name</label>
              <input
                type="text"
                value={name}
                onChange={(e) => setName(e.target.value)}
                placeholder="Dr. / Prof. Name"
                className="w-full px-3 py-2 rounded-xl bg-slate-950 border border-slate-800 text-xs font-mono text-white"
              />
            </div>

            <div>
              <label className="text-[11px] font-mono uppercase text-slate-400 block mb-1">Email Address</label>
              <input
                type="email"
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                placeholder="user@alameen.ac.in"
                className="w-full px-3 py-2 rounded-xl bg-slate-950 border border-slate-800 text-xs font-mono text-white"
              />
            </div>

            <div>
              <label className="text-[11px] font-mono uppercase text-slate-400 block mb-1">Role Assignment</label>
              <select
                value={role}
                onChange={(e) => setRole(e.target.value as any)}
                className="w-full px-3 py-2 rounded-xl bg-slate-950 border border-slate-800 text-xs font-mono text-white"
              >
                <option value="super_admin">Super Admin (Full Access)</option>
                <option value="department_admin">Department Admin (Scoped)</option>
                <option value="editor">Editor</option>
                <option value="viewer">Viewer (Read Only)</option>
              </select>
            </div>

            <div>
              <label className="text-[11px] font-mono uppercase text-slate-400 block mb-1">Temporary Password</label>
              <input
                type="password"
                value={password}
                onChange={(e) => setPassword(e.target.value)}
                placeholder="••••••••••••"
                className="w-full px-3 py-2 rounded-xl bg-slate-950 border border-slate-800 text-xs font-mono text-white"
              />
            </div>

            <button
              type="submit"
              className="w-full py-2.5 rounded-xl bg-emerald-600 hover:bg-emerald-500 text-white font-heading font-bold text-xs uppercase"
            >
              Create Account
            </button>
          </form>
        </div>
      </div>
    </div>
  );
}
