"use client";

import { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { Bot, Send, X, Sparkles, User, GraduationCap, ArrowRight, HelpCircle } from "lucide-react";
import { DEPARTMENTS, PLACEMENT_STATS, COLLEGE_INFO } from "@/data/collegeData";

interface Message {
  id: string;
  sender: "bot" | "user";
  text: string;
  options?: string[];
}

export default function AiAdmissionAssistant() {
  const [isOpen, setIsOpen] = useState(false);
  const [input, setInput] = useState("");
  const [messages, setMessages] = useState<Message[]>([
    {
      id: "1",
      sender: "bot",
      text: `Welcome to ${COLLEGE_INFO.name}! I am your AI Admission Assistant. How can I help you today?`,
      options: [
        "What courses are offered?",
        "How to apply for admission?",
        "What are the placement packages?",
        "Tell me about Autonomous status",
      ],
    },
  ]);

  const handleSend = (textToSend?: string) => {
    const query = (textToSend || input).trim();
    if (!query) return;

    const userMsg: Message = {
      id: Date.now().toString(),
      sender: "user",
      text: query,
    };

    setMessages((prev) => [...prev, userMsg]);
    if (!textToSend) setInput("");

    // Simulate AI Intelligence processing
    setTimeout(() => {
      let botResponse = "";
      const lower = query.toLowerCase();

      if (lower.includes("course") || lower.includes("department") || lower.includes("program")) {
        const list = DEPARTMENTS.map((d) => `• ${d.name} (${d.code}) - Intake: ${d.intake}`).join("\n");
        botResponse = `Al-Ameen Engineering College offers B.E./B.Tech, M.E., and MBA programs:\n\n${list}\n\nCounseling Code: ${COLLEGE_INFO.counselingCode}`;
      } else if (lower.includes("apply") || lower.includes("admission") || lower.includes("form") || lower.includes("fee")) {
        botResponse = `Admissions at Al-Ameen are available via Tamil Nadu Engineering Admissions (TNEA Counseling Code: ${COLLEGE_INFO.counselingCode}) and Direct Management Quota.\n\nYou can fill the online application form on our portal or call our counseling desk at ${COLLEGE_INFO.phone}.`;
      } else if (lower.includes("placement") || lower.includes("package") || lower.includes("salary") || lower.includes("wipro")) {
        const latest = PLACEMENT_STATS[0];
        botResponse = `Our recent placement statistics (${latest.year}):\n• Total Placements: ${latest.placedCount}+\n• Highest Package: ${latest.highestPackage}\n• Average Package: ${latest.avgPackage}\n• Recruiters: ${latest.companiesCount}+ top MNCs including Wipro, Capgemini, TCS, Infosys, and Bosch!`;
      } else if (lower.includes("autonomous") || lower.includes("anna university") || lower.includes("naac")) {
        botResponse = `${COLLEGE_INFO.name} is an Autonomous Institution approved by AICTE, New Delhi and affiliated to Anna University, Chennai. NAAC Accredited with state-of-the-art syllabus updated continuously for industry demands.`;
      } else {
        botResponse = `Thank you for asking! For direct inquiries regarding "${query}", feel free to reach out to our admission cell at ${COLLEGE_INFO.phone} or email us at ${COLLEGE_INFO.email}.`;
      }

      setMessages((prev) => [
        ...prev,
        {
          id: (Date.now() + 1).toString(),
          sender: "bot",
          text: botResponse,
          options: ["What courses are offered?", "How to apply for admission?", "What are the placement packages?"],
        },
      ]);
    }, 600);
  };

  return (
    <>
      {/* Floating Toggle Button */}
      <motion.button
        whileHover={{ scale: 1.05 }}
        whileTap={{ scale: 0.95 }}
        onClick={() => setIsOpen(true)}
        className="fixed bottom-6 right-6 z-40 flex items-center gap-3 bg-gradient-to-r from-sky-600 to-blue-700 text-white px-5 py-3.5 rounded-full shadow-2xl shadow-sky-600/40 border border-sky-400/30 group"
      >
        <div className="relative">
          <Bot className="w-6 h-6 text-sky-200 group-hover:rotate-12 transition-transform" />
          <span className="absolute -top-1 -right-1 w-2.5 h-2.5 bg-emerald-400 rounded-full animate-ping" />
        </div>
        <span className="font-semibold text-sm tracking-wide hidden sm:inline">AI Help Desk</span>
      </motion.button>

      {/* Modal Dialog */}
      <AnimatePresence>
        {isOpen && (
          <motion.div
            initial={{ opacity: 0, y: 20, scale: 0.95 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            exit={{ opacity: 0, y: 20, scale: 0.95 }}
            className="fixed bottom-6 right-6 z-50 w-[92vw] sm:w-[420px] h-[580px] glass-panel bg-slate-900/95 rounded-2xl shadow-2xl border border-sky-500/20 flex flex-col overflow-hidden"
          >
            {/* Header */}
            <div className="p-4 bg-gradient-to-r from-slate-900 via-slate-800 to-sky-950 border-b border-slate-800 flex items-center justify-between">
              <div className="flex items-center gap-3">
                <div className="w-10 h-10 rounded-xl bg-sky-500/20 border border-sky-400/30 flex items-center justify-center">
                  <Bot className="w-6 h-6 text-sky-400" />
                </div>
                <div>
                  <h3 className="font-bold text-sm text-white flex items-center gap-1.5 font-heading">
                    AI Admission Assistant <Sparkles className="w-3.5 h-3.5 text-amber-400" />
                  </h3>
                  <p className="text-[11px] text-emerald-400 flex items-center gap-1">
                    <span className="w-1.5 h-1.5 rounded-full bg-emerald-400" /> Online • Institutional Assistant
                  </p>
                </div>
              </div>
              <button
                onClick={() => setIsOpen(false)}
                className="p-1.5 text-slate-400 hover:text-white rounded-lg hover:bg-slate-800"
              >
                <X className="w-5 h-5" />
              </button>
            </div>

            {/* Chat Body */}
            <div className="flex-1 p-4 overflow-y-auto space-y-4 text-xs font-sans">
              {messages.map((m) => (
                <div
                  key={m.id}
                  className={`flex flex-col ${m.sender === "user" ? "items-end" : "items-start"}`}
                >
                  <div
                    className={`max-w-[85%] p-3.5 rounded-2xl ${
                      m.sender === "user"
                        ? "bg-sky-600 text-white rounded-tr-none"
                        : "bg-slate-800/90 text-slate-200 border border-slate-700/60 rounded-tl-none whitespace-pre-line"
                    }`}
                  >
                    {m.text}
                  </div>

                  {/* Preset Options */}
                  {m.options && (
                    <div className="flex flex-wrap gap-1.5 mt-2.5">
                      {m.options.map((opt, idx) => (
                        <button
                          key={idx}
                          onClick={() => handleSend(opt)}
                          className="text-[11px] bg-slate-800 hover:bg-sky-900/60 text-sky-300 hover:text-sky-100 border border-sky-800/50 px-2.5 py-1 rounded-full transition-all flex items-center gap-1"
                        >
                          {opt} <ArrowRight className="w-2.5 h-2.5" />
                        </button>
                      ))}
                    </div>
                  )}
                </div>
              ))}
            </div>

            {/* Input Bar */}
            <div className="p-3 bg-slate-950 border-t border-slate-800 flex items-center gap-2">
              <input
                type="text"
                placeholder="Ask about cutoff, courses, hostel, fees..."
                value={input}
                onChange={(e) => setInput(e.target.value)}
                onKeyDown={(e) => e.key === "Enter" && handleSend()}
                className="flex-1 bg-slate-900 border border-slate-800 rounded-xl px-3.5 py-2.5 text-xs text-white placeholder-slate-500 focus:outline-none focus:border-sky-500"
              />
              <button
                onClick={() => handleSend()}
                className="p-2.5 bg-sky-600 hover:bg-sky-500 text-white rounded-xl transition-all shadow-md shadow-sky-600/30"
              >
                <Send className="w-4 h-4" />
              </button>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </>
  );
}
