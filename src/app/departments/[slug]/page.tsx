import SmoothScroll from "@/components/layout/SmoothScroll";
import Navbar from "@/components/layout/Navbar";
import Footer from "@/components/layout/Footer";
import AiAdmissionAssistant from "@/components/ai/AiAdmissionAssistant";
import EceCurriculumSection from "@/components/department/EceCurriculumSection";
import EeeCurriculumSection from "@/components/department/EeeCurriculumSection";
import MechCurriculumSection from "@/components/department/MechCurriculumSection";
import MbaCurriculumSection from "@/components/department/MbaCurriculumSection";
import IseCurriculumSection from "@/components/department/IseCurriculumSection";
import CsePgCurriculumSection from "@/components/department/CsePgCurriculumSection";
import AidsCurriculumSection from "@/components/department/AidsCurriculumSection";
import CseCurriculumSection from "@/components/department/CseCurriculumSection";
import ItCurriculumSection from "@/components/department/ItCurriculumSection";
import { DEPARTMENTS } from "@/data/collegeData";
import { notFound } from "next/navigation";
import {
  Users,
  FlaskConical,
  Award,
  BookOpen,
  CheckCircle2,
  Calendar,
  UserCheck,
  ChevronRight,
} from "lucide-react";

export async function generateStaticParams() {
  return DEPARTMENTS.map((dept) => ({
    slug: dept.slug,
  }));
}

export async function generateMetadata({ params }: { params: { slug: string } }) {
  const dept = DEPARTMENTS.find((d) => d.slug === params.slug);
  return {
    title: dept ? `AEC | ${dept.name}` : "AEC | Academic Department",
    description: dept
      ? `${dept.name} (${dept.code}) department at Al-Ameen Engineering College (AEC), Erode — NAAC 'A' Grade Autonomous Institution.`
      : undefined,
  };
}

