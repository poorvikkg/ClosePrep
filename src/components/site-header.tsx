"use client";

import Link from "next/link";
import { useEffect, useState } from "react";
import { Menu, X, ArrowRight } from "lucide-react";
import { Logo } from "./logo";

const HEADER_NAV = [
  { id: "team", label: "The 3 Mentors", href: "#team" },
  { id: "topics", label: "Curriculum", href: "#topics" },
  { id: "trial", label: "2-Day Free Trial", href: "#trial" },
  { id: "reviews", label: "Reviews", href: "#reviews" },
  { id: "faq", label: "FAQ", href: "#faq" },
];

export function SiteHeader() {
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);

  useEffect(() => {
    const handleScroll = () => setScrolled(window.scrollY > 8);
    window.addEventListener("scroll", handleScroll, { passive: true });
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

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
    <header className="sticky top-0 z-50 w-full transition-all duration-200">
      {/* Top Announcement Strip */}
      <div className="bg-[#04432e] text-white text-[10px] sm:text-[11px] font-sans py-1.5 sm:py-2 px-3 sm:px-4 border-b border-black/10">
        <div className="max-w-7xl mx-auto flex items-center justify-between gap-2 sm:gap-4">
          <div className="flex items-center gap-2 truncate">
            <span className="bg-white/20 text-white px-1.5 sm:px-2 py-0.5 rounded text-[9px] sm:text-[10px] font-mono font-semibold uppercase tracking-wider shrink-0">
              Free Trial
            </span>
            <span className="text-white/95 truncate">
              We teach for 2 days 100% free on your college campus. Review student results before hiring.
            </span>
          </div>

          <a
            href="#contact"
            className="hidden md:inline-flex items-center gap-1 text-white/90 hover:text-white transition-colors shrink-0 font-mono text-[10px] tracking-wider uppercase font-medium underline underline-offset-2"
          >
            <span>Request Trial Dates</span>
            <ArrowRight className="w-3 h-3" />
          </a>
        </div>
      </div>

      {/* Main Sticky Navigation Bar */}
      <div
        className={`w-full transition-all duration-200 ${
          scrolled
            ? "bg-white/95 backdrop-blur-md border-b border-black/[0.08] shadow-[0_2px_12px_rgba(0,0,0,0.04)]"
            : "bg-white border-b border-black/[0.06]"
        }`}
      >
        <div className="max-w-7xl mx-auto px-4 sm:px-8 lg:px-14">
          <div className="flex items-center justify-between h-14 sm:h-16 md:h-18">
            {/* Logo */}
            <Link
              href="/"
              className="flex items-center rounded focus-visible:ring-1 focus-visible:ring-black shrink-0"
              aria-label="ClosePrep home"
              onClick={() => setMobileMenuOpen(false)}
            >
              <Logo />
            </Link>

            {/* Desktop Navigation Links */}
            <nav
              className="hidden lg:flex items-center gap-7"
              aria-label="Main Navigation"
            >
              {HEADER_NAV.map((item) => (
                <a
                  key={item.id}
                  href={item.href}
                  className="text-xs font-sans font-medium text-neutral-600 hover:text-[#04432e] transition-colors"
                >
                  {item.label}
                </a>
              ))}
            </nav>

            {/* Desktop CTA Action */}
            <div className="hidden sm:flex items-center gap-3">
              <a
                href="#contact"
                className="group relative bg-[#04432e] hover:bg-[#033423] text-white text-[11px] font-mono font-medium tracking-[0.12em] uppercase px-5 py-2.5 rounded-full transition-all duration-200 inline-flex items-center gap-2 shadow-xs shrink-0"
              >
                <span>Book 2-Day Trial</span>
                <ArrowRight className="w-3.5 h-3.5 transition-transform duration-200 group-hover:translate-x-0.5" />
              </a>
            </div>

            {/* Mobile Menu Button */}
            <div className="flex items-center lg:hidden">
              <button
                type="button"
                onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
                className="p-2 text-neutral-800 hover:text-black rounded-lg hover:bg-neutral-100 transition-colors focus-visible:ring-1 focus-visible:ring-black cursor-pointer"
                aria-label="Toggle menu"
                aria-expanded={mobileMenuOpen}
              >
                {mobileMenuOpen ? (
                  <X className="w-5 h-5 stroke-[1.75]" />
                ) : (
                  <Menu className="w-5 h-5 stroke-[1.75]" />
                )}
              </button>
            </div>
          </div>
        </div>
      </div>

      {/* Mobile Drawer Overlay */}
      {mobileMenuOpen && (
        <div
          className="lg:hidden fixed inset-0 top-[85px] sm:top-[97px] z-40 bg-black/40 backdrop-blur-xs animate-in fade-in-50 duration-150"
          onClick={() => setMobileMenuOpen(false)}
        >
          <div
            className="bg-white border-b border-black/[0.1] shadow-xl px-5 py-6 space-y-5 animate-in slide-in-from-top-3 duration-200 max-h-[calc(100vh-90px)] overflow-y-auto"
            onClick={(e) => e.stopPropagation()}
          >
            <nav className="flex flex-col space-y-3">
              {HEADER_NAV.map((item) => (
                <a
                  key={item.id}
                  href={item.href}
                  onClick={() => setMobileMenuOpen(false)}
                  className="text-sm font-sans font-medium text-neutral-800 hover:text-[#04432e] py-1.5 transition-colors border-b border-black/[0.04]"
                >
                  {item.label}
                </a>
              ))}
            </nav>

            <div className="pt-2 flex flex-col gap-2.5">
              <a
                href="#contact"
                onClick={() => setMobileMenuOpen(false)}
                className="bg-[#04432e] text-white text-center text-xs font-mono font-medium tracking-[0.12em] uppercase py-3.5 rounded-full shadow-xs"
              >
                Book 2-Day Free Trial &rarr;
              </a>
              <a
                href="#team"
                onClick={() => setMobileMenuOpen(false)}
                className="bg-neutral-50 text-neutral-800 border border-black/[0.1] text-center text-xs font-mono font-medium tracking-[0.12em] uppercase py-3 rounded-full"
              >
                Meet the 3 Mentors
              </a>
            </div>
          </div>
        </div>
      )}
    </header>
  );
}
