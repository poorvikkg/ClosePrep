import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import { ArrowLeft, ArrowRight, CheckCircle2 } from "lucide-react";
import { SiteHeader } from "@/components/site-header";
import { SiteFooter } from "@/components/site-footer";
import { TRAINING_TOPICS } from "@/lib/programs";
import { TechBadge } from "@/components/ui/tech-badge";
import { CornerCrosshairs } from "@/components/ui/corner-crosshairs";
import { CardDotPattern, DotCluster } from "@/components/ui/card-dots";
import { BookingSection } from "@/components/home/booking-section";

interface ProgramPageProps {
  params: Promise<{ id: string }>;
}

export async function generateStaticParams() {
  return TRAINING_TOPICS.map((topic) => ({
    id: topic.id,
  }));
}

export async function generateMetadata({
  params,
}: ProgramPageProps): Promise<Metadata> {
  const { id } = await params;
  const topic = TRAINING_TOPICS.find((t) => t.id === id);

  if (!topic) {
    return {
      title: "Topic Not Found · ClosePrep",
    };
  }

  return {
    title: `${topic.title} · ClosePrep Curriculum`,
    description: topic.summary,
  };
}

export default async function ProgramDetailPage({ params }: ProgramPageProps) {
  const { id } = await params;
  const topic = TRAINING_TOPICS.find((t) => t.id === id);

  if (!topic) {
    notFound();
  }

  return (
    <>
      <SiteHeader />

      <main className="min-h-screen bg-white pb-16">
        {/* Breadcrumb */}
        <div className="max-w-7xl mx-auto px-4 sm:px-8 lg:px-14 pt-6 pb-4 sm:pt-8 sm:pb-6">
          <Link
            href="/#topics"
            className="inline-flex items-center gap-2 font-mono text-xs text-neutral-500 hover:text-[#04432e] transition-colors"
          >
            <ArrowLeft className="w-3.5 h-3.5" />
            <span>Return to All Topics</span>
          </Link>
        </div>

        {/* Hero Banner */}
        <section className="max-w-7xl mx-auto px-4 sm:px-8 lg:px-14 pb-12">
          <div className="group relative bg-[#FAFAF9] border border-black/[0.08] rounded-2xl sm:rounded-3xl p-6 sm:p-10 lg:p-14 space-y-8 luxury-card overflow-hidden">
            <CardDotPattern />
            <CornerCrosshairs size="md" />

            <div className="relative z-10 flex flex-col lg:flex-row lg:items-start justify-between gap-6 pb-6 border-b border-black/[0.06]">
              <div className="space-y-3 max-w-3xl">
                <div className="flex flex-wrap items-center gap-2 font-mono text-xs">
                  <span className="font-semibold bg-white text-[#04432e] border border-black/[0.08] px-3 py-1 rounded-full uppercase tracking-wider text-[10px]">
                    TOPIC [{topic.number}]
                  </span>
                  <span className="text-neutral-500 bg-white border border-black/[0.06] px-3 py-1 rounded-full text-xs font-mono">
                    Lead: {topic.leadInstructor}
                  </span>
                  <DotCluster rows={2} cols={3} />
                </div>

                <h1 className="text-3xl sm:text-5xl lg:text-6xl font-normal text-[#04432e] tracking-tight leading-[1.08]">
                  {topic.title}
                </h1>

                <p className="text-sm sm:text-base text-neutral-600 leading-relaxed font-sans font-normal pt-1">
                  {topic.summary}
                </p>
              </div>

              <div className="flex flex-col sm:flex-row lg:flex-col gap-3 shrink-0 font-mono text-xs w-full sm:w-auto">
                <a
                  href="#contact"
                  className="bg-[#04432e] hover:bg-[#033423] text-white font-medium uppercase tracking-[0.14em] px-7 py-3.5 rounded-full transition-all text-center inline-flex items-center justify-center gap-2 w-full sm:w-auto"
                >
                  <span>Book 2-Day Trial</span>
                  <ArrowRight className="w-3.5 h-3.5" />
                </a>
              </div>
            </div>

            {/* Trial Scope vs Full-Time Scope Grid */}
            <div className="relative z-10 grid grid-cols-1 md:grid-cols-2 gap-6">
              <div className="bg-white border border-black/[0.06] rounded-2xl p-6 sm:p-8 space-y-3">
                <span className="font-mono text-xs uppercase tracking-widest text-[#04432e] font-semibold block">
                  // 2-DAY FREE TRIAL SCOPE
                </span>
                <p className="text-xs sm:text-sm text-neutral-700 leading-relaxed font-sans">
                  {topic.trialCoverage}
                </p>
              </div>

              <div className="bg-white border border-black/[0.06] rounded-2xl p-6 sm:p-8 space-y-3">
                <span className="font-mono text-xs uppercase tracking-widest text-neutral-400 font-semibold block">
                  // FULL-TIME SEMESTER SCOPE
                </span>
                <p className="text-xs sm:text-sm text-neutral-600 leading-relaxed font-sans">
                  {topic.fullTimeCoverage}
                </p>
              </div>
            </div>

            {/* Key Skills */}
            <div className="relative z-10 pt-4 border-t border-black/[0.05] space-y-3">
              <span className="font-mono text-[11px] uppercase tracking-widest text-neutral-400 font-semibold block">
                Core Competencies Covered:
              </span>
              <div className="flex flex-wrap gap-2">
                {topic.keySkills.map((skill, idx) => (
                  <span
                    key={idx}
                    className="bg-white border border-black/[0.06] text-neutral-800 text-xs font-mono px-3 py-1 rounded-md"
                  >
                    {skill}
                  </span>
                ))}
              </div>
            </div>
          </div>
        </section>

        {/* Booking Form Anchor */}
        <BookingSection />
      </main>

      <SiteFooter />
    </>
  );
}
