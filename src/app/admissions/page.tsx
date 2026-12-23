"use client";

import { useState } from "react";
import SmoothScroll from "@/components/layout/SmoothScroll";
import Navbar from "@/components/layout/Navbar";
import Footer from "@/components/layout/Footer";
import AiAdmissionAssistant from "@/components/ai/AiAdmissionAssistant";
import { COLLEGE_INFO, DEPARTMENTS } from "@/data/collegeData";
import { Send, CheckCircle2, Award, Download, Phone, Sparkles } from "lucide-react";

export default function AdmissionsPage() {
  const [submitted, setSubmitted] = useState(false);
  const [formData, setFormData] = useState({
    name: "",
    email: "",
    phone: "",
    department: "AI&DS",
    qualification: "+2 Higher Secondary",
    marks: "",
  });

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    setSubmitted(true);
  };

  return (
    <SmoothScroll>
      <div className="min-h-screen bg-slate-50 text-slate-900 font-sans">
        <Navbar />

        {/* Hero Banner */}
        <div className="bg-slate-900 pt-16 pb-20 border-b border-slate-800 text-white">
          <div className="max-w-7xl mx-auto px-4 md:px-6 text-center">
            <span className="text-xs uppercase tracking-widest text-amber-400 font-bold">Academic Session 2026 - 2027</span>
            <h1 className="text-4xl md:text-6xl font-extrabold font-heading text-white uppercase tracking-tight mt-2">
              Online <span className="text-amber-400">Admission Portal</span>
            </h1>
            <p className="text-slate-300 text-sm md:text-base max-w-2xl mx-auto mt-4 font-light">
              TNEA Counseling Code: <strong className="text-amber-400 font-mono">{COLLEGE_INFO.counselingCode}</strong> • Direct Management Quota Applications Open
            </p>
          </div>
        </div>

        {/* Content */}
        <section className="py-20 max-w-7xl mx-auto px-4 md:px-6 grid grid-cols-1 lg:grid-cols-3 gap-12">
          {/* Application Form (2 Cols) */}
          <div className="lg:col-span-2 space-y-8">
            <div className="p-8 rounded-3xl bg-white border border-slate-200 shadow-sm">
              <h2 className="text-2xl font-bold font-heading text-slate-900 mb-2 flex items-center gap-2">
                Application & Inquiry Form <Sparkles className="w-5 h-5 text-amber-500" />
              </h2>
              <p className="text-xs text-slate-600 mb-8">
                Fill out your details to initiate counseling or receive instant admission guidance from our desk.
              </p>

              {submitted ? (
                <div className="p-8 rounded-2xl bg-emerald-50 border border-emerald-200 text-center space-y-3">
                  <CheckCircle2 className="w-12 h-12 text-emerald-600 mx-auto" />
                  <h3 className="text-xl font-bold text-slate-900 font-heading">Application Submitted Successfully!</h3>
                  <p className="text-xs text-slate-700">
                    Thank you {formData.name}. Our Admission Officer will contact you directly at {formData.phone} shortly.
                  </p>
                </div>
              ) : (
                <form onSubmit={handleSubmit} className="space-y-6 text-xs">
                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-6">
                    <div>
                      <label className="block text-slate-700 font-semibold mb-2">Student Full Name *</label>
                      <input
                        required
                        type="text"
                        placeholder="e.g. Rahul Sharma"
                        value={formData.name}
                        onChange={(e) => setFormData({ ...formData, name: e.target.value })}
                        className="w-full bg-slate-50 border border-slate-300 rounded-xl px-4 py-3 text-slate-900 placeholder-slate-400 focus:outline-none focus:border-sky-500 focus:bg-white"
                      />
                    </div>
                    <div>
                      <label className="block text-slate-700 font-semibold mb-2">Mobile Phone Number *</label>
                      <input
                        required
                        type="tel"
                        placeholder="+91 98765 43210"
                        value={formData.phone}
                        onChange={(e) => setFormData({ ...formData, phone: e.target.value })}
                        className="w-full bg-slate-50 border border-slate-300 rounded-xl px-4 py-3 text-slate-900 placeholder-slate-400 focus:outline-none focus:border-sky-500 focus:bg-white"
                      />
                    </div>
                  </div>

                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-6">
                    <div>
                      <label className="block text-slate-700 font-semibold mb-2">Email Address *</label>
                      <input
                        required
                        type="email"
                        placeholder="rahul@example.com"
                        value={formData.email}
                        onChange={(e) => setFormData({ ...formData, email: e.target.value })}
                        className="w-full bg-slate-50 border border-slate-300 rounded-xl px-4 py-3 text-slate-900 placeholder-slate-400 focus:outline-none focus:border-sky-500 focus:bg-white"
                      />
                    </div>
                    <div>
                      <label className="block text-slate-700 font-semibold mb-2">Preferred Department *</label>
                      <select
                        value={formData.department}
                        onChange={(e) => setFormData({ ...formData, department: e.target.value })}
                        className="w-full bg-slate-50 border border-slate-300 rounded-xl px-4 py-3 text-slate-900 focus:outline-none focus:border-sky-500 focus:bg-white"
                      >
                        {DEPARTMENTS.map((d) => (
                          <option key={d.id} value={d.code}>{d.name} ({d.code})</option>
                        ))}
                      </select>
                    </div>
                  </div>

                  <div>
                    <label className="block text-slate-700 font-semibold mb-2">+2 Cutoff / Percentage Score</label>
                    <input
                      type="text"
                      placeholder="e.g. 185 Cutoff or 88%"
                      value={formData.marks}
                      onChange={(e) => setFormData({ ...formData, marks: e.target.value })}
                      className="w-full bg-slate-50 border border-slate-300 rounded-xl px-4 py-3 text-slate-900 placeholder-slate-400 focus:outline-none focus:border-sky-500 focus:bg-white"
                    />
                  </div>

                  <button
                    type="submit"
                    className="w-full bg-gradient-to-r from-sky-600 to-blue-600 hover:from-sky-500 hover:to-blue-500 text-white font-bold text-sm py-4 rounded-xl shadow-lg shadow-sky-600/20 transition-all flex items-center justify-center gap-2"
                  >
                    <span>Submit Admission Inquiry</span> <Send className="w-4 h-4" />
                  </button>
                </form>
              )}
            </div>

            {/* Courses & Intake Table */}
            <div className="p-8 rounded-3xl bg-white border border-slate-200 shadow-sm">
              <h3 className="text-xl font-bold font-heading text-slate-900 mb-6">Courses Offered & Annual Intake</h3>
              <div className="overflow-x-auto">
                <table className="w-full text-left border-collapse text-xs">
                  <thead>
                    <tr className="border-b border-slate-200 text-slate-500 uppercase tracking-wider">
                      <th className="pb-3">Program</th>
                      <th className="pb-3">Degree</th>
                      <th className="pb-3">Duration</th>
                      <th className="pb-3 text-right">Sanctioned Intake</th>
                    </tr>
                  </thead>
                  <tbody className="divide-y divide-slate-100">
                    {DEPARTMENTS.map((d) => (
                      <tr key={d.id} className="hover:bg-slate-50 transition-colors">
                        <td className="py-3 font-semibold text-slate-900">{d.name}</td>
                        <td className="py-3 text-sky-600 font-mono">{d.code}</td>
                        <td className="py-3 text-slate-600">{d.name.startsWith("M.E.") || d.name.includes("Master") ? "2 Years" : "4 Years"}</td>
                        <td className="py-3 text-right font-mono font-bold text-amber-600">{d.intake} Seats</td>
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>
            </div>
          </div>

          {/* Admission Info Sidebar (1 Col) */}
          <div className="space-y-8">
            {/* TNEA Badge */}
            <div className="p-6 rounded-3xl border border-amber-200 bg-amber-50 text-center space-y-3 shadow-sm">
              <Award className="w-10 h-10 text-amber-600 mx-auto" />
              <h3 className="text-lg font-bold font-heading text-slate-900">TNEA Counseling Code</h3>
              <span className="text-3xl font-extrabold font-mono text-amber-600 block">{COLLEGE_INFO.counselingCode}</span>
              <p className="text-xs text-slate-700">
                Choose Al-Ameen Engineering College during Anna University single window counseling.
              </p>
            </div>

            {/* Helpline */}
            <div className="p-6 rounded-3xl bg-white border border-slate-200 shadow-sm space-y-4">
              <h3 className="text-sm font-bold uppercase tracking-wider text-slate-900 flex items-center gap-2">
                <Phone className="w-4 h-4 text-sky-600" /> Admission Helpline
              </h3>
              <div className="text-xs space-y-2 text-slate-700">
                <p><strong>Phone:</strong> {COLLEGE_INFO.phone}</p>
                <p><strong>Email:</strong> {COLLEGE_INFO.email}</p>
                <p><strong>Timing:</strong> Mon - Sat (9:00 AM - 5:30 PM)</p>
              </div>
            </div>

            {/* E-Brochure */}
            <div className="p-6 rounded-3xl bg-white border border-slate-200 shadow-sm space-y-4">
              <h3 className="text-sm font-bold uppercase tracking-wider text-slate-900">Institutional E-Brochure</h3>
              <p className="text-xs text-slate-600">Download detailed brochure containing syllabus, hostel fees, bus routes, and scholarship rules.</p>
              <a
                href="/wp-content/uploads/2026/07/13th-Graduation-Day-Invitation.pdf"
                target="_blank"
                rel="noopener noreferrer"
                className="w-full bg-slate-100 hover:bg-slate-200 border border-slate-200 text-sky-700 py-3 rounded-xl flex items-center justify-center gap-2 text-xs font-semibold transition-all"
              >
                <Download className="w-4 h-4" /> Download Official Brochure PDF
              </a>
            </div>
          </div>
        </section>

        <Footer />
        <AiAdmissionAssistant />
      </div>
    </SmoothScroll>
  );
}
