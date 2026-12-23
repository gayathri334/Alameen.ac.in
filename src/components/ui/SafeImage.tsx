"use client";

import { useState } from "react";
import Image, { ImageProps } from "next/image";
import { ImageOff, Loader2 } from "lucide-react";

interface SafeImageProps extends Omit<ImageProps, "onError" | "onLoadingComplete"> {
  fallbackSrc?: string;
  watermarkText?: string;
}

export default function SafeImage({
  src,
  alt,
  fallbackSrc,
  watermarkText = "Al-Ameen Engineering College",
  className = "",
  ...props
}: SafeImageProps) {
  const [isLoading, setIsLoading] = useState(true);
  const [hasError, setHasError] = useState(false);

  const isStringSrc = typeof src === "string";

  if (!src || hasError) {
    return (
      <div
        className={`w-full h-full min-h-[140px] rounded-2xl bg-slate-900 border border-slate-800 flex flex-col items-center justify-center p-4 text-center select-none relative overflow-hidden ${className}`}
      >
        <div className="p-3 rounded-full bg-slate-800/80 text-slate-400 mb-2 border border-slate-700/50">
          <ImageOff className="w-6 h-6 text-rose-400" />
        </div>
        <span className="text-xs font-mono font-bold text-slate-300 uppercase tracking-wider">
          Image Unavailable
        </span>
        <span className="text-[10px] font-mono text-slate-500 mt-0.5">
          {watermarkText}
        </span>
      </div>
    );
  }

  return (
    <div className="relative w-full h-full overflow-hidden">
      {isLoading && (
        <div className="absolute inset-0 bg-slate-800 animate-pulse flex items-center justify-center z-10">
          <Loader2 className="w-5 h-5 text-sky-400 animate-spin opacity-60" />
        </div>
      )}

      <Image
        src={src}
        alt={alt || "AEC Media"}
        className={`${className} transition-opacity duration-300 ${
          isLoading ? "opacity-0" : "opacity-100"
        }`}
        onLoadingComplete={() => setIsLoading(false)}
        onError={() => {
          setIsLoading(false);
          setHasError(true);
        }}
        {...props}
      />
    </div>
  );
}
