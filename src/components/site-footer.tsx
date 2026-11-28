import Link from "next/link";
import { BRAND_NAME, BRAND_CONFIG } from "@/lib/brand";
import { Logo } from "./logo";

export function SiteFooter() {
  const currentYear = 2026;

  const navLinks = [
    { href: "/", label: "Overview" },
    { href: "/programs", label: "Curricula & Tracks" },
    { href: "/for-colleges", label: "Institutional Blueprint" },
    { href: "/about", label: "Faculty & Philosophy" },
    { href: "/contact", label: "Campus Pilot Booking" },
  ];

  const tracks = [
    { href: "/programs/dsa-problem-solving", label: "DSA & Algorithmic Problem Solving" },
    { href: "/programs/software-development", label: "Full-Stack Software Engineering" },
    { href: "/programs/ai-ml", label: "Applied Machine Learning & AI" },
    { href: "/programs/sql-dbms", label: "Database Systems & Architecture" },
    { href: "/programs/system-design", label: "High-Scale Distributed Systems" },
    { href: "/programs/aptitude-reasoning", label: "Quantitative & Algorithmic Logic" },
  ];

  return (
    <footer className="relative bg-[#FAFAF9] border-t border-black/[0.06] pt-14 pb-12 sm:pt-20 sm:pb-16 overflow-hidden">
      {/* Background delicate ambient grid */}
      <div
        className="pointer-events-none absolute inset-0 bg-grid-editorial opacity-50 mask-radial-gentle"
        aria-hidden="true"
      />

      <div className="relative max-w-7xl mx-auto px-4 sm:px-8 lg:px-14 space-y-12 sm:space-y-16">
        {/* Top Manifesto Statement with Mix of Serif and Sans */}
        <div className="max-w-3xl space-y-3 sm:space-y-4">
          <div className="font-mono text-[10px] sm:text-[11px] uppercase tracking-[0.2em] text-neutral-400">
            [INSTITUTIONAL DIRECTIVE // 2026]
          </div>
          <h2 className="font-serif italic text-2xl sm:text-4xl lg:text-5xl text-[#04432e] leading-tight font-normal">
            Where engineering colleges cultivate global-caliber problem solvers.
          </h2>
          <p className="font-sans text-xs sm:text-sm md:text-base text-neutral-500 leading-relaxed font-normal pt-1">
            No pre-packaged slide decks. Live algorithmic synthesis in college computer labs led by competitive programmers and engineering leaders.
          </p>
        </div>

        {/* Spacious 4-Column Directory */}
        <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-12 gap-8 md:gap-12 pt-8 sm:pt-12 border-t border-black/[0.06]">
          {/* Col 1: Identity & Coordinates */}
          <div className="sm:col-span-2 md:col-span-4 space-y-4 sm:space-y-6">
            <Link href="/" className="inline-block">
              <Logo />
            </Link>
            <p className="text-xs text-neutral-500 leading-relaxed max-w-sm font-sans">
              Headquartered in {BRAND_CONFIG.contact.location}, partnering with institutions across India to bridge collegiate training and Tier-1 engineering hiring benchmarks.
            </p>
            <div className="space-y-1 font-mono text-[10px] sm:text-[11px] text-neutral-400">
              <div>LAT/LON: 12.9141° N, 74.8560° E</div>
              <div>CAMPUS DIRECTORY // VERIFIED {currentYear}</div>
            </div>
          </div>

          {/* Col 2: Six Tracks */}
          <div className="md:col-span-4 space-y-3 sm:space-y-4">
            <div className="font-mono text-[11px] font-semibold text-[#04432e] uppercase tracking-[0.16em]">
              Curricula &amp; Programs
            </div>
            <ul className="space-y-2 text-xs font-sans">
              {tracks.map((t) => (
                <li key={t.href}>
                  <Link
                    href={t.href}
                    className="text-neutral-500 hover:text-black transition-colors duration-200"
                  >
                    {t.label}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          {/* Col 3: Navigation */}
          <div className="md:col-span-2 space-y-3 sm:space-y-4">
            <div className="font-mono text-[11px] font-semibold text-[#04432e] uppercase tracking-[0.16em]">
              Platform
            </div>
            <ul className="space-y-2 text-xs font-sans">
              {navLinks.map((item) => (
                <li key={item.href}>
                  <Link
                    href={item.href}
                    className="text-neutral-500 hover:text-black transition-colors duration-200"
                  >
                    {item.label}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          {/* Col 4: Institutional Pilots */}
          <div className="md:col-span-2 space-y-4">
            <div className="font-mono text-[11px] font-semibold text-[#04432e] uppercase tracking-[0.16em]">
              College Pilots
            </div>
            <div className="space-y-3 text-xs font-sans">
              <Link
                href="/contact"
                className="inline-block font-mono text-[11px] uppercase tracking-wider text-black font-semibold border-b border-black pb-0.5 hover:opacity-70 transition-opacity"
              >
                Book Free Pilot &rarr;
              </Link>
              <div className="text-neutral-500 text-xs leading-relaxed">
                Zero budget allocation required for introductory campus sessions.
              </div>
              <div className="pt-2 font-mono text-[11px] text-neutral-600">
                <a
                  href={`mailto:${BRAND_CONFIG.contact.email}`}
                  className="hover:text-black transition-colors block truncate"
                >
                  {BRAND_CONFIG.contact.email}
                </a>
                <a
                  href={`tel:${BRAND_CONFIG.contact.phone.replace(/\s+/g, "")}`}
                  className="hover:text-black transition-colors block pt-1"
                >
                  {BRAND_CONFIG.contact.phone}
                </a>
              </div>
            </div>
          </div>
        </div>

        {/* Bottom Bar with Pure Editorial Typography */}
        <div className="pt-8 border-t border-black/[0.06] flex flex-col sm:flex-row items-center justify-between gap-4 text-[11px] font-mono text-neutral-400">
          <div>
            &copy; {currentYear} {BRAND_NAME} Institute. All rights reserved.
          </div>
          <div className="flex items-center gap-6">
            <span>STRICT MONOCHROME</span>
            <span>&bull;</span>
            <span>ZERO-SLIDE PEDAGOGY</span>
            <span>&bull;</span>
            <span>LIGHT CANVAS</span>
          </div>
        </div>
      </div>
    </footer>
  );
}
