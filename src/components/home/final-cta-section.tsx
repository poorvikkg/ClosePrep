import Link from "next/link";
import { ArrowRight } from "lucide-react";
import { CornerCrosshairs } from "@/components/ui/corner-crosshairs";
import { CardDotPattern, DotCluster } from "@/components/ui/card-dots";

export function FinalCtaSection() {
  return (
    <section className="relative py-12 sm:py-20 lg:py-28 overflow-hidden bg-white border-b border-black/[0.06]">
      {/* Background Dots */}
      <div
        className="pointer-events-none absolute inset-0 bg-dots-editorial opacity-50 mask-radial-gentle"
        aria-hidden="true"
      />

      <div className="relative max-w-6xl mx-auto px-4 sm:px-8 lg:px-14">
        <div className="relative bg-[#FAFAF9] border border-black/[0.08] rounded-2xl sm:rounded-3xl p-6 sm:p-12 lg:p-20 text-center space-y-6 sm:space-y-8 overflow-hidden shadow-sm">
          <CardDotPattern />
          <CornerCrosshairs size="md" />

          <div className="relative z-10 flex items-center justify-center gap-3">
            <span className="font-mono text-[10px] sm:text-[11px] font-semibold tracking-[0.16em] sm:tracking-[0.2em] uppercase bg-white border border-black/[0.06] text-neutral-600 px-3 sm:px-4 py-1 sm:py-1.5 rounded-full">
              Zero-Risk Institutional Evaluation
            </span>
            <DotCluster rows={2} cols={3} />
          </div>

          <div className="relative z-10 space-y-3 sm:space-y-4 max-w-3xl mx-auto">
            <h2 className="text-2xl sm:text-4xl lg:text-6xl font-normal text-[#04432e] tracking-tight leading-[1.12]">
              Ready to accelerate your <br />
              <span className="font-serif italic text-neutral-400">campus placement cutoffs?</span>
            </h2>

            <p className="text-xs sm:text-sm md:text-base text-neutral-600 max-w-xl mx-auto leading-relaxed font-sans font-normal pt-1">
              Book a zero-obligation introductory course session directly in your engineering college computer labs. Evaluate our contest-grade instructors firsthand.
            </p>
          </div>

          <div className="relative z-10 pt-2 sm:pt-4 flex flex-col sm:flex-row items-center justify-center gap-3 sm:gap-5 w-full sm:w-auto">
            <Link
              href="/contact"
              className="w-full sm:w-auto bg-[#04432e] hover:bg-[#033423] text-white text-xs font-mono font-medium tracking-[0.14em] uppercase px-8 py-3.5 sm:py-4 rounded-full transition-all duration-300 shadow-sm hover:shadow-md inline-flex items-center justify-center gap-3"
            >
              <span>Schedule Free Campus Pilot</span>
              <ArrowRight className="w-3.5 h-3.5" />
            </Link>

            <Link
              href="/for-colleges"
              className="w-full sm:w-auto bg-white hover:bg-neutral-50 text-neutral-800 border border-neutral-300 hover:border-black text-xs font-mono font-medium tracking-[0.14em] uppercase px-8 py-3.5 sm:py-4 rounded-full transition-all duration-300 inline-flex items-center justify-center"
            >
              Institutional Prospectus
            </Link>
          </div>
        </div>
      </div>
    </section>
  );
}
