"use client";

import { useState, useEffect } from "react";
import MediaInput, { BucketType } from "@/components/admin/MediaInput";
import SafeImage from "@/components/ui/SafeImage";
import { Plus, Trash2, ArrowUp, ArrowDown, Image as ImageIcon, CheckCircle2, AlertCircle } from "lucide-react";

interface MediaCategory {
  id: string;
  name: string;
  slug: string;
}

interface MediaItem {
  id: string;
  categoryId: string;
  fileUrl: string;
  fileType: string;
  altText: string | null;
  caption: string | null;
  displayOrder: number;
}

export default function AdminGalleryPage() {
  const [categories, setCategories] = useState<MediaCategory[]>([]);
  const [selectedCategorySlug, setSelectedCategorySlug] = useState<string>("gallery-all");
  const [mediaItems, setMediaItems] = useState<MediaItem[]>([]);
  const [loading, setLoading] = useState(true);

  // Form State
  const [newFileUrl, setNewFileUrl] = useState("");
  const [newAltText, setNewAltText] = useState("");
  const [newCaption, setNewCaption] = useState("");
  const [newCategoryId, setNewCategoryId] = useState("");
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [notification, setNotification] = useState<{ type: "success" | "error"; message: string } | null>(null);

  useEffect(() => {
    fetchCategories();
  }, []);

  useEffect(() => {
    fetchMediaItems();
  }, [selectedCategorySlug]);

  const fetchCategories = async () => {
    try {
      const res = await fetch("/api/media");
      const data = await res.json();
      if (data.success && data.data) {
        // Collect categories
        const catMap = new Map();
        data.data.forEach((item: any) => {
          if (item.category) catMap.set(item.category.slug, item.category);
        });
        const catList = Array.from(catMap.values());
        setCategories(catList);
        if (catList.length > 0) setNewCategoryId(catList[0].id);
      }
    } catch (e) {
      console.error(e);
    }
  };

  const fetchMediaItems = async () => {
    setLoading(true);
    try {
      const url = selectedCategorySlug !== "gallery-all"
        ? `/api/media?categorySlug=${selectedCategorySlug}`
        : "/api/media";
      const res = await fetch(url);
      const data = await res.json();
      if (data.success) {
        setMediaItems(data.data || []);
      }
    } catch (e) {
      console.error(e);
    } finally {
      setLoading(false);
    }
  };

  const handleAddMedia = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!newFileUrl || !newCategoryId) {
      setNotification({ type: "error", message: "Please select/upload a file and category" });
      return;
    }

    setIsSubmitting(true);
    try {
      const adminRes = await fetch("/api/notices"); // dummy to get admin if needed or pass default
      const res = await fetch("/api/media", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          categoryId: newCategoryId,
          fileUrl: newFileUrl,
          fileType: "image",
          altText: newAltText || "Gallery Image",
          caption: newCaption || "AEC Gallery Item",
          displayOrder: mediaItems.length + 1,
          uploadedBy: "00000000-0000-0000-0000-000000000000" // Handled by API
        })
      });

      const data = await res.json();
      if (data.success) {
        setNotification({ type: "success", message: "New photo added to database gallery!" });
        setNewFileUrl("");
        setNewAltText("");
        setNewCaption("");
        fetchMediaItems();
      } else {
        setNotification({ type: "error", message: data.error || "Failed to save photo" });
      }
    } catch (err: any) {
      setNotification({ type: "error", message: err.message });
    } finally {
      setIsSubmitting(false);
    }
  };

  return (
    <div className="min-h-screen bg-slate-950 text-slate-100 p-8 font-sans space-y-8">
      <div className="max-w-6xl mx-auto space-y-8">
        {/* HEADER */}
        <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between border-b border-slate-800 pb-5 gap-4">
          <div>
            <span className="text-xs font-mono font-bold text-sky-400 uppercase tracking-wider">SUPER ADMIN CMS</span>
            <h1 className="text-3xl font-black font-heading">Gallery &amp; Media Items Manager</h1>
          </div>
        </div>

        {notification && (
          <div
            className={`p-4 rounded-2xl border text-xs font-mono flex items-center justify-between ${
              notification.type === "success"
                ? "bg-emerald-950/80 border-emerald-500/50 text-emerald-200"
                : "bg-rose-950/80 border-rose-500/50 text-rose-200"
            }`}
          >
            <div className="flex items-center gap-2">
              {notification.type === "success" ? <CheckCircle2 className="w-5 h-5 text-emerald-400" /> : <AlertCircle className="w-5 h-5 text-rose-400" />}
              <span>{notification.message}</span>
            </div>
            <button onClick={() => setNotification(null)} className="text-slate-400 hover:text-white">Dismiss</button>
          </div>
        )}

        {/* ADD MEDIA FORM */}
        <form onSubmit={handleAddMedia} className="p-6 rounded-2xl bg-slate-900 border border-slate-800 space-y-6">
          <h2 className="text-lg font-bold font-heading text-sky-400 flex items-center gap-2">
            <Plus className="w-5 h-5" /> Add New Photo to Gallery
          </h2>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            <div className="space-y-4">
              <div>
                <label className="text-xs font-mono font-bold uppercase text-slate-400 mb-1.5 block">Media Category</label>
                <select
                  value={newCategoryId}
                  onChange={(e) => setNewCategoryId(e.target.value)}
                  className="w-full px-4 py-2.5 rounded-xl bg-slate-950 border border-slate-800 text-xs font-mono text-white focus:outline-none focus:border-sky-500"
                >
                  {categories.map((c) => (
                    <option key={c.id} value={c.id}>{c.name}</option>
                  ))}
                </select>
              </div>

              <div>
                <label className="text-xs font-mono font-bold uppercase text-slate-400 mb-1.5 block">Alt Text (Accessibility)</label>
                <input
                  type="text"
                  value={newAltText}
                  onChange={(e) => setNewAltText(e.target.value)}
                  placeholder="e.g. Students reading in Central Library"
                  className="w-full px-4 py-2.5 rounded-xl bg-slate-950 border border-slate-800 text-xs font-mono text-white focus:outline-none focus:border-sky-500"
                />
              </div>

              <div>
                <label className="text-xs font-mono font-bold uppercase text-slate-400 mb-1.5 block">Caption / Description</label>
                <input
                  type="text"
                  value={newCaption}
                  onChange={(e) => setNewCaption(e.target.value)}
                  placeholder="e.g. Department-labeled book stacks aisle"
                  className="w-full px-4 py-2.5 rounded-xl bg-slate-950 border border-slate-800 text-xs font-mono text-white focus:outline-none focus:border-sky-500"
                />
              </div>
            </div>

            <div>
              {/* MEDIA INPUT SHARED COMPONENT */}
              <MediaInput
                value={newFileUrl}
                onChange={setNewFileUrl}
                bucket="gallery"
                expectedType="image"
                label="Photo File (Upload or External URL)"
              />
            </div>
          </div>

          <button
            type="submit"
            disabled={isSubmitting}
            className="w-full py-3 rounded-xl bg-sky-600 hover:bg-sky-500 text-white font-heading font-bold text-xs uppercase tracking-wider transition-colors disabled:opacity-50"
          >
            {isSubmitting ? "Saving Photo to Database..." : "Save Photo to Gallery"}
          </button>
        </form>

        {/* MEDIA LIST */}
        <div className="space-y-4">
          <div className="flex items-center justify-between">
            <h2 className="text-lg font-bold font-heading text-slate-200">Current Gallery Items ({mediaItems.length})</h2>
            <div className="flex gap-2">
              <button
                onClick={() => setSelectedCategorySlug("gallery-all")}
                className={`px-3 py-1.5 rounded-lg text-xs font-mono font-bold ${
                  selectedCategorySlug === "gallery-all" ? "bg-sky-500 text-slate-950" : "bg-slate-900 text-slate-400"
                }`}
              >
                All
              </button>
              {categories.map((cat) => (
                <button
                  key={cat.id}
                  onClick={() => setSelectedCategorySlug(cat.slug)}
                  className={`px-3 py-1.5 rounded-lg text-xs font-mono font-bold ${
                    selectedCategorySlug === cat.slug ? "bg-sky-500 text-slate-950" : "bg-slate-900 text-slate-400"
                  }`}
                >
                  {cat.name}
                </button>
              ))}
            </div>
          </div>

          {loading ? (
            <div className="p-8 text-center text-slate-500 font-mono text-xs">Loading media items...</div>
          ) : (
            <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 gap-4">
              {mediaItems.map((item) => (
                <div key={item.id} className="bg-slate-900 border border-slate-800 rounded-2xl p-4 space-y-3">
                  <div className="w-full h-40 rounded-xl overflow-hidden bg-slate-950 relative border border-slate-800">
                    <SafeImage src={item.fileUrl} alt={item.altText || "Gallery item"} fill className="object-cover" />
                  </div>
                  <div>
                    <h3 className="text-xs font-bold font-heading text-slate-200 truncate">{item.caption || item.altText}</h3>
                    <p className="text-[10px] font-mono text-slate-500 truncate">{item.fileUrl}</p>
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
