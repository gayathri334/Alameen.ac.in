"use client";

import { useState } from "react";
import Link from "next/link";
import { motion, AnimatePresence } from "framer-motion";
import SmoothScroll from "@/components/layout/SmoothScroll";
import Navbar from "@/components/layout/Navbar";
import Footer from "@/components/layout/Footer";
import {
  QrCode,
  CheckCircle2,
  Phone,
  Mail,
  Maximize2,
  X,
  Copy,
  Check,
  Building2,
  GraduationCap,
  Users,
  UtensilsCrossed,
  FileCheck2,
  CreditCard,
  ShieldCheck,
  HelpCircle,
  Smartphone,
  ChevronDown,
  FileText,
  Globe,
  MapPin,
  Scale,
  AlertCircle,
  RefreshCw,
  Lock,
} from "lucide-react";
import { COLLEGE_INFO } from "@/data/collegeData";

interface FeeCategory {
  id: string;
  title: string;
  subtitle?: string;
  upiId: string;
  bankName: string;
  qrImagePath: string;
  icon: any;
  accentBg: string;
  accentText: string;
}

const FEE_CATEGORIES: FeeCategory[] = [
  {
    id: "college-fees",
    title: "COLLEGE FEES",
    subtitle: "Tuition, Special & Institutional Term Fees",
    upiId: "76607805002332@cnrb",
    bankName: "Canara Bank",
    qrImagePath: "/images/qr/college-fees-qr.jpg",
    icon: GraduationCap,
    accentBg: "bg-sky-100 border-sky-200",
    accentText: "text-sky-800",
  },
  {
    id: "alumni-fees",
    title: "ALUMNI & ASSOCIATION FEES",
    subtitle: "Life Membership & Alumni Association Fund",
    upiId: "aecalumniassociationtrust@tmb",
    bankName: "Indian Overseas Bank",
    qrImagePath: "/images/qr/alumni-fees-qr.jpg",
    icon: Users,
    accentBg: "bg-amber-100 border-amber-200",
    accentText: "text-amber-800",
  },
  {
    id: "mess-fees",
    title: "MESS FEES",
    subtitle: "Hostel Dining, Food & Boarding Charges",
    upiId: "alameenmess@iob",
    bankName: "Indian Overseas Bank",
    qrImagePath: "/images/qr/mess-fees-qr.jpg",
    icon: UtensilsCrossed,
    accentBg: "bg-emerald-100 border-emerald-200",
    accentText: "text-emerald-800",
  },
  {
    id: "exam-fees",
    title: "EXAMINATION FEES",
    subtitle: "Autonomous Semester Exam & Valuation Fees",
    upiId: "chiefcontroller@iob",
    bankName: "Indian Overseas Bank",
    qrImagePath: "/images/qr/exam-fees-qr.jpg",
    icon: FileCheck2,
    accentBg: "bg-indigo-100 border-indigo-200",
    accentText: "text-indigo-800",
  },
  {
    id: "other-fees",
    title: "OTHER FEES",
    subtitle: "(Transport Fees, Course Material Fees, Skill Development & Training Fees)",
    upiId: "alameenengcollege@iob",
    bankName: "Indian Overseas Bank",
    qrImagePath: "/images/qr/other-fees-qr.jpg",
    icon: CreditCard,
    accentBg: "bg-purple-100 border-purple-200",
    accentText: "text-purple-800",
  },
];

interface PolicyAccordionItem {
  id: number;
  title: string;
  icon: any;
  bullets?: string[];
  content?: string;
  isContact?: boolean;
}

