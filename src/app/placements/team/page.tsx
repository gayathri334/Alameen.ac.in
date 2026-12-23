"use client";

import { useState, useEffect } from "react";
import SmoothScroll from "@/components/layout/SmoothScroll";
import Navbar from "@/components/layout/Navbar";
import Footer from "@/components/layout/Footer";
import AiAdmissionAssistant from "@/components/ai/AiAdmissionAssistant";
import {
  Users,
  Calendar,
  GraduationCap,
  Award,
} from "lucide-react";
import { PlacementTeamMember, INITIAL_PLACEMENT_TEAM } from "@/lib/contentStore";

export default function PlacementTeamPage() {
  const [teamMembers, setTeamMembers] = useState<PlacementTeamMember[]>(INITIAL_PLACEMENT_TEAM);

  useEffect(() => {
    fetch("/api/admin/content")
      .then((res) => res.json())
      .then((data) => {
        if (data.placementTeam && Array.isArray(data.placementTeam) && data.placementTeam.length > 0) {
          setTeamMembers(data.placementTeam.filter((m: PlacementTeamMember) => m.status !== "archived"));
        }
      })
      .catch(() => {});
  }, []);

  return (
    <SmoothScroll>
      <div className="min-h-screen bg-slate-50 text-slate-900 font-sans">
        <Navbar />

        {/* Hero Banner */}
        <div className="bg-slate-900 pt-16 pb-20 border-b border-slate-800 text-white">
          <div className="max-w-7xl mx-auto px-4 md:px-6 text-center space-y-3">
            <div className="inline-flex items-center gap-2 px-3.5 py-1 rounded-full bg-sky-500/10 border border-sky-500/30 text-sky-400 text-xs font-mono font-bold uppercase">
              <Users className="w-3.5 h-3.5" /> Training &amp; Placement Cell
            </div>
            <h1 className="text-3xl md:text-5xl font-extrabold font-heading text-white uppercase tracking-tight">
              Our <span className="text-sky-400">Placement Team</span>
            </h1>
            <p className="text-slate-300 text-xs md:text-sm max-w-2xl mx-auto font-light leading-relaxed">
              Dedicated professionals driving 100% placement assistance and industry-ready career preparation for every student.
            </p>
          </div>
        </div>

        {/* Team Grid Section */}
        <section className="py-16 max-w-7xl mx-auto px-4 md:px-6 space-y-10">
          {/* Section Header */}
          <div className="flex items-center justify-between border-b border-slate-200 pb-4">
            <div>
              <h2 className="text-2xl font-bold font-heading text-slate-900">
                Meet The Team
              </h2>
              <p className="text-xs text-slate-500 mt-0.5">
                Corporate liaisons, aptitude trainers &amp; placement officers
              </p>
            </div>
            <span className="text-xs font-mono font-bold text-sky-600 bg-sky-50 px-3.5 py-1 rounded-full border border-sky-200 shrink-0">
              {teamMembers.length} Members
            </span>
          </div>

          {/* Cards Grid */}
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
            {teamMembers.map((member) => (
              <div
                key={member.id}
                className="p-7 rounded-3xl bg-white border border-slate-200 shadow-sm hover:border-sky-300 hover:shadow-xl hover:-translate-y-1 transition-all duration-200 flex flex-col justify-between group"
              >
                <div className="space-y-5">
                  {/* Photo / Avatar Monogram */}
                  <div className="flex items-center justify-between">
                    <div className="w-20 h-20 rounded-2xl bg-slate-900 border-2 border-sky-400/30 text-sky-400 font-black font-heading text-2xl flex items-center justify-center shadow-md group-hover:scale-105 group-hover:border-sky-400 transition-all overflow-hidden relative">
                      {member.photoUrl ? (
                        <img
                          src={member.photoUrl}
                          alt={member.name}
                          className="w-full h-full object-cover object-center"
                        />
                      ) : (
                        <span>
                          {member.name
                            .split(" ")
                            .map((n) => n[0])
                            .join("")
                            .slice(0, 2)}
                        </span>
                      )}
                    </div>

                    <span
                      className={`text-[10px] font-mono font-bold px-2.5 py-1 rounded-full border ${
                        member.association === "Regular"
                          ? "bg-emerald-50 text-emerald-700 border-emerald-200"
                          : "bg-slate-100 text-slate-600 border-slate-300"
                      }`}
                    >
                      {member.association || "Regular"}
                    </span>
                  </div>

                  {/* Faculty Name & Role */}
                  <div className="space-y-1.5">
                    <h3 className="font-bold font-heading text-slate-900 text-lg leading-tight">
                      {member.name}
                    </h3>
                    <p className="text-xs text-sky-600 font-bold font-heading">
                      {member.designation}
                    </p>
                    <div className="pt-1">
                      <span className="inline-block px-2.5 py-0.5 rounded-md bg-slate-100 text-slate-700 text-[11px] font-medium border border-slate-200">
                        {member.department}
                      </span>
                    </div>
                  </div>
                </div>

                {/* Structured Detail Rows */}
                <div className="mt-6 pt-5 border-t border-slate-100 space-y-2.5 text-xs text-slate-700">
                  <div className="flex items-center justify-between">
                    <span className="text-[11px] font-mono text-slate-400 uppercase font-bold flex items-center gap-1.5">
                      <Calendar className="w-3.5 h-3.5 text-sky-500 shrink-0" /> Date of Joining
                    </span>
                    <span className="font-mono font-bold text-slate-900">
                      {member.joiningDate}
                    </span>
                  </div>

                  <div className="flex items-center justify-between">
                    <span className="text-[11px] font-mono text-slate-400 uppercase font-bold flex items-center gap-1.5">
                      <GraduationCap className="w-3.5 h-3.5 text-amber-500 shrink-0" /> Qualification
                    </span>
                    <span className="font-mono font-bold text-slate-900">
                      {member.qualification}
                    </span>
                  </div>

                  <div className="flex items-center justify-between">
                    <span className="text-[11px] font-mono text-slate-400 uppercase font-bold flex items-center gap-1.5">
                      <Award className="w-3.5 h-3.5 text-emerald-500 shrink-0" /> Nature of Association
                    </span>
                    <span className="font-mono font-bold text-slate-900">
                      {member.association}
                    </span>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </section>

        <Footer />
        <AiAdmissionAssistant />
      </div>
    </SmoothScroll>
  );
}
