"use client";

import { useState } from "react";
import { ArrowRight, CheckCircle2, ChevronDown } from "lucide-react";

const FAQS = [
  {
    question: "Why do you teach for 2 days completely for free?",
    answer:
      "Most colleges have experienced generic training vendors who deliver slides that leave students unprepared for real product-company hiring rounds. We believe in proving our pedagogical rigor first. After 2 days of live empty-screen coding and direct student engagement, you will know with 100% confidence whether our training moves the needle.",
  },
  {
    question: "Can our college choose which topic is taught during the trial?",
    answer:
      "Yes, completely. You can select Data Structures & Algorithms, High-Throughput System Design, Full-Stack Systems, or Applied AI/ML based on your current semester syllabus or the specific placement drives your students are preparing for.",
  },
  {
    question: "Are there any hidden charges, travel fees, or student fees?",
    answer:
      "None. The 2-day trial is 100% free of institutional cost and free for participating students. We do not charge training fees for the trial. It is an opportunity for both sides to evaluate mutual fit.",
  },
  {
    question: "What lab infrastructure does the college need to provide?",
    answer:
      "A standard computer lab with working internet connectivity and a projector or individual screens where students can write code in real time alongside our mentors. No special software installations are required.",
  },
  {
    question: "What happens after the 2-day trial concludes?",
    answer:
      "We generate an objective diagnostic benchmark report detailing student attendance, problem-solving completion rates, and feedback surveys. If college leadership and students are impressed with the outcomes, we discuss options for a full-time semester or annual placement partnership.",
  },
];