const POLICY_SECTIONS: PolicyAccordionItem[] = [
  {
    id: 1,
    title: "1. Refund Policy",
    icon: RefreshCw,
    bullets: [
      "Fees once paid into the institution's account through the online payment facility are generally non-refundable and non-transferable under normal circumstances.",
      "In case of excess payment or duplicate payment made by a student/parent due to technical errors, the excess amount will be refunded after due physical verification by the Accounts Office.",
      "Refunds for admission cancellation or seat withdrawal shall be strictly governed by the rules and regulations prescribed by Anna University, AICTE, and the Directorate of Technical Education (DoTE), Tamil Nadu.",
      "Any eligible refund will be processed through online bank transfer (NEFT/RTGS) to the original account or bank account specified by the applicant/parent within 15–30 working days from the date of official administrative approval.",
    ],
  },
  {
    id: 2,
    title: "2. Cancellation Policy",
    icon: X,
    bullets: [
      "Once an online fee transaction is successfully completed, the payment cannot be cancelled, reversed, or revoked by the user directly through the payment gateway.",
      "Any request for cancellation of admission, hostel seat allotment, or specific institutional services must be submitted in writing with supporting documents to the Principal / Accounts Office for formal administrative processing.",
    ],
  },
  {
    id: 3,
    title: "3. Failed or Duplicate Transactions",
    icon: AlertCircle,
    bullets: [
      "If a transaction fails or gets disconnected during the payment process, users are strongly requested to check their bank account statement before attempting a second payment.",
      "If the user's bank account is debited but the payment status shows 'Failed' or 'Pending' on the portal, the debited amount is normally reversed automatically by the respective payment gateway or bank within 3 to 7 working days.",
      "In case of multiple or duplicate debits for a single transaction fee, the excess debited amount will be refunded after verification upon receiving a formal written request along with bank transaction UTR references sent to the Accounts Office.",
    ],
  },
  {
    id: 4,
    title: "4. Limitation of Liability",
    icon: ShieldCheck,
    bullets: [
      "AL-Ameen Engineering College (Autonomous) shall not be held responsible for any failure, delay, interruption, or transaction error caused during the online payment process due to network failures, payment gateway server downtime, or incorrect details entered by the user.",
      "The institution does not store credit/debit card numbers, CVVs, net banking passwords, or UPI PINs. All financial transactions are processed securely through RBI-authorized payment gateways and banking partners.",
      "Users are solely responsible for ensuring that all payment details, student roll numbers, fee category selections, and payment amounts entered are accurate before confirming the transaction.",
    ],
  },
  {
    id: 5,
    title: "5. Payment Information",
    icon: CreditCard,
    bullets: [
      "Online fee payments may be made using BHIM UPI, Credit Cards, Debit Cards, Net Banking, or NEFT/RTGS through authorized banking channels.",
      "Any applicable payment gateway processing charges, bank service taxes, or transaction convenience fees (if charged by the payment gateway) shall be borne by the user unless explicitly waived by the institution.",
    ],
  },
  {
    id: 6,
    title: "6. Privacy of Personal Information",
    icon: Lock,
    bullets: [
      "Personal information submitted by students/parents during the online payment process (such as Name, Roll Number, Phone Number, Email, and Fee Category) is strictly used for institutional accounting, record verification, and official fee receipt generation.",
      "The institution strictly complies with data confidentiality principles and does not sell, trade, or share user personal information with unauthorized third-party entities.",
    ],
  },
  {
    id: 7,
    title: "7. Services with Indian Pricing",
    icon: Building2,
    content:
      "All fee structures, tuition charges, exam fees, hostel/mess charges, and administrative fees listed on the online portal are specified in Indian Rupees (INR - ₹) and are governed by the statutory fee regulations of the Government of Tamil Nadu and AL-Ameen Engineering College Management.",
  },
  {
    id: 8,
    title: "8. Payment Gateway Disclaimer",
    icon: ShieldCheck,
    content:
      "The payment facility is provided through third-party RBI-approved payment gateway vendors and banking partners. AL-Ameen Engineering College makes no warranties, express or implied, regarding the continuous availability or uninterrupted technical performance of third-party network services.",
  },
  {
    id: 9,
    title: "9. Governing Law",
    icon: Scale,
    content:
      "Any legal dispute, claim, or transaction controversy arising out of or relating to online fee payments made to AL-Ameen Engineering College (Autonomous) shall be subject to the exclusive jurisdiction of the Courts in Erode, Tamil Nadu, India.",
  },
  {
    id: 10,
    title: "10. Contact Information",
    icon: Phone,
    isContact: true,
  },
];

