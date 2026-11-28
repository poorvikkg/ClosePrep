import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import {
  ArrowLeft,
  ArrowRight,
  Clock,
  Terminal,
  Target,
  Wrench,
} from "lucide-react";
import { SiteHeader } from "@/components/site-header";
import { SiteFooter } from "@/components/site-footer";
import { TRAINING_PROGRAMS } from "@/lib/programs";
import { TechBadge } from "@/components/ui/tech-badge";
import { CornerCrosshairs } from "@/components/ui/corner-crosshairs";
import { CardDotPattern, DotCluster } from "@/components/ui/card-dots";
import { FAMOUS_COMPANIES } from "@/components/company-logos";
import { ImagePlaceholder } from "@/components/ui/image-placeholder";

interface ProgramPageProps {
  params: Promise<{ id: string }>;
}

export async function generateStaticParams() {
  return TRAINING_PROGRAMS.map((program) => ({
    id: program.id,
  }));
}

export async function generateMetadata({
  params,
}: ProgramPageProps): Promise<Metadata> {
  const { id } = await params;
  const program = TRAINING_PROGRAMS.find((p) => p.id === id);

  if (!program) {
    return {
      title: "Program Not Found",
    };
  }

  return {
    title: `${program.title} · ClosePrep Curriculum`,
    description: program.description,
  };
}

