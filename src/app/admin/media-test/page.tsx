"use client";

import { useState } from "react";
import MediaInput, { BucketType } from "@/components/admin/MediaInput";
import SafeImage from "@/components/ui/SafeImage";

export default function MediaTestPage() {
  const [galleryUrl, setGalleryUrl] = useState("");
  const [documentUrl, setDocumentUrl] = useState("");
  const [selectedBucket, setSelectedBucket] = useState<BucketType>("gallery");

  const handleInitBuckets = async () => {
    try {
      const res = await fetch("/api/media/upload", { method: "POST" });
      const data = await res.json();
      alert("Storage buckets verified/created: " + JSON.stringify(data.results, null, 2));
    } catch (e: any) {
      alert("Error initializing buckets: " + e.message);
    }
  };

  return (
    <div className="min-h-screen bg-slate-900 text-white p-8 space-y-8 font-sans">
      <div className="max-w-4xl mx-auto space-y-6">
        <div className="flex items-center justify-between border-b border-slate-800 pb-4">
          <div>
            <span className="text-xs font-mono font-bold text-sky-400 uppercase">ADMIN CMS TEST BENCH</span>
            <h1 className="text-3xl font-black font-heading">Supabase Storage &amp; MediaInput Component</h1>
          </div>
          <button
            onClick={handleInitBuckets}
            className="px-4 py-2 rounded-xl bg-sky-600 hover:bg-sky-500 font-heading font-bold text-xs uppercase"
          >
            Init Storage Buckets
          </button>
        </div>

        {/* BUCKET SELECTOR */}
        <div className="p-4 rounded-2xl bg-slate-800 border border-slate-700 space-y-2">
          <label className="text-xs font-mono font-bold uppercase text-slate-400">Select Storage Bucket Context:</label>
          <div className="flex flex-wrap gap-2">
            {(["gallery", "documents", "nptel-certificates", "faculty-photos", "department-logos"] as BucketType[]).map((b) => (
              <button
                key={b}
                onClick={() => setSelectedBucket(b)}
                className={`px-3 py-1.5 rounded-lg text-xs font-mono font-bold border ${
                  selectedBucket === b
                    ? "bg-sky-500 text-slate-950 border-sky-400"
                    : "bg-slate-900 text-slate-300 border-slate-700 hover:bg-slate-800"
                }`}
              >
                {b}
              </button>
            ))}
          </div>
        </div>

        {/* INPUT COMPONENT 1: GALLERY IMAGE */}
        <div className="space-y-4">
          <h2 className="text-lg font-bold font-heading text-sky-300">1. Image Asset Upload / URL Test</h2>
          <MediaInput
            value={galleryUrl}
            onChange={setGalleryUrl}
            bucket={selectedBucket}
            expectedType="image"
            label="Image Asset"
            placeholder="https://images.unsplash.com/photo-1523050854058-8df90110c9f1"
          />
        </div>

        {/* INPUT COMPONENT 2: DOCUMENT PDF */}
        <div className="space-y-4">
          <h2 className="text-lg font-bold font-heading text-amber-300">2. PDF Document Upload / URL Test</h2>
          <MediaInput
            value={documentUrl}
            onChange={setDocumentUrl}
            bucket="documents"
            expectedType="pdf"
            label="PDF Document"
            placeholder="http://localhost:3000/documents/collaborations/MOU-s-1.pdf"
          />
        </div>

        {/* FRONTEND SAFEIMAGE DISPLAY TEST */}
        <div className="p-6 rounded-2xl bg-slate-800 border border-slate-700 space-y-4">
          <h2 className="text-lg font-bold font-heading text-emerald-400">3. Frontend SafeImage Component Display</h2>
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
            <div className="space-y-2">
              <span className="text-xs font-mono text-slate-400">Gallery Image Result:</span>
              <div className="w-full h-48 rounded-xl overflow-hidden border border-slate-700 bg-slate-950 relative">
                <SafeImage src={galleryUrl} alt="SafeImage Test" fill className="object-cover" />
              </div>
            </div>

            <div className="space-y-2">
              <span className="text-xs font-mono text-slate-400">Broken URL Fallback Test:</span>
              <div className="w-full h-48 rounded-xl overflow-hidden border border-slate-700 bg-slate-950 relative">
                <SafeImage src="https://broken-domain-example-12345.com/invalid.jpg" alt="Broken Test" fill className="object-cover" />
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
