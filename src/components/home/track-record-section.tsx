"use client";

import { useState } from "react";
import { ArrowRight, CheckCircle2, Quote } from "lucide-react";

type ReviewAudience = "all" | "student" | "college";

const REVIEWS = [
  {
    id: "adithya",
    audience: "student" as const,
    author: "Adithya K.",
    role: "Placed at Product MNC (22 LPA)",
    handle: "CSE 2025 Batch",
    topic: "DSA & Dynamic Programming",
    body: "Poorvik's session on dynamic programming and monotonic stacks completely unlocked hard problems for me. He doesn't show pre-written code — he models the exact thought process live on an empty terminal.",
    metric: "Cleared 4 rounds of OA screening",
  },
  {
    id: "narayana",
    audience: "college" as const,
    author: "Prof. K. Narayana",
    role: "Head of Training & Placement",
    handle: "Engineering College Campus",
    topic: "2-Day On-Campus Free Trial",
    body: "Inviting the ClosePrep team for the 2-day free trial was the best decision for our pre-final year batch. Zero slides, 100% lab engagement. Over 180 students stayed after hours to finish the contest problems.",
    metric: "180+ students attended across 2 days",
  },
  {
    id: "neha",
    audience: "student" as const,
    author: "Neha S.",
    role: "Pre-Final Year CS Student",
    handle: "Nucleus Alumni",
    topic: "System Design & Architecture",
    body: "Prajwal explained distributed systems from fundamental constraints — why network partitions force CAP compromises, how LSM trees power write-heavy engines. Clear, rigorous, and zero hand-waving.",
    metric: "Built distributed URL shortener live",
  },
  {
    id: "rohith",
    audience: "student" as const,
    author: "Rohith M.",
    role: "Full-Stack SDE Intern",
    handle: "Placement Batch 2025",
    topic: "Full-Stack Web Systems",
    body: "Rakshith connected OS syscalls, database indexes, and React performance into one coherent mental model. I finally understand how high-concurrency backends actually handle socket traffic.",
    metric: "Mentored in Nucleus Dev Cohort",
  },
  {
    id: "siddharth",
    audience: "student" as const,
    author: "Siddharth V.",
    role: "Final Year Student · LeetCode 1,850",
    handle: "Competitive Programming Cohort",
    topic: "Online Assessment Speed",
    body: "Having instructors who have personally solved 4,000+ problems and reached Guardian rank means they know every tricky corner test case Google and Amazon throw at candidates. Invaluable mentoring.",
    metric: "Solved 12 Hard problems post-trial",
  },
  {
    id: "ananya",
    audience: "college" as const,
    author: "Dr. Ananya Rao",
    role: "Department Coordinator, CSE",
    handle: "Engineering College",
    topic: "College Technical Partnership",
    body: "ClosePrep's review-first philosophy eliminated all administrative risk. We verified their teaching caliber during the 2-day trial, saw how our students responded, and smoothly transitioned into the full-term program.",
    metric: "Transitioned to full semester training",
  },
];