export default async function ProgramDetailPage({ params }: ProgramPageProps) {
  const { id } = await params;
  const program = TRAINING_PROGRAMS.find((p) => p.id === id);

  if (!program) {
    notFound();
  }

  return (
    <>
      <SiteHeader active="programs" />

      <main className="min-h-screen bg-white pb-16 sm:pb-24">
        {/* Breadcrumb Navigation with Breathing Room */}
        <div className="max-w-7xl mx-auto px-4 sm:px-8 lg:px-14 pt-6 pb-4 sm:pt-8 sm:pb-6">
          <Link
            href="/programs"
            className="inline-flex items-center gap-2 font-mono text-xs text-neutral-500 hover:text-black transition-colors"
          >
            <ArrowLeft className="w-3.5 h-3.5" />
            <span>Return to Curricula Overview</span>
          </Link>
        </div>

        {/* Hero Banner with Vast Breathing Room */}
        <section className="max-w-7xl mx-auto px-4 sm:px-8 lg:px-14 pb-10 sm:pb-16">
          <div className="group relative bg-[#FAFAF9] border border-black/[0.06] rounded-2xl sm:rounded-3xl p-5 sm:p-8 lg:p-14 space-y-8 sm:space-y-12 luxury-card overflow-hidden">
            <CardDotPattern />
            <CornerCrosshairs size="md" />

            <div className="relative z-10 flex flex-col lg:flex-row lg:items-start justify-between gap-6 sm:gap-10 pb-6 sm:pb-10 border-b border-black/[0.06]">
              <div className="space-y-3 sm:space-y-5 max-w-3xl">
                <div className="flex flex-wrap items-center gap-2 sm:gap-3 font-mono text-xs">
                  <span className="font-semibold bg-white text-black border border-black/[0.08] px-3 py-1 rounded-full uppercase tracking-wider text-[10px]">
                    {program.badge}
                  </span>
                  <span className="text-neutral-500 bg-white border border-black/[0.06] px-3 py-1 rounded-full text-xs font-mono">
                    Lab Quota: {program.recommendedDuration}
                  </span>
                  <DotCluster rows={2} cols={3} />
                </div>

                <h1 className="text-2xl sm:text-4xl lg:text-6xl font-normal text-[#04432e] tracking-tight leading-[1.12]">
                  {program.title}
                </h1>

                <p className="text-xs sm:text-sm md:text-base text-neutral-600 leading-relaxed font-sans font-normal pt-1">
                  {program.detailedOverview}
                </p>
              </div>

              <div className="flex flex-col sm:flex-row lg:flex-col gap-3 shrink-0 font-mono text-xs w-full sm:w-auto">
                <Link
                  href={`/contact?program=${program.id}`}
                  className="bg-[#04432e] hover:bg-[#033423] text-white font-medium uppercase tracking-[0.14em] px-7 py-3.5 sm:py-4 rounded-full transition-all duration-300 shadow-sm hover:shadow-md text-center inline-flex items-center justify-center gap-2 w-full sm:w-auto"
                >
                  <span>Request Free Pilot</span>
                  <ArrowRight className="w-3.5 h-3.5" />
                </Link>

                <Link
                  href="/for-colleges"
                  className="bg-white hover:bg-neutral-50 text-neutral-900 border border-black/[0.08] hover:border-black font-medium uppercase tracking-[0.14em] px-7 py-3.5 sm:py-4 rounded-full transition-colors text-center w-full sm:w-auto"
                >
                  Institutional Blueprint
                </Link>
              </div>
            </div>

            {/* Quick Specs Grid with Generous Padding */}
            <div className="relative z-10 grid grid-cols-1 md:grid-cols-3 gap-5 sm:gap-8">
              <div className="relative bg-white border border-black/[0.06] rounded-xl sm:rounded-2xl p-5 sm:p-8 space-y-3">
                <div className="flex items-center justify-between pb-2 border-b border-black/[0.04]">
                  <div className="flex items-center gap-2 font-mono text-xs font-semibold text-black uppercase tracking-wider">
                    <Target className="w-4 h-4 stroke-[1.5]" />
                    <span>Target Cohorts</span>
                  </div>
                  <DotCluster rows={2} cols={2} />
                </div>
                <p className="text-sm text-neutral-700 leading-relaxed font-sans">
                  {program.targetAudience}
                </p>
                <div className="pt-2 text-xs font-mono text-neutral-400">
                  Prerequisites: {program.prerequisites}
                </div>
              </div>

              <div className="relative bg-white border border-black/[0.06] rounded-2xl p-8 space-y-3">
                <div className="flex items-center justify-between pb-2 border-b border-black/[0.04]">
                  <div className="flex items-center gap-2 font-mono text-xs font-semibold text-black uppercase tracking-wider">
                    <Wrench className="w-4 h-4 stroke-[1.5]" />
                    <span>Tech Stack &amp; Tools</span>
                  </div>
                  <DotCluster rows={2} cols={2} />
                </div>
                <div className="flex flex-wrap gap-2 pt-1 font-mono text-xs">
                  {program.toolsAndTech.map((tool) => (
                    <span
                      key={tool}
                      className="bg-neutral-100 text-neutral-900 border border-black/[0.05] px-3 py-1 rounded-md text-xs font-medium"
                    >
                      {tool}
                    </span>
                  ))}
                </div>
              </div>

              <div className="relative bg-white border border-black/[0.06] rounded-xl sm:rounded-2xl p-5 sm:p-8 space-y-3">
                <div className="flex items-center justify-between pb-2 border-b border-black/[0.04]">
                  <div className="flex items-center gap-2 font-mono text-xs font-semibold text-black uppercase tracking-wider">
                    <Terminal className="w-4 h-4 stroke-[1.5]" />
                    <span>Capstone Deliverable</span>
                  </div>
                  <DotCluster rows={2} cols={2} />
                </div>
                <p className="text-xs sm:text-sm text-neutral-700 leading-relaxed font-sans">
                  {program.sampleProject}
                </p>
              </div>
            </div>

            {/* Recruiter Calibration Strip with Accurate Vector Logos */}
            <div className="relative z-10 pt-4 border-t border-black/[0.05] space-y-3 sm:space-y-4">
              <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-1 text-xs font-mono text-neutral-400">
                <span className="uppercase tracking-[0.14em] sm:tracking-[0.16em] font-semibold text-neutral-600 text-[10px] sm:text-xs">
                  Target Recruiter Benchmarks for this Track:
                </span>
                <span className="hidden sm:inline text-[11px] uppercase tracking-wider">
                  Verified Online Assessment Cutoffs
                </span>
              </div>

              <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-6 gap-2.5 sm:gap-4">
                {FAMOUS_COMPANIES.slice(0, 6).map((c) => {
                  const Logo = c.Logo;
                  return (
                    <div
                      key={c.id}
                      className="bg-white border border-black/[0.05] rounded-xl p-2.5 sm:p-3 flex items-center gap-2.5 sm:gap-3 luxury-card"
                    >
                      <Logo size={18} className="text-black shrink-0" />
                      <div className="min-w-0">
                        <span className="font-sans text-xs font-medium text-neutral-900 block truncate">
                          {c.name}
                        </span>
                        <span className="font-mono text-[9px] text-neutral-400 block truncate">
                          {c.tier}
                        </span>
                      </div>
                    </div>
                  );
                })}
              </div>
            </div>
          </div>
        </section>

        {/* Laboratory Execution Showcase Image Placeholder */}
        <div className="max-w-7xl mx-auto px-4 sm:px-8 lg:px-14 pb-8 sm:pb-12">
          <ImagePlaceholder
            label={`${program.title} · Campus Laboratory Session`}
            category="CURRICULUM_SYNTHESIS"
            aspect="21/9"
            caption={`College lab environment during live coding and debugging drills for ${program.title}.`}
          />
        </div>

        {/* Year-Wise Learning Stages with Immense Breathing Room */}
        {program.yearWiseLearning && program.yearWiseLearning.length > 0 && (
          <section className="max-w-7xl mx-auto px-4 sm:px-8 lg:px-14 py-10 sm:py-16 space-y-8 sm:space-y-12">
            <div className="max-w-3xl space-y-2 sm:space-y-3">
              <TechBadge variant="subtle" className="tracking-[0.14em] sm:tracking-[0.18em] text-[10px] sm:text-xs">
                [YEAR_PROGRESSION] // COMPOUNDING SKILL MATRIX
              </TechBadge>
              <h2 className="text-2xl sm:text-4xl lg:text-5xl font-normal text-[#04432e] tracking-tight">
                Year-by-Year Curriculum <span className="font-serif italic text-neutral-400">Milestones</span>
              </h2>
              <p className="text-xs sm:text-sm md:text-base text-neutral-600 font-sans font-normal leading-relaxed">
                How student capability compounds semester by semester from 1st Year foundations to 4th Year placement readiness.
              </p>
            </div>

            <div className="grid grid-cols-1 lg:grid-cols-2 gap-5 sm:gap-8">
              {program.yearWiseLearning.map((stage) => (
                <div
                  key={stage.yearNumber}
                  className="group relative bg-[#FAFAF9] border border-black/[0.06] rounded-2xl sm:rounded-3xl p-5 sm:p-8 space-y-5 sm:space-y-6 flex flex-col justify-between luxury-card"
                >
                  <CardDotPattern />
                  <CornerCrosshairs size="sm" />

                  <div className="relative z-10 space-y-4">
                    <div className="flex items-baseline justify-between border-b border-black/[0.05] pb-4">
                      <div>
                        <span className="font-mono text-xs text-neutral-400 uppercase tracking-widest block mb-1">
                          Phase 0{stage.yearNumber}
                        </span>
                        <span className="font-serif italic text-2xl sm:text-3xl text-black">
                          {stage.yearName}
                        </span>
                      </div>
                      <div className="flex items-center gap-3">
                        <span className="font-mono text-xs text-neutral-500 bg-white px-3 py-1 rounded-full border border-black/[0.04]">
                          {stage.recommendedHours}
                        </span>
                        <DotCluster rows={2} cols={2} />
                      </div>
                    </div>

                    <h3 className="text-lg font-medium text-black tracking-tight font-sans">
                      {stage.title}
                    </h3>

                    <p className="text-sm text-neutral-600 leading-relaxed font-sans font-normal">
                      {stage.focus}
                    </p>

                    <div className="pt-2 space-y-2">
                      <span className="text-[11px] font-mono font-semibold text-neutral-400 uppercase tracking-[0.16em] block">
                        Target Topics Covered:
                      </span>
                      <ul className="space-y-1.5 text-sm text-neutral-700 font-sans">
                        {stage.keyTopics.map((topic, ti) => (
                          <li key={ti} className="flex items-start gap-2">
                            <span className="w-1.5 h-1.5 rounded-full bg-black/60 mt-2 shrink-0" />
                            <span>{topic}</span>
                          </li>
                        ))}
                      </ul>
                    </div>
                  </div>

                  <div className="relative z-10 pt-4 border-t border-black/[0.05] space-y-3 font-mono text-xs">
                    <div className="text-neutral-700 font-sans text-xs leading-relaxed">
                      <span className="font-mono text-[10px] uppercase tracking-wider text-neutral-400 block mb-1">
                        Lab Deliverable:
                      </span>
                      {stage.handsOnDeliverable}
                    </div>
                    <div className="p-3 rounded-xl bg-white border border-black/[0.05] text-black font-semibold text-xs">
                      Target Benchmark: {stage.targetMetric}
                    </div>
                  </div>
                </div>
              ))}
            </div>
          </section>
        )}

        {/* Modules Breakdown Section */}
        <section className="max-w-7xl mx-auto px-6 sm:px-10 lg:px-14 py-16 space-y-12">
          <div className="max-w-3xl space-y-3">
            <TechBadge variant="outline" className="tracking-[0.18em]">
              [SYLLABUS] // MODULE BY MODULE BREAKDOWN
            </TechBadge>
            <h2 className="text-3xl sm:text-5xl font-normal text-[#04432e] tracking-tight">
              Detailed Syllabus <span className="font-serif italic text-neutral-400">Specifications</span>
            </h2>
            <p className="text-base text-neutral-600 font-sans font-normal leading-relaxed">
              Every class follows a strict hands-on progression calibrated for computer engineering laboratories.
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            {program.curriculumBreakdown.map((unit, mi) => (
              <div
                key={mi}
                className="bg-white border border-black/[0.06] rounded-3xl p-8 space-y-3 luxury-card"
              >
                <div className="flex items-center justify-between font-mono text-xs pb-2 border-b border-black/[0.04]">
                  <span className="font-semibold text-black">
                    Unit 0{mi + 1}: {unit.title}
                  </span>
                  <span className="text-neutral-400 text-[10px] uppercase">Interactive Lab</span>
                </div>
                <p className="text-sm text-neutral-600 font-sans font-normal leading-relaxed">
                  {unit.subtopics.join(" · ")}
                </p>
                <div className="pt-2 text-xs font-mono text-neutral-500">
                  Deliverable: {unit.handsOnLab}
                </div>
              </div>
            ))}
          </div>

          {/* Bottom Pilot Invitation */}
          <div className="pt-8">
            <div className="bg-[#FAFAF9] border border-black/[0.06] rounded-3xl p-8 sm:p-12 flex flex-col md:flex-row md:items-center justify-between gap-6">
              <div className="space-y-2 max-w-xl">
                <h3 className="text-xl font-medium text-black tracking-tight">
                  Schedule a Free Pilot in {program.title}
                </h3>
                <p className="text-sm text-neutral-600 font-sans font-normal">
                  Experience a complete introductory workshop on your campus computer lab with zero budget allocation.
                </p>
              </div>
              <Link
                href={`/contact?program=${program.id}`}
                className="bg-[#04432e] hover:bg-[#033423] text-white text-xs font-mono font-medium uppercase tracking-[0.14em] px-8 py-4 rounded-full transition-all shrink-0 inline-flex items-center gap-2"
              >
                <span>Book Campus Pilot</span>
                <ArrowRight className="w-3.5 h-3.5" />
              </Link>
            </div>
          </div>
        </section>
      </main>

      <SiteFooter />
    </>
  );
}