export default function OnlineFeePaymentPage() {
  const [activeModalCategory, setActiveModalCategory] = useState<FeeCategory | null>(null);
  const [copiedUpiId, setCopiedUpiId] = useState<string | null>(null);

  // Accordion state: Item 1 expanded by default
  const [expandedSections, setExpandedSections] = useState<number[]>([1]);

  const toggleSection = (id: number) => {
    setExpandedSections((prev) =>
      prev.includes(id) ? prev.filter((item) => item !== id) : [...prev, id]
    );
  };

  const handleCopyUpi = (upi: string) => {
    navigator.clipboard.writeText(upi);
    setCopiedUpiId(upi);
    setTimeout(() => setCopiedUpiId(null), 2200);
  };

  return (
    <SmoothScroll>
      <div className="min-h-screen bg-slate-50 text-slate-900 font-sans flex flex-col justify-between">
        <div>
          {/* Global Standard Header & Navbar */}
          <Navbar />

          {/* Page Hero Banner (Fixed Dark Navy Style) */}
          <section className="bg-slate-900 text-white border-b border-slate-800 py-10 md:py-14 relative overflow-hidden">
            {/* Background Grid Accent */}
            <div className="absolute inset-0 bg-[linear-gradient(to_right,#1e293b_1px,transparent_1px),linear-gradient(to_bottom,#1e293b_1px,transparent_1px)] bg-[size:4rem_4rem] [mask-image:radial-gradient(ellipse_60%_50%_at_50%_0%,#000_70%,transparent_100%)] opacity-40 pointer-events-none" />
            <div className="absolute -top-24 right-1/4 w-96 h-96 bg-sky-500/15 rounded-full blur-3xl pointer-events-none" />

            <div className="max-w-7xl mx-auto px-4 md:px-6 relative z-10">
              <div className="text-center max-w-3xl mx-auto">
                <div className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full bg-sky-950/80 border border-sky-800/60 text-sky-400 text-xs font-semibold uppercase tracking-wider mb-4 shadow-sm">
                  <QrCode className="w-4 h-4 text-sky-400" />
                  <span>Digital Campus Payment Portal</span>
                </div>

                <h1 className="font-heading font-extrabold text-2xl sm:text-3xl md:text-4xl lg:text-5xl text-white tracking-tight uppercase leading-tight">
                  ONLINE <span className="text-sky-400">FEE PAYMENT</span>
                </h1>

                <p className="text-sm md:text-base text-slate-300 mt-4 leading-relaxed font-light">
                  Scan the official QR code for the relevant fee category to make a secure online payment using BHIM UPI, GPay, PhonePe, Paytm, or Net Banking.
                </p>

                {/* Quick Badges */}
                <div className="flex flex-wrap items-center justify-center gap-4 mt-6 text-xs text-slate-300 font-medium">
                  <span className="flex items-center gap-1.5 bg-slate-800/80 px-3 py-1.5 rounded-lg border border-slate-700/60">
                    <ShieldCheck className="w-4 h-4 text-emerald-400" /> Instant Bank Verification
                  </span>
                  <span className="flex items-center gap-1.5 bg-slate-800/80 px-3 py-1.5 rounded-lg border border-slate-700/60">
                    <CheckCircle2 className="w-4 h-4 text-sky-400" /> Zero Convenience Fee
                  </span>
                </div>
              </div>
            </div>
          </section>

          {/* Main Fee Cards Section */}
          <section className="py-12 md:py-16 max-w-7xl mx-auto px-4 md:px-6">
            <div className="text-center mb-10">
              <h2 className="font-heading font-extrabold text-xl md:text-2xl text-slate-900 uppercase tracking-tight">
                Official Payment Categories
              </h2>
              <p className="text-xs md:text-sm text-slate-500 mt-1">
                Choose your fee category below and scan the official QR code with any UPI app
              </p>
            </div>

            {/* TOP ROW: 3 CARDS (College Fees, Alumni & Association Fees, Mess Fees) */}
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6 lg:gap-8 mb-6 lg:mb-8">
              {FEE_CATEGORIES.slice(0, 3).map((cat) => {
                const IconComponent = cat.icon;
                const isCopied = copiedUpiId === cat.upiId;

                return (
                  <motion.div
                    key={cat.id}
                    whileHover={{ y: -4 }}
                    transition={{ duration: 0.2 }}
                    className="bg-white rounded-2xl border border-slate-200/90 shadow-md hover:shadow-xl hover:border-sky-300 p-6 flex flex-col items-center justify-between text-center group transition-all duration-300 relative overflow-hidden"
                  >
                    {/* Category Header */}
                    <div className="w-full mb-3 flex flex-col items-center">
                      <div className={`w-12 h-12 rounded-2xl ${cat.accentBg} flex items-center justify-center mb-3 shadow-2xs`}>
                        <IconComponent className={`w-6 h-6 ${cat.accentText}`} />
                      </div>
                      <h3 className="font-heading font-extrabold text-lg text-slate-900 uppercase tracking-tight group-hover:text-sky-600 transition-colors">
                        {cat.title}
                      </h3>
                      {cat.subtitle && (
                        <p className="text-xs text-slate-500 font-medium mt-1 max-w-xs leading-snug">
                          {cat.subtitle}
                        </p>
                      )}
                    </div>

                    {/* QR Code Image Container */}
                    <div
                      className="my-3 flex flex-col items-center cursor-pointer group/qr"
                      onClick={() => setActiveModalCategory(cat)}
                      title="Click to view full size QR"
                    >
                      <div className="p-2 bg-white rounded-xl border border-slate-200/90 shadow-sm group-hover/qr:border-sky-400 group-hover/qr:shadow-md transition-all relative">
                        <img
                          src={cat.qrImagePath}
                          alt={`${cat.title} Payment QR Code`}
                          className="w-48 h-48 sm:w-52 sm:h-52 object-contain rounded-md"
                        />
                        <div className="absolute inset-0 bg-slate-900/0 group-hover/qr:bg-slate-900/10 rounded-xl transition-all flex items-center justify-center">
                          <span className="opacity-0 group-hover/qr:opacity-100 bg-slate-900/90 text-white text-[11px] font-semibold px-2.5 py-1 rounded-lg shadow-md transition-opacity flex items-center gap-1.5">
                            <Maximize2 className="w-3 h-3 text-sky-400" /> Enlarge
                          </span>
                        </div>
                      </div>
                      <span className="text-[11px] text-slate-400 font-medium mt-2 flex items-center gap-1">
                        <Smartphone className="w-3.5 h-3.5 text-sky-600" /> Scan with any UPI app to pay
                      </span>
                    </div>

                    {/* Details Block */}
                    <div className="w-full bg-slate-50/90 rounded-xl p-3.5 border border-slate-200/90 text-center space-y-2 mt-2">
                      <div className="flex items-center justify-between gap-2 px-1">
                        <div className="text-left overflow-hidden">
                          <span className="text-xs font-bold text-slate-700 block">UPI ID:</span>
                          <span className="font-mono font-bold text-xs sm:text-sm text-slate-900 block truncate">
                            {cat.upiId}
                          </span>
                        </div>

                        <button
                          onClick={() => handleCopyUpi(cat.upiId)}
                          className="bg-slate-900 hover:bg-slate-800 text-white text-[11px] font-semibold px-2.5 py-1.5 rounded-lg flex items-center gap-1 shrink-0 transition-colors cursor-pointer shadow-2xs"
                          title="Copy UPI ID to clipboard"
                        >
                          {isCopied ? (
                            <>
                              <Check className="w-3 h-3 text-emerald-400" />
                              <span>Copied</span>
                            </>
                          ) : (
                            <>
                              <Copy className="w-3 h-3 text-sky-400" />
                              <span>Copy</span>
                            </>
                          )}
                        </button>
                      </div>

                      <div className="pt-1.5 border-t border-slate-200/80 text-left px-1 flex items-center justify-between text-xs">
                        <span className="font-semibold text-slate-700">Bank:</span>
                        <span className="font-semibold text-sky-700 font-heading">{cat.bankName}</span>
                      </div>
                    </div>

                    {/* Enlarge CTA */}
                    <button
                      onClick={() => setActiveModalCategory(cat)}
                      className="w-full mt-4 btn-shimmer bg-sky-600 hover:bg-sky-500 text-white font-semibold text-xs py-2.5 px-4 rounded-xl flex items-center justify-center gap-2 shadow-md shadow-sky-600/20 hover:shadow-sky-500/30 active:scale-[0.99] transition-all cursor-pointer"
                    >
                      <Maximize2 className="w-3.5 h-3.5" />
                      <span>Enlarge QR Code &amp; Details</span>
                    </button>
                  </motion.div>
                );
              })}
            </div>

            {/* SECOND ROW: 2 CARDS CENTERED (Examination Fees, Other Fees) */}
            <div className="grid grid-cols-1 md:grid-cols-2 max-w-4xl mx-auto gap-6 lg:gap-8">
              {FEE_CATEGORIES.slice(3, 5).map((cat) => {
                const IconComponent = cat.icon;
                const isCopied = copiedUpiId === cat.upiId;

                return (
                  <motion.div
                    key={cat.id}
                    whileHover={{ y: -4 }}
                    transition={{ duration: 0.2 }}
                    className="bg-white rounded-2xl border border-slate-200/90 shadow-md hover:shadow-xl hover:border-sky-300 p-6 flex flex-col items-center justify-between text-center group transition-all duration-300 relative overflow-hidden"
                  >
                    {/* Category Header */}
                    <div className="w-full mb-3 flex flex-col items-center">
                      <div className={`w-12 h-12 rounded-2xl ${cat.accentBg} flex items-center justify-center mb-3 shadow-2xs`}>
                        <IconComponent className={`w-6 h-6 ${cat.accentText}`} />
                      </div>
                      <h3 className="font-heading font-extrabold text-lg text-slate-900 uppercase tracking-tight group-hover:text-sky-600 transition-colors">
                        {cat.title}
                      </h3>
                      {cat.subtitle && (
                        <p className="text-xs text-slate-500 font-medium mt-1 max-w-xs leading-snug">
                          {cat.subtitle}
                        </p>
                      )}
                    </div>

                    {/* QR Code Image Container */}
                    <div
                      className="my-3 flex flex-col items-center cursor-pointer group/qr"
                      onClick={() => setActiveModalCategory(cat)}
                      title="Click to view full size QR"
                    >
                      <div className="p-2 bg-white rounded-xl border border-slate-200/90 shadow-sm group-hover/qr:border-sky-400 group-hover/qr:shadow-md transition-all relative">
                        <img
                          src={cat.qrImagePath}
                          alt={`${cat.title} Payment QR Code`}
                          className="w-48 h-48 sm:w-52 sm:h-52 object-contain rounded-md"
                        />
                        <div className="absolute inset-0 bg-slate-900/0 group-hover/qr:bg-slate-900/10 rounded-xl transition-all flex items-center justify-center">
                          <span className="opacity-0 group-hover/qr:opacity-100 bg-slate-900/90 text-white text-[11px] font-semibold px-2.5 py-1 rounded-lg shadow-md transition-opacity flex items-center gap-1.5">
                            <Maximize2 className="w-3 h-3 text-sky-400" /> Enlarge
                          </span>
                        </div>
                      </div>
                      <span className="text-[11px] text-slate-400 font-medium mt-2 flex items-center gap-1">
                        <Smartphone className="w-3.5 h-3.5 text-sky-600" /> Scan with any UPI app to pay
                      </span>
                    </div>

                    {/* Details Block */}
                    <div className="w-full bg-slate-50/90 rounded-xl p-3.5 border border-slate-200/90 text-center space-y-2 mt-2">
                      <div className="flex items-center justify-between gap-2 px-1">
                        <div className="text-left overflow-hidden">
                          <span className="text-xs font-bold text-slate-700 block">UPI ID:</span>
                          <span className="font-mono font-bold text-xs sm:text-sm text-slate-900 block truncate">
                            {cat.upiId}
                          </span>
                        </div>

                        <button
                          onClick={() => handleCopyUpi(cat.upiId)}
                          className="bg-slate-900 hover:bg-slate-800 text-white text-[11px] font-semibold px-2.5 py-1.5 rounded-lg flex items-center gap-1 shrink-0 transition-colors cursor-pointer shadow-2xs"
                          title="Copy UPI ID to clipboard"
                        >
                          {isCopied ? (
                            <>
                              <Check className="w-3 h-3 text-emerald-400" />
                              <span>Copied</span>
                            </>
                          ) : (
                            <>
                              <Copy className="w-3 h-3 text-sky-400" />
                              <span>Copy</span>
                            </>
                          )}
                        </button>
                      </div>

                      <div className="pt-1.5 border-t border-slate-200/80 text-left px-1 flex items-center justify-between text-xs">
                        <span className="font-semibold text-slate-700">Bank:</span>
                        <span className="font-semibold text-sky-700 font-heading">{cat.bankName}</span>
                      </div>
                    </div>

                    {/* Enlarge CTA */}
                    <button
                      onClick={() => setActiveModalCategory(cat)}
                      className="w-full mt-4 btn-shimmer bg-sky-600 hover:bg-sky-500 text-white font-semibold text-xs py-2.5 px-4 rounded-xl flex items-center justify-center gap-2 shadow-md shadow-sky-600/20 hover:shadow-sky-500/30 active:scale-[0.99] transition-all cursor-pointer"
                    >
                      <Maximize2 className="w-3.5 h-3.5" />
                      <span>Enlarge QR Code &amp; Details</span>
                    </button>
                  </motion.div>
                );
              })}
            </div>

            {/* DISCLAIMER / CONTACT BOX */}
            <div className="mt-12 md:mt-16 bg-white rounded-2xl border border-slate-200/90 p-6 md:p-8 shadow-sm flex flex-col md:flex-row items-start md:items-center justify-between gap-6">
              <div className="flex items-start gap-4">
                <div className="p-3 bg-amber-100 text-amber-800 rounded-xl shrink-0 mt-0.5">
                  <HelpCircle className="w-6 h-6" />
                </div>
                <div>
                  <h4 className="font-heading font-extrabold text-base text-slate-900">
                    Payment Help &amp; Query Assistance
                  </h4>
                  <p className="text-xs sm:text-sm text-slate-600 font-light mt-1 leading-relaxed">
                    For payment-related queries or receipt generation assistance, please contact the Accounts Office at{" "}
                    <strong className="font-semibold text-slate-900">{COLLEGE_INFO.phone}</strong> or email{" "}
                    <strong className="font-semibold text-slate-900">{COLLEGE_INFO.email}</strong>.
                  </p>
                </div>
              </div>

              <div className="flex flex-wrap items-center gap-3 shrink-0 w-full md:w-auto">
                <a
                  href={`tel:${COLLEGE_INFO.phone}`}
                  className="flex-1 md:flex-initial inline-flex items-center justify-center gap-2 bg-slate-900 hover:bg-slate-800 text-white font-semibold text-xs px-4 py-2.5 rounded-xl transition-colors"
                >
                  <Phone className="w-3.5 h-3.5 text-sky-400" />
                  <span>Call Accounts Office</span>
                </a>
                <a
                  href={`mailto:${COLLEGE_INFO.email}`}
                  className="flex-1 md:flex-initial inline-flex items-center justify-center gap-2 bg-slate-100 hover:bg-slate-200 text-slate-800 font-semibold text-xs px-4 py-2.5 rounded-xl border border-slate-200 transition-colors"
                >
                  <Mail className="w-3.5 h-3.5 text-slate-600" />
                  <span>Email Support</span>
                </a>
              </div>
            </div>

            {/* 4-Step Payment Instructions */}
            <div className="mt-12 bg-slate-900 text-white rounded-2xl p-6 md:p-8 border border-slate-800 shadow-xl">
              <h3 className="font-heading font-extrabold text-base md:text-lg uppercase text-sky-400 mb-6 flex items-center gap-2">
                <ShieldCheck className="w-5 h-5 text-sky-400" /> How to Complete Payment via UPI / Bank Transfer
              </h3>

              <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6 text-xs">
                <div className="p-4 bg-slate-800/60 rounded-xl border border-slate-700/60">
                  <div className="w-7 h-7 rounded-full bg-sky-600 text-white font-extrabold flex items-center justify-center mb-3">1</div>
                  <h4 className="font-bold text-white text-sm mb-1">Choose Fee Category</h4>
                  <p className="text-slate-300 font-light leading-relaxed">
                    Select the correct category (College, Alumni, Mess, Exam, or Other Fees).
                  </p>
                </div>

                <div className="p-4 bg-slate-800/60 rounded-xl border border-slate-700/60">
                  <div className="w-7 h-7 rounded-full bg-sky-600 text-white font-extrabold flex items-center justify-center mb-3">2</div>
                  <h4 className="font-bold text-white text-sm mb-1">Scan QR or Copy UPI ID</h4>
                  <p className="text-slate-300 font-light leading-relaxed">
                    Open BHIM UPI, Google Pay, PhonePe, or Paytm and scan the category QR code.
                  </p>
                </div>

                <div className="p-4 bg-slate-800/60 rounded-xl border border-slate-700/60">
                  <div className="w-7 h-7 rounded-full bg-sky-600 text-white font-extrabold flex items-center justify-center mb-3">3</div>
                  <h4 className="font-bold text-white text-sm mb-1">Enter Student Details</h4>
                  <p className="text-slate-300 font-light leading-relaxed">
                    In the UPI payment remark / note field, type your Student Roll No. and Full Name.
                  </p>
                </div>

                <div className="p-4 bg-slate-800/60 rounded-xl border border-slate-700/60">
                  <div className="w-7 h-7 rounded-full bg-sky-600 text-white font-extrabold flex items-center justify-center mb-3">4</div>
                  <h4 className="font-bold text-white text-sm mb-1">Save Receipt / UTR</h4>
                  <p className="text-slate-300 font-light leading-relaxed">
                    Keep the payment reference / UTR number for official receipt verification at the Accounts Office.
                  </p>
                </div>
              </div>
            </div>

            {/* REFUND & CANCELLATION POLICY SECTION (ACCORDION) */}
            <section className="mt-16 pt-12 border-t border-slate-200/90">
              <div className="mb-8 text-center max-w-3xl mx-auto">
                <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-sky-100 text-sky-800 text-xs font-bold font-mono uppercase tracking-wider mb-3">
                  <FileText className="w-3.5 h-3.5 text-sky-600" /> Statutory Terms &amp; Conditions
                </div>
                <h2 className="font-heading font-extrabold text-2xl md:text-3xl text-slate-900 uppercase tracking-tight">
                  Refund &amp; Cancellation Policy
                </h2>
                <p className="text-xs sm:text-sm text-slate-600 font-normal leading-relaxed mt-3">
                  AL-Ameen Engineering College (Autonomous), Erode provides an online payment facility for the convenience of students, parents, and applicants. By using this facility, the user agrees to the terms and conditions stated below.
                </p>
              </div>

              {/* 10 Collapsible Accordion Items */}
              <div className="max-w-4xl mx-auto space-y-3">
                {POLICY_SECTIONS.map((sec) => {
                  const isOpen = expandedSections.includes(sec.id);
                  const IconComp = sec.icon;

                  return (
                    <div
                      key={sec.id}
                      className="bg-white rounded-xl border border-slate-200/90 shadow-2xs overflow-hidden transition-all duration-200"
                    >
                      {/* Accordion Header Button */}
                      <button
                        onClick={() => toggleSection(sec.id)}
                        className="w-full flex items-center justify-between p-4 md:p-5 text-left bg-white hover:bg-slate-50 transition-colors focus:outline-none cursor-pointer"
                      >
                        <div className="flex items-center gap-3.5 pr-4">
                          <div className="w-8 h-8 rounded-lg bg-slate-100 text-slate-700 flex items-center justify-center shrink-0">
                            <IconComp className="w-4 h-4 text-sky-700" />
                          </div>
                          <span className="font-heading font-extrabold text-sm md:text-base text-slate-900">
                            {sec.title}
                          </span>
                        </div>

                        <ChevronDown
                          className={`w-4 h-4 text-slate-500 shrink-0 transition-transform duration-200 ${
                            isOpen ? "rotate-180 text-sky-600" : ""
                          }`}
                        />
                      </button>

                      {/* Accordion Body Content */}
                      <AnimatePresence initial={false}>
                        {isOpen && (
                          <motion.div
                            initial={{ opacity: 0, height: 0 }}
                            animate={{ opacity: 1, height: "auto" }}
                            exit={{ opacity: 0, height: 0 }}
                            transition={{ duration: 0.22, ease: "easeOut" }}
                            className="overflow-hidden border-t border-slate-100 bg-slate-50/50"
                          >
                            <div className="p-4 sm:p-5 md:p-6 text-sm text-slate-700 leading-relaxed font-normal">
                              {/* Bullet points format */}
                              {sec.bullets && (
                                <ul className="list-disc pl-5 space-y-2.5 text-slate-700">
                                  {sec.bullets.map((b, idx) => (
                                    <li key={idx} className="pl-1">
                                      {b}
                                    </li>
                                  ))}
                                </ul>
                              )}

                              {/* Paragraph content format */}
                              {sec.content && <p>{sec.content}</p>}

                              {/* Item 10: Special Contact Info Block */}
                              {sec.isContact && (
                                <div className="bg-sky-50/90 border border-sky-200/90 rounded-xl p-5 text-slate-800 space-y-3 shadow-2xs">
                                  <div>
                                    <h4 className="font-heading font-extrabold text-base text-slate-900">
                                      Accounts Office
                                    </h4>
                                    <p className="font-semibold text-sky-900 text-xs sm:text-sm mt-0.5">
                                      AL-Ameen Engineering College (Autonomous)
                                    </p>
                                  </div>

                                  <div className="flex items-start gap-2 text-xs text-slate-700">
                                    <MapPin className="w-4 h-4 text-sky-600 shrink-0 mt-0.5" />
                                    <span>
                                      Karundevanpalayam, Nanjai Uthukkuli Post, Erode – 638104, Tamil Nadu, India
                                    </span>
                                  </div>

                                  <div className="grid grid-cols-1 sm:grid-cols-3 gap-3 pt-2 border-t border-sky-200/70 text-xs">
                                    <a
                                      href="mailto:principal@alameen.ac.in"
                                      className="flex items-center gap-1.5 text-sky-700 hover:text-sky-900 font-medium transition-colors"
                                    >
                                      <Mail className="w-3.5 h-3.5 text-sky-600 shrink-0" />
                                      <span className="underline truncate">principal@alameen.ac.in</span>
                                    </a>

                                    <a
                                      href="https://alameen.ac.in"
                                      target="_blank"
                                      rel="noopener noreferrer"
                                      className="flex items-center gap-1.5 text-sky-700 hover:text-sky-900 font-medium transition-colors"
                                    >
                                      <Globe className="w-3.5 h-3.5 text-sky-600 shrink-0" />
                                      <span className="underline">https://alameen.ac.in</span>
                                    </a>

                                    <a
                                      href="tel:+919677761786"
                                      className="flex items-center gap-1.5 text-sky-700 hover:text-sky-900 font-medium transition-colors"
                                    >
                                      <Phone className="w-3.5 h-3.5 text-sky-600 shrink-0" />
                                      <span>0424–2500354 / +91 96777 61786</span>
                                    </a>
                                  </div>
                                </div>
                              )}
                            </div>
                          </motion.div>
                        )}
                      </AnimatePresence>
                    </div>
                  );
                })}
              </div>
            </section>
          </section>
        </div>

        {/* Global Standard Footer */}
        <Footer />
      </div>

      {/* ENLARGE QR CODE LIGHTBOX MODAL */}
      <AnimatePresence>
        {activeModalCategory && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            onClick={() => setActiveModalCategory(null)}
            className="fixed inset-0 z-50 bg-slate-950/80 backdrop-blur-md flex items-center justify-center p-4"
          >
            <motion.div
              initial={{ scale: 0.95, y: 16 }}
              animate={{ scale: 1, y: 0 }}
              exit={{ scale: 0.95, y: 16 }}
              transition={{ duration: 0.2, ease: "easeOut" }}
              onClick={(e) => e.stopPropagation()}
              className="bg-white rounded-3xl shadow-2xl border border-slate-200/90 w-full max-w-md overflow-hidden flex flex-col"
            >
              {/* Modal Header */}
              <div className="bg-slate-900 text-white p-5 flex items-center justify-between border-b border-slate-800">
                <div className="flex items-center gap-3">
                  <div className={`p-2 rounded-xl ${activeModalCategory.accentBg}`}>
                    <activeModalCategory.icon className={`w-5 h-5 ${activeModalCategory.accentText}`} />
                  </div>
                  <div>
                    <h3 className="font-heading font-extrabold text-base text-white uppercase">
                      {activeModalCategory.title}
                    </h3>
                    <p className="text-[11px] text-slate-400 font-light">
                      Official Payment QR Code
                    </p>
                  </div>
                </div>

                <button
                  onClick={() => setActiveModalCategory(null)}
                  className="p-1.5 text-slate-400 hover:text-white hover:bg-slate-800 rounded-xl transition-colors cursor-pointer"
                >
                  <X className="w-5 h-5" />
                </button>
              </div>

              {/* Modal Body */}
              <div className="p-6 flex flex-col items-center text-center space-y-5">
                {/* Large QR Display */}
                <div className="p-3 bg-white rounded-2xl border border-slate-200 shadow-md">
                  <img
                    src={activeModalCategory.qrImagePath}
                    alt={`${activeModalCategory.title} High Res QR`}
                    className="w-64 h-64 object-contain rounded-xl"
                  />
                </div>

                {/* Copy UPI Section */}
                <div className="w-full bg-slate-100 p-3.5 rounded-xl border border-slate-200 flex items-center justify-between">
                  <div className="text-left overflow-hidden mr-2">
                    <span className="text-[10px] text-slate-500 font-bold uppercase tracking-wider block">
                      UPI ID
                    </span>
                    <span className="font-mono text-xs font-bold text-slate-900 truncate block select-all">
                      {activeModalCategory.upiId}
                    </span>
                  </div>

                  <button
                    onClick={() => handleCopyUpi(activeModalCategory.upiId)}
                    className="bg-slate-900 hover:bg-slate-800 text-white text-xs font-semibold px-3 py-1.5 rounded-lg flex items-center gap-1.5 shrink-0 transition-colors cursor-pointer shadow-2xs"
                  >
                    {copiedUpiId === activeModalCategory.upiId ? (
                      <>
                        <Check className="w-3.5 h-3.5 text-emerald-400" />
                        <span>Copied!</span>
                      </>
                    ) : (
                      <>
                        <Copy className="w-3.5 h-3.5 text-sky-400" />
                        <span>Copy UPI</span>
                      </>
                    )}
                  </button>
                </div>

                {/* Bank Info */}
                <div className="w-full bg-slate-50 p-3.5 rounded-xl border border-slate-200/80 text-left text-xs space-y-1">
                  <div className="flex items-center justify-between">
                    <span className="font-semibold text-slate-700 flex items-center gap-1.5">
                      <Building2 className="w-3.5 h-3.5 text-sky-600" /> Bank Name:
                    </span>
                    <span className="font-bold text-sky-700 font-heading text-sm">{activeModalCategory.bankName}</span>
                  </div>
                </div>

                <p className="text-[11px] text-slate-500 font-light">
                  Scan with GPay, PhonePe, Paytm, BHIM, or any UPI banking app to complete payment instantly.
                </p>
              </div>

              {/* Modal Footer */}
              <div className="p-4 bg-slate-50 border-t border-slate-100 flex items-center justify-between">
                <span className="text-[11px] text-slate-500">Al-Ameen Engineering College Accounts</span>
                <button
                  onClick={() => setActiveModalCategory(null)}
                  className="bg-slate-900 hover:bg-slate-800 text-white text-xs font-semibold px-4 py-2 rounded-xl transition-colors cursor-pointer"
                >
                  Done
                </button>
              </div>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    </SmoothScroll>
  );
}
