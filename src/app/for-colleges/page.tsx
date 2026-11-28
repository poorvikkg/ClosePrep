import type { Metadata } from "next";
import Link from "next/link";
import { ArrowRight, MapPin } from "lucide-react";
import { SiteHeader } from "@/components/site-header";
import { SiteFooter } from "@/components/site-footer";
import { PilotProcessSection } from "@/components/home/why-sections";
import { INDIAN_ENGINEERING_COLLEGES } from "@/lib/colleges";
import { FAMOUS_COMPANIES } from "@/components/company-logos";
import { TechBadge } from "@/components/ui/tech-badge";
import { CornerCrosshairs } from "@/components/ui/corner-crosshairs";
import { CardDotPattern, DotCluster } from "@/components/ui/card-dots";
import { ImagePlaceholder } from "@/components/ui/image-placeholder";

export const metadata: Metadata = {
  title: "For Colleges & Placement Cells · ClosePrep",
  description:
    "Institutional campus training partnership blueprint for engineering colleges across India. Zero financial risk, transparent TPO diagnostic scorecards, and exam-safe scheduling.",
};

export default function ForCollegesPage() {
  const sampleColleges = INDIAN_ENGINEERING_COLLEGES.slice(0, 12);

  return (
    <>
      <SiteHeader active="for-colleges" />

      <main className="bg-white min-h-screen text-[#04432e]">
        {/* Hero Section with Vast Breathing Room */}
        <section className="relative border-b border-black/[0.06] bg-[#FAFAF9] py-12 sm:py-20 lg:py-28 overflow-hidden">
          <div
            className="pointer-events-none absolute inset-0 bg-grid-editorial opacity-50 mask-radial-gentle"
            aria-hidden="true"
          />

          <div className="relative max-w-7xl mx-auto px-4 sm:px-8 lg:px-14 space-y-8 sm:space-y-12 text-center flex flex-col items-center">
            <TechBadge variant="subtle" className="tracking-[0.14em] sm:tracking-[0.18em] text-[10px] sm:text-xs">
              [INSTITUTIONAL] // PLACEMENT CELL BLUEPRINT
            </TechBadge>

            <div className="space-y-3 sm:space-y-5 max-w-4xl mx-auto">
              <h1 className="text-3xl sm:text-5xl lg:text-7xl font-normal text-[#04432e] tracking-tight leading-[1.08]">
                Campus Placement Acceleration for <br />
                <span className="font-serif italic text-neutral-400">Engineering Institutions</span>
              </h1>

              <p className="text-xs sm:text-sm md:text-base text-neutral-600 max-w-3xl mx-auto leading-relaxed font-sans font-normal pt-1">
                Practical, code-first technical training delivered directly in your college computer labs.
                Engineered to accelerate placement conversion, crack product company online assessments, and lift median salary packages.
              </p>
            </div>

            <div className="flex flex-col sm:flex-row items-center justify-center gap-3 sm:gap-5 pt-1 font-mono text-xs w-full sm:w-auto">
              <Link
                href="/contact"
                className="group bg-[#04432e] hover:bg-[#033423] text-white font-medium uppercase tracking-[0.14em] px-7 py-3.5 sm:py-4 rounded-full transition-all duration-300 shadow-sm hover:shadow-md inline-flex items-center justify-center gap-3 w-full sm:w-auto"
              >
                <span>Partner With Us</span>
                <ArrowRight className="w-3.5 h-3.5 transition-transform duration-300 group-hover:translate-x-1" />
              </Link>

              <Link
                href="/programs"
                className="bg-white hover:bg-neutral-50 text-neutral-900 border border-neutral-300 hover:border-black font-medium uppercase tracking-[0.14em] px-7 py-3.5 sm:py-4 rounded-full transition-colors w-full sm:w-auto text-center"
              >
                Review 6 Core Tracks
              </Link>
            </div>

            {/* Quick Metrics Bar with Generous Padding */}
            <div className="pt-8 sm:pt-12 border-t border-black/[0.08] w-full max-w-5xl grid grid-cols-2 lg:grid-cols-4 gap-3 sm:gap-6 font-mono text-xs text-left">
              {[
                { title: "100% Free", sub: "Introductory Campus Pilot" },
                { title: "Zero Risk", sub: "No Budget Mandate" },
                { title: "Diagnostic", sub: "TPO Benchmark Scorecards" },
                { title: "Exam-Safe", sub: "Academic Calendar Aligned" },
              ].map((item, idx) => (
                <div
                  key={idx}
                  className="group relative p-4 sm:p-6 rounded-xl sm:rounded-2xl bg-white border border-black/[0.06] shadow-xs overflow-hidden luxury-card"
                >
                  <CardDotPattern />
                  <div className="relative z-10 flex items-center justify-between">
                    <span className="font-serif italic text-xl sm:text-2xl text-black">{item.title}</span>
                    <DotCluster rows={2} cols={2} />
                  </div>
                  <div className="relative z-10 text-[9px] sm:text-[11px] uppercase tracking-wider text-neutral-400 mt-2 font-mono">
                    {item.sub}
                  </div>
                </div>
              ))}
            </div>
          </div>
        </section>

        {/* Core Value Pillars with Vast Breathing Room */}
        <section className="py-12 sm:py-20 lg:py-28 border-b border-black/[0.06]">
          <div className="max-w-7xl mx-auto px-4 sm:px-8 lg:px-14 space-y-8 sm:space-y-12">
            <div className="max-w-3xl space-y-3 sm:space-y-4">
              <TechBadge variant="outline" className="tracking-[0.14em] sm:tracking-[0.18em] text-[10px] sm:text-xs">
                [ROI_DRIVERS] // MEASURABLE OUTCOMES
              </TechBadge>
              <h2 className="text-2xl sm:text-4xl lg:text-5xl text-[#04432e] tracking-tight font-normal">
                Engineered for <span className="font-serif italic text-neutral-400">Placement Results</span>
              </h2>
              <p className="text-xs sm:text-sm md:text-base text-neutral-600 font-sans font-normal leading-relaxed max-w-2xl">
                Designed to systematically eliminate the primary screening bottlenecks college placement cells face during national recruitment cycles.
              </p>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
              {[
                {
                  num: "01",
                  tag: "OA_SPEED_CLEARANCE",
                  title: "Online Assessment Cutoff Clearance",
                  desc: "Weekly timed problem-solving matching actual hiring assessment benchmarks from top tech recruiters. Students practice under real OA speed cutoffs and edge case constraints.",
                },
                {
                  num: "02",
                  tag: "DIAGNOSTIC_INSIGHTS",
                  title: "Granular TPO Skill Diagnostics",
                  desc: "Individual student scorecards, attendance logs, and readiness metrics delivered directly to Training & Placement Officers after every evaluation. Transparent visibility into batch capability.",
                },
                {
                  num: "03",
                  tag: "CALENDAR_INTEGRATION",
                  title: "Academic Calendar Synchronization",
                  desc: "Timetables structured seamlessly around internal tests, lab practicals, semester exams, and vacation windows so students never suffer academic overload.",
                },
              ].map((card, idx) => (
                <div
                  key={idx}
                  className="group relative border border-black/[0.06] rounded-3xl p-8 sm:p-10 space-y-6 bg-[#FAFAF9] luxury-card flex flex-col justify-between"
                >
                  <CardDotPattern />
                  <CornerCrosshairs size="sm" />

                  <div className="relative z-10 flex items-center justify-between">
                    <span className="font-serif italic text-4xl text-neutral-300 group-hover:text-black transition-colors">
                      {card.num}
                    </span>
                    <DotCluster rows={2} cols={3} />
                  </div>

                  <div className="relative z-10 space-y-2">
                    <span className="font-mono text-[10px] font-semibold uppercase tracking-[0.16em] text-neutral-400">
                      {card.tag}
                    </span>
                    <h3 className="text-xl font-normal text-black tracking-tight leading-snug">
                      {card.title}
                    </h3>
                  </div>

                  <p className="relative z-10 text-sm text-neutral-600 leading-relaxed font-sans font-normal">
                    {card.desc}
                  </p>
                </div>
              ))}
            </div>
          </div>
        </section>

        {/* Recruiter Benchmarking & Corporate Alignment */}
        <section className="py-28 sm:py-36 border-b border-black/[0.06] bg-white">
          <div className="max-w-7xl mx-auto px-6 sm:px-10 lg:px-14 space-y-16">
            <div className="max-w-3xl space-y-4">
              <TechBadge variant="subtle" className="tracking-[0.18em]">
                [BENCHMARK_PROFILES] // TIER-1 RECRUITER STANDARDS
              </TechBadge>
              <h2 className="text-3xl sm:text-5xl lg:text-6xl text-[#04432e] tracking-tight font-normal">
                Recruiter Alignment &amp; <span className="font-serif italic text-neutral-400">Target Standards</span>
              </h2>
              <p className="text-base text-neutral-600 font-sans font-normal leading-relaxed max-w-2xl">
                We calibrate student coding speed, memory benchmarks, and system design defenses against active online assessment formats used by top recruiting organizations.
              </p>
            </div>

            {/* Vector Logos Grid */}
            <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-6 gap-6">
              {FAMOUS_COMPANIES.slice(0, 6).map((c) => {
                const Logo = c.Logo;
                return (
                  <div
                    key={c.id}
                    className="group bg-[#FAFAF9] border border-black/[0.06] rounded-2xl p-6 flex flex-col items-center text-center justify-between space-y-3 luxury-card"
                  >
                    <div className="text-black group-hover:scale-110 transition-transform duration-300">
                      <Logo size={26} className="text-black" />
                    </div>
                    <div>
                      <span className="font-sans font-medium text-xs text-neutral-900 block">
                        {c.name}
                      </span>
                      <span className="font-mono text-[10px] text-neutral-400 block mt-0.5">
                        {c.tier}
                      </span>
                    </div>
                  </div>
                );
              })}
            </div>

            {/* Lab Image Showcase Placeholder */}
            <div className="pt-4">
              <ImagePlaceholder
                label="Computer Laboratory Proctored Online Assessment Drill"
                category="ON_CAMPUS_LAB_EXPERIENCE"
                aspect="21/9"
                caption="College computer lab session during timed proctored online assessment benchmark simulation."
              />
            </div>
          </div>
        </section>

        {/* Partnership Framework */}
        <section className="bg-[#FAFAF9] py-28 sm:py-36 border-b border-black/[0.06] overflow-hidden">
          <div
            className="pointer-events-none absolute inset-0 bg-grid-editorial opacity-40 mask-radial-gentle"
            aria-hidden="true"
          />

          <div className="relative max-w-7xl mx-auto px-6 sm:px-10 lg:px-14 space-y-16">
            <div className="max-w-3xl space-y-4">
              <TechBadge variant="subtle" className="tracking-[0.18em]">
                [ENGAGEMENT] // 4-STAGE CYCLE
              </TechBadge>
              <h2 className="text-3xl sm:text-5xl lg:text-6xl text-[#04432e] tracking-tight font-normal">
                Institutional Partnership <span className="font-serif italic text-neutral-400">Framework</span>
              </h2>
              <p className="text-base text-neutral-600 font-sans font-normal leading-relaxed max-w-2xl">
                A structured four-stage engagement cycle from initial diagnostic to final recruitment sprints.
              </p>
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-8">
              {[
                {
                  stage: "01",
                  tag: "DIAGNOSTIC",
                  title: "Campus Diagnostic",
                  desc: "Hands-on diagnostic workshop to benchmark student coding baselines, logical reasoning, and speed problem solving.",
                },
                {
                  stage: "02",
                  tag: "TAILORING",
                  title: "Cohort Structuring",
                  desc: "Customized schedules based on batch year (1st to 4th Year), branch specializations, and college semester timelines.",
                },
                {
                  stage: "03",
                  tag: "IMMERSION",
                  title: "Practical Immersion",
                  desc: "80% practical coding with weekly proctored contest benchmarks, live instructor debugging, and code reviews.",
                },
                {
                  stage: "04",
                  tag: "INTERVIEWS",
                  title: "Placement Sprints",
                  desc: "Company-specific OA question archives, mock technical interviews, resume defense, and speed elimination drills.",
                },
              ].map((card, idx) => (
                <div
                  key={idx}
                  className="group relative border border-black/[0.06] rounded-3xl p-8 space-y-4 bg-white luxury-card flex flex-col justify-between"
                >
                  <CardDotPattern />
                  <CornerCrosshairs size="sm" />

                  <div className="relative z-10 flex items-center justify-between">
                    <span className="font-serif italic text-3xl text-neutral-300 group-hover:text-black transition-colors">
                      {card.stage}
                    </span>
                    <DotCluster rows={2} cols={2} />
                  </div>

                  <div className="relative z-10 space-y-2">
                    <span className="font-mono text-[10px] font-semibold uppercase tracking-[0.16em] text-neutral-400">
                      {card.tag}
                    </span>
                    <h4 className="text-lg font-medium text-black tracking-tight">{card.title}</h4>
                    <p className="text-xs sm:text-sm text-neutral-600 leading-relaxed font-sans font-normal">
                      {card.desc}
                    </p>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </section>

        {/* Pilot Process Section Embedded */}
        <PilotProcessSection />

        {/* Delivery Options */}
        <section className="py-28 sm:py-36 border-b border-black/[0.06]">
          <div className="max-w-7xl mx-auto px-6 sm:px-10 lg:px-14 space-y-16">
            <div className="max-w-3xl space-y-4">
              <TechBadge variant="outline" className="tracking-[0.18em]">
                [FORMATS] // DELIVERY FLEXIBILITY
              </TechBadge>
              <h2 className="text-3xl sm:text-5xl lg:text-6xl text-[#04432e] tracking-tight font-normal">
                Flexible Instruction <span className="font-serif italic text-neutral-400">Models</span>
              </h2>
              <p className="text-base text-neutral-600 font-sans font-normal">
                Tailored execution models configured to match your college facilities and academic schedule.
              </p>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
              {[
                {
                  title: "On-Campus Computer Lab Immersion",
                  desc: "In-person computer laboratory workshops and live classroom problem breakdown led directly by our trainers on your college campus.",
                },
                {
                  title: "Live Interactive Digital Labs",
                  desc: "Screen-shared coding instruction, live code reviews, and proctored testing conducted via interactive webinars and digital coding environments.",
                },
                {
                  title: "Hybrid Blended Model",
                  desc: "In-person campus kickoffs combined with continuous weekly online contest drills, mentor office hours, and assessment scorecards.",
                },
              ].map((m, idx) => (
                <div
                  key={idx}
                  className="bg-[#FAFAF9] border border-black/[0.06] rounded-3xl p-8 sm:p-10 space-y-4 luxury-card"
                >
                  <h3 className="text-xl font-normal text-black tracking-tight">{m.title}</h3>
                  <p className="text-sm text-neutral-600 leading-relaxed font-sans font-normal">{m.desc}</p>
                </div>
              ))}
            </div>
          </div>
        </section>

        {/* Indian Engineering Colleges Coverage Directory with Airy Table Layout */}
        <section className="py-28 sm:py-36 bg-[#FAFAF9]">
          <div className="max-w-7xl mx-auto px-6 sm:px-10 lg:px-14 space-y-12">
            <div className="max-w-3xl space-y-3">
              <TechBadge variant="subtle" className="tracking-[0.18em]">
                [COVERAGE] // INSTITUTIONAL DIRECTORY
              </TechBadge>
              <h2 className="text-3xl sm:text-5xl font-normal text-[#04432e] tracking-tight">
                Target Engineering <span className="font-serif italic text-neutral-400">Institutions</span>
              </h2>
              <p className="text-base text-neutral-600 font-sans font-normal leading-relaxed">
                We partner with autonomous universities, state technical colleges, and premier institutes across India.
              </p>
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4">
              {sampleColleges.map((college, idx) => (
                <div
                  key={idx}
                  className="bg-white border border-black/[0.05] rounded-2xl p-6 flex items-start gap-4 luxury-card"
                >
                  <MapPin className="w-4 h-4 text-neutral-400 shrink-0 mt-1 stroke-[1.5]" />
                  <div className="space-y-1">
                    <span className="font-sans font-medium text-sm text-neutral-900 block leading-snug">
                      {college.name}
                    </span>
                    <span className="font-mono text-xs text-neutral-400 block">
                      {college.state}
                    </span>
                  </div>
                </div>
              ))}
            </div>

            <div className="pt-6 text-center">
              <Link
                href="/contact"
                className="font-mono text-xs uppercase tracking-wider text-black font-semibold border-b border-black pb-1 hover:opacity-70 transition-opacity"
              >
                Inquire About Your College Campus &rarr;
              </Link>
            </div>
          </div>
        </section>
      </main>

      <SiteFooter />
    </>
  );
}
