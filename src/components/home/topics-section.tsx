"use client";

import { ArrowRight, Check, Sparkles } from "lucide-react";
import { TRAINING_TOPICS } from "@/lib/programs";
import { TechBadge } from "@/components/ui/tech-badge";

interface FolderTheme {
  bg: string;
  tabBg: string;
  border: string;
  ink: string;
  subInk: string;
  badgeBg: string;
  badgeText: string;
  tagBg: string;
  pattern: string;
}

const FOLDER_THEMES: Record<string, FolderTheme> = {
  dsa: {
    bg: "bg-[#F4E9E4]",
    tabBg: "bg-[#F4E9E4]",
    border: "border-[#E2D2CC]",
    ink: "text-[#6B2A1E]",
    subInk: "text-[#88473B]",
    badgeBg: "bg-[#E7D6CF]",
    badgeText: "text-[#6B2A1E]",
    tagBg: "bg-white/80",
    pattern: "radial-gradient(#6B2A1E 0.75px, transparent 0.75px)",
  },
  "system-design": {
    bg: "bg-[#E6EFE5]",
    tabBg: "bg-[#E6EFE5]",
    border: "border-[#CFDFC7]",
    ink: "text-[#23482A]",
    subInk: "text-[#3D6745]",
    badgeBg: "bg-[#D5E5D4]",
    badgeText: "text-[#23482A]",
    tagBg: "bg-white/80",
    pattern: "radial-gradient(#23482A 0.75px, transparent 0.75px)",
  },
  "full-stack": {
    bg: "bg-[#F7F0D6]",
    tabBg: "bg-[#F7F0D6]",
    border: "border-[#E7DCB6]",
    ink: "text-[#6E4E0D]",
    subInk: "text-[#8A671D]",
    badgeBg: "bg-[#EDE2BD]",
    badgeText: "text-[#6E4E0D]",
    tagBg: "bg-white/80",
    pattern: "radial-gradient(#6E4E0D 0.75px, transparent 0.75px)",
  },
  aiml: {
    bg: "bg-[#E1ECF5]",
    tabBg: "bg-[#E1ECF5]",
    border: "border-[#C5DBE9]",
    ink: "text-[#183E60]",
    subInk: "text-[#2D5A83]",
    badgeBg: "bg-[#D1E3F1]",
    badgeText: "text-[#183E60]",
    tagBg: "bg-white/80",
    pattern: "radial-gradient(#183E60 0.75px, transparent 0.75px)",
  },
};

