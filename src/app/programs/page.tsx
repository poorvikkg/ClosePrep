import type { Metadata } from "next";
import Link from "next/link";
import { ArrowRight, ArrowUpRight, Clock, CheckCircle2 } from "lucide-react";
import { SiteHeader } from "@/components/site-header";
import { SiteFooter } from "@/components/site-footer";
import { YearPackagesSection } from "@/components/home/year-packages-section";
import { TRAINING_PROGRAMS } from "@/lib/programs";
import { TechBadge } from "@/components/ui/tech-badge";
import { CornerCrosshairs } from "@/components/ui/corner-crosshairs";
import { CardDotPattern, DotCluster } from "@/components/ui/card-dots";
import { FAMOUS_COMPANIES } from "@/components/company-logos";
import { ImagePlaceholder } from "@/components/ui/image-placeholder";

export const metadata: Metadata = {
  title: "Core Curricula & Syllabi · ClosePrep",
  description:
    "Six industry-calibrated engineering tracks built for campus placements: DSA, Software Engineering, AI/ML, DBMS, System Design, and Aptitude.",
};

const SIX_PROGRAM_CARDS = [
  {
    id: "dsa-problem-solving",
    number: "01",
    tag: "OA_CP_ALGORITHMS",
    title: "Data Structures & Algorithms",
    points: [
      { tag: "CP", description: "Competitive programming, Codeforces drills & rating escalation" },
      { tag: "OA", description: "Timed online assessments with stringent memory & runtime cutoffs" },
      { tag: "Core", description: "Foundational structures, recursion, dynamic programming & graphs" },
    ],
  },
  {
    id: "software-development",
    number: "02",
    tag: "FULLSTACK_SYSTEMS",
    title: "Full-Stack Software Engineering",
    points: [
      { tag: "Frontend", description: "Modern React, state architecture, TypeScript & performance profiling" },
      { tag: "Backend", description: "Scalable Node.js / Go APIs, relational Postgres schemas & auth" },
      { tag: "DevOps", description: "Git workflows, Docker containers & production cloud CI/CD" },
    ],
  },
  {
    id: "ai-ml",
    number: "03",
    tag: "APPLIED_AI_KAGGLE",
    title: "Applied Machine Learning & AI",
    points: [
      { tag: "Core ML", description: "Feature engineering, regression, ensembles & gradient boosting" },
      { tag: "Deep Learning", description: "PyTorch neural networks, computer vision & transformer architectures" },
      { tag: "Applied AI", description: "Modern LLM fine-tuning, vector databases & production RAG pipelines" },
    ],
  },
  {
    id: "sql-dbms",
    number: "04",
    tag: "DATA_ENGINEERING",
    title: "DBMS & Database Architecture",
    points: [
      { tag: "Complex SQL", description: "Window functions, recursive CTEs, query plan optimization" },
      { tag: "Internals", description: "Relational modeling, normalization, ACID isolation & locking" },
      { tag: "Performance", description: "B-Tree indexing, execution plan profiling & storage engines" },
    ],
  },
  {
    id: "system-design",
    number: "05",
    tag: "HLD_LLD_SCALE",
    title: "High-Scale System Design",
    points: [
      { tag: "LLD", description: "Low-level design, SOLID principles, design patterns & clean code" },
      { tag: "HLD", description: "Microservices architecture, distributed caching, rate limiters & queues" },
      { tag: "Scale", description: "Database sharding, CAP theorem trade-offs & consensus protocols" },
    ],
  },
  {
    id: "aptitude-reasoning",
    number: "06",
    tag: "SCREENING_DRILLS",
    title: "Quantitative Aptitude & Logic",
    points: [
      { tag: "Quant", description: "Speed mental arithmetic, probability, combinatorics & shortcuts" },
      { tag: "Logical", description: "Deductive syllogisms, puzzle synthesis & analytical reasoning" },
      { tag: "Screening", description: "Company-specific OA patterns & rapid elimination drills" },
    ],
  },
];

