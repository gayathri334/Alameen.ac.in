"use client";

import { useState, useEffect } from "react";
import Image from "next/image";
import SmoothScroll from "@/components/layout/SmoothScroll";
import Navbar from "@/components/layout/Navbar";
import Footer from "@/components/layout/Footer";
import AiAdmissionAssistant from "@/components/ai/AiAdmissionAssistant";
import { COLLEGE_INFO, INSTITUTIONAL_DOCUMENTS as FALLBACK_DOCS } from "@/data/collegeData";
import {
  FileText,
  Download,
  ShieldCheck,
  Award,
  GraduationCap,
  BookOpen,
  Building,
  Library,
  FlaskConical,
  Trophy,
  Home,
  Bus,
  CheckCircle2,
  Medal,
} from "lucide-react";
import { DisclosureDocument, LeadershipContent, INITIAL_LEADERSHIP } from "@/lib/contentStore";

export default function AboutPage() {
  const [disclosures, setDisclosures] = useState<DisclosureDocument[]>([]);
  const [leadership, setLeadership] = useState<LeadershipContent>(INITIAL_LEADERSHIP);

  useEffect(() => {
    fetch("/api/admin/content")
      .then((res) => res.json())
      .then((data) => {
        if (data.disclosures && Array.isArray(data.disclosures)) {
          const published = data.disclosures
            .filter((d: DisclosureDocument) => !d.status || d.status === "published")
            .sort((a: DisclosureDocument, b: DisclosureDocument) => (a.priority || 0) - (b.priority || 0));
          setDisclosures(published);
        } else {
          setDisclosures(
            FALLBACK_DOCS.map((doc, i) => ({
              id: `fallback-${i}`,
              title: doc.title,
              category: "Statutory",
              url: doc.url,
              priority: i + 1,
              status: "published",
            }))
          );
        }

        if (data.leadership && (!data.leadership.status || data.leadership.status === "published")) {
          setLeadership(data.leadership);
        }
      })
      .catch(() => {
        setDisclosures(
          FALLBACK_DOCS.map((doc, i) => ({
            id: `fallback-${i}`,
            title: doc.title,
            category: "Statutory",
            url: doc.url,
            priority: i + 1,
            status: "published",
          }))
        );
      });
  }, []);

  const programmesTableData = [
    { sNo: 1, name: "B.E., Computer Science & Engineering", intake: "60" },
    { sNo: 2, name: "B.E., Electrical & Electronics Engineering", intake: "30" },
    { sNo: 3, name: "B.E. Electronics and Communications Engineering", intake: "30" },
    { sNo: 4, name: "B.E. Mechanical Engineering", intake: "60" },
    { sNo: 5, name: "B. Tech. Information Technology", intake: "30" },
    { sNo: 6, name: "B. Tech. Artificial Intelligence and Data Science", intake: "30" },
    { sNo: 7, name: "M.E. Computer Science & Engineering", intake: "6" },
    { sNo: 8, name: "M.E. Industrial Safety Engineering*", intake: "18" },
    { sNo: 9, name: "Master of Business Administration*", intake: "60" },
    { sNo: 10, name: "Ph.D. Electronics & Communication Engineering", intake: "—" },
  ];

  return (
    <SmoothScroll>
      <div className="min-h-screen bg-slate-50 text-slate-900 font-sans">
        <Navbar />

        {/* Page Banner (Brand Dark Navy Header) */}
        <div className="bg-slate-900 pt-16 pb-20 border-b border-slate-800 text-white">
          <div className="max-w-7xl mx-auto px-4 md:px-6 text-center">
            <div className="flex justify-center mb-5">
              <Image
                src="/images/logo-seal.png"
                alt="Al-Ameen Engineering College Official Seal"
                width={112}
                height={112}
                className="w-24 h-24 md:w-28 md:h-28 object-contain drop-shadow-xl hover:scale-105 transition-transform"
                priority
              />
            </div>
            <span className="text-xs uppercase tracking-widest text-sky-400 font-bold">Institutional Profile</span>
            <h1 className="text-4xl md:text-6xl font-extrabold font-heading text-white uppercase tracking-tight mt-2">
              About <span className="text-sky-400">Al-Ameen</span>
            </h1>
            <p className="text-slate-300 text-sm md:text-base max-w-2xl mx-auto mt-4 font-light">
              An Autonomous Institution approved by AICTE, New Delhi and affiliated to Anna University, Chennai, situated in Erode District, Tamil Nadu.
            </p>
          </div>
        </div>

        {/* Main Content Area: Flowing directly from Hero into Foundational Heritage */}
        <section className="py-16 max-w-7xl mx-auto px-4 md:px-6 space-y-20">
          {/* SECTION 1: INSTITUTION OVERVIEW (image + text split panel) */}
          <div className="p-8 md:p-12 rounded-3xl bg-white border border-slate-200 shadow-sm grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-12 items-center">
            <div className="lg:col-span-5 relative">
              <div className="relative aspect-[4/3] rounded-2xl overflow-hidden shadow-lg border border-slate-200 bg-slate-900">
                <Image
                  src="/images/campus-hero.jpg"
                  alt="Al-Ameen Engineering College Campus Entrance Gate"
                  fill
                  sizes="(max-width: 768px) 100vw, 450px"
                  className="object-cover"
                />
              </div>
              {/* Floating Badge */}
              <div className="absolute -bottom-4 -left-3 bg-slate-950 text-white px-4 py-2.5 rounded-full border border-slate-800 shadow-xl flex items-center gap-2 text-xs font-mono font-bold">
                <Medal className="w-4 h-4 text-amber-400 shrink-0" />
                <span>41 Years of Experience</span>
              </div>
            </div>

            <div className="lg:col-span-7 space-y-4">
              <span className="text-xs font-mono font-bold text-sky-600 bg-sky-50 px-3 py-1 rounded-full border border-sky-200 uppercase tracking-wider">
                FOUNDATIONAL HERITAGE
              </span>
              <h2 className="text-3xl md:text-4xl font-extrabold font-heading text-slate-900">
                Empowering Rural India <span className="text-amber-500">Through Education</span>
              </h2>
              <p className="text-slate-700 text-sm md:text-base leading-relaxed font-light">
                AL-AMEEN ENGINEERING COLLEGE, an Autonomous Institution affiliated to Anna University, Chennai, is located in Erode District, Tamil Nadu, and is run by AL-AMEEN EDUCATIONAL AND CHARITABLE TRUST — a 100% charity-oriented trust established in 1984 by philanthropists from various professions and industries. The Trust was founded with the aim of fostering higher education for all and providing excellent professional education in rural India to uplift underserved communities. With 41 years of selfless educational service, the institution continues its commitment to academic excellence and social empowerment.
              </p>
            </div>
          </div>

          {/* SECTION 2: OUR JOURNEY (full-width dark banner with icon stats) */}
          <div className="relative rounded-3xl overflow-hidden bg-gradient-to-r from-slate-950 via-slate-900 to-sky-950 p-8 md:p-14 text-white text-center border border-slate-800 shadow-2xl space-y-8">
            <div className="max-w-3xl mx-auto space-y-4 relative z-10">
              <span className="text-xs font-mono font-bold text-sky-400 uppercase tracking-widest bg-sky-500/10 px-3.5 py-1 rounded-full border border-sky-500/30">
                GROWTH TRAJECTORY
              </span>
              <h2 className="text-2xl md:text-3xl font-extrabold font-heading text-white uppercase tracking-tight">
                OUR JOURNEY
              </h2>
              <p className="text-slate-300 text-xs md:text-sm leading-relaxed font-light">
                Initially, the Trust started Al-Ameen Polytechnic College in 1984. Later, Al-Ameen Engineering College was established in 2009. The college began with 4 undergraduate courses and has since grown into a multidisciplinary institution offering 6 undergraduate courses, 3 postgraduate courses, and 1 Ph.D. programme.
              </p>
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-3 gap-6 max-w-4xl mx-auto pt-4 relative z-10">
              <div className="p-6 rounded-2xl bg-slate-900/80 border border-slate-800 shadow-lg space-y-2">
                <GraduationCap className="w-8 h-8 text-sky-400 mx-auto" />
                <div className="text-4xl font-extrabold font-heading text-white">6</div>
                <div className="text-xs font-mono text-slate-300 uppercase tracking-wider">Undergraduate Programmes</div>
              </div>

              <div className="p-6 rounded-2xl bg-slate-900/80 border border-slate-800 shadow-lg space-y-2">
                <Award className="w-8 h-8 text-amber-400 mx-auto" />
                <div className="text-4xl font-extrabold font-heading text-white">3</div>
                <div className="text-xs font-mono text-slate-300 uppercase tracking-wider">Postgraduate Programmes</div>
              </div>

              <div className="p-6 rounded-2xl bg-slate-900/80 border border-slate-800 shadow-lg space-y-2">
                <BookOpen className="w-8 h-8 text-emerald-400 mx-auto" />
                <div className="text-4xl font-extrabold font-heading text-white">1</div>
                <div className="text-xs font-mono text-slate-300 uppercase tracking-wider">Doctoral Programme</div>
              </div>
            </div>
          </div>

          {/* SECTION 3: PROGRAMMES OFFERED (data table) */}
          <div className="p-8 md:p-10 rounded-3xl bg-white border border-slate-200 shadow-sm space-y-6">
            <div>
              <span className="text-xs font-mono font-bold text-sky-600 uppercase tracking-wider">ACADEMIC PORTFOLIO</span>
              <h2 className="text-2xl font-bold font-heading text-slate-900 mt-1">Programmes Offered</h2>
            </div>

            <div className="overflow-hidden rounded-2xl border border-slate-200 shadow-xs">
              <div className="overflow-x-auto custom-scrollbar">
                <table className="w-full text-left border-collapse text-xs md:text-sm">
                  <thead>
                    <tr className="bg-slate-900 text-white font-heading font-bold uppercase tracking-wider">
                      <th className="p-4 w-16 text-center">S.No</th>
                      <th className="p-4">Course Name</th>
                      <th className="p-4 w-32 text-right">Intake</th>
                    </tr>
                  </thead>
                  <tbody className="divide-y divide-slate-200 font-medium">
                    {programmesTableData.map((row, idx) => (
                      <tr
                        key={row.sNo}
                        className={`transition-colors hover:bg-sky-50/60 ${
                          idx % 2 === 0 ? "bg-white" : "bg-slate-50/70"
                        }`}
                      >
                        <td className="p-4 text-center font-mono font-bold text-slate-500">{row.sNo}</td>
                        <td className="p-4 font-bold text-slate-900 font-heading">{row.name}</td>
                        <td className="p-4 text-right font-mono font-bold text-sky-700">{row.intake}</td>
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>
            </div>

            <p className="text-xs text-slate-500 font-mono italic">
              *Subject to university/AICTE approval for the respective academic year.
            </p>
          </div>

          {/* SECTION 4: GOVERNANCE & GROWTH (image + text split panel, image right) */}
          <div className="p-8 md:p-12 rounded-3xl bg-slate-100/80 border border-slate-200/80 shadow-sm grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-12 items-center">
            <div className="lg:col-span-7 space-y-4">
              <span className="text-xs font-mono font-bold text-sky-600 bg-sky-50 px-3 py-1 rounded-full border border-sky-200 uppercase tracking-wider">
                ADMINISTRATION &amp; RESEARCH
              </span>
              <h2 className="text-3xl font-extrabold font-heading text-slate-900">
                Governance &amp; Academic Growth
              </h2>
              <p className="text-slate-700 text-sm md:text-base leading-relaxed font-light">
                The growth of the institution has been carefully planned to meet the evolving needs of society and the academic interests of the student community. The Principal serves as the administrative authority, discharging responsibilities under the guidance and approval of the College Management, while each department functions independently under the leadership of its Head of Department.
              </p>
              <p className="text-slate-700 text-sm md:text-base leading-relaxed font-light">
                The institution is home to many experienced faculty members who are encouraged through timely promotions and research incentives. The college has organized 12 international conferences along with numerous seminars and workshops each year. In 2022, the Department of Electronics and Communication Engineering received Anna University Research Centre recognition, enabling postgraduate students to pursue their Ph.D. within the institution.
              </p>
            </div>

            <div className="lg:col-span-5 relative">
              <div className="relative aspect-[4/3] rounded-2xl overflow-hidden shadow-lg border border-slate-200 bg-slate-900">
                <Image
                  src="/images/campus-hero.jpg"
                  alt="Al-Ameen Engineering College Campus Infrastructure"
                  fill
                  sizes="(max-width: 768px) 100vw, 450px"
                  className="object-cover"
                />
              </div>
            </div>
          </div>

          {/* SECTION 5: EXAMINATIONS & LIBRARY (two-column info cards, icon-topped) */}
          <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
            <div className="p-8 rounded-3xl bg-white border border-slate-200 shadow-sm space-y-4">
              <div className="w-12 h-12 rounded-2xl bg-sky-50 border border-sky-200 flex items-center justify-center">
                <FileText className="w-6 h-6 text-sky-600" />
              </div>
              <h3 className="text-xl font-bold font-heading text-slate-900">Controller of Examinations</h3>
              <p className="text-slate-700 text-sm leading-relaxed font-light">
                A dedicated Controller of Examinations functions within the college campus, equipped with all facilities and software required to conduct Autonomous End-Semester Examinations. The Training and Placement Cell also operates efficiently from within the college premises.
              </p>
            </div>

            <div className="p-8 rounded-3xl bg-white border border-slate-200 shadow-sm space-y-4">
              <div className="w-12 h-12 rounded-2xl bg-amber-50 border border-amber-200 flex items-center justify-center">
                <Library className="w-6 h-6 text-amber-600" />
              </div>
              <h3 className="text-xl font-bold font-heading text-slate-900">Central Library</h3>
              <p className="text-slate-700 text-sm leading-relaxed font-light">
                The library houses a rich collection of academic resources across all subjects, including approximately 20,285 books, 4,513 individual titles, nearly 126 national and international journals, and 1,739 bound journal volumes, alongside an ample range of digital resources. The library remains open for 10 hours on weekdays, with services also available on Sundays.
              </p>
            </div>
          </div>

          {/* SECTION 6: CAMPUS LIFE & INFRASTRUCTURE (stacked highlight cards) */}
          <div className="space-y-6">
            <div>
              <span className="text-xs font-mono font-bold text-sky-600 uppercase tracking-wider">WORLD-CLASS AMENITIES</span>
              <h2 className="text-3xl font-extrabold font-heading text-slate-900 mt-1">Campus Life &amp; Infrastructure</h2>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
              {/* Laboratories Card */}
              <div className="p-6 rounded-2xl bg-white border border-slate-200 border-l-4 border-l-sky-500 shadow-sm space-y-3">
                <div className="flex items-center gap-3">
                  <div className="p-2 rounded-xl bg-sky-50 text-sky-600 border border-sky-200">
                    <FlaskConical className="w-5 h-5" />
                  </div>
                  <h3 className="font-bold font-heading text-slate-900 text-base">Laboratories</h3>
                </div>
                <p className="text-slate-700 text-xs md:text-sm leading-relaxed font-light">
                  The college features state-of-the-art facilities, with sophisticated, well-equipped, and fully air-conditioned laboratories provided to every department.
                </p>
              </div>

              {/* Auditorium & Dining Card */}
              <div className="p-6 rounded-2xl bg-white border border-slate-200 border-l-4 border-l-amber-500 shadow-sm space-y-3">
                <div className="flex items-center gap-3">
                  <div className="p-2 rounded-xl bg-amber-50 text-amber-600 border border-amber-200">
                    <Building className="w-5 h-5" />
                  </div>
                  <h3 className="font-bold font-heading text-slate-900 text-base">Auditorium &amp; Dining</h3>
                </div>
                <p className="text-slate-700 text-xs md:text-sm leading-relaxed font-light">
                  The campus includes an auditorium accommodating 750 students, an air-conditioned seminar hall for 200, and a conference hall. The college canteen and hostel mess feature spacious dining halls with hygienic food preparation and solar power systems.
                </p>
              </div>

              {/* Sports & Recreation Card */}
              <div className="p-6 rounded-2xl bg-white border border-slate-200 border-l-4 border-l-emerald-500 shadow-sm space-y-3">
                <div className="flex items-center gap-3">
                  <div className="p-2 rounded-xl bg-emerald-50 text-emerald-600 border border-emerald-200">
                    <Trophy className="w-5 h-5" />
                  </div>
                  <h3 className="font-bold font-heading text-slate-900 text-base">Sports &amp; Recreation</h3>
                </div>
                <p className="text-slate-700 text-xs md:text-sm leading-relaxed font-light">
                  Comprehensive sports facilities are available, including two football fields, a cricket field, volleyball court, handball court, kabaddi courts, and a multipurpose synthetic basketball court.
                </p>
              </div>

              {/* Hostel & Wellness Card */}
              <div className="p-6 rounded-2xl bg-white border border-slate-200 border-l-4 border-l-purple-500 shadow-sm space-y-3">
                <div className="flex items-center gap-3">
                  <div className="p-2 rounded-xl bg-purple-50 text-purple-600 border border-purple-200">
                    <Home className="w-5 h-5" />
                  </div>
                  <h3 className="font-bold font-heading text-slate-900 text-base">Hostel &amp; Wellness</h3>
                </div>
                <p className="text-slate-700 text-xs md:text-sm leading-relaxed font-light">
                  Two separate boys' hostels and one girls' hostel accommodate a total of 850 students on campus. Indoor games and personalized gyms with modern body-building equipment are available.
                </p>
              </div>

              {/* Transport & Student Life Card */}
              <div className="p-6 rounded-2xl bg-white border border-slate-200 border-l-4 border-l-rose-500 shadow-sm space-y-3 lg:col-span-2">
                <div className="flex items-center gap-3">
                  <div className="p-2 rounded-xl bg-rose-50 text-rose-600 border border-rose-200">
                    <Bus className="w-5 h-5" />
                  </div>
                  <h3 className="font-bold font-heading text-slate-900 text-base">Transport &amp; Student Life</h3>
                </div>
                <p className="text-slate-700 text-xs md:text-sm leading-relaxed font-light">
                  The college operates bus routes across all directions to serve day-scholar students and staff. Beyond academics, students build practical expertise through active participation in clubs, chapters, and working groups with national experts invited to strengthen employability skills.
                </p>
              </div>
            </div>
          </div>

          {/* SECTION 7: ACCREDITATIONS & RECOGNITIONS (highlight banner + chips + 5-logo strip) */}
          <div className="p-8 md:p-12 rounded-3xl bg-slate-900 text-white border border-slate-800 shadow-xl space-y-8">
            <div className="space-y-3 text-center max-w-3xl mx-auto">
              <span className="text-xs font-mono font-bold text-sky-400 uppercase tracking-widest bg-sky-500/10 px-3.5 py-1 rounded-full border border-sky-500/30">
                INSTITUTIONAL STANDING
              </span>
              <h2 className="text-3xl font-extrabold font-heading text-white uppercase tracking-tight">
                Accreditations &amp; Recognitions
              </h2>
              <p className="text-slate-300 text-xs md:text-sm leading-relaxed font-light">
                The institution is accredited by NAAC with an 'A' Grade, valid until December 2025. UGC has recognized the institution with 2(f) Status. Following completion of its 10th year with NAAC 'A' Grade and UGC 2(f) status, the institution successfully secured Autonomous Status, conferred by Anna University with effect from the 2020–21 academic year, for a period of 10 years. In 2024, the B.E. ECE and B.E. EEE programmes were accredited by NBA, with validity extending until 2027.
              </p>
            </div>

            {/* 4 Compact Stat/Badge Chips */}
            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
              <div className="p-4 rounded-2xl bg-slate-800/80 border border-slate-700/80 flex items-center gap-3">
                <Medal className="w-6 h-6 text-amber-400 shrink-0" />
                <div>
                  <div className="text-xs font-bold text-white font-heading">NAAC 'A' Grade</div>
                  <div className="text-[11px] font-mono text-slate-400">Valid till Dec 2025</div>
                </div>
              </div>

              <div className="p-4 rounded-2xl bg-slate-800/80 border border-slate-700/80 flex items-center gap-3">
                <FileText className="w-6 h-6 text-sky-400 shrink-0" />
                <div>
                  <div className="text-xs font-bold text-white font-heading">UGC 2(f) Status</div>
                  <div className="text-[11px] font-mono text-slate-400">Recognized Status</div>
                </div>
              </div>

              <div className="p-4 rounded-2xl bg-slate-800/80 border border-slate-700/80 flex items-center gap-3">
                <Award className="w-6 h-6 text-emerald-400 shrink-0" />
                <div>
                  <div className="text-xs font-bold text-white font-heading">Autonomous Status</div>
                  <div className="text-[11px] font-mono text-slate-400">Since 2020–21 (10 yrs)</div>
                </div>
              </div>

              <div className="p-4 rounded-2xl bg-slate-800/80 border border-slate-700/80 flex items-center gap-3">
                <CheckCircle2 className="w-6 h-6 text-purple-400 shrink-0" />
                <div>
                  <div className="text-xs font-bold text-white font-heading">NBA Accredited</div>
                  <div className="text-[11px] font-mono text-slate-400">ECE &amp; EEE, till 2027</div>
                </div>
              </div>
            </div>

            {/* 5-Logo Accreditation Strip */}
            <div className="pt-6 border-t border-slate-800 flex flex-wrap items-center justify-center gap-8 opacity-90">
              <span className="text-xs font-mono font-bold text-slate-400 uppercase tracking-widest w-full text-center">
                OFFICIAL RECOGNITION BODIES
              </span>
              <div className="flex flex-wrap items-center justify-center gap-6">
                <Image
                  src="/images/logo-seal.png"
                  alt="AEC Logo"
                  width={56}
                  height={56}
                  className="w-10 h-10 object-contain drop-shadow-md"
                />
                <Image
                  src="/images/naac-emblem.png"
                  alt="NAAC Emblem"
                  width={56}
                  height={56}
                  className="w-10 h-10 object-contain bg-white rounded-full p-0.5"
                />
                <span className="text-xs font-bold font-mono text-slate-300 px-3 py-1.5 rounded-lg bg-slate-800 border border-slate-700">
                  Anna University
                </span>
                <span className="text-xs font-bold font-mono text-slate-300 px-3 py-1.5 rounded-lg bg-slate-800 border border-slate-700">
                  AICTE Approved
                </span>
                <span className="text-xs font-bold font-mono text-slate-300 px-3 py-1.5 rounded-lg bg-slate-800 border border-slate-700">
                  UGC Recognized 2(f)
                </span>
              </div>
            </div>
          </div>

          {/* Leadership Profiles (Messages from Management) */}
          <div id="principal-message" className="space-y-12 scroll-mt-28">
            <div className="text-center space-y-2">
              <span className="text-xs font-mono font-bold text-sky-600 uppercase tracking-wider">MANAGEMENT LEADERSHIP</span>
              <h2 className="text-3xl font-extrabold font-heading text-slate-900">Messages from Management</h2>
            </div>

            {/* Correspondent Card */}
            <div id="correspondent-message" className="p-8 md:p-10 rounded-3xl bg-white border border-slate-200 shadow-sm flex flex-col md:flex-row gap-8 items-center scroll-mt-28">
              <div className="relative w-36 h-36 rounded-2xl bg-slate-900 overflow-hidden shrink-0 shadow-lg border-2 border-sky-400 flex items-center justify-center">
                {leadership.correspondentPhoto ? (
                  <Image
                    src={leadership.correspondentPhoto}
                    alt={leadership.correspondentName}
                    fill
                    sizes="144px"
                    className="object-cover"
                  />
                ) : (
                  <div className="font-heading font-extrabold text-2xl text-white">AEC</div>
                )}
              </div>
              <div>
                <span className="text-xs text-sky-600 font-mono font-semibold uppercase">{leadership.correspondentTitle || "Correspondent Message"}</span>
                <h3 className="text-xl font-bold font-heading text-slate-900 mt-1">{leadership.correspondentName}</h3>
                <p className="text-slate-700 text-xs md:text-sm mt-4 leading-relaxed font-light italic">
                  "{leadership.correspondentQuote}"
                </p>
              </div>
            </div>

            {/* Principal Card */}
            <div className="p-8 md:p-10 rounded-3xl bg-white border border-slate-200 shadow-sm flex flex-col md:flex-row gap-8 items-center">
              <div className="relative w-36 h-36 rounded-2xl bg-slate-900 overflow-hidden shrink-0 shadow-lg border-2 border-amber-400 flex items-center justify-center">
                {leadership.principalPhoto ? (
                  <Image
                    src={leadership.principalPhoto}
                    alt={leadership.principalName}
                    fill
                    sizes="144px"
                    className="object-cover"
                  />
                ) : (
                  <div className="font-heading font-extrabold text-2xl text-white">AEC</div>
                )}
              </div>
              <div>
                <span className="text-xs text-sky-600 font-mono font-semibold uppercase">{leadership.principalTitle || "Principal Message"}</span>
                <h3 className="text-xl font-bold font-heading text-slate-900 mt-1">{leadership.principalName}</h3>
                <p className="text-slate-700 text-xs md:text-sm mt-4 leading-relaxed font-light italic">
                  "{leadership.principalQuote}"
                </p>
              </div>
            </div>
          </div>

          {/* Statutory Disclosures Grid (Dynamically Synced from Shared Disclosures Store) */}
          <div className="p-8 rounded-3xl bg-white border border-slate-200 shadow-sm">
            <div className="flex items-center justify-between mb-6 flex-wrap gap-3">
              <div>
                <h2 className="text-2xl font-bold font-heading text-slate-900">Institutional Statutory Documents</h2>
                <p className="text-xs text-slate-500 mt-1">Official NAAC, AICTE, RTI disclosures and institutional handbooks</p>
              </div>
              <span className="text-xs font-mono font-semibold text-sky-700 bg-sky-50 px-3 py-1 rounded-lg border border-sky-200 flex items-center gap-1.5">
                <ShieldCheck className="w-4 h-4 text-sky-600" /> Synced from Shared Disclosures Module ({disclosures.length} Docs)
              </span>
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 gap-4">
              {disclosures.map((doc) => (
                <a
                  key={doc.id}
                  href={doc.url}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="flex items-center justify-between p-4 rounded-2xl bg-slate-50 hover:bg-sky-50 border border-slate-200 text-xs text-slate-900 transition-all group shadow-2xs hover:scale-[1.01]"
                >
                  <div className="flex items-center gap-2.5 truncate pr-2">
                    <ShieldCheck className="w-4 h-4 text-sky-600 shrink-0" />
                    <div className="truncate">
                      <span className="font-semibold group-hover:text-sky-600 block truncate">{doc.title}</span>
                      {doc.fileSize && (
                        <span className="text-[10px] text-slate-400 font-mono block">
                          {doc.category} • {doc.fileSize}
                        </span>
                      )}
                    </div>
                  </div>
                  <Download className="w-4 h-4 text-amber-600 shrink-0" />
                </a>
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
