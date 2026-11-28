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
    <>
      <header className="sticky top-0 z-40 w-full transition-all duration-200">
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
                  onClick={() => setMobileMenuOpen(true)}
                  className="p-2 text-neutral-800 hover:text-black rounded-lg hover:bg-neutral-100 transition-colors focus-visible:ring-1 focus-visible:ring-black cursor-pointer"
                  aria-label="Open menu"
                >
                  <Menu className="w-5 h-5 stroke-[1.75]" />
                </button>
              </div>
            </div>
          </div>
        </div>
      </header>

      {/* Unified Full-Screen Mobile Navigation Overlay */}
      {mobileMenuOpen && (
        <div className="lg:hidden fixed inset-0 z-50 bg-white flex flex-col justify-between animate-in fade-in-50 duration-200">
          {/* Top Bar with integrated Logo and Close Button */}
          <div className="flex items-center justify-between px-4 sm:px-8 h-16 border-b border-black/[0.08] bg-white">
            <Link
              href="/"
              className="flex items-center"
              aria-label="ClosePrep home"
              onClick={() => setMobileMenuOpen(false)}
            >
              <Logo />
            </Link>

            <button
              type="button"
              onClick={() => setMobileMenuOpen(false)}
              className="p-2 text-neutral-800 hover:text-black rounded-full hover:bg-neutral-100 transition-colors focus-visible:ring-1 focus-visible:ring-black cursor-pointer"
              aria-label="Close menu"
            >
              <X className="w-6 h-6 stroke-[1.75]" />
            </button>
          </div>

          {/* Nav Links Body */}
          <div className="flex-1 px-6 sm:px-8 py-8 overflow-y-auto space-y-6">
            <div className="space-y-2">
              <span className="font-mono text-[10px] uppercase tracking-[0.18em] text-neutral-400 block mb-3">
                Navigation
              </span>
              <nav className="flex flex-col space-y-3">
                {HEADER_NAV.map((item) => (
                  <a
                    key={item.id}
                    href={item.href}
                    onClick={() => setMobileMenuOpen(false)}
                    className="text-xl sm:text-2xl font-sans font-medium text-neutral-900 hover:text-[#04432e] py-2 transition-colors flex items-center justify-between border-b border-black/[0.04]"
                  >
                    <span>{item.label}</span>
                    <ArrowRight className="w-4 h-4 text-neutral-400" />
                  </a>
                ))}
              </nav>
            </div>

            {/* Trial Offer Callout */}
            <div className="bg-[#FAFAF8] border border-black/[0.08] rounded-2xl p-5 space-y-2">
              <span className="font-mono text-[10px] font-semibold uppercase tracking-wider text-[#04432e] block">
                2-Day Campus Workshop
              </span>
              <p className="text-xs text-neutral-600 font-sans leading-relaxed">
                We teach live on your college campus 100% free of charge. Pick any domain (DSA, System Design, Full-Stack, AI/ML). Review student results before hiring.
              </p>
            </div>
          </div>

          {/* Bottom CTA Action Bar */}
          <div className="p-6 sm:px-8 border-t border-black/[0.08] bg-white space-y-3">
            <a
              href="#contact"
              onClick={() => setMobileMenuOpen(false)}
              className="w-full bg-[#04432e] hover:bg-[#033423] text-white text-center text-xs font-mono font-medium tracking-[0.14em] uppercase py-4 rounded-full shadow-sm inline-flex items-center justify-center gap-2 transition-all"
            >
              <span>Book 2-Day Free Trial</span>
              <ArrowRight className="w-3.5 h-3.5" />
            </a>

            <div className="flex items-center justify-between text-[11px] font-mono text-neutral-500 pt-1">
              <span>+91 88670 70511</span>
              <span>poorvik935@gmail.com</span>
            </div>
          </div>
        </div>
      )}
    </>
  );
}
