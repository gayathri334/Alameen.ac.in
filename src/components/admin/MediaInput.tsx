"use client";

import { useState, useRef } from "react";
import { Upload, Link as LinkIcon, CheckCircle2, AlertCircle, Loader2, X, FileText, Image as ImageIcon } from "lucide-react";
import SafeImage from "@/components/ui/SafeImage";

export type BucketType =
  | "gallery"
  | "documents"
  | "nptel-certificates"
  | "faculty-photos"
  | "department-logos";

interface MediaInputProps {
  value: string;
  onChange: (url: string) => void;
  bucket?: BucketType;
  expectedType?: "image" | "pdf";
  label?: string;
  placeholder?: string;
}

export default function MediaInput({
  value,
  onChange,
  bucket = "gallery",
  expectedType = "image",
  label = "Media Asset",
  placeholder = "https://example.com/asset.jpg"
}: MediaInputProps) {
  const [activeTab, setActiveTab] = useState<"upload" | "url">("upload");
  const [isUploading, setIsUploading] = useState(false);
  const [uploadProgress, setUploadProgress] = useState(0);
  const [uploadError, setUploadError] = useState<string | null>(null);

  const [urlInput, setUrlInput] = useState(value || "");
  const [isValidatingUrl, setIsValidatingUrl] = useState(false);
  const [urlValidationResult, setUrlValidationResult] = useState<{
    valid: boolean;
    error?: string;
  } | null>(null);

  const fileInputRef = useRef<HTMLInputElement>(null);

  // Handle direct file upload to Supabase Storage
  const handleFileUpload = async (file: File) => {
    setIsUploading(true);
    setUploadProgress(10);
    setUploadError(null);

    try {
      const formData = new FormData();
      formData.append("file", file);
      formData.append("bucket", bucket);
      formData.append("folder", expectedType === "pdf" ? "documents" : "photos");

      setUploadProgress(40);

      const res = await fetch("/api/media/upload", {
        method: "PUT",
        body: formData,
      });

      const data = await res.json();
      setUploadProgress(90);

      if (!res.ok || !data.success) {
        throw new Error(data.error || "Failed to upload file");
      }

      setUploadProgress(100);
      onChange(data.publicUrl);
      setUrlInput(data.publicUrl);
      setUrlValidationResult({ valid: true });
    } catch (err: any) {
      setUploadError(err.message || "Upload error");
    } finally {
      setIsUploading(false);
    }
  };

  // Validate External URL on Blur/Submit
  const validateExternalUrl = async (urlToTest: string) => {
    if (!urlToTest.trim()) {
      setUrlValidationResult(null);
      return;
    }

    setIsValidatingUrl(true);
    setUrlValidationResult(null);

    try {
      const res = await fetch("/api/media/validate-url", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ url: urlToTest, expectedType }),
      });

      const data = await res.json();

      if (data.valid) {
        setUrlValidationResult({ valid: true });
        onChange(urlToTest);
      } else {
        setUrlValidationResult({ valid: false, error: data.error });
      }
    } catch (err: any) {
      setUrlValidationResult({ valid: false, error: "Validation server error" });
    } finally {
      setIsValidatingUrl(false);
    }
  };

  const handleClear = () => {
    onChange("");
    setUrlInput("");
    setUrlValidationResult(null);
    setUploadError(null);
  };

  return (
    <div className="space-y-3 bg-white p-5 rounded-2xl border border-slate-200 shadow-sm">
      <div className="flex items-center justify-between">
        <label className="text-xs font-mono font-bold uppercase tracking-wider text-slate-800">
          {label} <span className="text-slate-400 font-normal">({bucket})</span>
        </label>
        {value && (
          <button
            type="button"
            onClick={handleClear}
            className="text-xs font-mono text-rose-600 hover:text-rose-700 font-semibold inline-flex items-center gap-1"
          >
            <X className="w-3.5 h-3.5" /> Clear Selection
          </button>
        )}
      </div>

      {/* TABS */}
      <div className="flex items-center gap-2 p-1 bg-slate-100 rounded-xl border border-slate-200 w-fit text-xs font-heading font-bold">
        <button
          type="button"
          onClick={() => setActiveTab("upload")}
          className={`px-3.5 py-1.5 rounded-lg transition-all flex items-center gap-1.5 ${
            activeTab === "upload"
              ? "bg-slate-900 text-white shadow-sm"
              : "text-slate-600 hover:text-slate-900"
          }`}
        >
          <Upload className="w-3.5 h-3.5" /> Direct Upload
        </button>
        <button
          type="button"
          onClick={() => setActiveTab("url")}
          className={`px-3.5 py-1.5 rounded-lg transition-all flex items-center gap-1.5 ${
            activeTab === "url"
              ? "bg-slate-900 text-white shadow-sm"
              : "text-slate-600 hover:text-slate-900"
          }`}
        >
          <LinkIcon className="w-3.5 h-3.5" /> External URL
        </button>
      </div>

      {/* MODE 1: DIRECT UPLOAD */}
      {activeTab === "upload" && (
        <div className="space-y-3">
          <div
            onClick={() => fileInputRef.current?.click()}
            className="border-2 border-dashed border-slate-300 hover:border-sky-500 bg-slate-50 hover:bg-sky-50/50 transition-colors rounded-2xl p-6 text-center cursor-pointer space-y-2 flex flex-col items-center justify-center"
          >
            <input
              ref={fileInputRef}
              type="file"
              accept={expectedType === "pdf" ? ".pdf" : "image/*"}
              className="hidden"
              onChange={(e) => {
                if (e.target.files?.[0]) handleFileUpload(e.target.files[0]);
              }}
            />

            {isUploading ? (
              <div className="space-y-2 py-2">
                <Loader2 className="w-8 h-8 text-sky-500 animate-spin mx-auto" />
                <p className="text-xs font-mono font-bold text-slate-700">
                  Uploading to Supabase ({uploadProgress}%)...
                </p>
              </div>
            ) : (
              <>
                <div className="p-3 rounded-full bg-slate-200 text-slate-600">
                  {expectedType === "pdf" ? (
                    <FileText className="w-6 h-6 text-sky-600" />
                  ) : (
                    <ImageIcon className="w-6 h-6 text-sky-600" />
                  )}
                </div>
                <p className="text-xs font-heading font-bold text-slate-800">
                  Click or drag file here to upload to{" "}
                  <span className="text-sky-600">{bucket}</span>
                </p>
                <p className="text-[11px] font-mono text-slate-400">
                  {expectedType === "pdf"
                    ? "PDF Document (max 50MB)"
                    : "PNG, JPG, WEBP, SVG (max 50MB)"}
                </p>
              </>
            )}
          </div>

          {uploadError && (
            <div className="p-3 rounded-xl bg-rose-50 border border-rose-200 text-rose-700 text-xs font-mono flex items-center gap-2">
              <AlertCircle className="w-4 h-4 shrink-0" />
              <span>{uploadError}</span>
            </div>
          )}
        </div>
      )}

      {/* MODE 2: EXTERNAL URL */}
      {activeTab === "url" && (
        <div className="space-y-3">
          <div className="flex gap-2">
            <input
              type="url"
              value={urlInput}
              onChange={(e) => setUrlInput(e.target.value)}
              onBlur={() => validateExternalUrl(urlInput)}
              placeholder={placeholder}
              className="flex-1 px-4 py-2.5 rounded-xl bg-slate-50 border border-slate-300 text-xs font-mono text-slate-900 focus:outline-none focus:border-sky-500"
            />
            <button
              type="button"
              onClick={() => validateExternalUrl(urlInput)}
              disabled={isValidatingUrl}
              className="px-4 py-2.5 rounded-xl bg-slate-900 text-white font-heading font-bold text-xs uppercase hover:bg-slate-800 transition-colors disabled:opacity-50"
            >
              {isValidatingUrl ? (
                <Loader2 className="w-4 h-4 animate-spin" />
              ) : (
                "Verify"
              )}
            </button>
          </div>

          {urlValidationResult && (
            <div
              className={`p-3 rounded-xl border text-xs font-mono flex items-center gap-2 ${
                urlValidationResult.valid
                  ? "bg-emerald-50 border-emerald-200 text-emerald-800"
                  : "bg-rose-50 border-rose-200 text-rose-800"
              }`}
            >
              {urlValidationResult.valid ? (
                <>
                  <CheckCircle2 className="w-4 h-4 text-emerald-600 shrink-0" />
                  <span>Valid &amp; resolving {expectedType.toUpperCase()} URL</span>
                </>
              ) : (
                <>
                  <AlertCircle className="w-4 h-4 text-rose-600 shrink-0" />
                  <span>{urlValidationResult.error || "Invalid URL"}</span>
                </>
              )}
            </div>
          )}
        </div>
      )}

      {/* PREVIEW BOX */}
      {value && (
        <div className="pt-2 border-t border-slate-100 space-y-2">
          <span className="text-[11px] font-mono text-slate-400 font-semibold uppercase">
            Active Asset Preview:
          </span>
          <div className="w-full h-40 rounded-xl overflow-hidden border border-slate-200 bg-slate-900 relative">
            {expectedType === "pdf" || value.endsWith(".pdf") ? (
              <div className="w-full h-full flex flex-col items-center justify-center p-4 text-center space-y-2">
                <FileText className="w-8 h-8 text-amber-400" />
                <span className="text-xs font-mono text-slate-200 truncate max-w-[80%]">
                  {value}
                </span>
                <a
                  href={value}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="text-[10px] font-mono text-sky-400 underline hover:text-sky-300"
                >
                  Open PDF in new tab &rarr;
                </a>
              </div>
            ) : (
              <SafeImage src={value} alt="Preview" fill className="object-contain" />
            )}
          </div>
        </div>
      )}
    </div>
  );
}
