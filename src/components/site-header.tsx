"use client";

import { useState } from "react";
import Link from "next/link";
import { ArrowRight, Menu, X } from "lucide-react";
import { Logo } from "@/components/logo";

const NAV_LINKS = [
  { label: "Learning Paths", href: "/#learning-paths" },
  { label: "Topics", href: "/#subjects" },
  { label: "Mentors", href: "/#team" },
  { label: "For Colleges", href: "/for-colleges" },
  { label: "Reviews", href: "/#reviews" },
];

export function SiteHeader() {
  const [mobileOpen, setMobileOpen] = useState(false);

  return (
    <header className="sticky top-0 z-40 w-full">
      {/* Slim announcement bar */}
      <div className="bg-[#04432e] px-3 py-1.5 text-center text-[10px] text-white/90 sm:px-4 sm:py-2 sm:text-xs">
        <div className="mx-auto flex max-w-7xl flex-wrap items-center justify-center gap-x-2.5 gap-y-0.5">
          <span className="inline-flex items-center gap-1.5 font-medium">
            <span className="h-1.5 w-1.5 shrink-0 rounded-full bg-emerald-300" aria-hidden="true" />
            <span className="sm:hidden">2-day free campus workshop</span>
            <span className="hidden sm:inline">Placement prep, made easier to navigate — 2-day free campus workshop</span>
          </span>
          <Link
            href="/#contact"
            className="inline-flex items-center gap-1 font-mono text-[10px] font-semibold text-emerald-200 underline decoration-emerald-300/40 underline-offset-4 transition-colors hover:text-white sm:text-[11px]"
          >
            Book free trial <ArrowRight className="h-3 w-3" />
          </Link>
        </div>
      </div>

      {/* Main sticky navbar */}
      <nav
        aria-label="Main navigation"
        className="border-b border-[#04432e]/10 bg-white/85 backdrop-blur-md"
      >
        <div className="mx-auto flex h-14 max-w-7xl items-center justify-between gap-3 px-4 sm:h-16 sm:gap-4 sm:px-8 lg:px-14">
          <Link
            href="/"
            className="shrink-0 transition-opacity hover:opacity-85"
            aria-label="ClosePrep home"
          >
            <Logo />
          </Link>

          <div className="hidden items-center gap-7 text-sm font-medium text-neutral-600 md:flex">
            {NAV_LINKS.map((item) => (
              <Link
                key={item.href}
                href={item.href}
                className="transition-colors hover:text-[#04432e]"
              >
                {item.label}
              </Link>
            ))}
          </div>

          <div className="flex shrink-0 items-center gap-2">
            <Link
              href="/programs"
              className="hidden items-center gap-1.5 rounded-full border border-[#04432e]/15 bg-white px-4 py-2 text-xs font-semibold text-[#04432e] transition-colors hover:border-[#04432e]/40 hover:bg-[#eff4f1] sm:inline-flex"
            >
              Course Index
            </Link>
            <Link
              href="/#contact"
              className="inline-flex min-h-9 items-center gap-1 rounded-full bg-[#04432e] px-3 py-1.5 text-[11px] font-semibold text-white shadow-xs transition-all hover:bg-[#033222] sm:gap-1.5 sm:px-4 sm:py-2 sm:text-xs"
            >
              Get Started <ArrowRight className="h-3 w-3 sm:h-3.5 sm:w-3.5" />
            </Link>
            <button
              type="button"
              onClick={() => setMobileOpen((prev) => !prev)}
              aria-label={mobileOpen ? "Close menu" : "Open menu"}
              aria-expanded={mobileOpen}
              className="inline-flex h-10 w-10 items-center justify-center rounded-full border border-[#04432e]/15 bg-white text-[#04432e] md:hidden"
            >
              {mobileOpen ? <X className="h-4 w-4" /> : <Menu className="h-4 w-4" />}
            </button>
          </div>
        </div>

        {/* Mobile menu drawer */}
        {mobileOpen && (
          <div className="border-t border-[#04432e]/10 bg-white px-4 py-4 shadow-lg md:hidden">
            <div className="flex flex-col space-y-1">
              {NAV_LINKS.map((item) => (
                <Link
                  key={item.href}
                  href={item.href}
                  onClick={() => setMobileOpen(false)}
                  className="flex min-h-11 items-center rounded-xl px-3 py-2 text-sm font-medium text-neutral-700 transition-colors hover:bg-[#eff4f1] hover:text-[#04432e]"
                >
                  {item.label}
                </Link>
              ))}
              <Link
                href="/programs"
                onClick={() => setMobileOpen(false)}
                className="flex min-h-11 items-center rounded-xl px-3 py-2 text-sm font-medium text-[#04432e] transition-colors hover:bg-[#eff4f1]"
              >
                All Programs
              </Link>
              <Link
                href="/#contact"
                onClick={() => setMobileOpen(false)}
                className="mt-2 flex min-h-11 items-center justify-center gap-2 rounded-full bg-[#04432e] px-4 py-2.5 text-sm font-semibold text-white"
              >
                Book 2-Day Free Trial <ArrowRight className="h-4 w-4" />
              </Link>
            </div>
          </div>
        )}
      </nav>
    </header>
  );
}
