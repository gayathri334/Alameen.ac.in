"use client";

import { useState } from "react";
import { History, Search, Filter, Clock, User, ShieldAlert } from "lucide-react";

interface AuditLogEntry {
  id: string;
  adminName: string;
  adminEmail: string;
  action: string;
  entityType: string;
  entityId: string;
  changes: any;
  timestamp: string;
}

export default function AdminAuditLogPage() {
  const [searchTerm, setSearchTerm] = useState("");
  const [logs] = useState<AuditLogEntry[]>([
    {
      id: "1",
      adminName: "Super Administrator",
      adminEmail: "admin@alameen.ac.in",
      action: "created_notice",
      entityType: "notice",
      entityId: "notice-101",
      changes: { title: "Anna University Examinations Schedule", category: "exam" },
      timestamp: "2026-08-04 11:45:00"
    },
    {
      id: "2",
      adminName: "Dr. K. Sundareswari",
      adminEmail: "aids.admin@alameen.ac.in",
      action: "updated_department",
      entityType: "department",
      entityId: "dept-aids",
      changes: { hodName: "Dr. K. Sundareswari" },
      timestamp: "2026-08-04 11:30:12"
    },
    {
      id: "3",
      adminName: "Super Administrator",
      adminEmail: "admin@alameen.ac.in",
      action: "uploaded_media",
      entityType: "media_item",
      entityId: "media-505",
      changes: { bucket: "gallery", fileUrl: "/documents/library/SRE_1042.jpeg" },
      timestamp: "2026-08-04 11:15:40"
    }
  ]);

  const filteredLogs = logs.filter(
    (l) =>
      l.action.toLowerCase().includes(searchTerm.toLowerCase()) ||
      l.adminName.toLowerCase().includes(searchTerm.toLowerCase()) ||
      l.entityType.toLowerCase().includes(searchTerm.toLowerCase())
  );

  return (
    <div className="min-h-screen bg-slate-950 text-slate-100 p-8 font-sans space-y-8">
      <div className="max-w-6xl mx-auto space-y-8">
        {/* HEADER */}
        <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between border-b border-slate-800 pb-5 gap-4">
          <div>
            <span className="text-xs font-mono font-bold text-sky-400 uppercase tracking-wider">SUPER ADMIN SETTINGS</span>
            <h1 className="text-3xl font-black font-heading">System Audit Log Viewer</h1>
          </div>

          <div className="relative">
            <Search className="w-4 h-4 text-slate-500 absolute left-3 top-3" />
            <input
              type="text"
              value={searchTerm}
              onChange={(e) => setSearchTerm(e.target.value)}
              placeholder="Search actions, admins..."
              className="pl-9 pr-4 py-2.5 rounded-xl bg-slate-900 border border-slate-800 text-xs font-mono text-white focus:outline-none focus:border-sky-500"
            />
          </div>
        </div>

        {/* LOGS LIST */}
        <div className="space-y-3">
          {filteredLogs.map((log) => (
            <div key={log.id} className="p-5 rounded-2xl bg-slate-900 border border-slate-800 space-y-2">
              <div className="flex items-center justify-between">
                <div className="flex items-center gap-2">
                  <span className="px-2.5 py-0.5 rounded bg-sky-950 border border-sky-800 text-[10px] font-mono text-sky-400 font-bold uppercase">
                    {log.action}
                  </span>
                  <span className="text-xs font-mono font-bold text-slate-300">Target: {log.entityType} ({log.entityId})</span>
                </div>
                <span className="text-[10px] font-mono text-slate-500 flex items-center gap-1">
                  <Clock className="w-3 h-3" /> {log.timestamp}
                </span>
              </div>

              <div className="flex items-center gap-2 text-xs font-mono text-slate-400">
                <User className="w-3.5 h-3.5 text-emerald-400" />
                <span className="text-slate-200 font-bold">{log.adminName}</span> ({log.adminEmail})
              </div>

              <div className="p-3 rounded-xl bg-slate-950 border border-slate-800 text-[11px] font-mono text-slate-400">
                <pre>{JSON.stringify(log.changes, null, 2)}</pre>
              </div>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}
