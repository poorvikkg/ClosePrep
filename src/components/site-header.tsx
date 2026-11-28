"use client";

import Link from "next/link";
import { useEffect, useState } from "react";
import { Menu, X, ArrowRight, Sparkles } from "lucide-react";
import { Logo } from "./logo";
import { BRAND_CONFIG } from "@/lib/brand";

const HEADER_NAV = [
  { id: "topics", label: "Curriculum", href: "#topics" },
  { id: "team", label: "The 3 Mentors", href: "#team" },
  { id: "trial", label: "2-Day Trial", href: "#trial" },
  { id: "reviews", label: "Reviews", href: "#reviews" },
  { id: "faq", label: "FAQ", href: "#faq" },
];

export function SiteHeader() {
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);

  useEffect(() => {
    const handleScroll = () => setScrolled(window.scrollY > 10);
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
      {/* Top Editorial Announcement Banner - Fanout Style */}
      <div className="relative bg-[#0d1512] text-white border-b border-white/[0.08] text-[11px] font-mono py-2 px-4 overflow-hidden z-50">
        <div className="max-w-7xl mx-auto flex items-center justify-between gap-4">
          <div className="flex items-center gap-2.5 truncate">
            <span className="bg-[#04432e] border border-emerald-500/30 text-emerald-300 px-2 py-0.5 rounded text-[10px] tracking-wider font-semibold uppercase">
              2-Day Trial
            </span>
            <span className="text-neutral-300 truncate">
              We teach on your college campus 100% free on any topic. Review student results before hiring.
            </span>
          </div>

          <a
            href="#contact"
            className="hidden sm:inline-flex items-center gap-1.5 text-neutral-300 hover:text-white transition-colors shrink-0 tracking-wider uppercase text-[10px]"
          >
            <span>Request Trial Dates</span>
            <ArrowRight className="w-3 h-3" />
          </a>
        </div>
      </div>

      {/* Main Sticky Navbar */}
      <header
        className={`sticky top-0 z-50 transition-all duration-300 ${
          scrolled
            ? "bg-white/95 backdrop-blur-md border-b border-black/[0.06] shadow-[0_2px_12px_rgba(0,0,0,0.03)]"
            : "bg-white border-b border-black/[0.05]"
        }`}
      >
        <div className="max-w-7xl mx-auto px-4 sm:px-8 lg:px-14">
          <div className="flex items-center justify-between h-16 md:h-18">
            <Link
              href="/"
              className="flex items-center rounded focus-visible:ring-1 focus-visible:ring-black"
              aria-label="ClosePrep home"
              onClick={() => setMobileMenuOpen(false)}
            >
              <Logo />
            </Link>

            {/* Desktop Navigation */}
            <nav
              className="hidden md:flex items-center gap-7"
              aria-label="Main Navigation"
            >
              {HEADER_NAV.map((item) => (
                <a
                  key={item.id}
                  href={item.href}
                  className="text-[13px] font-sans font-medium tracking-normal text-neutral-600 hover:text-[#04432e] transition-colors"
                >
                  {item.label}
                </a>
              ))}
            </nav>

            {/* Desktop CTA Button */}
            <div className="hidden md:flex items-center gap-3">
              <a
                href="#contact"
                className="group relative bg-[#04432e] hover:bg-[#033423] text-white text-[11px] font-mono font-medium tracking-[0.12em] uppercase px-6 py-2.5 rounded-full transition-all duration-200 inline-flex items-center gap-2 shadow-xs"
              >
                <span>Book 2-Day Trial</span>
                <ArrowRight className="w-3.5 h-3.5 transition-transform duration-200 group-hover:translate-x-0.5" />
              </a>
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
                  <X className="w-5 h-5 stroke-[1.75]" />
                ) : (
                  <Menu className="w-5 h-5 stroke-[1.75]" />
                )}
              </button>
            </div>
          </div>
        </div>

        {/* Mobile Drawer Overlay */}
        {mobileMenuOpen && (
          <div
            className="md:hidden fixed inset-0 top-[97px] z-40 bg-black/30 backdrop-blur-xs animate-in fade-in-50 duration-200"
            onClick={() => setMobileMenuOpen(false)}
          >
            <div
              className="bg-white border-b border-black/[0.08] shadow-lg px-6 py-6 space-y-5 animate-in slide-in-from-top-4 duration-200"
              onClick={(e) => e.stopPropagation()}
            >
              <nav className="flex flex-col space-y-3">
                {HEADER_NAV.map((item) => (
                  <a
                    key={item.id}
                    href={item.href}
                    onClick={() => setMobileMenuOpen(false)}
                    className="text-sm font-sans font-medium text-neutral-800 hover:text-[#04432e] py-1 transition-colors"
                  >
                    {item.label}
                  </a>
                ))}
              </nav>

              <div className="pt-4 border-t border-black/[0.06] flex flex-col gap-2.5">
                <a
                  href="#contact"
                  onClick={() => setMobileMenuOpen(false)}
                  className="bg-[#04432e] text-white text-center text-xs font-mono font-medium tracking-[0.14em] uppercase py-3.5 rounded-full"
                >
                  Book 2-Day Free Trial &rarr;
                </a>
              </div>
            </div>
          </div>
        )}
      </header>
    </>
  );
}
