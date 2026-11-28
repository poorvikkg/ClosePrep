"use client";

import React, { useState } from "react";
import Link from "next/link";
import { ArrowUpRight, CheckCircle2 } from "lucide-react";
import { FAMOUS_COMPANIES } from "@/components/company-logos";
import { TechBadge } from "@/components/ui/tech-badge";
import { CornerCrosshairs } from "@/components/ui/corner-crosshairs";
import { CardDotPattern, DotCluster } from "@/components/ui/card-dots";
import { ImagePlaceholder } from "@/components/ui/image-placeholder";

export function RecruiterShowcaseSection() {
  const [filterTier, setFilterTier] = useState<string>("all");

  const filteredCompanies =
    filterTier === "all"
      ? FAMOUS_COMPANIES
      : FAMOUS_COMPANIES.filter((c) => {
          if (filterTier === "tier1") return c.tier.includes("Tier-1");
          if (filterTier === "cloud") return c.tier.includes("Cloud") || c.tier.includes("Product");
          if (filterTier === "fintech") return c.tier.includes("FinTech") || c.tier.includes("Quant");
          return true;
        });

  return (
    <section id="recruiters" className="relative bg-white py-12 sm:py-20 lg:py-28 border-b border-black/[0.06] overflow-hidden">
      {/* Background delicate grid */}
      <div
        className="pointer-events-none absolute inset-0 bg-grid-editorial opacity-40 mask-radial-gentle"
        aria-hidden="true"
      />

      <div className="relative max-w-7xl mx-auto px-4 sm:px-8 lg:px-14 space-y-8 sm:space-y-10">
        {/* Section Header */}
        <div className="flex flex-col md:flex-row md:items-end justify-between gap-4 sm:gap-6 pb-6 border-b border-black/[0.06]">
          <div className="space-y-2 sm:space-y-3 max-w-3xl">
            <TechBadge variant="subtle" className="tracking-[0.14em] sm:tracking-[0.18em] text-[10px] sm:text-xs">
              [RECRUITER_STANDARDS] // BENCHMARK MAPPING
            </TechBadge>
            <h2 className="text-2xl sm:text-3xl md:text-4xl lg:text-5xl text-[#04432e] tracking-tight font-normal">
              Tier-1 Recruiter <span className="font-serif italic text-neutral-400">Benchmarks</span>
            </h2>
            <p className="text-xs sm:text-sm md:text-base text-neutral-600 font-sans font-normal leading-relaxed max-w-2xl">
              Curricula and timed OA mock drills reverse-engineered directly from hiring cutoffs at global technology leaders.
            </p>
          </div>

          {/* Filter Pills with Horizontal Touch Scrolling on Mobile */}
          <div className="overflow-x-auto scrollbar-none pb-1 -mx-4 px-4 sm:mx-0 sm:px-0 self-start md:self-auto max-w-full">
            <div className="inline-flex p-1 rounded-full bg-[#FAFAF9] border border-black/[0.06] text-xs font-mono shrink-0 min-w-max">
              {[
                { id: "all", label: "All Companies (12)" },
                { id: "tier1", label: "Tier-1 Product" },
                { id: "cloud", label: "Cloud & Systems" },
                { id: "fintech", label: "Quant & FinTech" },
              ].map((f) => (
                <button
                  key={f.id}
                  type="button"
                  onClick={() => setFilterTier(f.id)}
                  className={`px-3.5 sm:px-4 py-1.5 sm:py-2 rounded-full transition-all duration-200 cursor-pointer font-medium text-[11px] sm:text-xs whitespace-nowrap ${
                    filterTier === f.id
                      ? "bg-[#04432e] text-white shadow-xs"
                      : "text-neutral-500 hover:text-black"
                  }`}
                >
                  {f.label}
                </button>
              ))}
            </div>
          </div>
        </div>

        {/* Vector SVG Logos Grid with Compact High-Prestige Cards */}
        <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-4 gap-3 sm:gap-5">
          {filteredCompanies.map((company) => {
            const LogoComponent = company.Logo;
            return (
              <div
                key={company.id}
                className="group relative bg-[#FAFAF9] border border-black/[0.06] rounded-xl sm:rounded-2xl p-4 sm:p-6 space-y-3 sm:space-y-4 luxury-card flex flex-col justify-between"
              >
                <div className="space-y-2.5 sm:space-y-3">
                  <div className="flex items-center justify-between pb-2 border-b border-black/[0.04]">
                    <div className="text-neutral-900 group-hover:scale-105 transition-transform duration-300 flex items-center h-6 sm:h-7">
                      <LogoComponent size={20} className="text-black" />
                    </div>
                    <span className="font-mono text-[8px] sm:text-[9px] uppercase tracking-wider text-neutral-400 bg-white border border-black/[0.04] px-1.5 sm:px-2 py-0.5 rounded-full truncate max-w-[90px] sm:max-w-none">
                      {company.tier}
                    </span>
                  </div>

                  <div className="space-y-0.5 sm:space-y-1">
                    <h3 className="font-sans font-medium text-sm sm:text-base text-[#04432e] tracking-tight">
                      {company.name}
                    </h3>
                    <p className="font-sans text-[11px] sm:text-xs text-neutral-600 leading-relaxed font-normal">
                      {company.focus}
                    </p>
                  </div>
                </div>

                <div className="pt-2 border-t border-black/[0.04] flex items-center justify-between font-mono text-[9px] sm:text-[10px] text-neutral-400">
                  <span className="truncate">{company.oaPlatform}</span>
                  <ArrowUpRight className="w-3 h-3 group-hover:translate-x-0.5 group-hover:-translate-y-0.5 transition-transform shrink-0" />
                </div>
              </div>
            );
          })}
        </div>

        {/* Lab & Assessment Image Showcase */}
        <div className="pt-4 grid grid-cols-1 md:grid-cols-2 gap-8">
          <ImagePlaceholder
            label="In-Person Engineering College Computer Lab Session"
            category="CAMPUS_SYNTHESIS"
            aspect="16/9"
            caption="Students engaging in live code synthesis on empty screens in institutional labs."
          />
          <ImagePlaceholder
            label="Placement Officer Diagnostic Scorecard & Review"
            category="TPO_ANALYTICS"
            aspect="16/9"
            caption="Training and Placement Officers analyzing standardized cohort diagnostic scorecards."
          />
        </div>
      </div>
    </section>
  );
}
