"use client";

import { useState } from "react";
import { ArrowRight, CheckCircle2, Mail, MapPin, Phone, ShieldCheck } from "lucide-react";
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
      `College: ${collegeName}${city ? ` (${city})` : ""}\n` +
      `Coordinator: ${coordinatorName} (${designation})\n` +
      `Email: ${email} | Phone: ${phone}\n` +
      `Preferred 2-Day Trial Topic: ${selectedTopic}\n` +
      `Preferred Dates: ${dates}\n` +
      `Notes: ${notes}`
  );

  return (
    <section
      id="contact"
      className="relative overflow-hidden border-b border-[#04432e]/10 bg-[#f4f7f5] py-11 sm:py-18 lg:py-24"
    >
      <div
        className="pointer-events-none absolute inset-0 bg-grid-editorial opacity-25 mask-radial-gentle"
        aria-hidden="true"
      />

      <div className="relative mx-auto max-w-7xl space-y-12 px-4 sm:px-8 lg:px-14">
        {/* Header */}
        <div className="mx-auto max-w-2xl space-y-3 text-center">
          <span className="block font-mono text-[11px] font-semibold uppercase tracking-[0.16em] text-[#04432e]/70">
            Schedule Campus Trial
          </span>
          <h2 className="text-3xl font-semibold tracking-tight text-[#111a16] sm:text-5xl">
            Book a{" "}
            <span className="font-serif font-normal italic text-[#04432e]">
              free campus trial.
            </span>
          </h2>
          <p className="text-sm leading-relaxed text-neutral-600 sm:text-base">
            Choose a topic and request a free, 2-day campus trial.
          </p>
        </div>

        {/* Form and Info Split */}
        <div className="grid grid-cols-1 items-start gap-8 lg:grid-cols-12">
          {/* Left Column: Form */}
          <div className="lg:col-span-7">
            <div className="rounded-3xl border border-[#04432e]/12 bg-white p-6 shadow-xs sm:p-8 lg:p-10">
              {submitted ? (
                <div className="space-y-5 py-10 text-center">
                  <div className="mx-auto flex h-12 w-12 items-center justify-center rounded-full bg-[#eff4f1] text-[#04432e]">
                    <CheckCircle2 className="h-6 w-6" />
                  </div>
                  <h3 className="text-2xl font-semibold tracking-tight text-[#111a16]">
                    Trial Request Received
                  </h3>
                  <p className="mx-auto max-w-md text-sm leading-relaxed text-neutral-600">
                    Thanks, {coordinatorName || "Professor"}. We’ll contact{" "}
                    {collegeName || "your college"} to coordinate dates.
                  </p>
                  <div className="flex flex-col items-center justify-center gap-3 pt-2 font-mono text-xs sm:flex-row">
                    <a
                      href={`mailto:${BRAND_CONFIG.contact.email}?subject=ClosePrep 2-Day Trial Request - ${encodeURIComponent(
                        collegeName || "Engineering College"
                      )}&body=${mailtoBody}`}
                      className="inline-flex w-full items-center justify-center gap-2 rounded-full bg-[#04432e] px-6 py-3 font-medium uppercase tracking-wider text-white transition-colors hover:bg-[#033222] sm:w-auto"
                    >
                      <Mail className="h-3.5 w-3.5" />
                      <span>Send Direct Email Copy</span>
                    </a>
                    <button
                      type="button"
                      onClick={() => setSubmitted(false)}
                      className="cursor-pointer px-4 py-2 text-[11px] uppercase tracking-wider text-neutral-500 hover:text-[#111a16]"
                    >
                      Submit Another
                    </button>
                  </div>
                </div>
              ) : (
                <form onSubmit={handleSubmit} className="space-y-5">
                  <div className="border-b border-[#04432e]/10 pb-4">
                    <span className="font-mono text-[10px] font-semibold uppercase tracking-[0.14em] text-neutral-500">
                      Direct Campus Coordination
                    </span>
                    <h3 className="mt-1 text-xl font-semibold tracking-tight text-[#111a16] sm:text-2xl">
                      Schedule 2-Day Free Trial
                    </h3>
                  </div>

                  <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
                    <div className="space-y-1.5 sm:col-span-2">
                      <label className="block font-mono text-[11px] font-semibold uppercase tracking-wider text-neutral-600">
                        College / Institute Name *
                      </label>
                      <input
                        type="text"
                        required
                        placeholder="e.g. Canara Engineering College, Mangaluru"
                        value={collegeName}
                        onChange={(e) => setCollegeName(e.target.value)}
                        className="w-full rounded-xl border border-[#04432e]/15 bg-[#fcfcfa] px-3.5 py-2.5 text-base text-[#111a16] transition-colors focus:border-[#04432e] focus:bg-white focus:outline-none sm:text-sm"
                      />
                    </div>

                    <div className="space-y-1.5">
                      <label className="block font-mono text-[11px] font-semibold uppercase tracking-wider text-neutral-600">
                        Contact Person Name *
                      </label>
                      <input
                        type="text"
                        required
                        placeholder="e.g. Dr. Ramesh Kumar"
                        value={coordinatorName}
                        onChange={(e) => setCoordinatorName(e.target.value)}
                        className="w-full rounded-xl border border-[#04432e]/15 bg-[#fcfcfa] px-3.5 py-2.5 text-base text-[#111a16] transition-colors focus:border-[#04432e] focus:bg-white focus:outline-none sm:text-sm"
                      />
                    </div>

                    <div className="space-y-1.5">
                      <label className="block font-mono text-[11px] font-semibold uppercase tracking-wider text-neutral-600">
                        Designation / Role
                      </label>
                      <input
                        type="text"
                        placeholder="e.g. TPO / HOD / Placement Head"
                        value={designation}
                        onChange={(e) => setDesignation(e.target.value)}
                        className="w-full rounded-xl border border-[#04432e]/15 bg-[#fcfcfa] px-3.5 py-2.5 text-base text-[#111a16] transition-colors focus:border-[#04432e] focus:bg-white focus:outline-none sm:text-sm"
                      />
                    </div>

                    <div className="space-y-1.5">
                      <label className="block font-mono text-[11px] font-semibold uppercase tracking-wider text-neutral-600">
                        Email Address *
                      </label>
                      <input
                        type="email"
                        required
                        placeholder="tpo@college.edu.in"
                        value={email}
                        onChange={(e) => setEmail(e.target.value)}
                        className="w-full rounded-xl border border-[#04432e]/15 bg-[#fcfcfa] px-3.5 py-2.5 text-base text-[#111a16] transition-colors focus:border-[#04432e] focus:bg-white focus:outline-none sm:text-sm"
                      />
                    </div>

                    <div className="space-y-1.5">
                      <label className="block font-mono text-[11px] font-semibold uppercase tracking-wider text-neutral-600">
                        Phone / WhatsApp *
                      </label>
                      <input
                        type="tel"
                        required
                        placeholder="+91 88670 70511"
                        value={phone}
                        onChange={(e) => setPhone(e.target.value)}
                        className="w-full rounded-xl border border-[#04432e]/15 bg-[#fcfcfa] px-3.5 py-2.5 text-base text-[#111a16] transition-colors focus:border-[#04432e] focus:bg-white focus:outline-none sm:text-sm"
                      />
                    </div>
                  </div>

                  {/* Topic Selection */}
                  <div className="space-y-2">
                    <label className="block font-mono text-[11px] font-semibold uppercase tracking-wider text-neutral-600">
                      Select Topic for 2-Day Free Trial
                    </label>
                    <div className="grid grid-cols-1 gap-2">
                      {TRIAL_TOPICS.map((topic) => (
                        <label
                          key={topic.id}
                          className={`flex cursor-pointer items-start gap-3 rounded-xl border px-3.5 py-2.5 text-sm transition-all ${
                            selectedTopic === topic.id
                              ? "border-[#04432e] bg-[#eff4f1] font-medium text-[#04432e]"
                              : "border-[#04432e]/10 bg-[#fcfcfa] text-neutral-700 hover:bg-white"
                          }`}
                        >
                          <input
                            type="radio"
                            name="trialTopic"
                            value={topic.id}
                            checked={selectedTopic === topic.id}
                            onChange={() => setSelectedTopic(topic.id)}
                            className="mt-1 shrink-0 accent-[#04432e]"
                          />
                          <span>{topic.label}</span>
                        </label>
                      ))}
                    </div>
                  </div>

                  <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
                    <div className="space-y-1.5">
                      <label className="block font-mono text-[11px] font-semibold uppercase tracking-wider text-neutral-600">
                        City / Campus Location
                      </label>
                      <input
                        type="text"
                        placeholder="e.g. Mangaluru, Bengaluru"
                        value={city}
                        onChange={(e) => setCity(e.target.value)}
                        className="w-full rounded-xl border border-[#04432e]/15 bg-[#fcfcfa] px-3.5 py-2.5 text-base text-[#111a16] transition-colors focus:border-[#04432e] focus:bg-white focus:outline-none sm:text-sm"
                      />
                    </div>

                    <div className="space-y-1.5">
                      <label className="block font-mono text-[11px] font-semibold uppercase tracking-wider text-neutral-600">
                        Target Dates or Month
                      </label>
                      <input
                        type="text"
                        placeholder="e.g. Next month, weekday or weekend"
                        value={dates}
                        onChange={(e) => setDates(e.target.value)}
                        className="w-full rounded-xl border border-[#04432e]/15 bg-[#fcfcfa] px-3.5 py-2.5 text-base text-[#111a16] transition-colors focus:border-[#04432e] focus:bg-white focus:outline-none sm:text-sm"
                      />
                    </div>
                  </div>

                  <div className="space-y-1.5">
                    <label className="block font-mono text-[11px] font-semibold uppercase tracking-wider text-neutral-600">
                      Notes (Optional)
                    </label>
                    <input
                      type="text"
                      placeholder="Student batch size, semester, or lab preferences"
                      value={notes}
                      onChange={(e) => setNotes(e.target.value)}
                      className="w-full rounded-xl border border-[#04432e]/15 bg-[#fcfcfa] px-3.5 py-2.5 text-base text-[#111a16] transition-colors focus:border-[#04432e] focus:bg-white focus:outline-none sm:text-sm"
                    />
                  </div>

                  <div className="pt-2">
                    <button
                      type="submit"
                      className="inline-flex w-full cursor-pointer items-center justify-center gap-2 rounded-full bg-[#04432e] py-3.5 font-mono text-xs font-semibold uppercase tracking-wider text-white shadow-sm transition-all hover:bg-[#033222]"
                    >
                      <span>Request 2-Day Free Trial</span>
                      <ArrowRight className="h-3.5 w-3.5" />
                    </button>
                    <p className="mt-2.5 text-center font-mono text-[10px] uppercase tracking-wider text-neutral-500">
                      Zero Budget Required · Direct Confirmation within 24 Hours
                    </p>
                  </div>
                </form>
              )}
            </div>
          </div>

          {/* Right Column: Policy & Direct Contact */}
          <div className="space-y-5 lg:col-span-5">
            <div className="space-y-4 rounded-3xl border border-[#04432e]/12 bg-white p-6 sm:p-7">
              <div className="inline-flex items-center gap-2 font-mono text-xs font-semibold uppercase tracking-wider text-[#04432e]">
                <ShieldCheck className="h-4 w-4" />
                <span>The 2-Day Free Trial Policy</span>
              </div>
              <ul className="space-y-3 text-sm text-neutral-700">
                <li className="flex items-start gap-2.5">
                  <CheckCircle2 className="mt-0.5 h-4 w-4 shrink-0 text-[#04432e]" />
                  <span>
                    <strong className="font-semibold text-[#111a16]">100% Free on Campus:</strong> We teach in your computer labs with zero fees or financial obligation.
                  </span>
                </li>
                <li className="flex items-start gap-2.5">
                  <CheckCircle2 className="mt-0.5 h-4 w-4 shrink-0 text-[#04432e]" />
                  <span>
                    <strong className="font-semibold text-[#111a16]">Flexible Domain:</strong> Select DSA, System Design, Full-Stack, or AI/ML.
                  </span>
                </li>
                <li className="flex items-start gap-2.5">
                  <CheckCircle2 className="mt-0.5 h-4 w-4 shrink-0 text-[#04432e]" />
                  <span>
                    <strong className="font-semibold text-[#111a16]">Review Before Hiring:</strong> Evaluate student reviews and diagnostic benchmark scores before committing to full-time training.
                  </span>
                </li>
              </ul>
            </div>

            <div className="space-y-4 rounded-3xl border border-[#04432e]/12 bg-white p-6 sm:p-7">
              <div className="font-mono text-xs font-semibold uppercase tracking-wider text-neutral-500">
                Direct Contact
              </div>
              <div className="space-y-3 font-mono text-xs text-neutral-700">
                <a
                  href={`mailto:${BRAND_CONFIG.contact.email}`}
                  className="flex items-center gap-3 transition-colors hover:text-[#04432e]"
                >
                  <Mail className="h-4 w-4 shrink-0 text-[#04432e]" />
                  <span>{BRAND_CONFIG.contact.email}</span>
                </a>
                <a
                  href={`tel:${BRAND_CONFIG.contact.phone.replace(/\s+/g, "")}`}
                  className="flex items-center gap-3 transition-colors hover:text-[#04432e]"
                >
                  <Phone className="h-4 w-4 shrink-0 text-[#04432e]" />
                  <span>{BRAND_CONFIG.contact.phone}</span>
                </a>
                <div className="flex items-center gap-3">
                  <MapPin className="h-4 w-4 shrink-0 text-[#04432e]" />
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
