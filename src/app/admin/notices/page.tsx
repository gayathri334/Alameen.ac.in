"use client";

import { useState, useEffect } from "react";
import MediaInput from "@/components/admin/MediaInput";
import { Plus, Pin, Calendar, FileText, CheckCircle2, AlertCircle, Trash2 } from "lucide-react";

interface Notice {
  id: string;
  title: string;
  category: string;
  content: string;
  attachmentUrl: string | null;
  isPinned: boolean;
  publishDate: string;
  expiryDate: string | null;
}

export default function AdminNoticesPage() {
  const [notices, setNotices] = useState<Notice[]>([]);
  const [loading, setLoading] = useState(true);

  // Form State
  const [title, setTitle] = useState("");
  const [category, setCategory] = useState("general");
  const [content, setContent] = useState("");
  const [attachmentUrl, setAttachmentUrl] = useState("");
  const [isPinned, setIsPinned] = useState(false);
  const [expiryDate, setExpiryDate] = useState("");
  const [notification, setNotification] = useState<{ type: "success" | "error"; message: string } | null>(null);

  useEffect(() => {
    fetchNotices();
  }, []);

  const fetchNotices = async () => {
    setLoading(true);
    try {
      const res = await fetch("/api/notices");
      const data = await res.json();
      if (data.success) {
        setNotices(data.data || []);
      }
    } catch (e) {
      console.error(e);
    } finally {
      setLoading(false);
    }
  };

  const handleAddNotice = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!title || !content) {
      setNotification({ type: "error", message: "Please fill in title and content" });
      return;
    }

    try {
      const res = await fetch("/api/notices", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          title,
          category,
          content,
          attachmentUrl: attachmentUrl || null,
          isPinned,
          publishedBy: "00000000-0000-0000-0000-000000000000", // API handles admin ID
          expiryDate: expiryDate || null
        })
      });

      const data = await res.json();
      if (data.success) {
        setNotification({ type: "success", message: "Notice published successfully!" });
        setTitle("");
        setContent("");
        setAttachmentUrl("");
        setIsPinned(false);
        setExpiryDate("");
        fetchNotices();
      } else {
        setNotification({ type: "error", message: data.error || "Failed to publish notice" });
      }
    } catch (err: any) {
      setNotification({ type: "error", message: err.message });
    }
  };

  return (
    <div className="min-h-screen bg-slate-950 text-slate-100 p-8 font-sans space-y-8">
      <div className="max-w-6xl mx-auto space-y-8">
        {/* HEADER */}
        <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between border-b border-slate-800 pb-5 gap-4">
          <div>
            <span className="text-xs font-mono font-bold text-sky-400 uppercase tracking-wider">SUPER ADMIN CMS</span>
            <h1 className="text-3xl font-black font-heading">Notice Board &amp; Circulars Manager</h1>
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

        {/* ADD NOTICE FORM */}
        <form onSubmit={handleAddNotice} className="p-6 rounded-2xl bg-slate-900 border border-slate-800 space-y-6">
          <h2 className="text-lg font-bold font-heading text-sky-400 flex items-center gap-2">
            <Plus className="w-5 h-5" /> Publish New Campus Notice / Circular
          </h2>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            <div className="space-y-4">
              <div>
                <label className="text-xs font-mono font-bold uppercase text-slate-400 mb-1.5 block">Notice Title</label>
                <input
                  type="text"
                  value={title}
                  onChange={(e) => setTitle(e.target.value)}
                  placeholder="e.g. End Semester Exam Timetable"
                  className="w-full px-4 py-2.5 rounded-xl bg-slate-950 border border-slate-800 text-xs font-mono text-white"
                />
              </div>

              <div>
                <label className="text-xs font-mono font-bold uppercase text-slate-400 mb-1.5 block">Category</label>
                <select
                  value={category}
                  onChange={(e) => setCategory(e.target.value)}
                  className="w-full px-4 py-2.5 rounded-xl bg-slate-950 border border-slate-800 text-xs font-mono text-white"
                >
                  <option value="general">General Circular</option>
                  <option value="exam">COE Examination</option>
                  <option value="admission">Admissions 2026-27</option>
                  <option value="placement">Placement &amp; Recruitment</option>
                  <option value="event">Campus Event</option>
                </select>
              </div>

              <div>
                <label className="text-xs font-mono font-bold uppercase text-slate-400 mb-1.5 block">Notice Content</label>
                <textarea
                  rows={4}
                  value={content}
                  onChange={(e) => setContent(e.target.value)}
                  placeholder="Write notice details..."
                  className="w-full px-4 py-3 rounded-xl bg-slate-950 border border-slate-800 text-xs font-mono text-white"
                />
              </div>

              <div className="flex items-center gap-6 pt-2">
                <label className="flex items-center gap-2 text-xs font-mono text-slate-300 cursor-pointer">
                  <input
                    type="checkbox"
                    checked={isPinned}
                    onChange={(e) => setIsPinned(e.target.checked)}
                    className="w-4 h-4 rounded border-slate-800 text-sky-500"
                  />
                  <span>Pin Notice to Top</span>
                </label>
              </div>
            </div>

            <div>
              {/* PDF / IMAGE ATTACHMENT INPUT */}
              <MediaInput
                value={attachmentUrl}
                onChange={setAttachmentUrl}
                bucket="documents"
                expectedType="pdf"
                label="Attachment Document (PDF)"
              />
            </div>
          </div>

          <button
            type="submit"
            className="w-full py-3 rounded-xl bg-sky-600 hover:bg-sky-500 text-white font-heading font-bold text-xs uppercase"
          >
            Publish Notice Live
          </button>
        </form>

        {/* NOTICES LIST */}
        <div className="space-y-4">
          <h2 className="text-lg font-bold font-heading text-slate-200">Active Campus Notices ({notices.length})</h2>
          {loading ? (
            <div className="p-8 text-center text-slate-500 font-mono text-xs">Loading notices...</div>
          ) : (
            <div className="space-y-3">
              {notices.map((n) => (
                <div key={n.id} className="p-5 rounded-2xl bg-slate-900 border border-slate-800 flex items-start justify-between gap-4">
                  <div className="space-y-1.5">
                    <div className="flex items-center gap-2">
                      {n.isPinned && <span className="px-2 py-0.5 rounded bg-amber-950 border border-amber-800 text-[10px] font-mono text-amber-400 font-bold flex items-center gap-1"><Pin className="w-3 h-3" /> PINNED</span>}
                      <span className="px-2 py-0.5 rounded bg-sky-950 border border-sky-800 text-[10px] font-mono text-sky-400 uppercase font-bold">{n.category}</span>
                      <span className="text-[10px] font-mono text-slate-500">{new Date(n.publishDate).toLocaleDateString()}</span>
                    </div>
                    <h3 className="text-base font-bold font-heading text-white">{n.title}</h3>
                    <p className="text-xs text-slate-300 font-sans">{n.content}</p>
                    {n.attachmentUrl && (
                      <a href={n.attachmentUrl} target="_blank" rel="noopener noreferrer" className="inline-flex items-center gap-1.5 text-xs font-mono text-sky-400 underline hover:text-sky-300 pt-1">
                        <FileText className="w-3.5 h-3.5" /> View Attached PDF Document &rarr;
                      </a>
                    )}
                  </div>
                </div>
              ))}
            </div>
          )}
        </div>
      </div>
    </div>
  );
}