export default function DepartmentPage({ params }: { params: { slug: string } }) {
  const dept = DEPARTMENTS.find((d) => d.slug === params.slug);

  if (!dept) {
    notFound();
  }

  return (
    <SmoothScroll>
      <div className="min-h-screen bg-slate-50 text-slate-900 font-sans">
        <Navbar />

        {/* Hero Banner (Brand Header) */}
        <div className="bg-slate-900 pt-16 pb-20 border-b border-slate-800 text-white">
          <div className="max-w-7xl mx-auto px-4 md:px-6">
            <div className="flex items-center gap-2 text-xs text-sky-400 font-mono mb-4">
              <span>Departments</span> <ChevronRight className="w-3 h-3 text-slate-500" />
              <span className="text-white font-bold">{dept.code}</span>
            </div>

            <h1 className="text-3xl md:text-5xl font-extrabold font-heading text-white uppercase tracking-tight">
              Department of <span className="text-sky-400">{dept.name}</span>
            </h1>

            <p className="text-slate-300 text-sm md:text-base max-w-3xl mt-4 font-light leading-relaxed">
              {dept.description}
            </p>

            <div className="flex flex-wrap gap-4 mt-8 text-xs text-slate-300">
              <span className="bg-slate-800 px-4 py-2 rounded-xl border border-slate-700 flex items-center gap-2">
                <Users className="w-4 h-4 text-sky-400" /> Intake: <strong className="text-white">{dept.intake} Students</strong>
              </span>
              <span className="bg-slate-800 px-4 py-2 rounded-xl border border-slate-700 flex items-center gap-2">
                <Calendar className="w-4 h-4 text-amber-400" /> Established: <strong className="text-white">{dept.established}</strong>
              </span>
              <span className="bg-slate-800 px-4 py-2 rounded-xl border border-slate-700 flex items-center gap-2">
                <UserCheck className="w-4 h-4 text-emerald-400" /> Faculty Count: <strong className="text-white">{dept.facultyCount} Members</strong>
              </span>
            </div>
          </div>
        </div>

        {/* Content Details */}
        <section className="py-20 max-w-7xl mx-auto px-4 md:px-6 space-y-16">
          {/* M.E. CSE Curriculum & Syllabus Section */}
          {dept.slug === "computer-science-engineering-pg" && (
            <CsePgCurriculumSection />
          )}

          {/* ISE Curriculum & Syllabus Section (Placed directly below stats bar & above HOD Card) */}
          {dept.slug === "industrial-safety-and-engiineering" && (
            <IseCurriculumSection />
          )}

          {/* HOD Message & Profile */}
          <div className="p-8 rounded-3xl bg-white border border-slate-200 shadow-sm grid grid-cols-1 md:grid-cols-3 gap-8 items-center">
            <div className="space-y-2 text-center md:text-left">
              <span className="text-xs text-sky-600 font-mono uppercase font-bold">Head of Department</span>
              <h2 className="text-2xl font-bold font-heading text-slate-900">{dept.hodName}</h2>
              <p className="text-xs text-slate-500">{dept.hodQualification}</p>
            </div>
            <div className="md:col-span-2 border-t md:border-t-0 md:border-l border-slate-200 pt-6 md:pt-0 md:pl-8">
              <h3 className="text-sm font-bold text-slate-700 uppercase tracking-wider mb-2">HOD's Message</h3>
              <p className="text-slate-700 text-xs md:text-sm italic leading-relaxed font-light">
                "{dept.hodMessage}"
              </p>
            </div>
          </div>

          {/* MBA Curriculum & Syllabus Section */}
          {dept.slug === "master-of-business-administration" && (
            <MbaCurriculumSection />
          )}

          {/* MECH Curriculum & Syllabus Section */}
          {dept.slug === "mechanical-engineering" && (
            <MechCurriculumSection />
          )}

          {/* EEE Curriculum & Syllabus Section */}
          {dept.slug === "electrical-electronics-engineering" && (
            <EeeCurriculumSection />
          )}

          {/* ECE Curriculum & Syllabus Section */}
          {dept.slug === "electronics-communication-engineering" && (
            <EceCurriculumSection />
          )}

          {/* AI&DS Curriculum & Syllabus Section */}
          {dept.slug === "artificial-intelligence-and-data-science" && (
            <AidsCurriculumSection />
          )}

          {/* CSE Curriculum & Syllabus Section */}
          {dept.slug === "computer-science-engineering" && (
            <CseCurriculumSection />
          )}

          {/* IT Curriculum & Syllabus Section */}
          {dept.slug === "information-technology" && (
            <ItCurriculumSection />
          )}

          {/* Standard Vision & Mission for other departments (e.g. CIVIL) */}
          {dept.slug !== "computer-science-engineering-pg" &&
            dept.slug !== "industrial-safety-and-engiineering" &&
            dept.slug !== "master-of-business-administration" &&
            dept.slug !== "mechanical-engineering" &&
            dept.slug !== "electrical-electronics-engineering" &&
            dept.slug !== "electronics-communication-engineering" &&
            dept.slug !== "artificial-intelligence-and-data-science" &&
            dept.slug !== "computer-science-engineering" &&
            dept.slug !== "information-technology" && (
              <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
                <div className="p-8 rounded-3xl bg-white border border-slate-200 shadow-sm">
                  <h2 className="text-xl font-bold font-heading text-slate-900 mb-3 flex items-center gap-2">
                    <Award className="w-5 h-5 text-sky-600" /> Department Vision
                  </h2>
                  <p className="text-slate-700 text-xs md:text-sm font-light leading-relaxed">
                    {dept.vision}
                  </p>
                </div>

                <div className="p-8 rounded-3xl bg-white border border-slate-200 shadow-sm">
                  <h2 className="text-xl font-bold font-heading text-slate-900 mb-3 flex items-center gap-2">
                    <BookOpen className="w-5 h-5 text-amber-600" /> Department Mission
                  </h2>
                  <ul className="space-y-2 text-xs md:text-sm text-slate-700 font-light">
                    {dept.mission.map((m, idx) => (
                      <li key={idx} className="flex items-start gap-2">
                        <CheckCircle2 className="w-4 h-4 text-emerald-600 shrink-0 mt-0.5" />
                        <span>{m}</span>
                      </li>
                    ))}
                  </ul>
                </div>
              </div>
            )}

          {/* Labs & Research Infrastructure */}
          <div className="p-8 rounded-3xl bg-white border border-slate-200 shadow-sm">
            <h2 className="text-2xl font-bold font-heading text-slate-900 mb-6 flex items-center gap-2">
              <FlaskConical className="w-6 h-6 text-emerald-600" /> Specialized Laboratories & Research Centers
            </h2>
            <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 gap-6">
              {dept.labs.map((lab, i) => (
                <div key={i} className="p-5 rounded-2xl bg-slate-50 border border-slate-200 flex items-center gap-3">
                  <div className="w-10 h-10 rounded-xl bg-emerald-50 border border-emerald-200 flex items-center justify-center shrink-0">
                    <FlaskConical className="w-5 h-5 text-emerald-600" />
                  </div>
                  <span className="font-semibold text-xs text-slate-900">{lab}</span>
                </div>
              ))}
            </div>
          </div>
        </section>

        <Footer />
        <AiAdmissionAssistant />
      </div>
    </SmoothScroll>
  );
}