export function TrialSection() {
  const [openFaq, setOpenFaq] = useState<number | null>(0);

  return (
    <section id="trial" className="relative bg-white py-12 sm:py-20 lg:py-28 border-b border-black/[0.08] overflow-hidden">
      {/* Background delicate grid */}
      <div
        className="pointer-events-none absolute inset-0 bg-grid-editorial opacity-25 mask-radial-gentle"
        aria-hidden="true"
      />

      <div className="relative max-w-7xl mx-auto px-4 sm:px-8 lg:px-14 space-y-12 sm:space-y-16">
        {/* Section 1: Engagement Plans */}
        <div className="space-y-8 sm:space-y-10">
          {/* Header */}
          <div className="flex flex-col md:flex-row md:items-end justify-between gap-4 pb-6 border-b border-black/[0.08]">
            <div className="space-y-2 sm:space-y-3 max-w-3xl">
              <span className="font-mono text-xs font-semibold uppercase tracking-[0.16em] text-neutral-500 block">
                Engagement Model
              </span>
              <h2 className="text-2xl sm:text-4xl lg:text-5xl text-[#04432e] tracking-tight font-normal">
                Review first. Then partner.
              </h2>
              <p className="text-xs sm:text-sm md:text-base text-neutral-600 font-sans font-normal leading-relaxed max-w-2xl">
                A simple, zero-risk pathway for engineering colleges to elevate placement outcomes without budgetary guesswork.
              </p>
            </div>

            <a
              href="#contact"
              className="group font-mono text-xs font-semibold uppercase tracking-[0.14em] text-black hover:opacity-75 transition-opacity inline-flex items-center gap-2 shrink-0 border-b border-black pb-1 self-start md:self-auto"
            >
              <span>Schedule Campus Visit</span>
              <ArrowRight className="w-3.5 h-3.5 group-hover:translate-x-1 transition-transform" />
            </a>
          </div>

          {/* 2 Plans Side by Side */}
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-6 sm:gap-8">
            {/* Card 1: 2-Day Free Trial */}
            <div className="relative bg-[#FAFAF8] border border-black/[0.15] rounded-2xl sm:rounded-3xl p-5 sm:p-8 lg:p-10 shadow-[0_2px_16px_rgba(0,0,0,0.03)] flex flex-col justify-between space-y-6 sm:space-y-8">
              <div className="space-y-5 sm:space-y-6">
                <div className="space-y-2">
                  <div className="flex items-baseline justify-between gap-2">
                    <div>
                      <span className="font-mono text-[10px] sm:text-[11px] font-semibold uppercase tracking-wider text-[#04432e] bg-[#04432e]/5 px-2.5 py-0.5 rounded border border-[#04432e]/10 inline-block mb-1">
                        Zero Risk Trial
                      </span>
                      <h3 className="font-sans font-semibold text-xl sm:text-2xl text-neutral-900">
                        2-Day On-Campus Trial
                      </h3>
                    </div>
                    <div className="text-right shrink-0">
                      <span className="font-serif italic text-2xl sm:text-4xl text-[#04432e]">
                        ₹0
                      </span>
                      <span className="font-mono text-[10px] sm:text-[11px] text-neutral-500 block">
                        Free for 2 Days
                      </span>
                    </div>
                  </div>
                  <p className="text-xs sm:text-sm text-neutral-600 leading-relaxed font-sans">
                    Invite our 3 mentors to your computer labs for 2 full days. Experience our live coding pedagogy firsthand.
                  </p>
                </div>

                <div className="space-y-2.5 pt-2 border-t border-black/[0.06]">
                  <span className="font-mono text-[10px] sm:text-[11px] uppercase tracking-wider text-neutral-700 font-semibold block">
                    What is included in the 2-day trial:
                  </span>
                  <ul className="space-y-2 text-xs sm:text-sm font-sans text-neutral-700">
                    <li className="flex items-start gap-2">
                      <CheckCircle2 className="w-4 h-4 text-[#04432e] shrink-0 mt-0.5" />
                      <span>Any 1 domain of choice (DSA, System Design, Full-Stack, or AI/ML)</span>
                    </li>
                    <li className="flex items-start gap-2">
                      <CheckCircle2 className="w-4 h-4 text-[#04432e] shrink-0 mt-0.5" />
                      <span>16 hours of live hands-on lab sessions on blank IDE screens</span>
                    </li>
                    <li className="flex items-start gap-2">
                      <CheckCircle2 className="w-4 h-4 text-[#04432e] shrink-0 mt-0.5" />
                      <span>Zero institutional budget, zero advance fees, zero paperwork</span>
                    </li>
                    <li className="flex items-start gap-2">
                      <CheckCircle2 className="w-4 h-4 text-[#04432e] shrink-0 mt-0.5" />
                      <span>Diagnostic benchmark test and student feedback report</span>
                    </li>
                    <li className="flex items-start gap-2">
                      <CheckCircle2 className="w-4 h-4 text-[#04432e] shrink-0 mt-0.5" />
                      <span>Direct teaching by LeetCode Guardian and former Nucleus Tech Leads</span>
                    </li>
                  </ul>
                </div>
              </div>

              <div className="pt-4 border-t border-black/[0.06]">
                <a
                  href="#contact"
                  className="w-full bg-[#04432e] hover:bg-[#033423] text-white text-center text-xs font-mono font-medium tracking-wider uppercase py-3.5 rounded-full inline-flex items-center justify-center gap-2 shadow-xs transition-all"
                >
                  <span>Book 2-Day Free Trial</span>
                  <ArrowRight className="w-3.5 h-3.5" />
                </a>
              </div>
            </div>

            {/* Card 2: Full-Time Partnership */}
            <div className="relative bg-white border border-black/[0.1] rounded-2xl sm:rounded-3xl p-5 sm:p-8 lg:p-10 shadow-[0_2px_16px_rgba(0,0,0,0.02)] flex flex-col justify-between space-y-6 sm:space-y-8">
              <div className="space-y-5 sm:space-y-6">
                <div className="space-y-2">
                  <div className="flex items-baseline justify-between gap-2">
                    <div>
                      <span className="font-mono text-[10px] sm:text-[11px] font-semibold uppercase tracking-wider text-neutral-500 bg-neutral-100 px-2.5 py-0.5 rounded border border-black/[0.05] inline-block mb-1">
                        Full Partnership
                      </span>
                      <h3 className="font-sans font-semibold text-xl sm:text-2xl text-neutral-900">
                        Full-Time Partnership
                      </h3>
                    </div>
                    <div className="text-right shrink-0">
                      <span className="font-sans font-semibold text-base sm:text-xl text-neutral-800">
                        Custom Plan
                      </span>
                      <span className="font-mono text-[10px] sm:text-[11px] text-neutral-500 block">
                        Semester Engagement
                      </span>
                    </div>
                  </div>
                  <p className="text-xs sm:text-sm text-neutral-600 leading-relaxed font-sans">
                    Long-term placement acceleration designed to systematically convert college batches into top-tier software offers.
                  </p>
                </div>

                <div className="space-y-2.5 pt-2 border-t border-black/[0.06]">
                  <span className="font-mono text-[10px] sm:text-[11px] uppercase tracking-wider text-neutral-700 font-semibold block">
                    Semester Program Capabilities:
                  </span>
                  <ul className="space-y-2 text-xs sm:text-sm font-sans text-neutral-700">
                    <li className="flex items-start gap-2">
                      <CheckCircle2 className="w-4 h-4 text-neutral-400 shrink-0 mt-0.5" />
                      <span>Comprehensive curriculum covering DSA, System Design, Full-Stack &amp; AI</span>
                    </li>
                    <li className="flex items-start gap-2">
                      <CheckCircle2 className="w-4 h-4 text-neutral-400 shrink-0 mt-0.5" />
                      <span>Weekly timed OA screening simulations mimicking FAANG/Tier-1 patterns</span>
                    </li>
                    <li className="flex items-start gap-2">
                      <CheckCircle2 className="w-4 h-4 text-neutral-400 shrink-0 mt-0.5" />
                      <span>Production-grade capstone engineering projects for candidate resumes</span>
                    </li>
                    <li className="flex items-start gap-2">
                      <CheckCircle2 className="w-4 h-4 text-neutral-400 shrink-0 mt-0.5" />
                      <span>1-on-1 mock technical interviews and behavioral communication drills</span>
                    </li>
                    <li className="flex items-start gap-2">
                      <CheckCircle2 className="w-4 h-4 text-neutral-400 shrink-0 mt-0.5" />
                      <span>Continuous student tracking portal with batch-wide performance analytics</span>
                    </li>
                  </ul>
                </div>
              </div>

              <div className="pt-4 border-t border-black/[0.06]">
                <a
                  href="#contact"
                  className="w-full bg-white hover:bg-neutral-50 text-neutral-800 border border-black/[0.15] hover:border-black text-center text-xs font-mono font-medium tracking-wider uppercase py-3.5 rounded-full inline-flex items-center justify-center gap-2 transition-all"
                >
                  <span>Request College Proposal</span>
                  <ArrowRight className="w-3.5 h-3.5" />
                </a>
              </div>
            </div>
          </div>
        </div>

        {/* Section 2: FAQ Accordion */}
        <div id="faq" className="pt-8 sm:pt-12 border-t border-black/[0.08] space-y-6 sm:space-y-8">
          <div className="space-y-2 max-w-2xl">
            <span className="font-mono text-xs font-semibold uppercase tracking-[0.16em] text-neutral-500 block">
              Frequently Asked Questions
            </span>
            <h3 className="text-xl sm:text-3xl text-[#04432e] tracking-tight font-normal">
              Questions colleges ask before joining.
            </h3>
            <p className="text-xs sm:text-sm text-neutral-600 font-sans leading-relaxed">
              Clear answers regarding our 2-day on-campus trial, curriculum topics, and partnership model.
            </p>
          </div>

          <div className="divide-y divide-black/[0.08] border-t border-b border-black/[0.08]">
            {FAQS.map((faq, idx) => {
              const isOpen = openFaq === idx;

              return (
                <div key={idx} className="py-4 sm:py-5">
                  <button
                    type="button"
                    onClick={() => setOpenFaq(isOpen ? null : idx)}
                    className="w-full flex items-center justify-between text-left gap-4 font-sans font-medium text-sm sm:text-base text-neutral-900 hover:text-[#04432e] transition-colors cursor-pointer"
                  >
                    <span>{faq.question}</span>
                    <ChevronDown
                      className={`w-4 h-4 sm:w-5 sm:h-5 text-neutral-400 shrink-0 transition-transform duration-200 ${
                        isOpen ? "rotate-180 text-[#04432e]" : ""
                      }`}
                    />
                  </button>

                  {isOpen && (
                    <div className="pt-2.5 sm:pt-3 pr-4 sm:pr-6 text-xs sm:text-sm text-neutral-600 font-sans leading-relaxed animate-in fade-in-50 duration-150">
                      <p>{faq.answer}</p>
                    </div>
                  )}
                </div>
              );
            })}
          </div>
        </div>
      </div>
    </section>
  );
}