export function TopicsSection() {
  return (
    <section id="topics" className="relative bg-[#FAFAF8] py-14 sm:py-20 lg:py-28 border-b border-black/[0.06] overflow-hidden">
      {/* Background delicate grid */}
      <div
        className="pointer-events-none absolute inset-0 bg-grid-editorial opacity-40 mask-radial-gentle"
        aria-hidden="true"
      />

      <div className="relative max-w-7xl mx-auto px-4 sm:px-8 lg:px-14 space-y-12 sm:space-y-16">
        {/* Section Header - Fanout "PICK YOUR PATH / Choose where to start" */}
        <div className="flex flex-col md:flex-row md:items-end justify-between gap-4 sm:gap-6 pb-6 border-b border-black/[0.06]">
          <div className="space-y-2 sm:space-y-3 max-w-3xl">
            <span className="font-mono text-[10px] sm:text-xs font-semibold uppercase tracking-[0.18em] text-neutral-400 block">
              // PICK YOUR PATH
            </span>
            <h2 className="text-3xl sm:text-4xl lg:text-5xl text-[#04432e] tracking-tight font-normal">
              Choose where to start.
            </h2>
            <p className="text-xs sm:text-sm md:text-base text-neutral-600 font-sans font-normal leading-relaxed max-w-2xl">
              Select any of these 4 domains for your <strong>2-day free on-campus trial</strong>. After reviewing student feedback, choose to engage our team for full-time semester placement training.
            </p>
          </div>

          <a
            href="#contact"
            className="group font-mono text-xs font-semibold uppercase tracking-[0.14em] text-black hover:opacity-75 transition-opacity inline-flex items-center gap-2 shrink-0 border-b border-black pb-1 self-start md:self-auto"
          >
            <span>Select Domain for Trial</span>
            <ArrowRight className="w-3.5 h-3.5 group-hover:translate-x-1 transition-transform" />
          </a>
        </div>

        {/* 4 Tactile Physical Folder Cards */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-8 lg:gap-10">
          {TRAINING_TOPICS.map((topic) => {
            const theme = FOLDER_THEMES[topic.id] || FOLDER_THEMES.dsa;

            return (
              <div
                key={topic.id}
                className="group relative flex flex-col transition-all duration-300 hover:-translate-y-1"
              >
                {/* Physical Folder Top Tab */}
                <div className="flex items-end justify-between">
                  <div
                    className={`${theme.tabBg} ${theme.border} border-t border-l border-r rounded-t-xl px-4 py-1.5 flex items-center gap-2 shadow-[0_-2px_6px_rgba(0,0,0,0.02)]`}
                  >
                    <span className="font-mono text-[10px] font-bold uppercase tracking-wider text-neutral-800">
                      TRACK {topic.number}
                    </span>
                    <span className="w-1.5 h-1.5 rounded-full bg-current opacity-40" />
                    <span className={`font-mono text-[10px] uppercase font-semibold ${theme.ink}`}>
                      2-DAY TRIAL
                    </span>
                  </div>

                  {/* Right label */}
                  <div className="font-mono text-[10px] text-neutral-400 uppercase tracking-widest pb-1 pr-2">
                    Lead: {topic.leadInstructor.split(" ")[0]}
                  </div>
                </div>

                {/* Main Folder Body */}
                <div
                  className={`${theme.bg} ${theme.border} border rounded-b-2xl rounded-tr-2xl p-6 sm:p-8 shadow-[0_8px_24px_rgba(0,0,0,0.04)] flex flex-col justify-between space-y-6 relative overflow-hidden`}
                >
                  {/* Subtle tactile dot pattern on folder cover */}
                  <div
                    className="pointer-events-none absolute inset-0 opacity-15"
                    style={{
                      backgroundImage: theme.pattern,
                      backgroundSize: "20px 20px",
                    }}
                    aria-hidden="true"
                  />

                  <div className="relative z-10 space-y-4">
                    {/* Header: Title & Lead Mentor Badge */}
                    <div className="space-y-1">
                      <div className="flex items-center justify-between">
                        <span className={`font-mono text-[10px] uppercase tracking-wider font-semibold ${theme.badgeBg} ${theme.badgeText} px-2.5 py-0.5 rounded-full`}>
                          Lead Instructor: {topic.leadInstructor}
                        </span>
                      </div>
                      <h3 className={`font-sans font-semibold text-2xl sm:text-3xl tracking-tight ${theme.ink} pt-1`}>
                        {topic.title}
                      </h3>
                      <p className={`text-xs sm:text-sm font-sans leading-relaxed ${theme.subInk}`}>
                        {topic.summary}
                      </p>
                    </div>

                    {/* Scope Comparison: 2-Day Trial vs Full-Time */}
                    <div className="space-y-3 pt-2">
                      <div className="bg-white/80 backdrop-blur-xs border border-black/[0.06] rounded-xl p-3.5 space-y-1 shadow-2xs">
                        <div className="flex items-center justify-between">
                          <span className="font-mono text-[10px] uppercase tracking-widest text-[#04432e] font-semibold">
                            // 2-DAY FREE TRIAL COVERAGE
                          </span>
                          <span className="font-mono text-[9px] bg-emerald-100 text-emerald-800 px-1.5 py-0.5 rounded font-medium">
                            100% FREE
                          </span>
                        </div>
                        <p className="text-xs text-neutral-800 font-sans leading-relaxed">
                          {topic.trialCoverage}
                        </p>
                      </div>

                      <div className="bg-white/50 border border-black/[0.04] rounded-xl p-3.5 space-y-1">
                        <span className="font-mono text-[10px] uppercase tracking-widest text-neutral-500 font-semibold block">
                          // FULL-TIME SEMESTER TRACK
                        </span>
                        <p className="text-xs text-neutral-700 font-sans leading-relaxed">
                          {topic.fullTimeCoverage}
                        </p>
                      </div>
                    </div>

                    {/* Key Competencies Tags */}
                    <div className="flex flex-wrap gap-1.5 pt-1">
                      {topic.keySkills.map((skill, i) => (
                        <span
                          key={i}
                          className="font-mono text-[10px] bg-white/70 border border-black/[0.06] text-neutral-800 px-2.5 py-0.5 rounded-md"
                        >
                          {skill}
                        </span>
                      ))}
                    </div>
                  </div>

                  {/* Folder Footer CTA */}
                  <div className="relative z-10 pt-4 border-t border-black/[0.08] flex items-center justify-between">
                    <a
                      href="#contact"
                      className={`font-mono text-xs font-semibold uppercase tracking-wider ${theme.ink} hover:underline inline-flex items-center gap-1.5`}
                    >
                      <span>Select for 2-Day Campus Trial</span>
                      <ArrowRight className="w-3.5 h-3.5 group-hover:translate-x-1 transition-transform" />
                    </a>

                    <span className="font-mono text-[10px] text-neutral-400">
                      Open in Labs &rarr;
                    </span>
                  </div>
                </div>
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
}