export default function ProgramsPage() {
  return (
    <>
      <SiteHeader active="programs" />

      <main className="min-h-screen bg-white">
        {/* Hero Section with Vast Breathing Room */}
        <section className="relative border-b border-black/[0.06] bg-[#FAFAF9] py-12 sm:py-20 lg:py-28 overflow-hidden">
          <div
            className="pointer-events-none absolute inset-0 bg-grid-editorial opacity-50 mask-radial-gentle"
            aria-hidden="true"
          />

          <div className="relative max-w-7xl mx-auto px-4 sm:px-8 lg:px-14 space-y-8 sm:space-y-12">
            <div className="max-w-3xl space-y-3 sm:space-y-4">
              <TechBadge variant="subtle" className="tracking-[0.14em] sm:tracking-[0.18em] text-[10px] sm:text-xs">
                [TRACKS] // CURRICULAR ARCHITECTURE
              </TechBadge>
              <h1 className="text-3xl sm:text-5xl lg:text-7xl font-normal text-[#04432e] tracking-tight leading-[1.08]">
                Six Specialized <br />
                <span className="font-serif italic text-neutral-400">Engineering Tracks</span>
              </h1>
              <p className="text-xs sm:text-sm md:text-base text-neutral-600 leading-relaxed font-sans font-normal pt-1">
                Engineered specifically for engineering college cohorts to conquer technical online assessments, live coding rounds, and system design interviews.
              </p>
            </div>

            {/* Six Program Cards Grid with Immense Breathing Room */}
            <div className="grid grid-cols-1 lg:grid-cols-2 gap-6 lg:gap-10">
              {SIX_PROGRAM_CARDS.map((program) => (
                <Link
                  key={program.id}
                  href={`/programs/${program.id}`}
                  className="group relative bg-white border border-black/[0.06] hover:border-black rounded-2xl sm:rounded-3xl p-6 sm:p-10 lg:p-12 flex flex-col justify-between overflow-hidden luxury-card space-y-6 sm:space-y-8"
                >
                  <CardDotPattern />
                  <CornerCrosshairs size="md" />

                  {/* Top: Micro Monospace Index + Dot Cluster + Arrow */}
                  <div className="relative z-10 flex items-center justify-between">
                    <div className="flex items-center gap-3">
                      <span className="font-serif italic text-3xl text-neutral-300 group-hover:text-black transition-colors">
                        {program.number}
                      </span>
                      <DotCluster rows={2} cols={3} />
                    </div>

                    <div className="w-10 h-10 rounded-full bg-neutral-50 border border-black/[0.06] group-hover:bg-[#04432e] group-hover:text-white text-neutral-800 flex items-center justify-center transition-all duration-300">
                      <ArrowUpRight className="w-4 h-4 transition-transform group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
                    </div>
                  </div>

                  {/* Heading & Points */}
                  <div className="relative z-10 space-y-6">
                    <div className="space-y-2">
                      <span className="font-mono text-[10px] font-semibold uppercase tracking-[0.18em] text-neutral-400">
                        {program.tag}
                      </span>
                      <h2 className="text-2xl sm:text-3xl font-normal text-[#04432e] tracking-tight group-hover:underline decoration-1 underline-offset-4">
                        {program.title}
                      </h2>
                    </div>

                    <div className="space-y-3 font-mono text-xs">
                      {program.points.map((pt, i) => (
                        <div key={i} className="flex items-start gap-3">
                          <span className="inline-block px-2.5 py-1 rounded font-mono font-semibold bg-neutral-100 text-neutral-900 border border-black/[0.05] shrink-0 min-w-[75px] text-center text-[10px] mt-0.5">
                            {pt.tag}
                          </span>
                          <span className="text-neutral-600 font-sans text-sm font-normal leading-relaxed">
                            {pt.description}
                          </span>
                        </div>
                      ))}
                    </div>
                  </div>

                  {/* Bottom link */}
                  <div className="relative z-10 pt-6 border-t border-black/[0.05] flex items-center justify-between text-xs font-mono font-medium text-black">
                    <span className="tracking-wider uppercase">Inspect Detailed Syllabus &amp; Modules</span>
                    <ArrowRight className="w-3.5 h-3.5 transition-transform group-hover:translate-x-1" />
                  </div>
                </Link>
              ))}
            </div>

            {/* Recruiter Calibration Strip & Vector Logos */}
            <div className="pt-12 border-t border-black/[0.06] space-y-6">
              <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
                <span className="font-mono text-xs font-semibold uppercase tracking-[0.16em] text-neutral-500">
                  Target Recruiter Calibration Profiles:
                </span>
                <span className="font-mono text-[11px] text-neutral-400 uppercase tracking-widest">
                  Online Assessments &amp; Technical Interviews
                </span>
              </div>

              <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-6 gap-4">
                {FAMOUS_COMPANIES.slice(0, 6).map((c) => {
                  const Logo = c.Logo;
                  return (
                    <div
                      key={c.id}
                      className="bg-white border border-black/[0.06] rounded-2xl p-4 flex items-center gap-3 luxury-card"
                    >
                      <Logo size={20} className="text-black shrink-0" />
                      <div className="min-w-0">
                        <span className="font-sans text-xs font-medium text-neutral-900 block truncate">
                          {c.name}
                        </span>
                        <span className="font-mono text-[9px] text-neutral-400 block truncate">
                          {c.calibratedTrack}
                        </span>
                      </div>
                    </div>
                  );
                })}
              </div>
            </div>

            {/* Showcase Image Placeholder */}
            <div className="pt-4">
              <ImagePlaceholder
                label="College Computer Laboratory Core Training Workshop"
                category="CURRICULA_LAB_DELIVERY"
                aspect="21/9"
                caption="Engineering students writing real code on empty screens during a live lab workshop."
              />
            </div>
          </div>
        </section>

        {/* Detailed Breakdown Section */}
        <section className="py-12 sm:py-20 lg:py-28 border-b border-black/[0.06]">
          <div className="max-w-7xl mx-auto px-4 sm:px-8 lg:px-14 space-y-8 sm:space-y-12">
            <div className="max-w-3xl space-y-3 sm:space-y-4">
              <TechBadge variant="outline" className="tracking-[0.14em] sm:tracking-[0.18em] text-[10px] sm:text-xs">
                [SPECIFICATIONS] // MODULE DETAILS
              </TechBadge>
              <h2 className="text-2xl sm:text-4xl lg:text-5xl text-[#04432e] tracking-tight font-normal">
                Curriculum <span className="font-serif italic text-neutral-400">Deep Dives</span>
              </h2>
              <p className="text-xs sm:text-sm md:text-base text-neutral-600 font-sans font-normal leading-relaxed">
                Review the core objectives, recommended laboratory duration, tools, and hands-on deliverables for each curriculum track.
              </p>
            </div>

            <div className="space-y-8 sm:space-y-12">
              {TRAINING_PROGRAMS.map((prog, idx) => (
                <div
                  key={prog.id}
                  id={prog.id}
                  className="group relative bg-[#FAFAF9] border border-black/[0.06] rounded-2xl sm:rounded-3xl p-5 sm:p-8 lg:p-12 space-y-8 scroll-mt-24 luxury-card overflow-hidden"
                >
                  <CardDotPattern />
                  <CornerCrosshairs size="md" />

                  {/* Header Row */}
                  <div className="relative z-10 flex flex-col lg:flex-row lg:items-start justify-between gap-8 pb-8 border-b border-black/[0.06]">
                    <div className="space-y-4 max-w-3xl">
                      <div className="flex flex-wrap items-center gap-3 font-mono text-xs">
                        <span className="font-serif italic text-2xl text-neutral-400">
                          [0{idx + 1}]
                        </span>
                        <span className="font-semibold bg-white text-black border border-black/[0.06] px-3 py-1 rounded-full text-[10px] uppercase tracking-wider">
                          {prog.badge}
                        </span>
                        <span className="text-neutral-500 flex items-center gap-1.5 text-xs font-mono">
                          <Clock className="w-3.5 h-3.5 text-neutral-700" />
                          {prog.recommendedDuration}
                        </span>
                        <DotCluster rows={2} cols={3} />
                      </div>

                      <h3 className="text-2xl sm:text-4xl font-normal text-[#04432e] tracking-tight">
                        {prog.title}
                      </h3>

                      <p className="text-sm sm:text-base text-neutral-600 leading-relaxed font-sans font-normal">
                        {prog.detailedOverview}
                      </p>
                    </div>

                    <div className="flex flex-col sm:flex-row lg:flex-col gap-3 shrink-0 font-mono text-xs">
                      <Link
                        href={`/programs/${prog.id}`}
                        className="bg-[#04432e] hover:bg-[#033423] text-white font-medium uppercase tracking-[0.14em] px-6 py-3 rounded-full transition-all text-center inline-flex items-center justify-center gap-2"
                      >
                        <span>Full Track View</span>
                        <ArrowRight className="w-3.5 h-3.5" />
                      </Link>
                      <Link
                        href={`/contact?program=${prog.id}`}
                        className="bg-white hover:bg-neutral-50 text-neutral-900 border border-black/[0.08] hover:border-black font-medium uppercase tracking-[0.14em] px-6 py-3 rounded-full transition-colors text-center"
                      >
                        Schedule Free Pilot
                      </Link>
                    </div>
                  </div>

                  {/* 3-Column Specifications Grid with Spacious Breathing Room */}
                  <div className="relative z-10 grid grid-cols-1 md:grid-cols-3 gap-8 pt-2">
                    <div className="space-y-2">
                      <span className="font-mono text-[10px] font-semibold uppercase tracking-widest text-neutral-400 block">
                        Target Cohort:
                      </span>
                      <p className="font-sans text-sm text-neutral-800 leading-relaxed">
                        {prog.targetAudience}
                      </p>
                    </div>

                    <div className="space-y-2">
                      <span className="font-mono text-[10px] font-semibold uppercase tracking-widest text-neutral-400 block">
                        Lab Environment &amp; Tools:
                      </span>
                      <p className="font-mono text-xs text-neutral-800 leading-relaxed bg-white p-3 rounded-xl border border-black/[0.05]">
                        {prog.prerequisites}
                      </p>
                    </div>

                    <div className="space-y-2">
                      <span className="font-mono text-[10px] font-semibold uppercase tracking-widest text-neutral-400 block">
                        Placement Outcome Target:
                      </span>
                      <p className="font-sans text-sm text-neutral-800 leading-relaxed">
                        {prog.description}
                      </p>
                    </div>
                  </div>

                  {/* Modules List with Ample Padding */}
                  <div className="relative z-10 pt-4 space-y-4">
                    <span className="font-mono text-xs font-semibold uppercase tracking-[0.16em] text-neutral-400 block">
                      Curriculum Units ({prog.curriculumBreakdown.length} Units):
                    </span>
                    <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                      {prog.curriculumBreakdown.map((unit, mi) => (
                        <div
                          key={mi}
                          className="bg-white border border-black/[0.05] rounded-2xl p-6 space-y-2"
                        >
                          <div className="flex items-center justify-between font-mono text-xs">
                            <span className="font-semibold text-black">
                              Unit 0{mi + 1}: {unit.title}
                            </span>
                            <span className="text-neutral-400 text-[10px] uppercase">Interactive Lab</span>
                          </div>
                          <p className="text-xs text-neutral-600 font-sans leading-relaxed">
                            {unit.subtopics.join(" · ")}
                          </p>
                          <div className="pt-1 text-[11px] font-mono text-neutral-500">
                            Deliverable: {unit.handsOnLab}
                          </div>
                        </div>
                      ))}
                    </div>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </section>

        {/* 4-Year Progression Section Embedded */}
        <YearPackagesSection />
      </main>

      <SiteFooter />
    </>
  );
}
