"use client";

import { CheckCircle2, MessageSquare, Terminal, Quote, Star } from "lucide-react";
import { TechBadge } from "@/components/ui/tech-badge";

const REVIEWS = [
  {
    author: "Adithya K.",
    role: "Placed at Product MNC (22 LPA)",
    handle: "@adithya_codes",
    topic: "DSA & Algorithmic Problem Solving",
    body: "Poorvik's session on dynamic programming and monotonic stacks completely unlocked hard problems for me. He doesn't show code solutions — he models the exact thought process live on an empty terminal.",
    metric: "Cleared 4 rounds of OA screening",
  },
  {
    author: "Prof. K. Narayana",
    role: "Head of Training & Placement",
    handle: "@placement_engg",
    topic: "2-Day On-Campus Trial Workshop",
    body: "Inviting the ClosePrep team for the 2-day free trial was the best decision for our final-year batch. Zero slides, 100% lab engagement. Over 180 students stayed after hours to finish the contest problems.",
    metric: "180+ students attended across 2 days",
  },
  {
    author: "Neha S.",
    role: "Pre-Final Year CS Student",
    handle: "@neha_systems",
    topic: "System Design & Distributed Architectures",
    body: "Prajwal explained distributed systems from fundamental constraints — why network partitions force CAP compromises, how LSM trees power write-heavy engines. Clear, rigorous, and zero hand-waving.",
    metric: "Built distributed URL shortener live",
  },
  {
    author: "Rohith M.",
    role: "Full-Stack Developer Intern",
    handle: "@rohith_dev",
    topic: "Production Web Systems & Linux Internals",
    body: "Rakshith connected OS syscalls, database indexes, and React performance into one coherent mental model. I finally understand how high-concurrency backends actually handle socket traffic.",
    metric: "Mentored in Nucleus Dev Cohort",
  },
  {
    author: "Siddharth V.",
    role: "Final Year Student · LeetCode 1,850",
    handle: "@sid_algo",
    topic: "Online Assessment Speed & Edge Cases",
    body: "Having instructors who have personally solved 4,000+ problems and reached Guardian rank means they know every tricky corner test case Google and Amazon throw at candidates. Invaluable mentoring.",
    metric: "Solved 12 Hard problems post-trial",
  },
  {
    author: "Dr. Ananya Rao",
    role: "Department Coordinator, CSE",
    handle: "@ananya_academia",
    topic: "College Technical Partnership",
    body: "ClosePrep's review-first philosophy eliminated all administrative risk. We verified their teaching caliber during the 2-day trial, saw how our students responded, and smoothly transitioned into the full-term program.",
    metric: "Transitioned to full semester training",
  },
];

export function TrackRecordSection() {
  return (
    <section id="reviews" className="relative bg-[#FAFAF8] py-14 sm:py-20 lg:py-28 border-b border-black/[0.06] overflow-hidden">
      {/* Background delicate grid */}
      <div
        className="pointer-events-none absolute inset-0 bg-grid-editorial opacity-40 mask-radial-gentle"
        aria-hidden="true"
      />

      <div className="relative max-w-7xl mx-auto px-4 sm:px-8 lg:px-14 space-y-12 sm:space-y-16">
        {/* Section Header - Fanout "engineers love fanout" */}
        <div className="flex flex-col md:flex-row md:items-end justify-between gap-4 sm:gap-6 pb-6 border-b border-black/[0.06]">
          <div className="space-y-2 sm:space-y-3 max-w-3xl">
            <span className="font-mono text-[10px] sm:text-xs font-semibold uppercase tracking-[0.18em] text-neutral-400 block">
              // REVIEWS &amp; TESTIMONIALS
            </span>
            <h2 className="text-3xl sm:text-4xl lg:text-5xl text-[#04432e] tracking-tight font-normal">
              Students and colleges love ClosePrep.
            </h2>
            <p className="text-xs sm:text-sm md:text-base text-neutral-600 font-sans font-normal leading-relaxed max-w-2xl">
              Over 1,300 students mentored across collegiate coding communities, competitive programming circles, and on-campus workshops.
            </p>
          </div>

          <a
            href="#contact"
            className="group font-mono text-xs font-semibold uppercase tracking-[0.14em] text-black hover:opacity-75 transition-opacity inline-flex items-center gap-2 shrink-0 border-b border-black pb-1 self-start md:self-auto"
          >
            <span>Book Your Free Trial</span>
            <span className="group-hover:translate-x-1 transition-transform">&rarr;</span>
          </a>
        </div>

        {/* Reviews Grid (Fanout Tweet/Feedback Cards) */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6 sm:gap-8">
          {REVIEWS.map((review, idx) => (
            <div
              key={idx}
              className="group relative bg-white border border-black/[0.08] rounded-2xl p-6 shadow-[0_4px_20px_rgba(0,0,0,0.03)] flex flex-col justify-between space-y-4 transition-all duration-300 hover:-translate-y-1 hover:shadow-md"
            >
              <div className="space-y-3">
                {/* Author Info & Verified Badge */}
                <div className="flex items-center justify-between pb-3 border-b border-black/[0.05]">
                  <div className="flex items-center gap-3">
                    <div className="w-9 h-9 rounded-full bg-[#04432e]/10 border border-[#04432e]/20 text-[#04432e] font-mono font-bold text-xs flex items-center justify-center shrink-0">
                      {review.author.charAt(0)}
                    </div>
                    <div>
                      <div className="flex items-center gap-1.5">
                        <span className="font-sans font-semibold text-xs text-neutral-900">
                          {review.author}
                        </span>
                        <CheckCircle2 className="w-3.5 h-3.5 text-emerald-600 fill-emerald-100" />
                      </div>
                      <span className="font-mono text-[10px] text-neutral-400 block">
                        {review.handle}
                      </span>
                    </div>
                  </div>

                  <span className="font-mono text-[9px] bg-neutral-100 text-neutral-600 px-2 py-0.5 rounded-full font-medium">
                    Verified
                  </span>
                </div>

                {/* Topic Pill */}
                <div className="font-mono text-[10px] text-[#04432e] font-semibold bg-[#04432e]/5 px-2.5 py-1 rounded-md inline-block">
                  {review.topic}
                </div>

                {/* Body Text */}
                <p className="font-sans text-xs sm:text-[13px] text-neutral-700 leading-relaxed">
                  &ldquo;{review.body}&rdquo;
                </p>
              </div>

              {/* Metric Footer */}
              <div className="pt-3 border-t border-black/[0.05] flex items-center justify-between font-mono text-[10px] text-neutral-500">
                <span className="font-semibold text-neutral-800">{review.role}</span>
                <span className="text-emerald-700 bg-emerald-50 px-2 py-0.5 rounded">
                  {review.metric}
                </span>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
