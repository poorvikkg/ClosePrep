"use client";

import { ArrowRight, Check } from "lucide-react";
import { TRAINING_TOPICS } from "@/lib/programs";

interface FolderTheme {
  bg: string;
  tabBg: string;
  border: string;
  ink: string;
  subInk: string;
  badgeBg: string;
  badgeText: string;
}

const FOLDER_THEMES: Record<string, FolderTheme> = {
  dsa: {
    bg: "bg-[#F7F2EF]",
    tabBg: "bg-[#F7F2EF]",
    border: "border-[#E5D8D2]",
    ink: "text-[#5C2317]",
    subInk: "text-[#783D31]",
    badgeBg: "bg-[#EBDCD6]",
    badgeText: "text-[#5C2317]",
  },
  "system-design": {
    bg: "bg-[#EFF4EE]",
    tabBg: "bg-[#EFF4EE]",
    border: "border-[#D6E2D4]",
    ink: "text-[#1C3E23]",
    subInk: "text-[#34593C]",
    badgeBg: "bg-[#DDE8DA]",
    badgeText: "text-[#1C3E23]",
  },
  "full-stack": {
    bg: "bg-[#F9F4E3]",
    tabBg: "bg-[#F9F4E3]",
    border: "border-[#EBE2C6]",
    ink: "text-[#5E4108]",
    subInk: "text-[#7B5915]",
    badgeBg: "bg-[#EFE5C5]",
    badgeText: "text-[#5E4108]",
  },
  aiml: {
    bg: "bg-[#EDF3F8]",
    tabBg: "bg-[#EDF3F8]",
    border: "border-[#D3E1EC]",
    ink: "text-[#143552]",
    subInk: "text-[#274D70]",
    badgeBg: "bg-[#DBE7F1]",
    badgeText: "text-[#143552]",
  },
};

export function TopicsSection() {
  return (
    <section id="topics" className="relative bg-[#FAFAF8] py-12 sm:py-20 lg:py-28 border-b border-black/[0.08] overflow-hidden">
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
              Curriculum Domains
            </span>
            <h2 className="text-2xl sm:text-4xl lg:text-5xl text-[#04432e] tracking-tight font-normal">
              What we teach in college labs.
            </h2>
            <p className="text-xs sm:text-sm md:text-base text-neutral-600 font-sans font-normal leading-relaxed max-w-2xl">
              Choose any of these 4 domains for your <strong>2-day free on-campus trial</strong>. After reviewing student feedback, choose to engage our team for full-time semester placement training.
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

        {/* 4 Tactile Folder Cards */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-6 sm:gap-8 lg:gap-10">
          {TRAINING_TOPICS.map((topic) => {
            const theme = FOLDER_THEMES[topic.id] || FOLDER_THEMES.dsa;

            return (
              <div
                key={topic.id}
                className="group relative flex flex-col transition-all duration-200 hover:-translate-y-1"
              >
                {/* Folder Top Tab */}
                <div className="flex items-end justify-between">
                  <div
                    className={`${theme.tabBg} ${theme.border} border-t border-l border-r rounded-t-xl px-3.5 sm:px-4 py-1.5 sm:py-2 flex items-center gap-2 shadow-[0_-2px_6px_rgba(0,0,0,0.02)]`}
                  >
                    <span className="font-mono text-[10px] font-bold uppercase tracking-wider text-neutral-800">
                      Track 0{topic.number}
                    </span>
                    <span className="text-neutral-300">|</span>
                    <span className={`font-mono text-[10px] uppercase font-semibold ${theme.ink}`}>
                      2-Day Trial Option
                    </span>
                  </div>

                  <div className="font-mono text-[10px] sm:text-[11px] text-neutral-500 pb-1 pr-2">
                    Lead: {topic.leadInstructor.split(" ")[0]}
                  </div>
                </div>

                {/* Folder Card Body */}
                <div
                  className={`${theme.bg} ${theme.border} border rounded-b-2xl rounded-tr-2xl p-5 sm:p-8 shadow-[0_4px_20px_rgba(0,0,0,0.03)] flex flex-col justify-between space-y-5 sm:space-y-6`}
                >
                  <div className="space-y-4">
                    {/* Title & Instructor Badge */}
                    <div className="space-y-1.5">
                      <div className="flex items-center justify-between">
                        <span className={`font-mono text-[10px] uppercase tracking-wider font-semibold ${theme.badgeBg} ${theme.badgeText} px-2.5 py-0.5 rounded-full`}>
                          Lead: {topic.leadInstructor}
                        </span>
                      </div>
                      <h3 className={`font-sans font-semibold text-xl sm:text-2xl md:text-3xl tracking-tight ${theme.ink} pt-1`}>
                        {topic.title}
                      </h3>
                      <p className={`text-xs sm:text-sm font-sans leading-relaxed ${theme.subInk}`}>
                        {topic.summary}
                      </p>
                    </div>

                    {/* Scope Comparison: Trial vs Full-Time */}
                    <div className="space-y-2.5 sm:space-y-3 pt-1">
                      <div className="bg-white/90 border border-black/[0.06] rounded-xl p-3.5 sm:p-4 space-y-1 shadow-2xs">
                        <div className="flex items-center justify-between">
                          <span className="font-mono text-[10px] uppercase tracking-widest text-[#04432e] font-semibold">
                            What We Teach in the 2-Day Free Trial:
                          </span>
                          <span className="font-mono text-[9px] bg-neutral-100 text-neutral-800 px-2 py-0.5 rounded font-medium">
                            Free Trial
                          </span>
                        </div>
                        <p className="text-xs text-neutral-800 font-sans leading-relaxed">
                          {topic.trialCoverage}
                        </p>
                      </div>

                      <div className="bg-white/60 border border-black/[0.04] rounded-xl p-3.5 sm:p-4 space-y-1">
                        <span className="font-mono text-[10px] uppercase tracking-widest text-neutral-500 font-semibold block">
                          Full-Time Semester Curriculum:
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
                          className="font-mono text-[10px] bg-white/80 border border-black/[0.06] text-neutral-800 px-2 py-0.5 rounded-md"
                        >
                          {skill}
                        </span>
                      ))}
                    </div>
                  </div>

                  {/* Footer Action */}
                  <div className="pt-4 border-t border-black/[0.08] flex items-center justify-between">
                    <a
                      href="#contact"
                      className={`font-mono text-xs font-semibold uppercase tracking-wider ${theme.ink} hover:underline inline-flex items-center gap-1.5`}
                    >
                      <span>Select for 2-Day Trial</span>
                      <ArrowRight className="w-3.5 h-3.5 group-hover:translate-x-1 transition-transform" />
                    </a>

                    <span className="font-mono text-[10px] sm:text-[11px] text-neutral-500">
                      Empty Screen Lab &rarr;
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
