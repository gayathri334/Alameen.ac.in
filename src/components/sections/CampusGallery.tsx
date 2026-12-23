"use client";

import { useState, useEffect } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { Camera, ArrowRight, X, Image as ImageIcon } from "lucide-react";
import Link from "next/link";
import Image from "next/image";
import { GalleryAlbum } from "@/lib/contentStore";

const FALLBACK_PHOTOS = [
  {
    src: "/images/gallery/graduation-group.jpg",
    title: "13th Graduation Day Ceremony 2026",
    tag: "Graduation",
  },
  {
    src: "/images/gallery/lab-cseit.jpg",
    title: "NVIDIA AI & High-Performance Compute Lab",
    tag: "Academics",
  },
  {
    src: "/images/gallery/sports.jpg",
    title: "Annual Sports Meet & Athletic Ground",
    tag: "Sports",
  },
  {
    src: "/images/gallery/cultural-celebration-2.jpg",
    title: "Central Cultural Festival & Onam Meet",
    tag: "Cultural",
  },
  {
    src: "/images/gallery/nss-community.jpg",
    title: "NSS Rural Health & Community Outreach",
    tag: "NSS",
  },
  {
    src: "/images/gallery/campus-building.jpg",
    title: "Main Administrative & Academic Complex",
    tag: "Campus Infrastructure",
  },
];

