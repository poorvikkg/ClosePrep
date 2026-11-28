import type { Metadata } from "next";
import Link from "next/link";
import { ArrowRight } from "lucide-react";
import { SiteHeader } from "@/components/site-header";
import { SiteFooter } from "@/components/site-footer";
import { FOUNDER_PHILOSOPHY } from "@/lib/founders";
import { TechBadge } from "@/components/ui/tech-badge";
import { CornerCrosshairs } from "@/components/ui/corner-crosshairs";
import { CardDotPattern, DotCluster } from "@/components/ui/card-dots";
import { ImagePlaceholder } from "@/components/ui/image-placeholder";
import { FAMOUS_COMPANIES } from "@/components/company-logos";

export const metadata: Metadata = {
  title: "About ClosePrep · Faculty & Pedagogy",
  description:
    "Taught by Codeforces Masters, CodeChef 5-Star coders, ICPC finalists, and hackathon champions. Code-first technical training delivered directly on college campuses.",
};

const AUTHORITY_METRICS = [
  { metric: "CF Master", label: "Codeforces Rating" },
  { metric: "5-Star", label: "CodeChef Division 1" },
  { metric: "Top 0.5%", label: "LeetCode Global Rank" },
  { metric: "ICPC", label: "Regional Finalists" },
  { metric: "Winners", label: "National Hackathons" },
  { metric: "Champions", label: "Product Ideathons" },
  { metric: "Ranked", label: "Kaggle ML Experts" },
  { metric: "100%", label: "Live Code on Screen" },
];

const PEDAGOGY_PILLARS = [
  {
    num: "01",
    label: "CODE_FIRST_SYNTHESIS",
    title: "Live Code on Empty Screens",
    description:
      "Zero pre-written slide decks. Trainers write code from scratch on empty buffers, demonstrating live problem decomposition, algorithmic thought processes, and edge case defense.",
  },
  {
    num: "02",
    label: "OA_CALIBRATION",
    title: "Current Recruiter OAs",
    description:
      "Training calibrated directly to current Tier-1 online assessment patterns, speed cutoffs, and platform constraints across HackerRank, CodeSignal, and Mettl.",
  },
  {
    num: "03",
    label: "PEER_MENTORSHIP",
    title: "Relatable Peer Leadership",
    description:
      "Students learn directly from high-achieving engineering peers who recently conquered the exact same campus recruitment journey, eliminating classroom fear and hesitation.",
  },
];

const DOMAINS = [
  {
    tag: "PROTOTYPING",
    title: "Hackathons & Ideathons",
    description:
      "Rapid 24-hour MVP building, full-stack prototypes, clean Git workflows, and winning architectural presentation pitches.",
  },
  {
    tag: "APPLIED_MODELS",
    title: "Applied AI & Kaggle ML",
    description:
      "Feature engineering, PyTorch neural networks, practical LLM integrations, and reproducible predictive pipelines.",
  },
  {
    tag: "ALGORITHMS_CP",
    title: "Algorithms & CP",
    description:
      "Pattern recognition, advanced data structures, graph traversal, dynamic programming, and speed OA defense.",
  },
  {
    tag: "CLOUD_SYSTEMS",
    title: "Full-Stack Systems",
    description:
      "Production web applications, REST/GraphQL APIs, relational schemas, Docker containers, and cloud deployments.",
  },
  {
    tag: "ARCHITECTURE",
    title: "System Design (LLD & HLD)",
    description:
      "OOP design patterns, SOLID principles, caching strategies, load balancers, and scalable microservices architectures.",
  },
  {
    tag: "SCREENING_DRILLS",
    title: "Placement Aptitude",
    description:
      "Speed-solving math shortcuts, logical deduction puzzles, pattern recognition, and timed screening test elimination strategies.",
  },
];

