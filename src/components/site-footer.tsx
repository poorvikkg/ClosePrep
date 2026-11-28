import Link from "next/link";
import { BRAND_CONFIG, NAV_ITEMS } from "@/lib/brand";
import { Logo } from "./logo";

export function SiteFooter() {
  const currentYear = 2026;

  return (
    <footer className="relative bg-[#FAFAF9] border-t border-black/[0.06] pt-14 pb-12 sm:pt-20 sm:pb-16 overflow-hidden">
      {/* Background delicate ambient grid */}
      <div
        className="pointer-events-none absolute inset-0 bg-grid-editorial opacity-50 mask-radial-gentle"
        aria-hidden="true"
      />

      <div className="relative max-w-7xl mx-auto px-4 sm:px-8 lg:px-14 space-y-12 sm:space-y-16">
        {/* Top Statement */}
        <div className="max-w-3xl space-y-3 sm:space-y-4">
          <div className="font-mono text-[10px] sm:text-[11px] uppercase tracking-[0.2em] text-neutral-400">
            [INSTITUTIONAL DIRECTIVE // 2026]
          </div>
          <h2 className="font-serif italic text-2xl sm:text-4xl lg:text-5xl text-[#04432e] leading-tight font-normal">
            We teach for 2 days 100% free. <br />
            Review the impact, then decide on full-time.
          </h2>
          <p className="font-sans text-xs sm:text-sm md:text-base text-neutral-600 leading-relaxed font-normal pt-1">
            Zero slide presentations. Practical algorithmic problem solving, production systems, and system design delivered live on empty screens by experienced peer mentors.
          </p>
        </div>

        {/* Directory Grid */}
        <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-12 gap-8 md:gap-12 pt-8 sm:pt-12 border-t border-black/[0.06]">
          {/* Identity & Coordinates */}
          <div className="sm:col-span-2 md:col-span-6 space-y-4">
            <Link href="/" className="inline-block">
              <Logo />
            </Link>
            <p className="text-xs text-neutral-500 leading-relaxed max-w-md font-sans">
              Founded by Poorvik K.G., Prajwal Gaonkar, and Rakshith D souza. Headquartered in {BRAND_CONFIG.contact.location}, partnering with engineering colleges to bridge collegiate training and Tier-1 product hiring benchmarks.
            </p>
            <div className="space-y-1 font-mono text-[10px] sm:text-[11px] text-neutral-400">
              <div>EMAIL: {BRAND_CONFIG.contact.email}</div>
              <div>PHONE: {BRAND_CONFIG.contact.phone}</div>
              <div>LOCATION: {BRAND_CONFIG.contact.location}</div>
            </div>
          </div>

          {/* Quick Jump Links */}
          <div className="md:col-span-3 space-y-3">
            <div className="font-mono text-[11px] font-semibold text-[#04432e] uppercase tracking-[0.16em]">
              Navigation
            </div>
            <ul className="space-y-2 text-xs font-sans">
              {NAV_ITEMS.map((item) => (
                <li key={item.id}>
                  <a
                    href={item.href}
                    className="text-neutral-500 hover:text-[#04432e] transition-colors"
                  >
                    {item.label}
                  </a>
                </li>
              ))}
            </ul>
          </div>

          {/* Trial Summary */}
          <div className="md:col-span-3 space-y-3">
            <div className="font-mono text-[11px] font-semibold text-[#04432e] uppercase tracking-[0.16em]">
              The Trial Offer
            </div>
            <p className="text-xs text-neutral-500 leading-relaxed font-sans">
              2 full days on campus. 100% free of charge. Pick any topic (DSA, Full-Stack, System Design, or AI/ML). Evaluate student feedback before any budget decision.
            </p>
            <a
              href="#contact"
              className="inline-block text-xs font-mono text-[#04432e] font-semibold hover:underline"
            >
              Book 2-Day Trial &rarr;
            </a>
          </div>
        </div>

        {/* Bottom bar */}
        <div className="pt-8 border-t border-black/[0.04] flex flex-col sm:flex-row items-center justify-between gap-4 font-mono text-[10px] text-neutral-400">
          <div>&copy; {currentYear} {BRAND_CONFIG.legalName}. All rights reserved.</div>
          <div>BUILT WITH NEXT.JS · ZERO SLIDES PROTOCOL</div>
        </div>
      </div>
    </footer>
  );
}
