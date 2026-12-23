"use client";

import { useState, useEffect } from "react";
import Image from "next/image";
import { motion, AnimatePresence } from "framer-motion";
import SmoothScroll from "@/components/layout/SmoothScroll";
import Navbar from "@/components/layout/Navbar";
import Footer from "@/components/layout/Footer";
import AiAdmissionAssistant from "@/components/ai/AiAdmissionAssistant";
import { Camera, Sparkles, Image as ImageIcon, X, ExternalLink } from "lucide-react";
import { GalleryAlbum, INITIAL_GALLERY } from "@/lib/contentStore";

export default function GalleryPage() {
  const [albums, setAlbums] = useState<GalleryAlbum[]>([]);
  const [filter, setFilter] = useState<string>("ALL");
  const [selectedAlbum, setSelectedAlbum] = useState<GalleryAlbum | null>(null);

  useEffect(() => {
    fetch("/api/admin/content")
      .then((res) => res.json())
      .then((data) => {
        if (data.galleryAlbums && Array.isArray(data.galleryAlbums)) {
          const published = data.galleryAlbums
            .filter((a: GalleryAlbum) => !a.status || a.status === "published")
            .sort((a: GalleryAlbum, b: GalleryAlbum) => (a.priority || 0) - (b.priority || 0));
          setAlbums(published);
        } else {
          setAlbums(INITIAL_GALLERY);
        }
      })
      .catch(() => {
        setAlbums(INITIAL_GALLERY);
      });
  }, []);

  const categories = [
    "ALL",
    "Graduation",
    "Academics",
    "Sports",
    "Cultural",
    "NSS",
    "Campus Infrastructure",
  ];

  const filteredAlbums = albums.filter((alb) => {
    if (filter === "ALL") return true;
    return alb.category.toUpperCase() === filter.toUpperCase();
  });

  return (
    <SmoothScroll>
      <div className="min-h-screen bg-slate-50 text-slate-900 font-sans">
        <Navbar />

        {/* Page Header */}
        <div className="bg-slate-900 pt-16 pb-20 border-b border-slate-800 text-white">
          <div className="max-w-7xl mx-auto px-4 md:px-6 text-center">
            <div className="flex justify-center mb-4">
              <div className="p-3 bg-sky-500/20 text-sky-400 rounded-2xl border border-sky-500/30">
                <Camera className="w-8 h-8" />
              </div>
            </div>
            <span className="text-xs uppercase tracking-widest text-sky-400 font-bold">Official Campus Media</span>
            <h1 className="text-4xl md:text-6xl font-extrabold font-heading text-white uppercase tracking-tight mt-2">
              Photo &amp; Media <span className="text-sky-400">Gallery</span>
            </h1>
            <p className="text-slate-300 text-sm md:text-base max-w-2xl mx-auto mt-4 font-light">
              Explore campus life, graduation day ceremonies, state-of-the-art computational labs, sports championships, and cultural festivals.
            </p>
          </div>
        </div>

        {/* Gallery Workspace Section */}
        <section className="py-20 max-w-7xl mx-auto px-4 md:px-6 space-y-10">
          {/* Category Filter Tabs */}
          <div className="flex flex-wrap items-center justify-center gap-2 bg-white p-2 rounded-2xl border border-slate-200 shadow-xs">
            {categories.map((cat) => (
              <button
                key={cat}
                onClick={() => setFilter(cat)}
                className={`px-4 py-2 rounded-xl text-xs font-bold uppercase tracking-wider transition-all cursor-pointer ${
                  filter === cat
                    ? "bg-slate-900 text-white shadow-md"
                    : "text-slate-600 hover:text-slate-900 hover:bg-slate-100"
                }`}
              >
                {cat}
              </button>
            ))}
          </div>

          {/* Album Grid */}
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
            {filteredAlbums.map((album, idx) => (
              <motion.div
                key={album.id}
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.4, delay: idx * 0.05 }}
                onClick={() => setSelectedAlbum(album)}
                className="group bg-white rounded-3xl overflow-hidden border border-slate-200 shadow-sm hover:shadow-xl transition-all duration-300 cursor-pointer flex flex-col justify-between"
              >
                <div className="relative h-64 overflow-hidden bg-slate-900">
                  <Image
                    src={album.coverImage}
                    alt={album.title}
                    fill
                    sizes="(max-width: 768px) 100vw, (max-width: 1200px) 50vw, 33vw"
                    className="object-cover group-hover:scale-108 transition-transform duration-500"
                  />
                  <div className="absolute top-4 left-4">
                    <span className="bg-slate-950/90 text-sky-300 text-[10px] font-extrabold uppercase font-mono px-3 py-1 rounded-full border border-sky-400/30">
                      {album.category}
                    </span>
                  </div>

                  <div className="absolute bottom-3 right-3 bg-slate-950/80 backdrop-blur-md text-white text-[10px] font-mono px-2.5 py-1 rounded-lg border border-slate-700 flex items-center gap-1">
                    <ImageIcon className="w-3.5 h-3.5 text-amber-400" /> {album.photoCount || album.photos.length} Photos
                  </div>
                </div>

                <div className="p-6 space-y-2 flex-1 flex flex-col justify-between">
                  <div>
                    <h3 className="text-lg font-bold font-heading text-slate-900 group-hover:text-sky-600 transition-colors leading-snug">
                      {album.title}
                    </h3>
                    <p className="text-xs text-slate-600 font-light leading-relaxed mt-2 line-clamp-2">
                      {album.description}
                    </p>
                  </div>

                  <div className="pt-4 border-t border-slate-100 flex items-center justify-between text-xs text-sky-600 font-bold">
                    <span>View Photo Album</span>
                    <ExternalLink className="w-4 h-4 group-hover:translate-x-0.5 transition-transform" />
                  </div>
                </div>
              </motion.div>
            ))}
          </div>
        </section>

        {/* Modal Lightbox Viewer */}
        <AnimatePresence>
          {selectedAlbum && (
            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              onClick={() => setSelectedAlbum(null)}
              className="fixed inset-0 z-50 bg-slate-950/90 backdrop-blur-md flex items-center justify-center p-4 overflow-y-auto"
            >
              <motion.div
                initial={{ scale: 0.95, opacity: 0 }}
                animate={{ scale: 1, opacity: 1 }}
                exit={{ scale: 0.95, opacity: 0 }}
                onClick={(e) => e.stopPropagation()}
                className="bg-slate-900 text-white rounded-3xl p-6 md:p-8 max-w-4xl w-full shadow-2xl space-y-6 relative max-h-[90vh] overflow-y-auto border border-slate-800"
              >
                <div className="flex items-center justify-between border-b border-slate-800 pb-4">
                  <div>
                    <span className="text-[10px] font-mono font-bold uppercase text-sky-400 bg-sky-950 px-2.5 py-1 rounded border border-sky-800">
                      {selectedAlbum.category}
                    </span>
                    <h3 className="text-xl md:text-2xl font-bold font-heading text-white mt-1">
                      {selectedAlbum.title}
                    </h3>
                  </div>
                  <button
                    onClick={() => setSelectedAlbum(null)}
                    className="p-1.5 text-slate-400 hover:text-white rounded-lg transition-colors cursor-pointer"
                  >
                    <X className="w-6 h-6" />
                  </button>
                </div>

                <p className="text-xs md:text-sm text-slate-300 leading-relaxed font-light">{selectedAlbum.description}</p>

                {/* Photos Grid */}
                <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 gap-4">
                  {(selectedAlbum.photos || [selectedAlbum.coverImage]).map((photo, i) => (
                    <div key={i} className="relative h-48 rounded-2xl overflow-hidden border border-slate-800 group">
                      <Image
                        src={photo}
                        alt={`${selectedAlbum.title} photo ${i + 1}`}
                        fill
                        sizes="(max-width: 768px) 100vw, (max-width: 1200px) 50vw, 33vw"
                        className="object-cover group-hover:scale-108 transition-transform duration-500"
                      />
                    </div>
                  ))}
                </div>

                <div className="flex items-center justify-between pt-4 border-t border-slate-800 text-xs text-slate-400 font-mono">
                  <span>Album Code: #{selectedAlbum.id} • {selectedAlbum.photoCount || selectedAlbum.photos.length} High-Res Photos</span>
                  <button
                    onClick={() => setSelectedAlbum(null)}
                    className="px-4 py-2 bg-slate-800 hover:bg-slate-700 text-white rounded-xl font-bold"
                  >
                    Close Album
                  </button>
                </div>
              </motion.div>
            </motion.div>
          )}
        </AnimatePresence>

        <Footer />
        <AiAdmissionAssistant />
      </div>
    </SmoothScroll>
  );
}
