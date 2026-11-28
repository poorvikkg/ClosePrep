"use client";

import { useState } from "react";
import Link from "next/link";
import { Terminal, ShieldCheck, Target, ArrowRight, CheckCircle2, Code2, BarChart2, Layers } from "lucide-react";
import { TechBadge } from "@/components/ui/tech-badge";
import { CornerCrosshairs } from "@/components/ui/corner-crosshairs";
import { CardDotPattern, DotCluster } from "@/components/ui/card-dots";

export function ExecutivePillarsHub() {
  const [activeTab, setActiveTab] = useState<"pedagogy" | "rigor" | "pilot">("pedagogy");

  return (
    <section id="pedagogy" className="relative bg-white py-12 sm:py-20 lg:py-28 border-b border-black/[0.06] overflow-hidden">
      <div
        className="pointer-events-none absolute inset-0 bg-grid-editorial opacity-40 mask-radial-gentle"
        aria-hidden="true"
      />

      <div className="relative max-w-7xl mx-auto px-4 sm:px-8 lg:px-14 space-y-8 sm:space-y-10">
        {/* Header */}
        <div className="flex flex-col md:flex-row md:items-end justify-between gap-4 sm:gap-6 pb-6 border-b border-black/[0.06]">
          <div className="space-y-2 sm:space-y-3 max-w-3xl">
            <TechBadge variant="subtle" className="tracking-[0.14em] sm:tracking-[0.18em] text-[10px] sm:text-xs">
              [METHODOLOGY_HUB] // INSTITUTIONAL CONVICTIONS
            </TechBadge>
            <h2 className="text-2xl sm:text-3xl md:text-4xl lg:text-5xl text-[#04432e] tracking-tight font-normal">
              The Architecture of <span className="font-serif italic text-neutral-400">ClosePrep</span>
            </h2>
            <p className="text-xs sm:text-sm md:text-base text-neutral-600 font-sans font-normal leading-relaxed max-w-2xl">
              Engineered to replace passive theory lectures with contest-grade code construction, verified placement diagnostics, and zero-risk campus trials.
            </p>
          </div>

          {/* 3 Executive Tabs with Horizontal Touch Scrolling on Mobile */}
          <div className="overflow-x-auto scrollbar-none pb-1 -mx-4 px-4 sm:mx-0 sm:px-0 self-start md:self-auto max-w-full">
            <div className="inline-flex p-1 sm:p-1.5 rounded-full bg-[#FAFAF9] border border-black/[0.06] text-xs font-mono shrink-0 min-w-max">
              {[
                { id: "pedagogy", label: "01 Code-First Pedagogy" },
                { id: "rigor", label: "02 Placement Cutoffs" },
                { id: "pilot", label: "03 Free Pilot Protocol" },
              ].map((tab) => (
                <button
                  key={tab.id}
                  type="button"
                  onClick={() => setActiveTab(tab.id as any)}
                  className={`px-3.5 sm:px-5 py-2 sm:py-2.5 rounded-full transition-all duration-300 cursor-pointer font-medium text-[11px] sm:text-xs whitespace-nowrap ${
                    activeTab === tab.id
                      ? "bg-[#04432e] text-white shadow-xs"
                      : "text-neutral-500 hover:text-black"
                  }`}
                >
                  {tab.label}
                </button>
              ))}
            </div>
          </div>
        </div>

        {/* Tab 1: Code-First Pedagogy */}
        {activeTab === "pedagogy" && (
          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            {[
              {
                icon: Terminal,
                num: "01",
                label: "COMPETITIVE MASTERY",
                title: "Contest-Grade Instructors",
                desc: "Sessions led exclusively by active Codeforces Masters, ICPC World Finalists, and senior software mentors who build live code in computer labs.",
              },
              {
                icon: Code2,
                num: "02",
                label: "EMPTY SCREEN PROTOCOL",
                title: "100% Empty Screen Synthesis",
                desc: "Zero slide presentations. Every concept begins on a blank IDE buffer with live problem decomposition, algorithmic defense, and test case execution.",
              },
              {
                icon: Layers,
                num: "03",
                label: "RELATABLE PEER LEADERSHIP",
                title: "Eliminating Classroom Fear",
                desc: "Students learn directly from high-achieving peers who recently conquered the exact same campus recruitment journey, sparking active participation.",
              },
            ].map((item, idx) => {
              const Icon = item.icon;
              return (
                <div
                  key={idx}
                  className="group relative bg-[#FAFAF9] border border-black/[0.06] rounded-3xl p-8 sm:p-10 space-y-6 luxury-card flex flex-col justify-between"
                >
                  <CardDotPattern />
                  <CornerCrosshairs size="sm" />

                  <div className="relative z-10 space-y-6">
                    <div className="flex items-center justify-between">
                      <div className="w-12 h-12 rounded-2xl bg-white border border-black/[0.06] flex items-center justify-center text-black">
                        <Icon className="w-5 h-5 stroke-[1.5]" />
                      </div>
                      <span className="font-serif italic text-3xl text-neutral-300 group-hover:text-black transition-colors">
                        {item.num}
                      </span>
                    </div>

                    <div className="space-y-2">
                      <span className="font-mono text-[10px] uppercase tracking-widest text-neutral-400 font-semibold block">
                        {item.label}
                      </span>
                      <h3 className="font-sans font-normal text-xl text-[#04432e] tracking-tight">
                        {item.title}
                      </h3>
                      <p className="text-sm text-neutral-600 leading-relaxed font-sans font-normal">
                        {item.desc}
                      </p>
                    </div>
                  </div>
                </div>
              );
            })}
          </div>
        )}

        {/* Tab 2: Placement Cutoffs & Rigor */}
        {activeTab === "rigor" && (
          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            {[
              {
                icon: Target,
                num: "01",
                label: "TIMED ASSESSMENT DRILLS",
                title: "Hiring Benchmark Cutoffs",
                desc: "Weekly online coding round simulations testing runtime limits, memory constraints, and edge case traps from Tier-1 product recruiters.",
              },
              {
                icon: BarChart2,
                num: "02",
                label: "EXECUTIVE TPO REPORTS",
                title: "Granular Batch Diagnostics",
                desc: "Placement officers receive automated attendance logs, problem submission percentiles, and hiring readiness audits after every session.",
              },
              {
                icon: ShieldCheck,
                num: "03",
                label: "ZERO FABRICATED CLAIMS",
                title: "Strict Institutional Ethics",
                desc: "We never manufacture artificial placement promises or fake corporate logos. Our sole metric is building verifiable technical competence.",
              },
            ].map((item, idx) => {
              const Icon = item.icon;
              return (
                <div
                  key={idx}
                  className="group relative bg-[#FAFAF9] border border-black/[0.06] rounded-3xl p-8 sm:p-10 space-y-6 luxury-card flex flex-col justify-between"
                >
                  <CardDotPattern />
                  <CornerCrosshairs size="sm" />

                  <div className="relative z-10 space-y-6">
                    <div className="flex items-center justify-between">
                      <div className="w-12 h-12 rounded-2xl bg-white border border-black/[0.06] flex items-center justify-center text-black">
                        <Icon className="w-5 h-5 stroke-[1.5]" />
                      </div>
                      <span className="font-serif italic text-3xl text-neutral-300 group-hover:text-black transition-colors">
                        {item.num}
                      </span>
                    </div>

                    <div className="space-y-2">
                      <span className="font-mono text-[10px] uppercase tracking-widest text-neutral-400 font-semibold block">
                        {item.label}
                      </span>
                      <h3 className="font-sans font-normal text-xl text-[#04432e] tracking-tight">
                        {item.title}
                      </h3>
                      <p className="text-sm text-neutral-600 leading-relaxed font-sans font-normal">
                        {item.desc}
                      </p>
                    </div>
                  </div>
                </div>
              );
            })}
          </div>
        )}

        {/* Tab 3: Free Pilot Protocol */}
        {activeTab === "pilot" && (
          <div className="grid grid-cols-1 md:grid-cols-4 gap-6">
            {[
              {
                step: "01",
                label: "DISCOVERY",
                title: "Share Academic Objectives",
                desc: "Inform us of your student batch, semester calendar, and desired curriculum track.",
              },
              {
                step: "02",
                label: "CALIBRATION",
                title: "Select an Introductory Domain",
                desc: "Choose any single domain for the in-lab evaluation workshop.",
              },
              {
                step: "03",
                label: "LAB EXECUTION",
                title: "Live Campus Delivery",
                desc: "Our trainers conduct an empty-screen live coding masterclass directly in your labs.",
              },
              {
                step: "04",
                label: "TPO REVIEW",
                title: "Evaluate Student Response",
                desc: "Review feedback and student diagnostics before any institutional budget allocation.",
              },
            ].map((item, idx) => (
              <div
                key={idx}
                className="group relative bg-[#FAFAF9] border border-black/[0.06] rounded-3xl p-7 space-y-4 luxury-card flex flex-col justify-between"
              >
                <CardDotPattern />
                <CornerCrosshairs size="sm" />

                <div className="relative z-10 space-y-4">
                  <div className="flex items-center justify-between">
                    <span className="font-mono text-[10px] uppercase tracking-wider text-neutral-400 font-semibold">
                      PHASE [{item.step}]
                    </span>
                    <DotCluster rows={2} cols={2} />
                  </div>

                  <div className="space-y-2">
                    <h4 className="font-sans font-normal text-lg text-black tracking-tight leading-snug">
                      {item.title}
                    </h4>
                    <p className="text-xs sm:text-sm text-neutral-600 leading-relaxed font-sans font-normal">
                      {item.desc}
                    </p>
                  </div>
                </div>
              </div>
            ))}
          </div>
        )}

        {/* Bottom Banner */}
        <div className="pt-6 border-t border-black/[0.06] flex flex-col sm:flex-row sm:items-center justify-between gap-6">
          <p className="text-sm text-neutral-600 font-sans max-w-xl">
            Everything is transparent, documented, and aligned with your college timetable.
          </p>

          <Link
            href="/contact"
            className="group bg-[#04432e] hover:bg-[#033423] text-white text-xs font-mono font-medium uppercase tracking-[0.14em] px-8 py-3.5 rounded-full transition-all inline-flex items-center gap-2 shrink-0"
          >
            <span>Schedule Campus Pilot</span>
            <ArrowRight className="w-3.5 h-3.5" />
          </Link>
        </div>
      </div>
    </section>
  );
}
