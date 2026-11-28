"use client";

import Link from "next/link";
import { useEffect, useState } from "react";
import { Menu, X, ChevronDown, ArrowRight, Binary, Code2, Cpu, Database, Network, Calculator } from "lucide-react";
import { Logo } from "./logo";

const TRACKS_MENU = [
  { id: "dsa-problem-solving", name: "Data Structures & Algorithms", badge: "Core CP & OAs", icon: Binary },
  { id: "software-development", name: "Full-Stack Software Engineering", badge: "Web Systems & Cloud", icon: Code2 },
  { id: "ai-ml", name: "Applied Machine Learning & AI", badge: "PyTorch & Kaggle", icon: Cpu },
  { id: "sql-dbms", name: "DBMS & Database Architecture", badge: "Complex SQL & ACID", icon: Database },
  { id: "system-design", name: "High-Scale System Design", badge: "HLD, LLD & Scale", icon: Network },
  { id: "aptitude-reasoning", name: "Placement Aptitude & Logic", badge: "Screening Math", icon: Calculator },
];

export function SiteHeader({ active }: { active?: string }) {
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const [programsDropdownOpen, setProgramsDropdownOpen] = useState(false);
  const [mobileTracksOpen, setMobileTracksOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);

  useEffect(() => {
    const handleScroll = () => setScrolled(window.scrollY > 10);
    window.addEventListener("scroll", handleScroll, { passive: true });
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  // Prevent background scroll when mobile menu is open
  useEffect(() => {
    if (mobileMenuOpen) {
      document.body.style.overflow = "hidden";
    } else {
      document.body.style.overflow = "";
    }
    return () => {
      document.body.style.overflow = "";
    };
  }, [mobileMenuOpen]);

  return (
    <header
      className={`sticky top-0 z-50 transition-all duration-300 ${
        scrolled
          ? "bg-white/95 backdrop-blur-md border-b border-black/[0.06] shadow-[0_1px_12px_rgba(0,0,0,0.02)]"
          : "bg-white border-b border-black/[0.04]"
      }`}
    >
      <div className="max-w-7xl mx-auto px-4 sm:px-8 lg:px-14">
        <div className="flex items-center justify-between h-16 md:h-20">
          <Link
            href="/"
            className="flex items-center rounded focus-visible:ring-1 focus-visible:ring-black"
            aria-label="ClosePrep home"
            onClick={() => setMobileMenuOpen(false)}
          >
            <Logo />
          </Link>

          {/* Desktop Navigation with Programs Dropdown */}
          <nav
            className="hidden md:flex items-center gap-8"
            aria-label="Main Navigation"
          >
            {/* Programs with Interactive Flyout */}
            <div
              className="relative"
              onMouseEnter={() => setProgramsDropdownOpen(true)}
              onMouseLeave={() => setProgramsDropdownOpen(false)}
            >
              <Link
                href="/programs"
                className={`text-[12px] font-sans font-medium tracking-wide transition-all duration-200 inline-flex items-center gap-1 py-2 ${
                  active === "programs"
                    ? "text-black font-semibold"
                    : "text-neutral-500 hover:text-black"
                }`}
              >
                <span>Curricula</span>
                <ChevronDown
                  className={`w-3.5 h-3.5 transition-transform duration-200 stroke-[1.5] ${
                    programsDropdownOpen ? "rotate-180 text-black" : "text-neutral-400"
                  }`}
                />
              </Link>

              {/* Flyout Menu */}
              {programsDropdownOpen && (
                <div className="absolute top-full left-0 w-80 bg-white border border-black/[0.08] rounded-2xl p-3 shadow-lg z-50 space-y-1 animate-in fade-in-50 slide-in-from-top-1 duration-200">
                  <div className="px-3 py-2 font-mono text-[10px] uppercase tracking-widest text-neutral-400 border-b border-black/[0.04]">
                    // 6 CORE PLACEMENT TRACKS
                  </div>
                  {TRACKS_MENU.map((track) => {
                    const Icon = track.icon;
                    return (
                      <Link
                        key={track.id}
                        href={`/programs/${track.id}`}
                        onClick={() => setProgramsDropdownOpen(false)}
                        className="flex items-center gap-3 p-2.5 rounded-xl hover:bg-[#FAFAF9] transition-colors group"
                      >
                        <div className="w-8 h-8 rounded-lg bg-neutral-50 border border-black/[0.05] group-hover:bg-[#04432e] group-hover:text-white flex items-center justify-center shrink-0 transition-colors">
                          <Icon className="w-4 h-4 stroke-[1.5]" />
                        </div>
                        <div className="min-w-0">
                          <span className="font-sans text-xs font-medium text-neutral-900 group-hover:text-black block truncate">
                            {track.name}
                          </span>
                          <span className="font-mono text-[9px] uppercase tracking-wider text-neutral-400 block truncate">
                            {track.badge}
                          </span>
                        </div>
                      </Link>
                    );
                  })}
                  <div className="pt-2 border-t border-black/[0.04] px-3 pb-1">
                    <Link
                      href="/programs"
                      onClick={() => setProgramsDropdownOpen(false)}
                      className="font-mono text-[10px] uppercase tracking-wider text-black font-semibold hover:underline flex items-center justify-between"
                    >
                      <span>Explore Complete 4-Year Matrix</span>
                      <span>&rarr;</span>
                    </Link>
                  </div>
                </div>
              )}
            </div>

            <Link
              href="/for-colleges"
              className={`text-[12px] font-sans font-medium tracking-wide transition-all duration-200 ${
                active === "for-colleges"
                  ? "text-black font-semibold"
                  : "text-neutral-500 hover:text-black"
              }`}
            >
              For Colleges &amp; TPOs
            </Link>

            <Link
              href="/about"
              className={`text-[12px] font-sans font-medium tracking-wide transition-all duration-200 ${
                active === "about"
                  ? "text-black font-semibold"
                  : "text-neutral-500 hover:text-black"
              }`}
            >
              Faculty &amp; Pedagogy
            </Link>

            <Link
              href="/contact"
              className={`text-[12px] font-sans font-medium tracking-wide transition-all duration-200 ${
                active === "contact"
                  ? "text-black font-semibold"
                  : "text-neutral-500 hover:text-black"
              }`}
            >
              Contact
            </Link>
          </nav>

          {/* Action Button: Minimalist Architectural Button */}
          <div className="hidden md:flex items-center gap-4">
            <Link
              href="/contact"
              className="group relative bg-[#04432e] hover:bg-[#033423] text-white text-[11px] font-mono font-medium tracking-[0.14em] uppercase px-6 py-3 rounded-full transition-all duration-300 hover:shadow-sm inline-flex items-center gap-2"
            >
              <span>Schedule Free Pilot</span>
              <span className="text-neutral-400 group-hover:translate-x-0.5 transition-transform duration-200">
                &rarr;
              </span>
            </Link>
          </div>

          {/* Mobile menu toggle button */}
          <div className="flex items-center md:hidden">
            <button
              type="button"
              onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
              className="p-2 text-neutral-800 hover:text-black rounded-lg hover:bg-neutral-100 transition-colors focus-visible:ring-1 focus-visible:ring-black cursor-pointer"
              aria-label="Toggle menu"
              aria-expanded={mobileMenuOpen}
            >
              {mobileMenuOpen ? (
                <X className="w-6 h-6 stroke-[1.5]" />
              ) : (
                <Menu className="w-6 h-6 stroke-[1.5]" />
              )}
            </button>
          </div>
        </div>
      </div>

      {/* Mobile Drawer Overlay */}
      {mobileMenuOpen && (
        <div
          className="md:hidden fixed inset-0 top-16 z-40 bg-black/20 backdrop-blur-xs animate-in fade-in-50 duration-200"
          onClick={() => setMobileMenuOpen(false)}
        />
      )}

      {/* Mobile Menu Panel */}
      <div
        className={`md:hidden fixed top-16 left-0 right-0 z-50 bg-white border-b border-black/[0.08] shadow-xl transition-all duration-300 overflow-hidden ${
          mobileMenuOpen ? "max-h-[calc(100vh-4rem)] opacity-100" : "max-h-0 opacity-0 pointer-events-none"
        }`}
      >
        <div className="px-5 py-6 space-y-5 max-h-[calc(100vh-5rem)] overflow-y-auto">
          <nav className="flex flex-col space-y-1">
            <Link
              href="/"
              onClick={() => setMobileMenuOpen(false)}
              className={`text-base font-sans font-medium py-2.5 px-3 rounded-xl transition-colors ${
                active === "home" ? "bg-[#04432e]/5 text-[#04432e] font-semibold" : "text-neutral-700 hover:bg-neutral-50"
              }`}
            >
              Home Overview
            </Link>

            {/* Curricula with Collapsible Submenu */}
            <div className="py-1">
              <button
                type="button"
                onClick={() => setMobileTracksOpen(!mobileTracksOpen)}
                className="w-full flex items-center justify-between text-base font-sans font-medium py-2.5 px-3 rounded-xl text-neutral-700 hover:bg-neutral-50 text-left"
              >
                <span>Curricula &amp; Tracks</span>
                <ChevronDown
                  className={`w-4 h-4 transition-transform duration-200 ${
                    mobileTracksOpen ? "rotate-180 text-black" : "text-neutral-400"
                  }`}
                />
              </button>

              {mobileTracksOpen && (
                <div className="mt-1 pl-3 pr-1 py-1 space-y-1 bg-neutral-50/70 rounded-xl border border-black/[0.04]">
                  {TRACKS_MENU.map((t) => {
                    const Icon = t.icon;
                    return (
                      <Link
                        key={t.id}
                        href={`/programs/${t.id}`}
                        onClick={() => setMobileMenuOpen(false)}
                        className="flex items-center gap-2.5 py-2 px-2.5 rounded-lg text-xs font-sans text-neutral-700 hover:bg-white hover:text-black transition-colors"
                      >
                        <Icon className="w-3.5 h-3.5 shrink-0 text-neutral-500" />
                        <span className="truncate">{t.name}</span>
                      </Link>
                    );
                  })}
                  <div className="pt-1.5 pb-1 px-2.5 border-t border-black/[0.04]">
                    <Link
                      href="/programs"
                      onClick={() => setMobileMenuOpen(false)}
                      className="text-[11px] font-mono text-[#04432e] font-semibold hover:underline block"
                    >
                      View All 6 Syllabi &rarr;
                    </Link>
                  </div>
                </div>
              )}
            </div>

            <Link
              href="/for-colleges"
              onClick={() => setMobileMenuOpen(false)}
              className={`text-base font-sans font-medium py-2.5 px-3 rounded-xl transition-colors ${
                active === "for-colleges" ? "bg-[#04432e]/5 text-[#04432e] font-semibold" : "text-neutral-700 hover:bg-neutral-50"
              }`}
            >
              For Colleges &amp; TPOs
            </Link>

            <Link
              href="/about"
              onClick={() => setMobileMenuOpen(false)}
              className={`text-base font-sans font-medium py-2.5 px-3 rounded-xl transition-colors ${
                active === "about" ? "bg-[#04432e]/5 text-[#04432e] font-semibold" : "text-neutral-700 hover:bg-neutral-50"
              }`}
            >
              Faculty &amp; Pedagogy
            </Link>

            <Link
              href="/contact"
              onClick={() => setMobileMenuOpen(false)}
              className={`text-base font-sans font-medium py-2.5 px-3 rounded-xl transition-colors ${
                active === "contact" ? "bg-[#04432e]/5 text-[#04432e] font-semibold" : "text-neutral-700 hover:bg-neutral-50"
              }`}
            >
              Contact &amp; Pilot Booking
            </Link>
          </nav>

          <div className="pt-3 border-t border-black/[0.06] space-y-3">
            <Link
              href="/contact"
              onClick={() => setMobileMenuOpen(false)}
              className="block w-full text-center bg-[#04432e] hover:bg-[#033423] text-white text-xs font-mono font-medium uppercase tracking-[0.14em] py-3.5 rounded-full shadow-sm"
            >
              Schedule Free Campus Pilot &rarr;
            </Link>
            <div className="text-center font-mono text-[10px] uppercase tracking-wider text-neutral-400">
              100% Free Introductory Lab Session
            </div>
          </div>
        </div>
      </div>
    </header>
  );
}
