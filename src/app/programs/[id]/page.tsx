import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import { ArrowLeft, ArrowRight } from "lucide-react";
import { SiteHeader } from "@/components/site-header";
import { SiteFooter } from "@/components/site-footer";
import { TRAINING_TOPICS } from "@/lib/programs";
import { CornerCrosshairs } from "@/components/ui/corner-crosshairs";
import { CardDotPattern, DotCluster } from "@/components/ui/card-dots";
import { BookingSection } from "@/components/home/booking-section";
import { ProgramInteractiveExplorer } from "@/components/programs/program-interactive-explorer";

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

      <main className="min-h-screen bg-[#fcfcfa] pb-16">
        {/* Breadcrumb */}
        <div className="mx-auto max-w-7xl px-4 pt-6 pb-4 sm:px-8 sm:pt-8 sm:pb-6 lg:px-14">
          <Link
            href="/programs"
            className="inline-flex items-center gap-2 font-mono text-xs text-neutral-500 transition-colors hover:text-[#04432e]"
          >
            <ArrowLeft className="h-3.5 w-3.5" />
            <span>Return to All Topics</span>
          </Link>
        </div>

        {/* Hero Banner + Interactive Explorer */}
        <section className="mx-auto max-w-7xl px-4 pb-12 sm:px-8 lg:px-14">
          <div className="group relative space-y-8 overflow-hidden rounded-3xl border border-[#04432e]/12 bg-white p-6 shadow-2xs sm:p-10 lg:p-14">
            <CardDotPattern />
            <CornerCrosshairs size="md" />

            <div className="relative z-10 flex flex-col justify-between gap-6 border-b border-[#04432e]/10 pb-6 lg:flex-row lg:items-start">
              <div className="max-w-3xl space-y-3">
                <div className="flex flex-wrap items-center gap-2 font-mono text-xs">
                  <span className="rounded-full border border-[#04432e]/15 bg-[#eff4f1] px-3 py-1 text-[10px] font-semibold uppercase tracking-wider text-[#04432e]">
                    TOPIC [{topic.number}]
                  </span>
                  <span className="rounded-full border border-[#04432e]/10 bg-[#fcfcfa] px-3 py-1 font-mono text-xs text-neutral-600">
                    Lead: {topic.leadInstructor}
                  </span>
                  <DotCluster rows={2} cols={3} />
                </div>

                <h1 className="text-3xl font-semibold tracking-tight text-[#111a16] sm:text-5xl lg:text-6xl">
                  {topic.title}
                </h1>

                <p className="pt-1 text-sm leading-relaxed text-neutral-600 sm:text-base">
                  {topic.summary}
                </p>
              </div>

              <div className="flex w-full shrink-0 flex-col gap-3 font-mono text-xs sm:w-auto sm:flex-row lg:flex-col">
                <a
                  href="#contact"
                  className="inline-flex w-full items-center justify-center gap-2 rounded-full bg-[#04432e] px-7 py-3.5 text-center font-medium uppercase tracking-[0.14em] text-white transition-all hover:bg-[#033222] sm:w-auto"
                >
                  <span>Book 2-Day Trial</span>
                  <ArrowRight className="h-3.5 w-3.5" />
                </a>
              </div>
            </div>

            <div className="relative z-10">
              <ProgramInteractiveExplorer topic={topic} />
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
