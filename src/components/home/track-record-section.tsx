"use client";

import { CheckCircle2, ArrowRight } from "lucide-react";

const REVIEWS = [
  {
    author: "Adithya K.",
    role: "Placed at Product MNC (22 LPA)",
    handle: "CSE 2025 Batch",
    topic: "DSA & Dynamic Programming",
    body: "Poorvik's session on dynamic programming and monotonic stacks completely unlocked hard problems for me. He doesn't show pre-written code — he models the exact thought process live on an empty terminal.",
    metric: "Cleared 4 rounds of OA screening",
  },
  {
    author: "Prof. K. Narayana",
    role: "Head of Training & Placement",
    handle: "Engineering College Campus",
    topic: "2-Day On-Campus Free Trial",
    body: "Inviting the ClosePrep team for the 2-day free trial was the best decision for our pre-final year batch. Zero slides, 100% lab engagement. Over 180 students stayed after hours to finish the contest problems.",
    metric: "180+ students attended across 2 days",
  },
  {
    author: "Neha S.",
    role: "Pre-Final Year CS Student",
    handle: "Nucleus Alumni",
    topic: "System Design & Architecture",
    body: "Prajwal explained distributed systems from fundamental constraints — why network partitions force CAP compromises, how LSM trees power write-heavy engines. Clear, rigorous, and zero hand-waving.",
    metric: "Built distributed URL shortener live",
  },
  {
    author: "Rohith M.",
    role: "Full-Stack SDE Intern",
    handle: "Placement Batch 2025",
    topic: "Full-Stack Web Systems",
    body: "Rakshith connected OS syscalls, database indexes, and React performance into one coherent mental model. I finally understand how high-concurrency backends actually handle socket traffic.",
    metric: "Mentored in Nucleus Dev Cohort",
  },
  {
    author: "Siddharth V.",
    role: "Final Year Student · LeetCode 1,850",
    handle: "Competitive Programming Cohort",
    topic: "Online Assessment Speed",
    body: "Having instructors who have personally solved 4,000+ problems and reached Guardian rank means they know every tricky corner test case Google and Amazon throw at candidates. Invaluable mentoring.",
    metric: "Solved 12 Hard problems post-trial",
  },
  {
    author: "Dr. Ananya Rao",
    role: "Department Coordinator, CSE",
    handle: "Engineering College",
    topic: "College Technical Partnership",
    body: "ClosePrep's review-first philosophy eliminated all administrative risk. We verified their teaching caliber during the 2-day trial, saw how our students responded, and smoothly transitioned into the full-term program.",
    metric: "Transitioned to full semester training",
  },
];

export function TrackRecordSection() {
  return (
    <section id="reviews" className="relative bg-[#FAFAF8] py-12 sm:py-20 lg:py-28 border-b border-black/[0.08] overflow-hidden">
      {/* Background delicate grid */}
      <div
        className="pointer-events-none absolute inset-0 bg-grid-editorial opacity-25 mask-radial-gentle"
        aria-hidden="true"
      />

      <div className="relative max-w-7xl mx-auto px-4 sm:px-8 lg:px-14 space-y-10 sm:space-y-16">
        {/* Section Header */}
        <div className="flex flex-col md:flex-row md:items-end justify-between gap-4 pb-6 border-b border-black/[0.08]">
          <div className="space-y-2 sm:space-y-3 max-w-3xl">
            <span className="font-mono text-xs font-semibold uppercase tracking-[0.16em] text-neutral-500 block">
              Student &amp; College Feedback
            </span>
            <h2 className="text-2xl sm:text-4xl lg:text-5xl text-[#04432e] tracking-tight font-normal">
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
            <ArrowRight className="w-3.5 h-3.5 group-hover:translate-x-1 transition-transform" />
          </a>
        </div>

        {/* Reviews Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-5 sm:gap-6 lg:gap-8">
          {REVIEWS.map((review, idx) => (
            <div
              key={idx}
              className="bg-white border border-black/[0.08] rounded-2xl p-4 sm:p-6 shadow-[0_2px_12px_rgba(0,0,0,0.02)] flex flex-col justify-between space-y-4 transition-all duration-200 hover:-translate-y-0.5 hover:shadow-md"
            >
              <div className="space-y-3">
                {/* Author Info */}
                <div className="flex items-center justify-between pb-3 border-b border-black/[0.05]">
                  <div className="flex items-center gap-2.5 sm:gap-3">
                    <div className="w-8 h-8 sm:w-9 sm:h-9 rounded-full bg-[#04432e]/10 border border-[#04432e]/20 text-[#04432e] font-mono font-bold text-xs flex items-center justify-center shrink-0">
                      {review.author.charAt(0)}
                    </div>
                    <div>
                      <div className="flex items-center gap-1.5">
                        <span className="font-sans font-semibold text-xs sm:text-sm text-neutral-900">
                          {review.author}
                        </span>
                        <CheckCircle2 className="w-3.5 h-3.5 text-[#04432e]" />
                      </div>
                      <span className="font-mono text-[10px] text-neutral-500 block">
                        {review.handle}
                      </span>
                    </div>
                  </div>

                  <span className="font-mono text-[9px] sm:text-[10px] bg-neutral-100 text-neutral-600 px-2 py-0.5 rounded font-medium">
                    Verified
                  </span>
                </div>

                {/* Topic Tag */}
                <div className="font-mono text-[10px] text-[#04432e] font-semibold bg-[#04432e]/5 px-2.5 py-1 rounded-md inline-block">
                  {review.topic}
                </div>

                {/* Body Text */}
                <p className="font-sans text-xs sm:text-[13px] text-neutral-700 leading-relaxed">
                  &ldquo;{review.body}&rdquo;
                </p>
              </div>

              {/* Metric Footer */}
              <div className="pt-3 border-t border-black/[0.05] flex items-center justify-between font-mono text-[9px] sm:text-[10px] text-neutral-500">
                <span className="font-medium text-neutral-800">{review.role}</span>
                <span className="text-[#04432e] bg-[#04432e]/5 px-2 py-0.5 rounded font-medium">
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
