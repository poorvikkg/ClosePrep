"use client";

import { useState } from "react";
import { Check, CheckCircle2, Send, Mail } from "lucide-react";
import { BRAND_CONFIG } from "@/lib/brand";
import { INDIAN_ENGINEERING_COLLEGES } from "@/lib/colleges";
import { CornerCrosshairs } from "@/components/ui/corner-crosshairs";

const MODULE_OPTIONS = [
  { id: "dsa", label: "Data Structures & Algorithms" },
  { id: "software-dev", label: "Software Development & Web Systems" },
  { id: "ai-ml", label: "Applied AI & Machine Learning" },
  { id: "sql-dbms", label: "DBMS & Complex SQL" },
  { id: "system-design", label: "System Design (LLD & HLD)" },
  { id: "aptitude", label: "Placement Aptitude & Speed Math" },
];

export function CollegeInquiryForm({ initialProgram }: { initialProgram?: string }) {
  const [submitted, setSubmitted] = useState(false);
  const [collegeName, setCollegeName] = useState("");
  const [coordinatorName, setCoordinatorName] = useState("");
  const [designation, setDesignation] = useState("TPO / Placement Officer");
  const [email, setEmail] = useState("");
  const [phone, setPhone] = useState("");
  const [city, setCity] = useState("");
  const [state, setState] = useState("");
  const [studentCount, setStudentCount] = useState("100-250 students");
  const [trainingFormat, setTrainingFormat] = useState("on-campus");
  const [selectedModules, setSelectedModules] = useState<string[]>(
    initialProgram ? [initialProgram] : ["dsa"]
  );
  const [notes, setNotes] = useState("");

  const toggleModule = (id: string) => {
    setSelectedModules((prev) =>
      prev.includes(id) ? prev.filter((m) => m !== id) : [...prev, id]
    );
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    setSubmitted(true);
  };

  const mailtoBody = encodeURIComponent(
    `College: ${collegeName} (${city}, ${state})\n` +
      `Coordinator: ${coordinatorName} (${designation})\n` +
      `Email: ${email} | Phone: ${phone}\n` +
      `Student Batch Size: ${studentCount}\n` +
      `Training Format: ${trainingFormat}\n` +
      `Modules Selected: ${selectedModules.join(", ")}\n` +
      `Additional Notes: ${notes}`
  );

  return (
    <div className="relative bg-white border border-black/[0.08] rounded-2xl sm:rounded-3xl p-5 sm:p-8 lg:p-12 shadow-xs">
      <CornerCrosshairs size="md" />

      {submitted ? (
        <div className="py-16 text-center space-y-6">
          <div className="w-14 h-14 rounded-full bg-[#FAFAF9] text-black flex items-center justify-center mx-auto border border-black/[0.1]">
            <CheckCircle2 className="w-7 h-7 stroke-[1.5]" />
          </div>
          <h3 className="text-3xl font-normal text-black tracking-tight">
            Pilot Request Logged
          </h3>
          <p className="text-sm sm:text-base text-neutral-600 max-w-md mx-auto leading-relaxed font-sans font-normal">
            Thank you, {coordinatorName || "Professor"}. We have received your request for{" "}
            <strong>{collegeName || "your college"}</strong>. Our technical director will review your schedule and respond within 24 hours.
          </p>
          <div className="pt-6 flex flex-col sm:flex-row items-center justify-center gap-4 font-mono text-xs">
            <a
              href={`mailto:${BRAND_CONFIG.contact.email}?subject=ClosePrep Free Pilot Inquiry - ${encodeURIComponent(
                collegeName || "Engineering College"
              )}&body=${mailtoBody}`}
              className="bg-[#04432e] hover:bg-[#033423] text-white font-medium uppercase tracking-[0.14em] px-8 py-3.5 rounded-full transition-colors inline-flex items-center gap-2"
            >
              <Mail className="w-3.5 h-3.5" />
              <span>Send Direct Email Copy</span>
            </a>
            <button
              type="button"
              onClick={() => setSubmitted(false)}
              className="text-neutral-500 hover:text-black px-6 py-3 cursor-pointer uppercase tracking-wider text-[11px]"
            >
              Submit Another Request
            </button>
          </div>
        </div>
      ) : (
        <form onSubmit={handleSubmit} className="space-y-8">
          <div className="space-y-2 border-b border-black/[0.06] pb-6">
            <span className="text-[11px] font-mono font-semibold uppercase tracking-[0.18em] text-neutral-400">
              Institutional Dispatch Form
            </span>
            <h3 className="text-2xl sm:text-3xl font-normal text-[#04432e] tracking-tight">
              Schedule Your Free Introductory Pilot
            </h3>
            <p className="text-sm text-neutral-600 font-sans font-normal">
              Zero budget required. Pick any single curriculum domain for your engineering cohort.
            </p>
          </div>

          {/* Form Inputs Grid with Generous Spacing */}
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-6">
            <div className="space-y-2 sm:col-span-2">
              <label className="block text-xs font-mono font-semibold uppercase tracking-wider text-neutral-500">
                Engineering College / Institute Name *
              </label>
              <input
                type="text"
                required
                list="colleges-datalist"
                placeholder="e.g., National Institute of Technology, Karnataka"
                value={collegeName}
                onChange={(e) => setCollegeName(e.target.value)}
                className="w-full bg-[#FAFAF9] border border-black/[0.08] focus:border-black rounded-xl px-5 py-3.5 text-sm text-neutral-900 focus:outline-none transition-colors"
              />
              <datalist id="colleges-datalist">
                {INDIAN_ENGINEERING_COLLEGES.map((c, i) => (
                  <option key={i} value={c.name} />
                ))}
              </datalist>
            </div>

            <div className="space-y-2">
              <label className="block text-xs font-mono font-semibold uppercase tracking-wider text-neutral-500">
                Contact Person Name *
              </label>
              <input
                type="text"
                required
                placeholder="e.g., Dr. Ramesh Kumar"
                value={coordinatorName}
                onChange={(e) => setCoordinatorName(e.target.value)}
                className="w-full bg-[#FAFAF9] border border-black/[0.08] focus:border-black rounded-xl px-5 py-3.5 text-sm text-neutral-900 focus:outline-none transition-colors"
              />
            </div>

            <div className="space-y-2">
              <label className="block text-xs font-mono font-semibold uppercase tracking-wider text-neutral-500">
                Designation / Role
              </label>
              <input
                type="text"
                placeholder="e.g., Head of Placement / Dean"
                value={designation}
                onChange={(e) => setDesignation(e.target.value)}
                className="w-full bg-[#FAFAF9] border border-black/[0.08] focus:border-black rounded-xl px-5 py-3.5 text-sm text-neutral-900 focus:outline-none transition-colors"
              />
            </div>

            <div className="space-y-2">
              <label className="block text-xs font-mono font-semibold uppercase tracking-wider text-neutral-500">
                Official Email Address *
              </label>
              <input
                type="email"
                required
                placeholder="tpo@college.edu.in"
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                className="w-full bg-[#FAFAF9] border border-black/[0.08] focus:border-black rounded-xl px-5 py-3.5 text-sm text-neutral-900 focus:outline-none transition-colors"
              />
            </div>

            <div className="space-y-2">
              <label className="block text-xs font-mono font-semibold uppercase tracking-wider text-neutral-500">
                Contact Phone / WhatsApp *
              </label>
              <input
                type="tel"
                required
                placeholder="+91 98765 43210"
                value={phone}
                onChange={(e) => setPhone(e.target.value)}
                className="w-full bg-[#FAFAF9] border border-black/[0.08] focus:border-black rounded-xl px-5 py-3.5 text-sm text-neutral-900 focus:outline-none transition-colors"
              />
            </div>

            <div className="space-y-2">
              <label className="block text-xs font-mono font-semibold uppercase tracking-wider text-neutral-500">
                City / Location
              </label>
              <input
                type="text"
                placeholder="e.g., Mangaluru / Bengaluru"
                value={city}
                onChange={(e) => setCity(e.target.value)}
                className="w-full bg-[#FAFAF9] border border-black/[0.08] focus:border-black rounded-xl px-5 py-3.5 text-sm text-neutral-900 focus:outline-none transition-colors"
              />
            </div>

            <div className="space-y-2">
              <label className="block text-xs font-mono font-semibold uppercase tracking-wider text-neutral-500">
                State
              </label>
              <input
                type="text"
                placeholder="e.g., Karnataka"
                value={state}
                onChange={(e) => setState(e.target.value)}
                className="w-full bg-[#FAFAF9] border border-black/[0.08] focus:border-black rounded-xl px-5 py-3.5 text-sm text-neutral-900 focus:outline-none transition-colors"
              />
            </div>

            <div className="space-y-2">
              <label className="block text-xs font-mono font-semibold uppercase tracking-wider text-neutral-500">
                Target Student Batch Size
              </label>
              <select
                value={studentCount}
                onChange={(e) => setStudentCount(e.target.value)}
                className="w-full bg-[#FAFAF9] border border-black/[0.08] focus:border-black rounded-xl px-5 py-3.5 text-sm text-neutral-900 focus:outline-none transition-colors cursor-pointer"
              >
                <option value="50-100 students">50 - 100 Students</option>
                <option value="100-250 students">100 - 250 Students</option>
                <option value="250-500 students">250 - 500 Students</option>
                <option value="500+ students">500+ Students (Full Batch)</option>
              </select>
            </div>

            <div className="space-y-2">
              <label className="block text-xs font-mono font-semibold uppercase tracking-wider text-neutral-500">
                Preferred Delivery Mode
              </label>
              <select
                value={trainingFormat}
                onChange={(e) => setTrainingFormat(e.target.value)}
                className="w-full bg-[#FAFAF9] border border-black/[0.08] focus:border-black rounded-xl px-5 py-3.5 text-sm text-neutral-900 focus:outline-none transition-colors cursor-pointer"
              >
                <option value="on-campus">In-Person on College Campus</option>
                <option value="online">Live Interactive Digital Labs</option>
                <option value="hybrid">Hybrid Delivery Model</option>
              </select>
            </div>
          </div>

          {/* Module Select Toggles with Breathing Room */}
          <div className="space-y-3 pt-2">
            <label className="block text-xs font-mono font-semibold uppercase tracking-wider text-neutral-500">
              Select Free Pilot Track Domains (Choose 1 or more):
            </label>
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
              {MODULE_OPTIONS.map((mod) => {
                const isSelected = selectedModules.includes(mod.id);
                return (
                  <button
                    key={mod.id}
                    type="button"
                    onClick={() => toggleModule(mod.id)}
                    className={`flex items-center gap-3 p-4 rounded-xl text-left font-sans text-xs transition-all duration-200 cursor-pointer border ${
                      isSelected
                        ? "bg-[#04432e] text-white border-black"
                        : "bg-[#FAFAF9] text-neutral-700 hover:text-black border-black/[0.06] hover:bg-neutral-100"
                    }`}
                  >
                    <div
                      className={`w-4 h-4 rounded-md flex items-center justify-center shrink-0 border ${
                        isSelected
                          ? "bg-white text-black border-white"
                          : "border-neutral-300 bg-white"
                      }`}
                    >
                      {isSelected && <Check className="w-3 h-3 stroke-[3]" />}
                    </div>
                    <span className="font-medium">{mod.label}</span>
                  </button>
                );
              })}
            </div>
          </div>

          <div className="space-y-2">
            <label className="block text-xs font-mono font-semibold uppercase tracking-wider text-neutral-500">
              Specific Semester Goals or Scheduling Notes
            </label>
            <textarea
              rows={3}
              placeholder="e.g., We want to conduct this for our 6th semester CSE & ISE batch before the upcoming recruitment season..."
              value={notes}
              onChange={(e) => setNotes(e.target.value)}
              className="w-full bg-[#FAFAF9] border border-black/[0.08] focus:border-black rounded-xl p-5 text-sm text-neutral-900 focus:outline-none transition-colors resize-none"
            />
          </div>

          <div className="pt-2">
            <button
              type="submit"
              className="w-full bg-[#04432e] hover:bg-[#033423] text-white text-xs font-mono font-medium uppercase tracking-[0.14em] py-4 rounded-full transition-all duration-300 shadow-sm hover:shadow-md cursor-pointer flex items-center justify-center gap-3"
            >
              <Send className="w-3.5 h-3.5" />
              <span>Submit Free Campus Pilot Request</span>
            </button>
          </div>
        </form>
      )}
    </div>
  );
}
