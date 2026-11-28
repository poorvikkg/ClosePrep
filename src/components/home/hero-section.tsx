import Link from "next/link";
import { ArrowRight } from "lucide-react";
import { TechBadge } from "@/components/ui/tech-badge";
import { CornerCrosshairs } from "@/components/ui/corner-crosshairs";
import { AnimatedDots } from "@/components/ui/animated-dots";
import { CardDotPattern, DotCluster } from "@/components/ui/card-dots";

export function HeroSection() {
  const metrics = [
    {
      num: "06",
      label: "Technical Tracks",
      desc: "DSA, Full-Stack, AI/ML, DBMS, System Design & Aptitude",
    },
    {
      num: "100%",
      label: "Live Code Synthesis",
      desc: "Zero slide presentations; taught on empty IDE buffers",
    },
    {
      num: "0.00",
      label: "Campus Pilot Cost",
      desc: "Full introductory session with zero institutional budget",
    },
    {
      num: "24h",
      label: "Diagnostic SLA",
      desc: "Comprehensive benchmark scorecard for placement cells",
    },
  ];

  return (
    <section className="relative overflow-hidden bg-white border-b border-black/[0.06] flex flex-col justify-between pt-10 pb-10 sm:pt-16 sm:pb-14 lg:pt-20 lg:pb-16">
      {/* ── Background Grid & Interactive Dots Matrix ── */}
      <div
        className="pointer-events-none absolute inset-0 bg-grid-editorial opacity-40 mask-radial-gentle"
        aria-hidden="true"
      />
      <AnimatedDots className="opacity-50" />

      {/* ── Main Hero Content with Refined Proportions ── */}
      <div className="relative z-20 max-w-6xl mx-auto px-4 sm:px-8 lg:px-14 flex flex-col items-center text-center">
        {/* Eyebrow Label with High-Touch Typography */}
        <div className="mb-4 sm:mb-6 max-w-full">
          <TechBadge variant="outline" dot={true} className="tracking-[0.10em] sm:tracking-[0.16em] text-[10px] sm:text-xs text-center">
            [SYS_2026] // PLACEMENT-FOCUSED TECHNICAL ACCELERATION
          </TechBadge>
        </div>

        {/* Master Headline: Mix of Sans & Expressive Serif Italic */}
        <div className="space-y-3 sm:space-y-4 max-w-4xl mx-auto">
          <h1 className="text-2xl sm:text-4xl md:text-5xl lg:text-6xl tracking-tight text-[#04432e] leading-[1.12] font-normal">
            Engineering excellence, <br />
            <span className="font-serif italic text-neutral-400">
              synthesized in college labs.
            </span>
          </h1>

          <p className="max-w-2xl mx-auto text-xs sm:text-sm md:text-base text-neutral-600 font-sans font-normal leading-relaxed pt-1 px-1">
            Rigorous technical training designed specifically for engineering colleges across India.
            Competitive Programming, Open-Source Systems, System Design, and Applied AI delivered live on empty screens.
          </p>
        </div>

        {/* Action Controls */}
        <div className="flex flex-col sm:flex-row items-stretch sm:items-center justify-center gap-3 sm:gap-4 pt-6 pb-10 sm:pt-8 sm:pb-14 w-full sm:w-auto">
          <Link
            href="/contact"
            className="group relative bg-[#04432e] hover:bg-[#033423] text-white text-xs font-mono font-medium tracking-[0.14em] uppercase px-7 py-3.5 rounded-full shadow-sm transition-all duration-300 hover:shadow-md inline-flex items-center justify-center gap-2.5 overflow-hidden w-full sm:w-auto"
          >
            <span>Request Free Campus Pilot</span>
            <ArrowRight className="w-3.5 h-3.5 transition-transform duration-300 group-hover:translate-x-1" />
          </Link>

          <Link
            href="/programs"
            className="group bg-white hover:bg-neutral-50 text-neutral-900 border border-neutral-300 hover:border-black text-xs font-mono font-medium tracking-[0.14em] uppercase px-7 py-3.5 rounded-full transition-all duration-300 inline-flex items-center justify-center gap-2 w-full sm:w-auto"
          >
            <span>Explore 6 Curricula</span>
            <ArrowRight className="w-3.5 h-3.5 transition-transform duration-300 group-hover:translate-x-1" />
          </Link>
        </div>

        {/* ── Architectural Ledger Metrics ── */}
        <div className="w-full max-w-5xl pt-6 sm:pt-8 border-t border-black/[0.06] relative">
          <CornerCrosshairs size="md" />

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4 sm:gap-6 text-left">
            {metrics.map((m, idx) => (
              <div
                key={idx}
                className="group relative bg-white/80 border border-black/[0.06] rounded-2xl p-5 sm:p-6 luxury-card"
              >
                <CardDotPattern />
                <div className="relative z-10 flex flex-col justify-between h-full space-y-3">
                  <div className="flex items-baseline justify-between border-b border-black/[0.04] pb-2.5">
                    <span className="font-serif italic text-3xl sm:text-4xl text-[#04432e] tracking-tight">
                      {m.num}
                    </span>
                    <DotCluster rows={2} cols={3} />
                  </div>

                  <div className="space-y-1 pt-0.5">
                    <div className="font-mono text-[10px] font-semibold uppercase tracking-[0.14em] text-neutral-400 group-hover:text-black transition-colors duration-200">
                      {m.label}
                    </div>
                    <div className="font-sans text-xs text-neutral-600 leading-relaxed font-normal">
                      {m.desc}
                    </div>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