export default function AboutPage() {
  return (
    <>
      <SiteHeader active="about" />

      <main className="bg-white min-h-screen py-12 sm:py-20 lg:py-28 text-[#04432e]">
        <div className="max-w-7xl mx-auto px-4 sm:px-8 lg:px-14 space-y-12 sm:space-y-20">
          {/* Hero Section with Vast Breathing Room */}
          <div className="space-y-3 sm:space-y-5 flex flex-col items-center text-center max-w-4xl mx-auto">
            <TechBadge variant="subtle" className="tracking-[0.14em] sm:tracking-[0.18em] text-[10px] sm:text-xs">
              [FACULTY] // INSTRUCTOR BENCHMARK
            </TechBadge>

            <h1 className="text-3xl sm:text-5xl lg:text-7xl font-normal text-[#04432e] tracking-tight leading-[1.08]">
              Instructors with Verifiable <br />
              <span className="font-serif italic text-neutral-400">Competitive Pedigree</span>
            </h1>

            <p className="text-xs sm:text-sm md:text-base text-neutral-600 max-w-2xl leading-relaxed font-sans font-normal pt-1">
              Taught by Codeforces Masters, ICPC World Finalists, and senior full-stack architects who write and benchmark live code in real computer labs.
            </p>
          </div>

          {/* Authority Metrics Ledger with Editorial Spacing */}
          <div className="relative bg-[#FAFAF9] border border-black/[0.06] rounded-2xl sm:rounded-3xl p-5 sm:p-10 lg:p-14 overflow-hidden">
            <CardDotPattern />
            <CornerCrosshairs size="md" />

            <div className="relative z-10 space-y-6 sm:space-y-8">
              <div className="flex items-center justify-between border-b border-black/[0.06] pb-3 sm:pb-4">
                <span className="font-mono text-[10px] sm:text-xs uppercase tracking-widest text-neutral-400">
                  // COLLECTIVE INSTRUCTOR BENCHMARKS
                </span>
                <DotCluster rows={2} cols={3} />
              </div>

              <div className="grid grid-cols-2 md:grid-cols-4 gap-4 sm:gap-8">
                {AUTHORITY_METRICS.map((item, idx) => (
                  <div key={idx} className="space-y-1">
                    <span className="font-serif italic text-2xl sm:text-4xl text-black block tracking-tight">
                      {item.metric}
                    </span>
                    <span className="font-mono text-[10px] sm:text-xs text-neutral-500 uppercase tracking-wider block">
                      {item.label}
                    </span>
                  </div>
                ))}
              </div>
            </div>
          </div>

          {/* Core Pedagogy Pillars with Breathing Room */}
          <div className="space-y-12">
            <div className="max-w-3xl space-y-3">
              <TechBadge variant="outline" className="tracking-[0.18em]">
                [METHODOLOGY] // INSTRUCTION METHODOLOGY
              </TechBadge>
              <h2 className="text-3xl sm:text-5xl font-normal text-[#04432e] tracking-tight">
                Our Educational <span className="font-serif italic text-neutral-400">Convictions</span>
              </h2>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
              {PEDAGOGY_PILLARS.map((item, idx) => (
                <div
                  key={idx}
                  className="group relative bg-[#FAFAF9] border border-black/[0.06] rounded-3xl p-8 sm:p-10 space-y-6 luxury-card flex flex-col justify-between"
                >
                  <CardDotPattern />
                  <CornerCrosshairs size="sm" />

                  <div className="relative z-10 flex items-center justify-between">
                    <span className="font-serif italic text-4xl text-neutral-300 group-hover:text-black transition-colors">
                      {item.num}
                    </span>
                    <DotCluster rows={2} cols={2} />
                  </div>

                  <div className="relative z-10 space-y-2">
                    <span className="font-mono text-[10px] font-semibold uppercase tracking-[0.16em] text-neutral-400">
                      {item.label}
                    </span>
                    <h3 className="text-xl font-normal text-black tracking-tight leading-snug">
                      {item.title}
                    </h3>
                  </div>

                  <p className="relative z-10 text-sm text-neutral-600 leading-relaxed font-sans font-normal">
                    {item.description}
                  </p>
                </div>
              ))}
            </div>
          </div>

          {/* Technical Domains Grid */}
          <div className="space-y-12">
            <div className="max-w-3xl space-y-3">
              <TechBadge variant="subtle" className="tracking-[0.18em]">
                [DOMAINS] // INSTRUCTION FOOTPRINT
              </TechBadge>
              <h2 className="text-3xl sm:text-5xl font-normal text-[#04432e] tracking-tight">
                Technical Training <span className="font-serif italic text-neutral-400">Footprint</span>
              </h2>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
              {DOMAINS.map((domain, idx) => (
                <div
                  key={idx}
                  className="group relative bg-white border border-black/[0.06] rounded-3xl p-8 space-y-4 luxury-card"
                >
                  <span className="font-mono text-[10px] font-semibold uppercase tracking-[0.16em] text-neutral-400 block">
                    {domain.tag}
                  </span>
                  <h3 className="text-lg font-medium text-black tracking-tight">
                    {domain.title}
                  </h3>
                  <p className="text-sm text-neutral-600 leading-relaxed font-sans font-normal">
                    {domain.description}
                  </p>
                </div>
              ))}
            </div>
          </div>

          {/* Faculty Lab Mentoring Image Showcase */}
          <div className="pt-2">
            <ImagePlaceholder
              label="Live Faculty Whiteboard & Code Synthesis Session"
              category="FACULTY_LAB_DISPATCH"
              aspect="21/9"
              caption="Our competitive programmers working through dynamic programming state transitions on screen."
            />
          </div>

          {/* Founder Philosophy Quote Section with Editorial Serif */}
          <div className="relative bg-[#FAFAF9] border border-black/[0.08] rounded-3xl p-12 sm:p-20 text-center space-y-6 overflow-hidden">
            <CardDotPattern />
            <CornerCrosshairs size="md" />

            <div className="relative z-10 font-mono text-[11px] uppercase tracking-[0.2em] text-neutral-400">
              [FOUNDING PHILOSOPHY]
            </div>

            <blockquote className="relative z-10 font-serif italic text-2xl sm:text-4xl text-[#04432e] max-w-3xl mx-auto leading-relaxed font-normal">
              &ldquo;{FOUNDER_PHILOSOPHY.quote}&rdquo;
            </blockquote>

            <p className="relative z-10 text-sm sm:text-base text-neutral-600 font-sans max-w-xl mx-auto leading-relaxed pt-2">
              {FOUNDER_PHILOSOPHY.highlights[0]?.description}
            </p>
          </div>

          {/* CTA Bar */}
          <div className="pt-8 text-center space-y-6">
            <h3 className="text-2xl sm:text-3xl font-normal text-black tracking-tight">
              Bring Contest-Grade Training to Your College
            </h3>
            <div>
              <Link
                href="/contact"
                className="group bg-[#04432e] hover:bg-[#033423] text-white text-xs font-mono font-medium uppercase tracking-[0.14em] px-8 py-4 rounded-full transition-all duration-300 shadow-sm inline-flex items-center gap-3"
              >
                <span>Request a Free Pilot Session</span>
                <ArrowRight className="w-3.5 h-3.5" />
              </Link>
            </div>
          </div>
        </div>
      </main>

      <SiteFooter />
    </>
  );
}
