"use client";

import { useState } from "react";
import { CheckCircle2, Mail, Phone, MapPin, ArrowRight, ShieldCheck } from "lucide-react";
import { BRAND_CONFIG } from "@/lib/brand";

const TRIAL_TOPICS = [
  { id: "dsa", label: "Data Structures & Algorithms (Lead: Poorvik K.G.)" },
  { id: "system-design", label: "High-Scale System Design (Lead: Prajwal & Rakshith)" },
  { id: "full-stack", label: "Full-Stack Software Systems (Lead: Rakshith D souza)" },
  { id: "ai-ml", label: "Applied AI & Machine Learning (Lead: Prajwal Gaonkar)" },
  { id: "custom", label: "Custom Domain / Discuss with Instructors" },
];

export function BookingSection() {
  const [submitted, setSubmitted] = useState(false);
  const [collegeName, setCollegeName] = useState("");
  const [coordinatorName, setCoordinatorName] = useState("");
  const [designation, setDesignation] = useState("TPO / Placement Head");
  const [email, setEmail] = useState("");
  const [phone, setPhone] = useState("");
  const [city, setCity] = useState("");
  const [selectedTopic, setSelectedTopic] = useState("dsa");
  const [dates, setDates] = useState("");
  const [notes, setNotes] = useState("");

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    setSubmitted(true);
  };

  const mailtoBody = encodeURIComponent(
    `2-Day Free Trial Request\n\n` +
      `College: ${collegeName} (${city})\n` +
      `Coordinator: ${coordinatorName} (${designation})\n` +
      `Email: ${email} | Phone: ${phone}\n` +
      `Preferred 2-Day Trial Topic: ${selectedTopic}\n` +
      `Preferred Dates: ${dates}\n` +
      `Notes: ${notes}`
  );

  return (
    <section id="contact" className="relative bg-white py-12 sm:py-20 lg:py-28 border-b border-black/[0.08] overflow-hidden">
      {/* Background delicate grid */}
      <div
        className="pointer-events-none absolute inset-0 bg-grid-editorial opacity-25 mask-radial-gentle"
        aria-hidden="true"
      />

      <div className="relative max-w-7xl mx-auto px-4 sm:px-8 lg:px-14 space-y-10 sm:space-y-16">
        {/* Header */}
        <div className="text-center max-w-3xl mx-auto space-y-2.5 sm:space-y-4">
          <span className="font-mono text-xs font-semibold uppercase tracking-[0.16em] text-neutral-500 block">
            Schedule Campus Trial
          </span>
          <h2 className="text-2xl sm:text-5xl lg:text-6xl font-normal text-[#04432e] tracking-tight leading-[1.12]">
            Book your 2-day <br className="hidden sm:inline" />
            <span className="font-serif italic text-neutral-500">free campus trial.</span>
          </h2>
          <p className="text-xs sm:text-sm md:text-base text-neutral-600 font-sans font-normal leading-relaxed max-w-xl mx-auto pt-1 px-1 sm:px-0">
            Pick any topic. We visit your college computer labs and teach for 2 days 100% free of charge. Review the impact with your students, then decide on full-time placement training.
          </p>
        </div>

        {/* Form and Coordinates Split */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 sm:gap-8 lg:gap-12 items-start">
          {/* Left Column: Form */}
          <div className="lg:col-span-7">
            <div className="relative bg-[#FAFAF8] border border-black/[0.08] rounded-2xl sm:rounded-3xl p-5 sm:p-8 lg:p-10 shadow-[0_2px_16px_rgba(0,0,0,0.02)]">
              {submitted ? (
                <div className="py-8 sm:py-12 text-center space-y-4 sm:space-y-6">
                  <div className="w-12 h-12 rounded-full bg-white text-[#04432e] flex items-center justify-center mx-auto border border-black/[0.08]">
                    <CheckCircle2 className="w-6 h-6 stroke-[1.5]" />
                  </div>
                  <h3 className="text-xl sm:text-2xl font-normal text-[#04432e] tracking-tight">
                    Trial Request Received
                  </h3>
                  <p className="text-xs sm:text-sm text-neutral-600 max-w-md mx-auto leading-relaxed font-sans font-normal">
                    Thank you, {coordinatorName || "Professor"}. We have received your 2-day free trial request for <strong>{collegeName || "your college"}</strong>. One of our 3 mentors will contact you within 24 hours to coordinate the dates.
                  </p>
                  <div className="pt-2 sm:pt-4 flex flex-col sm:flex-row items-center justify-center gap-2.5 font-mono text-xs">
                    <a
                      href={`mailto:${BRAND_CONFIG.contact.email}?subject=ClosePrep 2-Day Trial Request - ${encodeURIComponent(
                        collegeName || "Engineering College"
                      )}&body=${mailtoBody}`}
                      className="bg-[#04432e] hover:bg-[#033423] text-white font-medium uppercase tracking-wider px-6 py-3 rounded-full transition-colors inline-flex items-center gap-2 w-full sm:w-auto justify-center"
                    >
                      <Mail className="w-3.5 h-3.5" />
                      <span>Send Direct Email Copy</span>
                    </a>
                    <button
                      type="button"
                      onClick={() => setSubmitted(false)}
                      className="text-neutral-500 hover:text-black px-4 py-2 cursor-pointer uppercase tracking-wider text-[11px]"
                    >
                      Submit Another
                    </button>
                  </div>
                </div>
              ) : (
                <form onSubmit={handleSubmit} className="space-y-4 sm:space-y-6">
                  <div className="space-y-1 border-b border-black/[0.06] pb-3 sm:pb-4">
                    <span className="text-[10px] sm:text-[11px] font-mono font-semibold uppercase tracking-[0.14em] text-neutral-500">
                      Direct Campus Coordination
                    </span>
                    <h3 className="text-lg sm:text-2xl font-normal text-[#04432e] tracking-tight">
                      Schedule 2-Day Free Trial
                    </h3>
                  </div>

                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-3 sm:gap-4">
                    <div className="space-y-1 sm:col-span-2">
                      <label className="block text-[11px] font-mono font-semibold uppercase tracking-wider text-neutral-600">
                        College / Institute Name *
                      </label>
                      <input
                        type="text"
                        required
                        placeholder="e.g. Canara Engineering College, Mangaluru"
                        value={collegeName}
                        onChange={(e) => setCollegeName(e.target.value)}
                        className="w-full bg-white border border-black/[0.08] focus:border-[#04432e] rounded-xl px-3.5 py-2.5 sm:py-3 text-xs sm:text-sm text-neutral-900 focus:outline-none transition-colors"
                      />
                    </div>

                    <div className="space-y-1">
                      <label className="block text-[11px] font-mono font-semibold uppercase tracking-wider text-neutral-600">
                        Contact Person Name *
                      </label>
                      <input
                        type="text"
                        required
                        placeholder="e.g. Dr. Ramesh Kumar"
                        value={coordinatorName}
                        onChange={(e) => setCoordinatorName(e.target.value)}
                        className="w-full bg-white border border-black/[0.08] focus:border-[#04432e] rounded-xl px-3.5 py-2.5 sm:py-3 text-xs sm:text-sm text-neutral-900 focus:outline-none transition-colors"
                      />
                    </div>

                    <div className="space-y-1">
                      <label className="block text-[11px] font-mono font-semibold uppercase tracking-wider text-neutral-600">
                        Designation / Role
                      </label>
                      <input
                        type="text"
                        placeholder="e.g. TPO / HOD / Placement Head"
                        value={designation}
                        onChange={(e) => setDesignation(e.target.value)}
                        className="w-full bg-white border border-black/[0.08] focus:border-[#04432e] rounded-xl px-3.5 py-2.5 sm:py-3 text-xs sm:text-sm text-neutral-900 focus:outline-none transition-colors"
                      />
                    </div>

                    <div className="space-y-1">
                      <label className="block text-[11px] font-mono font-semibold uppercase tracking-wider text-neutral-600">
                        Email Address *
                      </label>
                      <input
                        type="email"
                        required
                        placeholder="tpo@college.edu.in"
                        value={email}
                        onChange={(e) => setEmail(e.target.value)}
                        className="w-full bg-white border border-black/[0.08] focus:border-[#04432e] rounded-xl px-3.5 py-2.5 sm:py-3 text-xs sm:text-sm text-neutral-900 focus:outline-none transition-colors"
                      />
                    </div>

                    <div className="space-y-1">
                      <label className="block text-[11px] font-mono font-semibold uppercase tracking-wider text-neutral-600">
                        Phone / WhatsApp *
                      </label>
                      <input
                        type="tel"
                        required
                        placeholder="+91 88670 70511"
                        value={phone}
                        onChange={(e) => setPhone(e.target.value)}
                        className="w-full bg-white border border-black/[0.08] focus:border-[#04432e] rounded-xl px-3.5 py-2.5 sm:py-3 text-xs sm:text-sm text-neutral-900 focus:outline-none transition-colors"
                      />
                    </div>
                  </div>

                  {/* Flexible Topic Selection */}
                  <div className="space-y-1.5 pt-1">
                    <label className="block text-[11px] font-mono font-semibold uppercase tracking-wider text-neutral-600">
                      Select Topic for 2-Day Free Trial:
                    </label>
                    <div className="space-y-1.5">
                      {TRIAL_TOPICS.map((topic) => (
                        <label
                          key={topic.id}
                          className={`flex items-center gap-2.5 p-2.5 sm:p-3 rounded-xl border text-xs sm:text-sm font-sans cursor-pointer transition-all ${
                            selectedTopic === topic.id
                              ? "bg-white border-[#04432e] text-[#04432e] font-medium shadow-xs"
                              : "bg-white/60 border-black/[0.06] text-neutral-700 hover:bg-white"
                          }`}
                        >
                          <input
                            type="radio"
                            name="trialTopic"
                            value={topic.id}
                            checked={selectedTopic === topic.id}
                            onChange={() => setSelectedTopic(topic.id)}
                            className="accent-[#04432e]"
                          />
                          <span className="text-xs sm:text-sm leading-tight">{topic.label}</span>
                        </label>
                      ))}
                    </div>
                  </div>

                  <div className="space-y-1 pt-1">
                    <label className="block text-[11px] font-mono font-semibold uppercase tracking-wider text-neutral-600">
                      Target Dates or Preferred Month
                    </label>
                    <input
                      type="text"
                      placeholder="e.g. Next month, weekday or weekend"
                      value={dates}
                      onChange={(e) => setDates(e.target.value)}
                      className="w-full bg-white border border-black/[0.08] focus:border-[#04432e] rounded-xl px-3.5 py-2.5 sm:py-3 text-xs sm:text-sm text-neutral-900 focus:outline-none transition-colors"
                    />
                  </div>

                  <div className="pt-2">
                    <button
                      type="submit"
                      className="w-full bg-[#04432e] hover:bg-[#033423] text-white text-xs font-mono font-medium uppercase tracking-wider py-3.5 rounded-full transition-all duration-200 shadow-sm cursor-pointer inline-flex items-center justify-center gap-2"
                    >
                      <span>Request 2-Day Free Trial</span>
                      <ArrowRight className="w-3.5 h-3.5" />
                    </button>
                    <p className="text-[10px] font-mono text-center text-neutral-500 mt-2 uppercase tracking-wider">
                      Zero Budget Required · Direct Confirmation within 24 Hours
                    </p>
                  </div>
                </form>
              )}
            </div>
          </div>

          {/* Right Column: Key Facts & Direct Coordinates */}
          <div className="lg:col-span-5 space-y-4 sm:space-y-6">
            <div className="bg-[#FAFAF8] border border-black/[0.08] rounded-2xl p-4 sm:p-6 space-y-3 sm:space-y-4">
              <div className="inline-flex items-center gap-2 text-xs font-mono font-semibold text-[#04432e] uppercase tracking-wider">
                <ShieldCheck className="w-4 h-4 stroke-[1.5]" />
                <span>The 2-Day Free Trial Policy</span>
              </div>
              <ul className="space-y-2.5 text-xs sm:text-sm font-sans text-neutral-700">
                <li className="flex items-start gap-2">
                  <CheckCircle2 className="w-4 h-4 text-[#04432e] shrink-0 mt-0.5" />
                  <span>
                    <strong>100% Free on Campus:</strong> We teach in your computer labs with zero fees or financial obligation.
                  </span>
                </li>
                <li className="flex items-start gap-2">
                  <CheckCircle2 className="w-4 h-4 text-[#04432e] shrink-0 mt-0.5" />
                  <span>
                    <strong>Flexible Domain:</strong> Select DSA, System Design, Full-Stack, or AI/ML.
                  </span>
                </li>
                <li className="flex items-start gap-2.5">
                  <CheckCircle2 className="w-4 h-4 text-[#04432e] shrink-0 mt-0.5" />
                  <span>
                    <strong>Review Before Hiring:</strong> Evaluate student reviews and diagnostic benchmark scores before committing to full-time training.
                  </span>
                </li>
              </ul>
            </div>

            {/* Direct Contact Coordinates */}
            <div className="bg-[#FAFAF8] border border-black/[0.08] rounded-2xl p-4 sm:p-6 space-y-3">
              <div className="font-mono text-xs font-semibold text-neutral-600 uppercase tracking-wider">
                Direct Contact
              </div>
              <div className="space-y-2.5 text-xs font-mono text-neutral-700">
                <div className="flex items-center gap-2.5">
                  <Mail className="w-4 h-4 text-[#04432e] shrink-0" />
                  <span>{BRAND_CONFIG.contact.email}</span>
                </div>
                <div className="flex items-center gap-2.5">
                  <Phone className="w-4 h-4 text-[#04432e] shrink-0" />
                  <span>{BRAND_CONFIG.contact.phone}</span>
                </div>
                <div className="flex items-center gap-2.5">
                  <MapPin className="w-4 h-4 text-[#04432e] shrink-0" />
                  <span>{BRAND_CONFIG.contact.location}</span>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