export default function CampusGallery() {
  const [albums, setAlbums] = useState<GalleryAlbum[]>([]);
  const [selectedAlbum, setSelectedAlbum] = useState<GalleryAlbum | null>(null);

  useEffect(() => {
    fetch("/api/admin/content")
      .then((res) => res.json())
      .then((data) => {
        if (data.galleryAlbums && Array.isArray(data.galleryAlbums)) {
          const homepageAlbums = data.galleryAlbums
            .filter((a: GalleryAlbum) => (!a.status || a.status === "published") && a.showOnHomepage)
            .sort((a: GalleryAlbum, b: GalleryAlbum) => (a.priority || 0) - (b.priority || 0));
          setAlbums(homepageAlbums);
        }
      })
      .catch(() => {});
  }, []);

  const baseItems =
    albums.length > 0
      ? albums.map((a) => ({
          src: a.coverImage,
          title: a.title,
          tag: a.category,
          album: a,
        }))
      : FALLBACK_PHOTOS.map((f) => ({ ...f, album: null }));

  // Duplicate items array for seamless 100% infinite marquee loop
  const marqueeItems = [...baseItems, ...baseItems];

  return (
    <section
      className="py-24 campus-gallery-section border-t border-b relative transition-colors duration-200 overflow-hidden"
      id="campus-moments"
    >
      <div className="max-w-7xl mx-auto px-4 md:px-6">
        {/* Header */}
        <div className="flex flex-col md:flex-row md:items-end justify-between mb-12 gap-6">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.3 }}
            transition={{ duration: 0.5, ease: "easeOut" }}
          >
            <span className="text-xs uppercase tracking-widest text-sky-600 font-bold flex items-center gap-1.5">
              <Camera className="w-4 h-4 text-sky-600 animate-pulse-subtle" /> Life At Al-Ameen
            </span>
            <h2 className="text-3xl md:text-5xl font-extrabold font-heading text-slate-900 uppercase tracking-tight mt-2">
              Campus <span className="text-gradient-brand">Moments</span>
            </h2>
            <p className="text-slate-600 text-sm mt-3 max-w-xl">
              Explore vibrant student life, annual cultural fests, graduation ceremonies, and modern laboratory infrastructure.
            </p>
          </motion.div>

          <motion.div
            initial={{ opacity: 0, x: 20 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.5, delay: 0.1 }}
            className="flex items-center gap-3 shrink-0"
          >
            <Link
              href="/gallery"
              className="inline-flex items-center gap-2 bg-slate-900 hover:bg-sky-600 text-white font-bold text-xs uppercase tracking-wider px-6 py-3.5 rounded-2xl transition-all duration-300 shadow-md hover:shadow-sky-500/20 group"
            >
              <span>Explore Full Photo Gallery</span>
              <ArrowRight className="w-4 h-4 group-hover:translate-x-1 transition-transform" />
            </Link>
          </motion.div>
        </div>
      </div>

      {/* Full-Width Marquee Wrapper with Vignette Edge Masks */}
      <div className="relative w-full overflow-hidden py-4 group">
        {/* Left Vignette Fade Mask */}
        <div className="marquee-mask-left absolute left-0 top-0 bottom-0 w-16 sm:w-28 md:w-44 z-10 pointer-events-none" />

        {/* Right Vignette Fade Mask */}
        <div className="marquee-mask-right absolute right-0 top-0 bottom-0 w-16 sm:w-28 md:w-44 z-10 pointer-events-none" />

        {/* Infinite Auto-Scrolling Strip (Duplicated array for 100% seamless loop) */}
        <div className="animate-gallery-marquee flex items-center gap-6 sm:gap-8 px-4">
          {marqueeItems.map((item, idx) => (
            <div
              key={idx}
              onClick={() => item.album && setSelectedAlbum(item.album)}
              className="flex-shrink-0 w-[280px] sm:w-[330px] md:w-[360px] group/card relative h-88 sm:h-96 rounded-3xl overflow-hidden shadow-sm hover:shadow-xl transition-all duration-500 cursor-pointer bg-slate-900 border border-slate-200/60"
            >
              <Image
                src={item.src}
                alt={item.title}
                fill
                sizes="(max-width: 768px) 280px, 360px"
                className="object-cover group-hover/card:scale-108 transition-transform duration-700 ease-out"
              />

              <div className="absolute inset-0 bg-gradient-to-t from-slate-950/90 via-slate-950/40 to-transparent opacity-85 group-hover/card:opacity-95 transition-opacity" />

              <div className="absolute top-4 left-4">
                <span className="bg-white/95 backdrop-blur-md text-slate-950 text-[10px] font-extrabold uppercase font-mono px-3.5 py-1 rounded-full shadow-md border border-white/40 tracking-wider">
                  {item.tag}
                </span>
              </div>

              <div className="absolute bottom-6 left-6 right-6 text-white space-y-1.5">
                <h3 className="text-lg font-bold font-heading leading-tight group-hover/card:text-amber-300 transition-colors">
                  {item.title}
                </h3>
                {item.album ? (
                  <p className="text-xs text-slate-300 font-mono flex items-center gap-1.5">
                    <ImageIcon className="w-3.5 h-3.5 text-sky-400" />{" "}
                    {item.album.photoCount || item.album.photos.length} Photos in Album
                  </p>
                ) : (
                  <p className="text-xs text-slate-400 font-mono flex items-center gap-1.5">
                    <ImageIcon className="w-3.5 h-3.5 text-sky-400" /> Featured Campus Album
                  </p>
                )}
              </div>
            </div>
          ))}
        </div>
      </div>

      {/* Lightbox Preview Modal */}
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
              className="bg-slate-900 border border-slate-800 text-white rounded-3xl p-6 md:p-8 max-w-3xl w-full shadow-2xl space-y-6 relative max-h-[90vh] overflow-y-auto"
            >
              <div className="flex items-center justify-between border-b border-slate-800 pb-4">
                <div>
                  <span className="text-[10px] font-mono font-bold uppercase text-sky-400 bg-sky-950 px-2.5 py-1 rounded border border-sky-800">
                    {selectedAlbum.category}
                  </span>
                  <h3 className="text-xl font-bold font-heading text-white mt-1">
                    {selectedAlbum.title}
                  </h3>
                </div>
                <button
                  onClick={() => setSelectedAlbum(null)}
                  className="p-1 text-slate-400 hover:text-white rounded-lg transition-colors cursor-pointer"
                >
                  <X className="w-6 h-6" />
                </button>
              </div>

              <p className="text-xs text-slate-300 leading-relaxed">{selectedAlbum.description}</p>

              {/* Photos Grid */}
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                {(selectedAlbum.photos || [selectedAlbum.coverImage]).map((photo, i) => (
                  <div key={i} className="relative h-48 rounded-2xl overflow-hidden border border-slate-800">
                    <Image
                      src={photo}
                      alt={`${selectedAlbum.title} - ${i + 1}`}
                      fill
                      sizes="(max-width: 768px) 100vw, 50vw"
                      className="object-cover hover:scale-105 transition-transform"
                    />
                  </div>
                ))}
              </div>

              <div className="flex items-center justify-between pt-4 border-t border-slate-800 text-xs text-slate-400">
                <span>{selectedAlbum.photoCount || selectedAlbum.photos.length} Total High-Res Photos</span>
                <Link
                  href="/gallery"
                  className="bg-sky-600 hover:bg-sky-500 text-white font-bold px-4 py-2 rounded-xl transition-colors"
                >
                  View Full Gallery Page →
                </Link>
              </div>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    </section>
  );
}
