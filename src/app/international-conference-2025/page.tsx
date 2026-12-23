"use client";

import { useState, useEffect } from "react";
import Image from "next/image";
import { motion, AnimatePresence } from "framer-motion";
import {
  Sparkles,
  Calendar,
  Phone,
  Mail,
  Download,
  ExternalLink,
  Upload,
  CheckCircle2,
  AlertCircle,
  FileText,
  Clock,
  User,
  Building,
  GraduationCap,
} from "lucide-react";
import Navbar from "@/components/layout/Navbar";
import Footer from "@/components/layout/Footer";
import { ConferenceDetails, INITIAL_CONFERENCE_DETAILS } from "@/lib/contentStore";

export default function InternationalConferencePage() {
  const [conference, setConference] = useState<ConferenceDetails>(INITIAL_CONFERENCE_DETAILS);

  // Form State
  const [formData, setFormData] = useState({
    authorName: "",
    category: "Faculty",
    designation: "",
    department: "Computer Science and Engineering",
    email: "",
    contactNo: "",
    totalAuthors: "1",
  });

  const [selectedFile, setSelectedFile] = useState<File | null>(null);
  const [fileError, setFileError] = useState<string | null>(null);
  const [formErrors, setFormErrors] = useState<Record<string, string>>({});
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [submitSuccess, setSubmitSuccess] = useState(false);
  const [submissionId, setSubmissionId] = useState("");

  useEffect(() => {
    fetch("/api/admin/content")
      .then((res) => res.json())
      .then((data) => {
        if (data.conferenceDetails) {
          setConference(data.conferenceDetails);
        }
      })
      .catch(() => {});
  }, []);

  const departmentOptions = [
    "Computer Science and Engineering",
    "Electronics & Communication Engineering",
    "Electrical & Electronics Engineering",
    "Mechanical Engineering",
    "Civil Engineering",
    "Artificial Intelligence & Data Science",
    "Information Technology",
    "Science & Humanities",
  ];

  // File Upload Change Handler (.doc, .docx validation)
  const handleFileChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    setFileError(null);
    if (e.target.files && e.target.files[0]) {
      const file = e.target.files[0];
      const ext = file.name.split(".").pop()?.toLowerCase();
      if (ext !== "doc" && ext !== "docx") {
        setFileError("Invalid format. Only .doc and .docx files are allowed.");
        setSelectedFile(null);
        return;
      }
      setSelectedFile(file);
    }
  };

  // Form Validation & Submission Handler
  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    const errors: Record<string, string> = {};

    if (!formData.authorName.trim()) {
      errors.authorName = "Author Name is required";
    }

    if (!formData.email.trim()) {
      errors.email = "Email Address is required";
    } else if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(formData.email)) {
      errors.email = "Please enter a valid email address";
    }

    if (!formData.contactNo.trim()) {
      errors.contactNo = "Contact Number is required";
    } else if (!/^[0-9+\-\s]{8,15}$/.test(formData.contactNo)) {
      errors.contactNo = "Please enter a valid contact phone number";
    }

    if (!selectedFile) {
      errors.file = "Please upload your full article (.doc or .docx)";
    }

    if (Object.keys(errors).length > 0) {
      setFormErrors(errors);
      return;
    }

    setFormErrors({});
    setIsSubmitting(true);

    // Simulate Server Submission Response
    setTimeout(() => {
      setIsSubmitting(false);
      const generatedId = `ICAER-2025-${Math.floor(1000 + Math.random() * 9000)}`;
      setSubmissionId(generatedId);
      setSubmitSuccess(true);
    }, 1200);
  };

  return (
    <div className="min-h-screen bg-slate-50 text-slate-900 flex flex-col selection:bg-purple-600 selection:text-white font-sans">
      <Navbar />

      {/* Hero Header Section */}
      <section className="relative py-14 sm:py-16 bg-white border-b border-slate-200">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="max-w-4xl">
            <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-purple-100 border border-purple-200 text-purple-900 text-xs font-mono font-bold mb-4">
              <Sparkles className="w-3.5 h-3.5 text-purple-700" />
              <span>International Academic Research Conference</span>
            </div>

            <h1 className="text-3xl sm:text-4xl md:text-5xl font-black font-heading text-slate-900 tracking-tight leading-tight">
              {conference.title}
            </h1>

            <p className="mt-4 text-slate-600 text-sm sm:text-base leading-relaxed">
              {conference.subtitle}
            </p>
          </div>
        </div>
      </section>

      {/* Main Two-Column Layout */}
      <main className="flex-1 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12 w-full">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-10">
          {/* LEFT COLUMN: Paper Submission Form (7 Cols) */}
          <div className="lg:col-span-7">
            <div className="bg-white rounded-3xl border border-slate-200/90 shadow-xl p-6 sm:p-8 space-y-6">
              <div>
                <h2 className="text-xl sm:text-2xl font-extrabold font-heading text-slate-900 flex items-center gap-2.5">
                  <FileText className="w-6 h-6 text-purple-700" />
                  <span>Call for Papers &amp; Article Submission</span>
                </h2>
                <p className="text-xs sm:text-sm text-slate-500 mt-1">
                  Submit your original research paper for peer-review and publication in conference proceedings.
                </p>
              </div>

              {submitSuccess ? (
                <motion.div
                  initial={{ opacity: 0, scale: 0.95 }}
                  animate={{ opacity: 1, scale: 1 }}
                  className="bg-emerald-50 border-2 border-emerald-300 rounded-2xl p-6 sm:p-8 text-center space-y-4 shadow-sm"
                >
                  <div className="w-14 h-14 bg-emerald-100 text-emerald-600 rounded-full flex items-center justify-center mx-auto border border-emerald-200 shadow-sm">
                    <CheckCircle2 className="w-8 h-8" />
                  </div>

                  <div className="space-y-1">
                    <h3 className="text-xl font-bold font-heading text-emerald-950">
                      Paper Submission Received!
                    </h3>
                    <p className="text-xs text-emerald-800 font-mono font-bold">
                      Submission Tracking ID: <span className="text-emerald-950 underline">{submissionId}</span>
                    </p>
                  </div>

                  <p className="text-xs text-emerald-800 leading-relaxed max-w-md mx-auto">
                    Thank you <span className="font-bold text-emerald-950">{formData.authorName}</span> — your full research article (<span className="font-mono text-emerald-900">{selectedFile?.name}</span>) has been submitted successfully to the editorial review committee.
                  </p>

                  <div className="pt-2">
                    <button
                      onClick={() => {
                        setSubmitSuccess(false);
                        setFormData({
                          authorName: "",
                          category: "Faculty",
                          designation: "",
                          department: "Computer Science and Engineering",
                          email: "",
                          contactNo: "",
                          totalAuthors: "1",
                        });
                        setSelectedFile(null);
                      }}
                      className="bg-emerald-700 hover:bg-emerald-600 text-white font-bold text-xs px-6 py-2.5 rounded-xl transition-colors cursor-pointer"
                    >
                      Submit Another Paper
                    </button>
                  </div>
                </motion.div>
              ) : (
                <form onSubmit={handleSubmit} className="space-y-5">
                  {/* Field 1: Name of the Author */}
                  <div>
                    <label htmlFor="authorName" className="block text-xs font-bold text-slate-800 uppercase tracking-wider mb-2 flex items-center gap-1.5">
                      <User className="w-3.5 h-3.5 text-purple-700" />
                      Name of the Author *
                    </label>
                    <input
                      id="authorName"
                      type="text"
                      value={formData.authorName}
                      onChange={(e) => setFormData({ ...formData, authorName: e.target.value })}
                      placeholder="e.g. Dr. A. Sathik Basha"
                      className={`w-full bg-slate-50 border ${
                        formErrors.authorName ? "border-red-500 bg-red-50/20" : "border-slate-300"
                      } rounded-xl px-4 py-3 text-xs text-slate-900 placeholder-slate-400 focus:outline-none focus:border-purple-600 transition-colors font-sans`}
                    />
                    {formErrors.authorName && (
                      <p className="text-[11px] text-red-600 font-semibold mt-1 flex items-center gap-1">
                        <AlertCircle className="w-3 h-3" /> {formErrors.authorName}
                      </p>
                    )}
                  </div>

                  {/* Field 2 & 3: Student / Faculty & Designation */}
                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-5">
                    <div>
                      <label htmlFor="category" className="block text-xs font-bold text-slate-800 uppercase tracking-wider mb-2 flex items-center gap-1.5">
                        <GraduationCap className="w-3.5 h-3.5 text-purple-700" />
                        Category *
                      </label>
                      <select
                        id="category"
                        value={formData.category}
                        onChange={(e) => setFormData({ ...formData, category: e.target.value })}
                        className="w-full bg-slate-50 border border-slate-300 rounded-xl px-3.5 py-3 text-xs text-slate-900 focus:outline-none focus:border-purple-600 cursor-pointer font-sans"
                      >
                        <option value="Faculty">Faculty / Academician</option>
                        <option value="Research Scholar">Research Scholar / PhD</option>
                        <option value="Student">Student (UG / PG)</option>
                        <option value="Industry Delegate">Industry Delegate</option>
                      </select>
                    </div>

                    <div>
                      <label htmlFor="designation" className="block text-xs font-bold text-slate-800 uppercase tracking-wider mb-2">
                        Designation / Year of Study
                      </label>
                      <input
                        id="designation"
                        type="text"
                        value={formData.designation}
                        onChange={(e) => setFormData({ ...formData, designation: e.target.value })}
                        placeholder="e.g. Associate Professor / Final Year B.E."
                        className="w-full bg-slate-50 border border-slate-300 rounded-xl px-4 py-3 text-xs text-slate-900 placeholder-slate-400 focus:outline-none focus:border-purple-600 transition-colors font-sans"
                      />
                    </div>
                  </div>

                  {/* Field 4: Department */}
                  <div>
                    <label htmlFor="department" className="block text-xs font-bold text-slate-800 uppercase tracking-wider mb-2 flex items-center gap-1.5">
                      <Building className="w-3.5 h-3.5 text-purple-700" />
                      Department *
                    </label>
                    <select
                      id="department"
                      value={formData.department}
                      onChange={(e) => setFormData({ ...formData, department: e.target.value })}
                      className="w-full bg-slate-50 border border-slate-300 rounded-xl px-3.5 py-3 text-xs text-slate-900 focus:outline-none focus:border-purple-600 cursor-pointer font-sans"
                    >
                      {departmentOptions.map((dept) => (
                        <option key={dept} value={dept}>
                          {dept}
                        </option>
                      ))}
                    </select>
                  </div>

                  {/* Field 5 & 6: E-Mail & Contact No */}
                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-5">
                    <div>
                      <label htmlFor="email" className="block text-xs font-bold text-slate-800 uppercase tracking-wider mb-2 flex items-center gap-1.5">
                        <Mail className="w-3.5 h-3.5 text-purple-700" />
                        E-Mail Address *
                      </label>
                      <input
                        id="email"
                        type="email"
                        value={formData.email}
                        onChange={(e) => setFormData({ ...formData, email: e.target.value })}
                        placeholder="author@domain.com"
                        className={`w-full bg-slate-50 border ${
                          formErrors.email ? "border-red-500 bg-red-50/20" : "border-slate-300"
                        } rounded-xl px-4 py-3 text-xs text-slate-900 placeholder-slate-400 focus:outline-none focus:border-purple-600 transition-colors font-sans`}
                      />
                      {formErrors.email && (
                        <p className="text-[11px] text-red-600 font-semibold mt-1 flex items-center gap-1">
                          <AlertCircle className="w-3 h-3" /> {formErrors.email}
                        </p>
                      )}
                    </div>

                    <div>
                      <label htmlFor="contactNo" className="block text-xs font-bold text-slate-800 uppercase tracking-wider mb-2 flex items-center gap-1.5">
                        <Phone className="w-3.5 h-3.5 text-purple-700" />
                        Contact Mobile No. *
                      </label>
                      <input
                        id="contactNo"
                        type="tel"
                        value={formData.contactNo}
                        onChange={(e) => setFormData({ ...formData, contactNo: e.target.value })}
                        placeholder="+91 96777 61786"
                        className={`w-full bg-slate-50 border ${
                          formErrors.contactNo ? "border-red-500 bg-red-50/20" : "border-slate-300"
                        } rounded-xl px-4 py-3 text-xs text-slate-900 placeholder-slate-400 focus:outline-none focus:border-purple-600 transition-colors font-sans`}
                      />
                      {formErrors.contactNo && (
                        <p className="text-[11px] text-red-600 font-semibold mt-1 flex items-center gap-1">
                          <AlertCircle className="w-3 h-3" /> {formErrors.contactNo}
                        </p>
                      )}
                    </div>
                  </div>

                  {/* Field 7: Total No. of Authors */}
                  <div>
                    <label htmlFor="totalAuthors" className="block text-xs font-bold text-slate-800 uppercase tracking-wider mb-2">
                      Total No. of Authors *
                    </label>
                    <input
                      id="totalAuthors"
                      type="number"
                      min="1"
                      max="10"
                      value={formData.totalAuthors}
                      onChange={(e) => setFormData({ ...formData, totalAuthors: e.target.value })}
                      className="w-full bg-slate-50 border border-slate-300 rounded-xl px-4 py-3 text-xs text-slate-900 focus:outline-none focus:border-purple-600 font-sans"
                    />
                  </div>

                  {/* Field 8: Upload your Full Article (.doc, .docx only) */}
                  <div className="space-y-2">
                    <label htmlFor="articleUpload" className="block text-xs font-bold text-slate-800 uppercase tracking-wider flex items-center gap-1.5">
                      <Upload className="w-3.5 h-3.5 text-purple-700" />
                      Upload your Full Article (.doc, .docx) *
                    </label>

                    <div className="relative border-2 border-dashed border-slate-300 rounded-2xl p-5 text-center hover:border-purple-600 transition-colors bg-slate-50/50">
                      <input
                        id="articleUpload"
                        type="file"
                        accept=".doc,.docx"
                        onChange={handleFileChange}
                        className="absolute inset-0 w-full h-full opacity-0 cursor-pointer"
                      />
                      <div className="space-y-1.5 pointer-events-none">
                        <Upload className="w-8 h-8 text-purple-600 mx-auto" />
                        <p className="text-xs font-bold text-slate-800">
                          {selectedFile ? selectedFile.name : "Click to select or drag & drop paper file"}
                        </p>
                        <p className="text-[11px] text-slate-500 font-mono">
                          Only .doc, .docx allowed (Max 15MB)
                        </p>
                      </div>
                    </div>

                    {fileError && (
                      <p className="text-[11px] text-red-600 font-semibold flex items-center gap-1">
                        <AlertCircle className="w-3 h-3" /> {fileError}
                      </p>
                    )}

                    {formErrors.file && !fileError && (
                      <p className="text-[11px] text-red-600 font-semibold flex items-center gap-1">
                        <AlertCircle className="w-3 h-3" /> {formErrors.file}
                      </p>
                    )}
                  </div>

                  {/* Submit Button */}
                  <div className="pt-2">
                    <button
                      type="submit"
                      disabled={isSubmitting}
                      className="w-full bg-purple-700 hover:bg-purple-800 text-white font-extrabold font-heading text-sm py-3.5 px-6 rounded-2xl shadow-lg hover:shadow-xl transition-all duration-200 flex items-center justify-center gap-2 cursor-pointer disabled:opacity-50"
                    >
                      <span>{isSubmitting ? "Submitting Article..." : "Submit Research Article"}</span>
                    </button>
                  </div>
                </form>
              )}
            </div>
          </div>

          {/* RIGHT COLUMN: Conference Info Sidebar (5 Cols) */}
          <div className="lg:col-span-5 space-y-6">
            {/* Card 1: Important Dates */}
            <div className="bg-white rounded-3xl border border-slate-200/90 shadow-lg p-6 space-y-4">
              <h3 className="text-sm font-extrabold uppercase font-heading tracking-wider text-purple-900 flex items-center gap-2 border-b border-slate-100 pb-3">
                <Clock className="w-4 h-4 text-purple-700" /> Important Dates
              </h3>

              <div className="space-y-3">
                {(conference.importantDates || []).map((item) => (
                  <div key={item.id} className="flex items-start gap-3 p-3 rounded-2xl bg-slate-50 border border-slate-100">
                    <div className="p-2 bg-purple-100 text-purple-800 rounded-xl shrink-0 mt-0.5">
                      <Calendar className="w-4 h-4" />
                    </div>
                    <div>
                      <p className="text-xs font-bold text-slate-800">{item.label}</p>
                      <p className="text-xs font-mono font-bold text-purple-700 mt-0.5">{item.date}</p>
                    </div>
                  </div>
                ))}
              </div>
            </div>

            {/* Card 2: Contact Assistance */}
            <div className="bg-white rounded-3xl border border-slate-200/90 shadow-lg p-6 space-y-4">
              <h3 className="text-sm font-extrabold uppercase font-heading tracking-wider text-purple-900 flex items-center gap-2 border-b border-slate-100 pb-3">
                <Phone className="w-4 h-4 text-purple-700" /> For Further Assistance Contact
              </h3>

              <div className="space-y-3 text-xs text-slate-700">
                {(conference.contacts || []).map((person) => (
                  <div key={person.id} className="p-3 rounded-2xl bg-slate-50 border border-slate-100 space-y-1">
                    <p className="font-bold text-slate-900 text-sm">{person.name}</p>
                    <p className="text-[11px] text-slate-500 font-mono">{person.role}</p>
                    <a
                      href={`tel:${person.phone.replace(/\s+/g, "")}`}
                      className="text-purple-700 hover:text-purple-900 font-mono font-bold flex items-center gap-1.5 pt-1"
                    >
                      <Phone className="w-3 h-3" /> {person.phone}
                    </a>
                  </div>
                ))}

                {conference.email && (
                  <div className="p-3 rounded-2xl bg-purple-50 border border-purple-100 text-purple-900 space-y-1">
                    <p className="text-[10px] uppercase font-mono font-bold text-purple-700">Official Conference Email</p>
                    <a
                      href={`mailto:${conference.email}`}
                      className="font-mono font-bold text-purple-900 hover:underline flex items-center gap-1.5 text-xs"
                    >
                      <Mail className="w-3.5 h-3.5 text-purple-700" /> {conference.email}
                    </a>
                  </div>
                )}
              </div>
            </div>

            {/* Card 3: Action Buttons */}
            <div className="space-y-3">
              {conference.registrationUrl && (
                <a
                  href={conference.registrationUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="w-full bg-purple-700 hover:bg-purple-800 text-white font-extrabold font-heading text-xs py-3.5 px-5 rounded-2xl flex items-center justify-center gap-2 shadow-md transition-colors cursor-pointer"
                >
                  <ExternalLink className="w-4 h-4" />
                  <span>Registration Link</span>
                </a>
              )}

              {conference.brochurePdfUrl && (
                <a
                  href={conference.brochurePdfUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="w-full bg-white hover:bg-slate-50 text-slate-800 border-2 border-slate-200 font-extrabold font-heading text-xs py-3 px-5 rounded-2xl flex items-center justify-center gap-2 transition-colors cursor-pointer"
                >
                  <Download className="w-4 h-4 text-purple-700" />
                  <span>Download Conference Brochure (PDF)</span>
                </a>
              )}
            </div>

            {/* Card 4: Media Partner Card (Optional Toggleable) */}
            {conference.mediaPartner && conference.mediaPartner.enabled && (
              <div className="bg-gradient-to-br from-purple-900 via-slate-900 to-slate-950 text-white rounded-3xl p-6 shadow-xl space-y-3 border border-purple-800/60 relative overflow-hidden">
                <div className="flex items-center gap-3">
                  <div className="w-10 h-10 rounded-xl bg-white p-1.5 shrink-0 shadow-md">
                    <Image
                      src={conference.mediaPartner.logoUrl || "/images/logo-seal.png"}
                      alt={conference.mediaPartner.name}
                      width={40}
                      height={40}
                      className="object-contain w-full h-full"
                    />
                  </div>
                  <div>
                    <span className="text-[9px] font-mono uppercase tracking-wider text-purple-300 font-bold block">
                      Confirmed Media Partner
                    </span>
                    <h4 className="font-bold text-xs text-white leading-tight">
                      {conference.mediaPartner.name}
                    </h4>
                  </div>
                </div>

                <p className="text-[11px] text-slate-300 font-medium">
                  {conference.mediaPartner.tagline}
                </p>

                {conference.mediaPartner.supportUrl && (
                  <a
                    href={conference.mediaPartner.supportUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    aria-label={`Visit ${conference.mediaPartner.name} website`}
                    className="inline-flex items-center gap-1 text-[11px] text-purple-300 hover:text-white font-mono font-bold underline underline-offset-2 pt-1"
                  >
                    <span>Visit Partner Website</span>
                    <ExternalLink className="w-3 h-3" />
                  </a>
                )}
              </div>
            )}
          </div>
        </div>
      </main>

      <Footer />
    </div>
  );
}
