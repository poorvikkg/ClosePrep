"use client";

import { useState } from "react";
import { CheckCircle2, Mail, Phone, MapPin, ArrowRight, ShieldCheck } from "lucide-react";
import { BRAND_CONFIG } from "@/lib/brand";
import { TechBadge } from "@/components/ui/tech-badge";
import { CornerCrosshairs } from "@/components/ui/corner-crosshairs";
import { CardDotPattern, DotCluster } from "@/components/ui/card-dots";

const TRIAL_TOPICS = [
  { id: "dsa", label: "Data Structures & Algorithms (Lead: Poorvik)" },
  { id: "system-design", label: "High-Scale System Design (Lead: Prajwal)" },
  { id: "full-stack", label: "Full-Stack Software Engineering (Lead: Rakshith)" },
  { id: "ai-ml", label: "Applied AI & Machine Learning (Lead: Prajwal & Rakshith)" },
  { id: "custom", label: "Custom / Discuss with Instructors" },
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
    <section id="contact" className="relative bg-white py-14 sm:py-20 lg:py-28 border-b border-black/[0.06] overflow-hidden">
      <div
        className="pointer-events-none absolute inset-0 bg-dots-editorial opacity-40 mask-radial-gentle"
        aria-hidden="true"
      />

      <div className="relative max-w-7xl mx-auto px-4 sm:px-8 lg:px-14 space-y-12 sm:space-y-16">
        {/* Header */}
        <div className="text-center max-w-3xl mx-auto space-y-3 sm:space-y-4">
          <TechBadge variant="subtle" className="tracking-[0.14em] sm:tracking-[0.18em] text-[10px] sm:text-xs">
            [BOOK_FREE_TRIAL] // ZERO BUDGET COMMITMENT
          </TechBadge>
          <h2 className="text-3xl sm:text-5xl lg:text-6xl font-normal text-[#04432e] tracking-tight leading-[1.08]">
            Book Your 2-Day <br />
            <span className="font-serif italic text-neutral-400">Free Campus Trial</span>
          </h2>
          <p className="text-xs sm:text-sm md:text-base text-neutral-600 font-sans font-normal leading-relaxed max-w-xl mx-auto pt-1">
            Pick any topic. We visit your college computer labs and teach for 2 days 100% free of charge. Review the impact, then decide on full-time placement training.
          </p>
        </div>

        {/* Form and Coordinates Split */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-12 items-start">
          {/* Left Column: Form */}
          <div className="lg:col-span-7">
            <div className="relative bg-[#FAFAF9] border border-black/[0.08] rounded-2xl sm:rounded-3xl p-6 sm:p-10 luxury-card shadow-xs">
              <CornerCrosshairs size="md" />

              {submitted ? (
                <div className="py-12 text-center space-y-6">
                  <div className="w-12 h-12 rounded-full bg-white text-[#04432e] flex items-center justify-center mx-auto border border-black/[0.08]">
                    <CheckCircle2 className="w-6 h-6 stroke-[1.5]" />
                  </div>
                  <h3 className="text-2xl font-normal text-[#04432e] tracking-tight">
                    Trial Request Received
                  </h3>
                  <p className="text-xs sm:text-sm text-neutral-600 max-w-md mx-auto leading-relaxed font-sans font-normal">
                    Thank you, {coordinatorName || "Professor"}. We have received your 2-day free trial request for <strong>{collegeName || "your college"}</strong>. One of our 3 mentors will contact you within 24 hours to coordinate the dates.
                  </p>
                  <div className="pt-4 flex flex-col sm:flex-row items-center justify-center gap-3 font-mono text-xs">
                    <a
                      href={`mailto:${BRAND_CONFIG.contact.email}?subject=ClosePrep 2-Day Trial Request - ${encodeURIComponent(
                        collegeName || "Engineering College"
                      )}&body=${mailtoBody}`}
                      className="bg-[#04432e] hover:bg-[#033423] text-white font-medium uppercase tracking-[0.14em] px-7 py-3 rounded-full transition-colors inline-flex items-center gap-2"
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
                <form onSubmit={handleSubmit} className="space-y-6">
                  <div className="space-y-1 border-b border-black/[0.06] pb-4">
                    <span className="text-[10px] font-mono font-semibold uppercase tracking-[0.16em] text-neutral-400">
                      // DIRECT CAMPUS COORDINATION
                    </span>
                    <h3 className="text-xl sm:text-2xl font-normal text-[#04432e] tracking-tight">
                      Schedule 2-Day Free Trial
                    </h3>
                  </div>

                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                    <div className="space-y-1.5 sm:col-span-2">
                      <label className="block text-xs font-mono font-semibold uppercase tracking-wider text-neutral-600">
                        College / Institute Name *
                      </label>
                      <input
                        type="text"
                        required
                        placeholder="e.g. Canara Engineering College, Mangaluru"
                        value={collegeName}
                        onChange={(e) => setCollegeName(e.target.value)}
                        className="w-full bg-white border border-black/[0.08] focus:border-[#04432e] rounded-xl px-4 py-3 text-sm text-neutral-900 focus:outline-none transition-colors"
                      />
                    </div>

                    <div className="space-y-1.5">
                      <label className="block text-xs font-mono font-semibold uppercase tracking-wider text-neutral-600">
                        Contact Person Name *
                      </label>
                      <input
                        type="text"
                        required
                        placeholder="e.g. Dr. Ramesh Kumar"
                        value={coordinatorName}
                        onChange={(e) => setCoordinatorName(e.target.value)}
                        className="w-full bg-white border border-black/[0.08] focus:border-[#04432e] rounded-xl px-4 py-3 text-sm text-neutral-900 focus:outline-none transition-colors"
                      />
                    </div>

                    <div className="space-y-1.5">
                      <label className="block text-xs font-mono font-semibold uppercase tracking-wider text-neutral-600">
                        Designation / Role
                      </label>
                      <input
                        type="text"
                        placeholder="e.g. TPO / HOD / Placement Head"
                        value={designation}
                        onChange={(e) => setDesignation(e.target.value)}
                        className="w-full bg-white border border-black/[0.08] focus:border-[#04432e] rounded-xl px-4 py-3 text-sm text-neutral-900 focus:outline-none transition-colors"
                      />
                    </div>

                    <div className="space-y-1.5">
                      <label className="block text-xs font-mono font-semibold uppercase tracking-wider text-neutral-600">
                        Email Address *
                      </label>
                      <input
                        type="email"
                        required
                        placeholder="tpo@college.edu.in"
                        value={email}
                        onChange={(e) => setEmail(e.target.value)}
                        className="w-full bg-white border border-black/[0.08] focus:border-[#04432e] rounded-xl px-4 py-3 text-sm text-neutral-900 focus:outline-none transition-colors"
                      />
                    </div>

                    <div className="space-y-1.5">
                      <label className="block text-xs font-mono font-semibold uppercase tracking-wider text-neutral-600">
                        Phone / WhatsApp *
                      </label>
                      <input
                        type="tel"
                        required
                        placeholder="+91 98765 43210"
                        value={phone}
                        onChange={(e) => setPhone(e.target.value)}
                        className="w-full bg-white border border-black/[0.08] focus:border-[#04432e] rounded-xl px-4 py-3 text-sm text-neutral-900 focus:outline-none transition-colors"
                      />
                    </div>
                  </div>

                  {/* Flexible Topic Selection */}
                  <div className="space-y-2 pt-1">
                    <label className="block text-xs font-mono font-semibold uppercase tracking-wider text-neutral-600">
                      Select Topic for 2-Day Free Trial:
                    </label>
                    <div className="space-y-2">
                      {TRIAL_TOPICS.map((topic) => (
                        <label
                          key={topic.id}
                          className={`flex items-center gap-3 p-3 rounded-xl border text-xs sm:text-sm font-sans cursor-pointer transition-all ${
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
                          <span>{topic.label}</span>
                        </label>
                      ))}
                    </div>
                  </div>

                  <div className="space-y-1.5 pt-1">
                    <label className="block text-xs font-mono font-semibold uppercase tracking-wider text-neutral-600">
                      Target Dates or Preferred Month
                    </label>
                    <input
                      type="text"
                      placeholder="e.g. Next month, weekday or weekend"
                      value={dates}
                      onChange={(e) => setDates(e.target.value)}
                      className="w-full bg-white border border-black/[0.08] focus:border-[#04432e] rounded-xl px-4 py-3 text-sm text-neutral-900 focus:outline-none transition-colors"
                    />
                  </div>

                  <div className="pt-2">
                    <button
                      type="submit"
                      className="w-full bg-[#04432e] hover:bg-[#033423] text-white text-xs font-mono font-medium uppercase tracking-[0.14em] py-4 rounded-full transition-all duration-300 shadow-sm cursor-pointer inline-flex items-center justify-center gap-2"
                    >
                      <span>Request 2-Day Free Trial</span>
                      <ArrowRight className="w-3.5 h-3.5" />
                    </button>
                    <p className="text-[10px] font-mono text-center text-neutral-400 mt-2 uppercase tracking-wider">
                      Zero Budget Required · Direct Confirmation within 24 Hours
                    </p>
                  </div>
                </form>
              )}
            </div>
          </div>

          {/* Right Column: 3 Key Facts & Coordinates */}
          <div className="lg:col-span-5 space-y-6">
            {/* The 2-Day Trial Guarantee */}
            <div className="bg-[#FAFAF9] border border-black/[0.08] rounded-2xl p-6 sm:p-8 space-y-4">
              <div className="inline-flex items-center gap-2 text-xs font-mono font-semibold text-[#04432e] uppercase tracking-wider">
                <ShieldCheck className="w-4 h-4 stroke-[1.5]" />
                <span>The 2-Day Trial Principle</span>
              </div>

              <h4 className="font-sans text-lg font-medium text-[#04432e]">
                We teach for free first. You decide later.
              </h4>

              <p className="text-xs sm:text-sm text-neutral-600 leading-relaxed font-sans">
                Most colleges are skeptical of training vendors because of slide-heavy lectures that bore students. We solve this by proving our value on the ground before asking for a single rupee.
              </p>

              <ul className="space-y-2 text-xs font-sans text-neutral-700 pt-1">
                <li className="flex items-start gap-2">
                  <span className="w-1.5 h-1.5 rounded-full bg-[#04432e] mt-1.5 shrink-0" />
                  <span>2 full days of live empty-screen coding in your college labs</span>
                </li>
                <li className="flex items-start gap-2">
                  <span className="w-1.5 h-1.5 rounded-full bg-[#04432e] mt-1.5 shrink-0" />
                  <span>Anonymous student review and attendance logs shared post-trial</span>
                </li>
                <li className="flex items-start gap-2">
                  <span className="w-1.5 h-1.5 rounded-full bg-[#04432e] mt-1.5 shrink-0" />
                  <span>Zero contractual lock-in or commitment if you decide not to proceed</span>
                </li>
              </ul>
            </div>

            {/* Direct Contact Coordinates */}
            <div className="bg-white border border-black/[0.08] rounded-2xl p-6 sm:p-8 space-y-4">
              <span className="font-mono text-xs font-semibold uppercase tracking-wider text-neutral-400 block">
                Direct Contact
              </span>

              <div className="space-y-3 font-sans text-xs sm:text-sm text-neutral-700">
                <div className="flex items-start gap-3">
                  <Mail className="w-4 h-4 text-[#04432e] mt-0.5 shrink-0" />
                  <div>
                    <span className="font-mono text-[10px] uppercase text-neutral-400 block">Email</span>
                    <a href={`mailto:${BRAND_CONFIG.contact.email}`} className="text-[#04432e] hover:underline font-mono">
                      {BRAND_CONFIG.contact.email}
                    </a>
                  </div>
                </div>

                <div className="flex items-start gap-3">
                  <Phone className="w-4 h-4 text-[#04432e] mt-0.5 shrink-0" />
                  <div>
                    <span className="font-mono text-[10px] uppercase text-neutral-400 block">Phone / WhatsApp</span>
                    <a href={`tel:${BRAND_CONFIG.contact.phone}`} className="text-[#04432e] hover:underline font-mono">
                      {BRAND_CONFIG.contact.phone}
                    </a>
                  </div>
                </div>

                <div className="flex items-start gap-3">
                  <MapPin className="w-4 h-4 text-[#04432e] mt-0.5 shrink-0" />
                  <div>
                    <span className="font-mono text-[10px] uppercase text-neutral-400 block">Location</span>
                    <span>{BRAND_CONFIG.contact.location}</span>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
