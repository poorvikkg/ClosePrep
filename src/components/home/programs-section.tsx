import Link from "next/link";
import { ArrowUpRight } from "lucide-react";
import { TRAINING_PROGRAMS } from "@/lib/programs";
import { ProgramIcon } from "@/components/program-icon";
import { TechBadge } from "@/components/ui/tech-badge";
import { CornerCrosshairs } from "@/components/ui/corner-crosshairs";
import { CardDotPattern, DotCluster } from "@/components/ui/card-dots";

const PROGRAM_DESC: Record<string, string> = {
  "dsa-problem-solving": "Arrays, dynamic programming, graphs, and timed online assessment drills designed for FAANG/Tier-1 screening.",
  "software-development": "Production TypeScript, React, Node.js, relational PostgreSQL schemas, and containerized cloud deployment.",
  "ai-ml": "Applied statistics, Pandas data pipelines, XGBoost modeling, deep neural networks with PyTorch, and Kaggle-style workflows.",
  "sql-dbms": "Advanced query optimization, ACID isolation levels, window aggregations, execution plan profiling, and database internals.",
  "system-design": "Distributed caching, rate limiters, message queues, SOLID object-oriented architecture, and real-world high-load trade-offs.",
  "aptitude-reasoning": "Speed mental arithmetic, deductive syllogisms, pattern recognition, and company-specific aptitude assessment protocols.",
};

export function ProgramsSection() {
  return (
    <section className="relative bg-[#FAFAF9] py-12 sm:py-20 lg:py-28 border-b border-black/[0.06] overflow-hidden">
      {/* Background Dots */}
      <div
        className="pointer-events-none absolute inset-0 bg-dots-editorial opacity-50 mask-radial-gentle"
        aria-hidden="true"
      />

      <div className="relative max-w-7xl mx-auto px-4 sm:px-8 lg:px-14 space-y-8 sm:space-y-12">
        {/* Section Header with Typographic Contrast & Breathing Room */}
        <div className="flex flex-col md:flex-row md:items-end justify-between gap-6 pb-6 sm:pb-8 border-b border-black/[0.06]">
          <div className="space-y-2 sm:space-y-3 max-w-3xl">
            <TechBadge variant="subtle" className="tracking-[0.14em] sm:tracking-[0.18em] text-[10px] sm:text-xs">
              [SPEC_V2.6] // COMPREHENSIVE CURRICULA
            </TechBadge>
            <h2 className="text-2xl sm:text-4xl lg:text-5xl text-[#04432e] tracking-tight font-normal">
              Six Placement-Calibrated <span className="font-serif italic text-neutral-400">Curricula</span>
            </h2>
            <p className="text-xs sm:text-sm md:text-base text-neutral-600 leading-relaxed font-sans font-normal max-w-2xl">
              Practical, syllabus-aligned tracks engineered for computer engineering labs, covering core technical screening and high-bar product engineering interviews.
            </p>
          </div>

          <Link
            href="/programs"
            className="group font-mono text-xs font-semibold uppercase tracking-[0.14em] text-black hover:opacity-70 transition-opacity inline-flex items-center gap-2 shrink-0 border-b border-black pb-1 self-start md:self-auto"
          >
            <span>All Syllabi &amp; Modules</span>
            <ArrowUpRight className="w-3.5 h-3.5 transition-transform duration-200 group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
          </Link>
        </div>

        {/* Spacious 3x2 Grid with Generous Padding & Font Mix */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-5 sm:gap-8">
          {TRAINING_PROGRAMS.map((program, index) => (
            <Link
              key={program.id}
              href={`/programs/${program.id}`}
              className="group relative bg-white rounded-2xl sm:rounded-3xl border border-black/[0.06] p-5 sm:p-8 flex flex-col justify-between overflow-hidden luxury-card"
            >
              {/* Internal ambient dot texture */}
              <CardDotPattern />
              <CornerCrosshairs size="sm" />

              <div className="relative z-10 space-y-8">
                {/* Top: Micro Monospace Index + Dot Cluster + Action Button */}
                <div className="flex items-center justify-between">
                  <div className="flex items-center gap-3">
                    <span className="font-mono text-xs font-semibold tracking-widest text-neutral-400 group-hover:text-black transition-colors">
                      [0{index + 1}]
                    </span>
                    <DotCluster rows={2} cols={3} />
                  </div>

                  <div className="w-9 h-9 rounded-full bg-neutral-50 border border-black/[0.06] group-hover:bg-[#04432e] group-hover:text-white text-neutral-800 flex items-center justify-center transition-all duration-300">
                    <ArrowUpRight className="w-4 h-4 transition-transform duration-300 group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
                  </div>
                </div>

                {/* Icon & High-Contrast Typography */}
                <div className="space-y-4">
                  <div className="w-14 h-14 rounded-2xl bg-[#FAFAF9] border border-black/[0.06] flex items-center justify-center text-black transition-all duration-300 group-hover:border-black/20">
                    <ProgramIcon name={program.iconName} className="w-6 h-6 stroke-[1.5]" />
                  </div>

                  <div className="space-y-2">
                    <div className="font-mono text-[11px] font-semibold uppercase tracking-[0.16em] text-neutral-400 group-hover:text-neutral-900 transition-colors">
                      {program.badge}
                    </div>
                    <h3 className="text-2xl font-normal text-[#04432e] tracking-tight group-hover:underline decoration-1 underline-offset-4">
                      {program.title}
                    </h3>
                  </div>

                  <p className="text-sm text-neutral-600 leading-relaxed font-sans font-normal">
                    {PROGRAM_DESC[program.id]}
                  </p>
                </div>
              </div>

              {/* Bottom Specs with Minimalist Monospace Contrast */}
              <div className="relative z-10 pt-8 mt-8 border-t border-black/[0.05] flex items-center justify-between text-xs font-mono text-neutral-400">
                <span>{program.recommendedDuration.toUpperCase()}</span>
                <span className="group-hover:text-black transition-colors">EXPLORE &rarr;</span>
              </div>
            </Link>
          ))}
        </div>
      </div>
    </section>
  );
}
