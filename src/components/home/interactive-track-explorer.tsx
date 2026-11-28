"use client";

import { useState } from "react";
import Link from "next/link";
import { ArrowRight, ArrowUpRight, CheckCircle2, Clock, Sparkles } from "lucide-react";
import { TRAINING_PROGRAMS, TrainingProgram } from "@/lib/programs";
import { ProgramIcon } from "@/components/program-icon";
import { TechBadge } from "@/components/ui/tech-badge";
import { CornerCrosshairs } from "@/components/ui/corner-crosshairs";
import { CardDotPattern, DotCluster } from "@/components/ui/card-dots";
import { FAMOUS_COMPANIES } from "@/components/company-logos";

export function InteractiveTrackExplorer() {
  const [selectedTrackId, setSelectedTrackId] = useState<string>("dsa-problem-solving");

  const currentProgram =
    TRAINING_PROGRAMS.find((p) => p.id === selectedTrackId) || TRAINING_PROGRAMS[0];

  // Map company logos relevant to this track
  const relevantCompanies = FAMOUS_COMPANIES.filter((c) => {
    if (selectedTrackId === "dsa-problem-solving") {
      return ["google", "amazon", "microsoft", "meta", "goldman-sachs"].includes(c.id);
    }
    if (selectedTrackId === "software-development") {
      return ["stripe", "uber", "atlassian", "amazon", "meta"].includes(c.id);
    }
    if (selectedTrackId === "ai-ml") {
      return ["google", "meta", "apple", "microsoft", "amazon"].includes(c.id);
    }
    if (selectedTrackId === "sql-dbms") {
      return ["oracle", "amazon", "uber", "atlassian", "cisco"].includes(c.id);
    }
    if (selectedTrackId === "system-design") {
      return ["uber", "amazon", "meta", "stripe", "atlassian"].includes(c.id);
    }
    return ["goldman-sachs", "cisco", "amazon", "google", "adobe"].includes(c.id);
  });

  return (
    <section id="tracks" className="relative bg-[#FAFAF9] py-12 sm:py-20 lg:py-28 border-b border-black/[0.06] overflow-hidden">
      <div
        className="pointer-events-none absolute inset-0 bg-dots-editorial opacity-40 mask-radial-gentle"
        aria-hidden="true"
      />

      <div className="relative max-w-7xl mx-auto px-4 sm:px-8 lg:px-14 space-y-8 sm:space-y-10">
        {/* Header */}
        <div className="flex flex-col md:flex-row md:items-end justify-between gap-4 sm:gap-6 pb-6 border-b border-black/[0.06]">
          <div className="space-y-2 sm:space-y-3 max-w-3xl">
            <TechBadge variant="subtle" className="tracking-[0.14em] sm:tracking-[0.18em] text-[10px] sm:text-xs">
              [CURRICULA_EXPLORER] // INTERACTIVE TRACK VIEWER
            </TechBadge>
            <h2 className="text-2xl sm:text-3xl md:text-4xl lg:text-5xl text-[#04432e] tracking-tight font-normal">
              Six Placement <span className="font-serif italic text-neutral-400">Curricula</span>
            </h2>
            <p className="text-xs sm:text-sm md:text-base text-neutral-600 font-sans font-normal leading-relaxed max-w-2xl">
              Select any track below to inspect target recruiter benchmarks, core modules, and laboratory deliverables without endless scrolling.
            </p>
          </div>

          <Link
            href="/programs"
            className="group font-mono text-xs font-semibold uppercase tracking-[0.14em] text-black hover:opacity-70 transition-opacity inline-flex items-center gap-2 shrink-0 border-b border-black pb-1 self-start md:self-auto"
          >
            <span>All Detailed Syllabi</span>
            <ArrowUpRight className="w-3.5 h-3.5 transition-transform duration-200 group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
          </Link>
        </div>

        {/* Mobile Horizontal Track Selector Strip */}
        <div className="block lg:hidden overflow-x-auto scrollbar-none pb-1 -mx-4 px-4">
          <div className="flex items-center gap-2 min-w-max">
            {TRAINING_PROGRAMS.map((program, idx) => {
              const isSelected = selectedTrackId === program.id;
              return (
                <button
                  key={program.id}
                  type="button"
                  onClick={() => setSelectedTrackId(program.id)}
                  className={`flex items-center gap-2 px-3.5 py-2 rounded-xl text-xs font-sans transition-all cursor-pointer whitespace-nowrap border ${
                    isSelected
                      ? "bg-[#04432e] text-white border-black font-medium shadow-xs"
                      : "bg-white text-neutral-700 border-black/[0.08] hover:bg-neutral-50"
                  }`}
                >
                  <span className="font-mono text-[10px] opacity-70">[0{idx + 1}]</span>
                  <span>{program.shortTitle}</span>
                </button>
              );
            })}
          </div>
        </div>

        {/* Interactive Split View: Left List + Right Showcase Card */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
          {/* Desktop Left Column: 6 Track Selector Tabs */}
          <div className="hidden lg:block lg:col-span-5 space-y-3">
            {TRAINING_PROGRAMS.map((program, idx) => {
              const isSelected = selectedTrackId === program.id;
              return (
                <button
                  key={program.id}
                  type="button"
                  onClick={() => setSelectedTrackId(program.id)}
                  className={`w-full text-left p-5 rounded-2xl border transition-all duration-300 cursor-pointer flex items-center justify-between ${
                    isSelected
                      ? "bg-white border-black shadow-sm translate-x-1"
                      : "bg-white/60 hover:bg-white border-black/[0.05] hover:border-black/20 text-neutral-600"
                  }`}
                >
                  <div className="flex items-center gap-4 min-w-0">
                    <div
                      className={`w-11 h-11 rounded-xl flex items-center justify-center shrink-0 transition-colors ${
                        isSelected
                          ? "bg-[#04432e] text-white"
                          : "bg-neutral-100 text-neutral-700"
                      }`}
                    >
                      <ProgramIcon name={program.iconName} className="w-5 h-5 stroke-[1.5]" />
                    </div>

                    <div className="space-y-0.5 min-w-0">
                      <div className="flex items-center gap-2">
                        <span className="font-mono text-[10px] uppercase font-semibold text-neutral-400">
                          [0{idx + 1}]
                        </span>
                        <span className="font-mono text-[10px] uppercase tracking-wider text-neutral-400 truncate">
                          {program.badge}
                        </span>
                      </div>
                      <div
                        className={`font-sans text-base tracking-tight truncate ${
                          isSelected ? "font-semibold text-black" : "font-normal text-neutral-800"
                        }`}
                      >
                        {program.title}
                      </div>
                    </div>
                  </div>

                  <ArrowRight
                    className={`w-4 h-4 shrink-0 transition-transform duration-200 ${
                      isSelected ? "text-black translate-x-1" : "text-neutral-300"
                    }`}
                  />
                </button>
              );
            })}
          </div>

          {/* Right Column: Active Track Showcase with Breathing Room */}
          <div className="lg:col-span-7">
            <div className="relative bg-white border border-black/[0.08] rounded-2xl sm:rounded-3xl p-5 sm:p-8 lg:p-12 space-y-6 sm:space-y-8 luxury-card overflow-hidden shadow-xs">
              <CardDotPattern />
              <CornerCrosshairs size="md" />

              <div className="relative z-10 space-y-5 sm:space-y-6">
                {/* Header & Hours Badge */}
                <div className="flex flex-wrap items-center justify-between gap-2.5 pb-4 border-b border-black/[0.05]">
                  <div className="flex flex-wrap items-center gap-2 sm:gap-3">
                    <span className="font-mono text-[10px] sm:text-xs font-semibold bg-[#FAFAF9] border border-black/[0.06] text-black px-2.5 py-1 rounded-full uppercase tracking-wider">
                      {currentProgram.badge}
                    </span>
                    <span className="font-mono text-[11px] sm:text-xs text-neutral-500">
                      Duration: {currentProgram.recommendedDuration}
                    </span>
                  </div>
                  <DotCluster rows={2} cols={3} />
                </div>

                <div className="space-y-2">
                  <h3 className="font-sans font-normal text-xl sm:text-3xl lg:text-4xl text-[#04432e] tracking-tight">
                    {currentProgram.title}
                  </h3>
                  <p className="text-xs sm:text-sm md:text-base text-neutral-600 leading-relaxed font-sans font-normal">
                    {currentProgram.detailedOverview}
                  </p>
                </div>

                {/* Recruiter Alignment Logos for this track */}
                <div className="pt-2 space-y-2.5">
                  <span className="font-mono text-[10px] sm:text-[11px] uppercase tracking-widest text-neutral-400 block font-semibold">
                    Target Recruiter Online Assessment Calibration:
                  </span>
                  <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-5 gap-2 sm:gap-3">
                    {relevantCompanies.map((c) => {
                      const Logo = c.Logo;
                      return (
                        <div
                          key={c.id}
                          className="bg-[#FAFAF9] border border-black/[0.05] rounded-xl p-2.5 sm:p-3 flex flex-col items-center text-center space-y-1.5"
                        >
                          <Logo size={18} className="text-black" />
                          <span className="font-sans text-[10px] sm:text-[11px] font-medium text-neutral-800 truncate max-w-full">
                            {c.name}
                          </span>
                        </div>
                      );
                    })}
                  </div>
                </div>

                {/* Core Topics Covered */}
                <div className="pt-1 space-y-2">
                  <span className="font-mono text-[10px] sm:text-[11px] uppercase tracking-widest text-neutral-400 block font-semibold">
                    Key Laboratory Focus Areas:
                  </span>
                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-2">
                    {currentProgram.keyTopics.map((topic, i) => (
                      <div key={i} className="flex items-start gap-2 text-xs font-sans text-neutral-700">
                        <span className="w-1.5 h-1.5 rounded-full bg-black/60 mt-1.5 shrink-0" />
                        <span className="leading-relaxed">{topic}</span>
                      </div>
                    ))}
                  </div>
                </div>

                {/* Capstone Deliverable */}
                <div className="p-3.5 sm:p-4 rounded-xl sm:rounded-2xl bg-[#FAFAF9] border border-black/[0.05] space-y-1">
                  <span className="font-mono text-[9px] sm:text-[10px] uppercase tracking-wider text-neutral-400 block">
                    Capstone Project &amp; Assessment Benchmark:
                  </span>
                  <p className="text-xs sm:text-sm font-sans text-neutral-900 font-medium leading-relaxed">
                    {currentProgram.sampleProject}
                  </p>
                </div>

                {/* Action Buttons */}
                <div className="pt-3 flex flex-col sm:flex-row items-center gap-3">
                  <Link
                    href={`/programs/${currentProgram.id}`}
                    className="w-full sm:w-auto bg-[#04432e] hover:bg-[#033423] text-white text-xs font-mono font-medium uppercase tracking-[0.14em] px-7 py-3.5 rounded-full transition-all text-center inline-flex items-center justify-center gap-2"
                  >
                    <span>Full Syllabus &amp; Modules</span>
                    <ArrowRight className="w-3.5 h-3.5" />
                  </Link>

                  <Link
                    href={`/contact?program=${currentProgram.id}`}
                    className="w-full sm:w-auto bg-white hover:bg-neutral-50 text-neutral-800 border border-neutral-300 hover:border-black text-xs font-mono font-medium uppercase tracking-[0.14em] px-7 py-3.5 rounded-full transition-all text-center"
                  >
                    Request Free Pilot in this Track
                  </Link>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
