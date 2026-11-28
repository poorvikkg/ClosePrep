"use client";

import { ArrowUpRight, CheckCircle2, Globe, BookOpen, Layers, Award, Terminal, Code2, Cpu } from "lucide-react";
import { FOUNDERS } from "@/lib/founders";

export function TeamSection() {
  return (
    <section id="team" className="relative bg-white py-12 sm:py-20 lg:py-28 border-b border-black/[0.08] overflow-hidden">
      {/* Background delicate grid */}
      <div
        className="pointer-events-none absolute inset-0 bg-dots-editorial opacity-25 mask-radial-gentle"
        aria-hidden="true"
      />

      <div className="relative max-w-7xl mx-auto px-4 sm:px-8 lg:px-14 space-y-10 sm:space-y-16">
        {/* Section Header */}
        <div className="flex flex-col md:flex-row md:items-end justify-between gap-4 pb-6 border-b border-black/[0.08]">
          <div className="space-y-2 sm:space-y-3 max-w-3xl">
            <span className="font-mono text-xs font-semibold uppercase tracking-[0.16em] text-neutral-500 block">
              The Instructors
            </span>
            <h2 className="text-2xl sm:text-4xl lg:text-5xl text-[#04432e] tracking-tight font-normal">
              Directly taught by proven engineers.
            </h2>
            <p className="text-xs sm:text-sm md:text-base text-neutral-600 font-sans font-normal leading-relaxed max-w-2xl">
              We teach live on empty screens without pre-made slides. Our instructors have solved over 4,000 algorithmic problems, held LeetCode Guardian rankings, scaled production software, and led campus coding communities.
            </p>
          </div>

          <a
            href="#topics"
            className="group font-mono text-xs font-semibold uppercase tracking-[0.14em] text-black hover:opacity-75 transition-opacity inline-flex items-center gap-2 shrink-0 border-b border-black pb-1 self-start md:self-auto"
          >
            <span>Review Curriculum Topics</span>
            <span className="group-hover:translate-x-1 transition-transform">&rarr;</span>
          </a>
        </div>

        {/* 3 Detailed Mentor Cards with High-Impact Badges & Proof Points */}
        <div className="space-y-8 sm:space-y-12">
          {FOUNDERS.map((founder, idx) => (
            <div
              key={founder.id}
              className="relative bg-[#FAFAF8] border border-black/[0.1] rounded-2xl sm:rounded-3xl p-5 sm:p-8 lg:p-10 shadow-[0_2px_16px_rgba(0,0,0,0.02)] overflow-hidden transition-all duration-200 hover:shadow-md"
            >
              <div className="space-y-6 sm:space-y-8">
                {/* Header Row: Domain Pillar Tag, Name, Role Tag, External Portfolio */}
                <div className="flex flex-col lg:flex-row lg:items-start justify-between gap-4 pb-6 border-b border-black/[0.08]">
                  <div className="space-y-2">
                    <div className="inline-flex items-center gap-2 bg-[#04432e]/10 border border-[#04432e]/20 text-[#04432e] px-3 py-1 rounded-full">
                      <span className="w-1.5 h-1.5 rounded-full bg-[#04432e]" />
                      <span className="font-mono text-[10px] sm:text-xs font-bold uppercase tracking-wider">
                        {founder.domainTag}
                      </span>
                    </div>

                    <div className="flex flex-wrap items-baseline gap-2.5 pt-1">
                      <h3 className="font-sans font-semibold text-2xl sm:text-3xl text-neutral-900 tracking-tight">
                        {founder.name}
                      </h3>
                      <span className="font-mono text-[11px] text-neutral-500">
                        {founder.role}
                      </span>
                    </div>

                    <p className="font-mono text-xs text-neutral-600 font-medium">
                      {founder.title}
                    </p>
                  </div>

                  {/* Portfolio Link if available */}
                  {founder.portfolioUrl && (
                    <a
                      href={founder.portfolioUrl}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="inline-flex items-center gap-2 font-mono text-xs text-[#04432e] hover:underline font-semibold bg-white border border-black/[0.1] hover:border-black px-4 py-2 rounded-full shrink-0 shadow-2xs transition-colors self-start lg:self-auto"
                    >
                      <Globe className="w-3.5 h-3.5 text-[#04432e]" />
                      <span>Verified Portfolio: {founder.portfolioUrl.replace("https://", "")}</span>
                      <ArrowUpRight className="w-3.5 h-3.5" />
                    </a>
                  )}
                </div>

                {/* Key Achievements Grid (4 Proof Cards) */}
                <div className="grid grid-cols-2 sm:grid-cols-4 gap-2.5 sm:gap-4">
                  {founder.keyStats.map((stat, sIdx) => (
                    <div
                      key={sIdx}
                      className="bg-white border border-black/[0.06] rounded-xl p-3 sm:p-4 shadow-2xs space-y-0.5"
                    >
                      <span className="font-serif italic text-xl sm:text-2xl text-[#04432e] block leading-tight">
                        {stat.value}
                      </span>
                      <span className="font-mono text-[10px] sm:text-[11px] uppercase tracking-wider text-neutral-500 block truncate">
                        {stat.label}
                      </span>
                    </div>
                  ))}
                </div>

                {/* Bio Section */}
                <div className="space-y-2">
                  <span className="font-mono text-[10px] sm:text-[11px] uppercase tracking-widest text-neutral-500 font-semibold block">
                    Pedagogical Background &amp; Track Record:
                  </span>
                  <p className="text-xs sm:text-sm md:text-base text-neutral-700 leading-relaxed font-sans">
                    {founder.bio}
                  </p>
                </div>

                {/* Key Accomplishments Highlights */}
                <div className="bg-white border border-black/[0.06] rounded-xl p-4 sm:p-5 space-y-3">
                  <div className="flex items-center gap-2">
                    <Award className="w-4 h-4 text-[#04432e]" />
                    <span className="font-mono text-xs uppercase tracking-wider text-neutral-800 font-bold">
                      Key Highlights &amp; Verified Achievements
                    </span>
                  </div>
                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-2 text-xs font-sans text-neutral-700">
                    {founder.highlights.map((highlight, hIdx) => (
                      <div key={hIdx} className="flex items-start gap-2">
                        <CheckCircle2 className="w-4 h-4 text-[#04432e] shrink-0 mt-0.5" />
                        <span>{highlight}</span>
                      </div>
                    ))}
                  </div>
                </div>

                {/* Two-Column Ledger: Topics Taught vs Previous Work */}
                <div className="grid grid-cols-1 lg:grid-cols-2 gap-4 sm:gap-6 pt-2">
                  {/* Left Column: Topics Taught */}
                  <div className="bg-white border border-black/[0.05] rounded-xl p-4 space-y-2.5">
                    <div className="flex items-center gap-2">
                      <BookOpen className="w-4 h-4 text-[#04432e]" />
                      <span className="font-mono text-[11px] uppercase tracking-wider text-neutral-700 font-semibold">
                        Curriculum Led by {founder.name.split(" ")[0]}
                      </span>
                    </div>
                    <ul className="space-y-2 text-xs sm:text-sm font-sans text-neutral-700">
                      {founder.topicsTaught.map((topic, tIdx) => (
                        <li key={tIdx} className="flex items-start gap-2">
                          <span className="w-1.5 h-1.5 rounded-full bg-[#04432e] shrink-0 mt-2" />
                          <span>{topic}</span>
                        </li>
                      ))}
                    </ul>
                  </div>

                  {/* Right Column: Previous Engineering Work */}
                  <div className="bg-white border border-black/[0.05] rounded-xl p-4 space-y-2.5">
                    <div className="flex items-center gap-2">
                      <Layers className="w-4 h-4 text-[#04432e]" />
                      <span className="font-mono text-[11px] uppercase tracking-wider text-neutral-700 font-semibold">
                        Previous Work &amp; Leadership
                      </span>
                    </div>
                    <ul className="space-y-2 text-xs sm:text-sm font-sans text-neutral-700">
                      {founder.previousWork.map((work, wIdx) => (
                        <li key={wIdx} className="flex items-start gap-2">
                          <span className="w-1.5 h-1.5 rounded-full bg-[#04432e] shrink-0 mt-2" />
                          <span>{work}</span>
                        </li>
                      ))}
                    </ul>
                  </div>
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