export function TrackRecordSection() {
  const [filter, setFilter] = useState<ReviewAudience>("all");
  const [spotlightId, setSpotlightId] = useState<string>("narayana");

  const visibleReviews =
    filter === "all"
      ? REVIEWS
      : REVIEWS.filter((r) => r.audience === filter);

  return (
    <section
      id="reviews"
      className="relative overflow-hidden border-b border-[#04432e]/10 bg-white py-11 sm:py-18 lg:py-24"
    >
      <div className="relative mx-auto max-w-7xl space-y-10 px-4 sm:px-8 lg:px-14">
        {/* Header + Interactive Filter */}
        <div className="flex flex-col justify-between gap-5 border-b border-[#04432e]/10 pb-6 lg:flex-row lg:items-end">
          <div className="max-w-3xl space-y-2">
            <span className="block font-mono text-[11px] font-semibold uppercase tracking-[0.16em] text-[#04432e]/70">
              Student &amp; College Feedback
            </span>
            <h2 className="text-3xl font-semibold tracking-tight text-[#111a16] sm:text-4xl lg:text-5xl">
              Feedback from students{" "}
              <span className="font-serif font-normal italic text-[#04432e]">
                and colleges.
              </span>
            </h2>
            <p className="max-w-2xl text-sm leading-relaxed text-neutral-600 sm:text-base">
              Stories from learners and campus workshops. Click any card to highlight.
            </p>
          </div>

          <div className="flex flex-wrap items-center gap-2">
            {(
              [
                { id: "all", label: "All (6)" },
                { id: "student", label: "Students (4)" },
                { id: "college", label: "Colleges (2)" },
              ] as const
            ).map((tab) => (
              <button
                key={tab.id}
                type="button"
                onClick={() => setFilter(tab.id)}
                className={`cursor-pointer rounded-full px-3.5 py-1.5 font-mono text-xs font-medium transition-colors ${
                  filter === tab.id
                    ? "bg-[#04432e] text-white"
                    : "border border-[#04432e]/15 bg-[#fcfcfa] text-neutral-600 hover:border-[#04432e]/40 hover:text-[#04432e]"
                }`}
              >
                {tab.label}
              </button>
            ))}
            <a
              href="#contact"
              className="inline-flex shrink-0 items-center gap-1.5 rounded-full border border-[#04432e]/15 bg-[#eff4f1] px-4 py-1.5 font-mono text-xs font-semibold text-[#04432e] transition-colors hover:bg-[#04432e] hover:text-white"
            >
              Book Trial <ArrowRight className="h-3.5 w-3.5" />
            </a>
          </div>
        </div>

        {/* Interactive Click-to-Spotlight Grid (Horizontal Swipe on Mobile) */}
        <div className="flex snap-x snap-mandatory gap-4 overflow-x-auto pb-2 md:grid md:grid-cols-2 md:gap-6 md:overflow-visible md:pb-0 lg:grid-cols-3">
          {visibleReviews.map((review) => {
            const isSpotlight = review.id === spotlightId;
            return (
              <button
                key={review.id}
                type="button"
                onClick={() => setSpotlightId(review.id)}
                aria-pressed={isSpotlight}
                className={`luxury-card flex min-w-[85%] snap-center cursor-pointer flex-col justify-between rounded-2xl border p-5 text-left transition-all sm:min-w-[65%] sm:p-6 md:min-w-0 ${
                  isSpotlight
                    ? "border-[#04432e] bg-[#04432e] text-white shadow-[0_20px_44px_-18px_rgba(4,67,46,0.5)]"
                    : "border-[#04432e]/10 bg-[#fcfcfa] text-[#111a16] hover:bg-white"
                }`}
              >
                <div>
                  <div
                    className={`flex items-center justify-between gap-3 border-b pb-4 ${
                      isSpotlight ? "border-white/15" : "border-[#04432e]/8"
                    }`}
                  >
                    <div className="flex items-center gap-3">
                      <div
                        className={`flex h-10 w-10 shrink-0 items-center justify-center rounded-full font-mono text-xs font-bold ${
                          isSpotlight
                            ? "bg-white/15 text-white"
                            : "bg-[#04432e] text-white"
                        }`}
                      >
                        {review.author.charAt(0)}
                      </div>
                      <div>
                        <div className="flex items-center gap-1.5">
                          <span className="text-sm font-semibold">
                            {review.author}
                          </span>
                          <CheckCircle2
                            className={`h-3.5 w-3.5 ${
                              isSpotlight ? "text-emerald-300" : "text-[#04432e]"
                            }`}
                          />
                        </div>
                        <span
                          className={`block font-mono text-[10px] ${
                            isSpotlight ? "text-emerald-100/75" : "text-neutral-500"
                          }`}
                        >
                          {review.handle}
                        </span>
                      </div>
                    </div>

                    <Quote
                      className={`h-4 w-4 shrink-0 ${
                        isSpotlight ? "text-emerald-200/40" : "text-[#04432e]/25"
                      }`}
                    />
                  </div>

                  <div
                    className={`mt-4 inline-block rounded-full px-2.5 py-1 font-mono text-[10px] font-semibold ${
                      isSpotlight
                        ? "bg-white/15 text-emerald-100"
                        : "bg-[#eff4f1] text-[#04432e]"
                    }`}
                  >
                    {review.topic}
                  </div>

                  <p
                    className={`mt-3 text-sm leading-relaxed ${
                      isSpotlight ? "text-emerald-50/95" : "text-neutral-700"
                    }`}
                  >
                    &ldquo;{review.body}&rdquo;
                  </p>
                </div>

                <div
                  className={`mt-5 flex flex-wrap items-center justify-between gap-2 border-t pt-4 font-mono text-[10px] ${
                    isSpotlight ? "border-white/15" : "border-[#04432e]/8"
                  }`}
                >
                  <span
                    className={`font-medium ${
                      isSpotlight ? "text-emerald-100/80" : "text-neutral-600"
                    }`}
                  >
                    {review.role}
                  </span>
                  <span
                    className={`rounded-md px-2 py-0.5 font-semibold ${
                      isSpotlight
                        ? "bg-white/15 text-white"
                        : "bg-[#eff4f1] text-[#04432e]"
                    }`}
                  >
                    {review.metric}
                  </span>
                </div>
              </button>
            );
          })}
        </div>
      </div>
    </section>
  );
}
