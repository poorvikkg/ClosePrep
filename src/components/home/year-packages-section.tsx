"use client";

import { useState } from "react";
import Link from "next/link";
import {
  Binary,
  Code2,
  Cpu,
  Network,
  ArrowRight,
  Clock,
  Award,
  Layers,
  Terminal,
} from "lucide-react";
import { TRACK_FOUR_YEAR_ROADMAPS } from "@/lib/trackRoadmaps";
import { YEAR_PACKAGES } from "@/lib/year-packages";
import { TechBadge } from "@/components/ui/tech-badge";
import { CornerCrosshairs } from "@/components/ui/corner-crosshairs";
import { CardDotPattern, DotCluster } from "@/components/ui/card-dots";

const TRACK_ICONS: Record<string, React.ElementType> = {
  Binary,
  Code2,
  Cpu,
  Network,
  Terminal,
};

export function YearPackagesSection() {
  const [viewMode, setViewMode] = useState<"by-track" | "by-year">("by-track");
  const [selectedTrackId, setSelectedTrackId] = useState<string>("dsa");
  const [selectedYearIndex, setSelectedYearIndex] = useState<number>(0);

  const activeTrack =
    TRACK_FOUR_YEAR_ROADMAPS.find((t) => t.trackId === selectedTrackId) ||
    TRACK_FOUR_YEAR_ROADMAPS[0];

  return (
    <section id="roadmap" className="relative bg-white py-12 sm:py-20 lg:py-28 border-b border-black/[0.06] overflow-hidden">
      {/* Background Grid */}
      <div
        className="pointer-events-none absolute inset-0 bg-grid-editorial opacity-40 mask-radial-gentle"
        aria-hidden="true"
      />

      <div className="relative max-w-7xl mx-auto px-4 sm:px-8 lg:px-14 space-y-8 sm:space-y-12">
        {/* Section Header with Typographic Contrast & Generous Breathing Room */}
        <div className="flex flex-col md:flex-row md:items-end justify-between gap-6 pb-6 sm:pb-8 border-b border-black/[0.06]">
          <div className="space-y-2 sm:space-y-3 max-w-3xl">
            <TechBadge variant="subtle" className="tracking-[0.14em] sm:tracking-[0.18em] text-[10px] sm:text-xs">
              [MATRIX_4Y] // INSTITUTIONAL ROADMAP SPECIFICATION
            </TechBadge>
            <h2 className="text-2xl sm:text-4xl lg:text-5xl text-[#04432e] tracking-tight font-normal">
              Four-Year Progressive <span className="font-serif italic text-neutral-400">Progression</span>
            </h2>
            <p className="text-xs sm:text-sm md:text-base text-neutral-600 leading-relaxed font-sans font-normal max-w-2xl">
              Chronological curricula detailing foundational algorithms, production systems, and assessment targets for each college semester.
            </p>
          </div>

          <div className="flex flex-col sm:flex-row items-stretch sm:items-center gap-3 shrink-0">
            {/* View Mode Toggle with horizontal scroll on mobile */}
            <div className="overflow-x-auto scrollbar-none pb-0.5 -mx-4 px-4 sm:mx-0 sm:px-0">
              <div className="inline-flex p-1 sm:p-1.5 rounded-full bg-neutral-100 border border-black/[0.06] text-xs font-mono min-w-max">
                <button
                  type="button"
                  onClick={() => setViewMode("by-track")}
                  className={`px-4 sm:px-5 py-1.5 sm:py-2 rounded-full transition-all duration-300 cursor-pointer text-[11px] sm:text-xs whitespace-nowrap ${
                    viewMode === "by-track"
                      ? "bg-[#04432e] text-white font-medium shadow-xs"
                      : "text-neutral-500 hover:text-black"
                  }`}
                >
                  By Track Architecture
                </button>
                <button
                  type="button"
                  onClick={() => setViewMode("by-year")}
                  className={`px-4 sm:px-5 py-1.5 sm:py-2 rounded-full transition-all duration-300 cursor-pointer text-[11px] sm:text-xs whitespace-nowrap ${
                    viewMode === "by-year"
                      ? "bg-[#04432e] text-white font-medium shadow-xs"
                      : "text-neutral-500 hover:text-black"
                  }`}
                >
                  By College Year
                </button>
              </div>
            </div>

            <Link
              href="/contact"
              className="group bg-white hover:bg-neutral-50 border border-neutral-300 hover:border-black text-black text-xs font-mono font-medium uppercase tracking-[0.12em] px-5 py-2.5 sm:py-3 rounded-full transition-all duration-300 inline-flex items-center justify-center gap-2 shrink-0"
            >
              <span>Request Free Pilot</span>
              <ArrowRight className="w-3.5 h-3.5 transition-transform duration-300 group-hover:translate-x-0.5" />
            </Link>
          </div>
        </div>

        {/* ── VIEW MODE 1: BY TRACK (EXPANSIVE AIRY TABLE & STAGE CARDS) ── */}
        {viewMode === "by-track" && (
          <div className="space-y-12">
            {/* Track Selector Tabs with generous padding */}
            <div className="flex items-center gap-3 overflow-x-auto pb-2 scrollbar-none" role="tablist">
              {TRACK_FOUR_YEAR_ROADMAPS.map((track) => {
                const isActive = selectedTrackId === track.trackId;
                const Icon = TRACK_ICONS[track.iconName] || Binary;
                return (
                  <button
                    key={track.trackId}
                    role="tab"
                    aria-selected={isActive}
                    onClick={() => setSelectedTrackId(track.trackId)}
                    className={`flex items-center gap-3 px-5 py-3 rounded-2xl font-mono text-xs transition-all duration-300 whitespace-nowrap cursor-pointer border ${
                      isActive
                        ? "bg-[#04432e] text-white border-black shadow-sm"
                        : "bg-white text-neutral-600 hover:text-black hover:bg-neutral-50 border-black/[0.06]"
                    }`}
                  >
                    <Icon className="w-4 h-4 stroke-[1.5]" />
                    <span className="font-sans font-medium text-sm">{track.shortName}</span>
                    <span
                      className={`text-[10px] px-2 py-0.5 rounded-full font-mono uppercase tracking-wider hidden sm:inline-block ${
                        isActive
                          ? "bg-neutral-800 text-neutral-300"
                          : "bg-neutral-100 text-neutral-500"
                      }`}
                    >
                      {track.badge}
                    </span>
                  </button>
                );
              })}
            </div>

            {/* Active Track Container with Immense Breathing Room */}
            <div className="relative bg-[#FAFAF9] border border-black/[0.06] rounded-2xl sm:rounded-3xl p-5 sm:p-8 lg:p-12 space-y-8 sm:space-y-12 overflow-hidden">
              <CornerCrosshairs size="md" />

              {/* Active Track Header with Editorial Typography */}
              <div className="relative z-10 flex flex-col lg:flex-row lg:items-start justify-between gap-6 pb-6 sm:pb-8 border-b border-black/[0.06]">
                <div className="space-y-2 sm:space-y-3 max-w-3xl">
                  <div className="flex items-center gap-2 sm:gap-3 font-mono text-xs">
                    <span className="font-semibold text-black bg-white border border-black/[0.08] px-2.5 sm:px-3 py-1 rounded-full uppercase tracking-wider text-[10px]">
                      {activeTrack.badge}
                    </span>
                    <span className="text-neutral-400 font-mono text-xs">
                      // 8-SEMESTER INSTITUTIONAL BLUEPRINT
                    </span>
                  </div>
                  <h3 className="text-2xl sm:text-4xl lg:text-5xl font-normal text-[#04432e] tracking-tight">
                    {activeTrack.trackName}
                  </h3>
                  <p className="text-xs sm:text-sm md:text-base text-neutral-600 leading-relaxed font-sans font-normal pt-1">
                    {activeTrack.description}
                  </p>
                </div>

                <div className="group relative bg-white border border-black/[0.06] rounded-xl sm:rounded-2xl p-5 sm:p-6 shrink-0 max-w-md space-y-2.5 shadow-xs">
                  <CardDotPattern />
                  <div className="relative z-10 flex items-center justify-between">
                    <div className="text-[10px] sm:text-[11px] font-mono font-semibold text-black uppercase tracking-[0.16em] flex items-center gap-2">
                      <Award className="w-4 h-4 stroke-[1.5]" />
                      <span>Graduation Benchmark:</span>
                    </div>
                    <DotCluster rows={2} cols={3} />
                  </div>
                  <p className="relative z-10 text-xs sm:text-sm text-neutral-700 font-sans leading-relaxed">
                    {activeTrack.idealOutcomeByYear4}
                  </p>
                </div>
              </div>

              {/* 4 Stages: Airy, Wide-Spaced Editorial Cards with No Text Squeezing */}
              <div className="relative z-10 space-y-6 sm:space-y-8">
                <div className="flex items-center justify-between text-xs font-mono text-neutral-400 pb-2">
                  <div className="flex items-center gap-2 font-semibold text-black uppercase tracking-[0.14em] text-xs">
                    <Layers className="w-4 h-4" />
                    <span>Four-Year Semester Breakdown</span>
                  </div>
                  <span className="tracking-widest uppercase text-[10px] sm:text-[11px]">8 Semesters Sequential</span>
                </div>

                <div className="grid grid-cols-1 lg:grid-cols-2 gap-5 sm:gap-8">
                  {activeTrack.stages.map((stage) => (
                    <div
                      key={stage.yearNumber}
                      className="group relative bg-white border border-black/[0.06] rounded-2xl sm:rounded-3xl p-5 sm:p-8 space-y-5 sm:space-y-6 flex flex-col justify-between luxury-card"
                    >
                      <CardDotPattern />
                      <CornerCrosshairs size="sm" />

                      <div className="relative z-10 space-y-6">
                        {/* Header of Stage */}
                        <div className="flex items-baseline justify-between border-b border-black/[0.05] pb-4">
                          <div>
                            <span className="font-mono text-xs uppercase tracking-widest text-neutral-400 block mb-1">
                              Phase 0{stage.yearNumber}
                            </span>
                            <span className="font-serif italic text-2xl sm:text-3xl text-[#04432e]">
                              {stage.yearName}
                            </span>
                          </div>
                          <div className="flex items-center gap-3">
                            <span className="font-mono text-xs text-neutral-500 bg-neutral-50 px-3 py-1 rounded-full border border-black/[0.04]">
                              {stage.recommendedHours}
                            </span>
                            <DotCluster rows={2} cols={2} />
                          </div>
                        </div>

                        {/* Title & Summary */}
                        <div className="space-y-2">
                          <h4 className="text-lg font-medium text-[#04432e] leading-snug tracking-tight font-sans">
                            {stage.stageTitle}
                          </h4>
                          <p className="text-sm text-neutral-600 leading-relaxed font-sans font-normal">
                            {stage.focusSummary}
                          </p>
                        </div>

                        {/* Core Topics: Generous Spacing */}
                        <div className="space-y-2 pt-2">
                          <span className="text-[11px] font-mono font-semibold text-neutral-400 uppercase tracking-[0.16em] block">
                            Core Curriculum Modules:
                          </span>
                          <ul className="space-y-2 text-sm text-neutral-700 font-sans">
                            {stage.keyTopics.map((topic, i) => (
                              <li key={i} className="flex items-start gap-2.5">
                                <span className="w-1.5 h-1.5 rounded-full bg-black/60 mt-2 shrink-0" />
                                <span className="leading-relaxed">{topic}</span>
                              </li>
                            ))}
                          </ul>
                        </div>
                      </div>

                      {/* Hands-On Deliverable: Generous Padding */}
                      <div className="relative z-10 pt-6 mt-6 border-t border-black/[0.05] space-y-3">
                        <div className="space-y-1">
                          <span className="text-[10px] font-mono font-semibold uppercase tracking-widest text-neutral-400 block">
                            Hands-On Capstone Project:
                          </span>
                          <p className="text-xs sm:text-sm text-neutral-800 font-sans font-medium">
                            {stage.handsOnProject}
                          </p>
                        </div>

                        <div className="bg-[#FAFAF9] p-4 rounded-xl border border-black/[0.04] flex items-center justify-between text-xs font-mono">
                          <span className="text-neutral-400 uppercase tracking-wider text-[10px]">
                            Assessment Target:
                          </span>
                          <span className="font-semibold text-neutral-900">
                            {stage.problemTargetOrMetric}
                          </span>
                        </div>
                      </div>
                    </div>
                  ))}
                </div>
              </div>
            </div>
          </div>
        )}

        {/* ── VIEW MODE 2: BY COLLEGE YEAR (AIRY CHRONOLOGICAL PROSPECTUS) ── */}
        {viewMode === "by-year" && (
          <div className="space-y-12">
            {/* Year Selector Tabs */}
            <div className="flex items-center gap-3 overflow-x-auto pb-2 scrollbar-none" role="tablist">
              {[
                { index: 0, label: "1st Year Cohort", badge: "Foundations & Discrete Logic" },
                { index: 1, label: "2nd Year Cohort", badge: "Core DSA & Full-Stack Dev" },
                { index: 2, label: "3rd Year Cohort", badge: "Pre-Placement Accelerator" },
                { index: 3, label: "4th Year Cohort", badge: "Tier-1 Placement Sprint" },
              ].map((yr) => {
                const isActive = selectedYearIndex === yr.index;
                return (
                  <button
                    key={yr.index}
                    role="tab"
                    aria-selected={isActive}
                    onClick={() => setSelectedYearIndex(yr.index)}
                    className={`flex items-center gap-3 px-6 py-3.5 rounded-2xl font-mono text-xs transition-all duration-300 whitespace-nowrap cursor-pointer border ${
                      isActive
                        ? "bg-[#04432e] text-white border-black shadow-sm"
                        : "bg-white text-neutral-600 hover:text-black hover:bg-neutral-50 border-black/[0.06]"
                    }`}
                  >
                    <span className="font-sans font-medium text-sm">{yr.label}</span>
                    <span
                      className={`text-[10px] px-2.5 py-0.5 rounded-full uppercase tracking-wider ${
                        isActive
                          ? "bg-neutral-800 text-neutral-300"
                          : "bg-neutral-100 text-neutral-500"
                      }`}
                    >
                      {yr.badge}
                    </span>
                  </button>
                );
              })}
            </div>

            {/* Year Prospectus Container with Generous Breathing Room */}
            <div className="relative bg-[#FAFAF9] border border-black/[0.06] rounded-2xl sm:rounded-3xl p-5 sm:p-8 lg:p-12 space-y-8 sm:space-y-12 overflow-hidden">
              <CornerCrosshairs size="md" />

              <div className="relative z-10 flex flex-col md:flex-row md:items-start justify-between gap-6 pb-6 sm:pb-8 border-b border-black/[0.06]">
                <div className="space-y-2 sm:space-y-3 max-w-3xl">
                  <div className="font-mono text-xs font-semibold uppercase tracking-[0.18em] text-neutral-400">
                    // COHORT BLUEPRINT: {YEAR_PACKAGES[selectedYearIndex]?.year}
                  </div>
                  <h3 className="text-2xl sm:text-4xl lg:text-5xl font-normal text-[#04432e] tracking-tight">
                    {YEAR_PACKAGES[selectedYearIndex]?.title}
                  </h3>
                  <p className="text-xs sm:text-sm md:text-base text-neutral-600 font-sans font-normal leading-relaxed">
                    {YEAR_PACKAGES[selectedYearIndex]?.tagline}
                  </p>
                </div>

                <Link
                  href="/contact"
                  className="group bg-[#04432e] hover:bg-[#033423] text-white text-xs font-mono font-medium uppercase tracking-[0.14em] px-6 py-3.5 rounded-full transition-all duration-300 inline-flex items-center justify-center gap-2 shrink-0 w-full sm:w-auto text-center"
                >
                  <span>Request Pilot for {YEAR_PACKAGES[selectedYearIndex]?.year}</span>
                  <ArrowRight className="w-3.5 h-3.5 transition-transform duration-300 group-hover:translate-x-0.5" />
                </Link>
              </div>

              {/* Spacious 2-Column Grid of Tracks for this Year */}
              <div className="relative z-10 space-y-6">
                <div className="text-xs font-mono font-semibold text-neutral-400 uppercase tracking-[0.16em]">
                  Track Coverage for {YEAR_PACKAGES[selectedYearIndex]?.year}:
                </div>

                <div className="grid grid-cols-1 lg:grid-cols-2 gap-5 sm:gap-8">
                  {TRACK_FOUR_YEAR_ROADMAPS.map((track) => {
                    const stage = track.stages[selectedYearIndex];
                    if (!stage) return null;
                    const Icon = TRACK_ICONS[track.iconName] || Binary;

                    return (
                      <div
                        key={track.trackId}
                        className="group relative bg-white border border-black/[0.06] rounded-2xl sm:rounded-3xl p-5 sm:p-8 space-y-5 sm:space-y-6 flex flex-col justify-between luxury-card"
                      >
                        <CardDotPattern />
                        <CornerCrosshairs size="sm" />

                        <div className="relative z-10 space-y-4">
                          <div className="flex items-center justify-between font-mono text-xs pb-3 border-b border-black/[0.04]">
                            <span className="font-semibold text-black flex items-center gap-2 text-sm font-sans">
                              <Icon className="w-4 h-4 stroke-[1.5]" />
                              {track.shortName}
                            </span>
                            <div className="flex items-center gap-2">
                              <span className="text-neutral-500 font-mono text-xs">{stage.recommendedHours}</span>
                              <DotCluster rows={2} cols={2} />
                            </div>
                          </div>

                          <h4 className="text-lg font-medium text-black tracking-tight font-sans">
                            {stage.stageTitle}
                          </h4>
                          <p className="text-sm text-neutral-600 font-sans font-normal leading-relaxed">
                            {stage.focusSummary}
                          </p>
                        </div>

                        <div className="relative z-10 pt-4 border-t border-black/[0.04] space-y-3 font-sans text-xs">
                          <div className="text-neutral-700 leading-relaxed">
                            <span className="font-mono text-[10px] uppercase tracking-wider text-neutral-400 block mb-1">
                              Project:
                            </span>
                            {stage.handsOnProject}
                          </div>
                          <div className="font-mono text-[11px] text-black bg-[#FAFAF9] p-3 rounded-xl border border-black/[0.04]">
                            Target: {stage.problemTargetOrMetric}
                          </div>
                        </div>
                      </div>
                    );
                  })}
                </div>
              </div>
            </div>
          </div>
        )}
      </div>
    </section>
  );
}
