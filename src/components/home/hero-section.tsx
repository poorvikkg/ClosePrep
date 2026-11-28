"use client";

import Link from "next/link";
import { ArrowRight, CheckCircle2 } from "lucide-react";

export function HeroSection() {
  const companyLogos = [
    {
      name: "Google",
      category: "Software Engineer",
      svg: (
        <svg viewBox="0 0 24 24" className="w-5 h-5 text-neutral-800" fill="currentColor">
          <path d="M12.48 10.92v3.28h7.84c-.24 1.84-.853 3.187-1.787 4.133-1.147 1.147-2.933 2.4-6.053 2.4-4.827 0-8.6-3.893-8.6-8.72s3.773-8.72 8.6-8.72c2.6 0 4.507 1.027 5.907 2.347l2.307-2.307C18.747 1.44 16.133 0 12.48 0 5.867 0 .307 5.387.307 12s5.56 12 12.173 12c3.573 0 6.267-1.173 8.373-3.36 2.16-2.16 2.84-5.213 2.84-7.667 0-.76-.053-1.467-.173-2.053H12.48z" />
        </svg>
      ),
    },
    {
      name: "Microsoft",
      category: "SDE I / II",
      svg: (
        <svg viewBox="0 0 24 24" className="w-5 h-5 text-neutral-800" fill="currentColor">
          <path d="M0 0h11.377v11.377H0zM12.623 0H24v11.377H12.623zM0 12.623h11.377V24H0zM12.623 12.623H24V24H12.623z" />
        </svg>
      ),
    },
    {
      name: "Amazon",
      category: "SDE Prep",
      svg: (
        <svg viewBox="0 0 24 24" className="w-5 h-5 text-neutral-800" fill="currentColor">
          <path d="M13.92 18.2c-5.88 4.2-11.8 1.4-13.88.2-1.04-.6-.24-.96.32-.88 3.8.52 8.92-.68 12.44-3.56.68-.56 1.48.24 1.12.84zm1.16-2.28c.44-.72 2.64-1.32 4.12-1.32.72 0 1.28.2 1.48.64.12.28-.04.6-.28.84-1.4 1.4-4.8 1.04-5.32-.16zm2.44-12.76c-3.4 0-6.16 2.76-6.16 6.16 0 3.4 2.76 6.16 6.16 6.16s6.16-2.76 6.16-6.16c0-3.4-2.76-6.16-6.16-6.16z" />
        </svg>
      ),
    },
    {
      name: "Uber",
      category: "Backend Systems",
      svg: (
        <svg viewBox="0 0 24 24" className="w-5 h-5 text-neutral-800" fill="currentColor">
          <circle cx="12" cy="12" r="10" stroke="currentColor" strokeWidth="2" fill="none" />
          <path d="M8 8v5a4 4 0 0 0 8 0V8h-2v5a2 2 0 0 1-4 0V8H8z" />
        </svg>
      ),
    },
    {
      name: "Atlassian",
      category: "Systems Engineer",
      svg: (
        <svg viewBox="0 0 24 24" className="w-5 h-5 text-neutral-800" fill="currentColor">
          <path d="M11.53 1.25a.8.8 0 0 0-.82.49L6.5 12.25a.8.8 0 0 0 .74 1.09h7.48a.8.8 0 0 0 .74-.49L12.27 1.74a.8.8 0 0 0-.74-.49zm.94 10.09H8.62l2.91-7.05 2.94 7.05zM12.47 22.75a.8.8 0 0 0 .82-.49l4.21-10.51a.8.8 0 0 0-.74-1.09H9.28a.8.8 0 0 0-.74.49l3.19 11.11a.8.8 0 0 0 .74.49z" />
        </svg>
      ),
    },
    {
      name: "Oracle",
      category: "Cloud Infrastructure",
      svg: (
        <svg viewBox="0 0 24 24" className="w-5 h-5 text-neutral-800" fill="currentColor">
          <path d="M16.42 4.25H7.58A7.58 7.58 0 1 0 15.16 19.4h8.84A7.58 7.58 0 1 0 16.42 4.25zm0 10.9H7.58a3.32 3.32 0 1 1 0-6.64h8.84a3.32 3.32 0 1 1 0 6.64z" />
        </svg>
      ),
    },
    {
      name: "Cisco",
      category: "Network & Core",
      svg: (
        <svg viewBox="0 0 24 24" className="w-5 h-5 text-neutral-800" fill="currentColor">
          <path d="M2 13v3h2v-3H2zm5-4v7h2V9H7zm5-4v11h2V5h-2zm5 4v7h2V9h-2zm5 4v3h2v-3h-2z" />
        </svg>
      ),
    },
    {
      name: "Walmart",
      category: "Full-Stack SDE",
      svg: (
        <svg viewBox="0 0 24 24" className="w-5 h-5 text-neutral-800" fill="currentColor">
          <path d="M12 2a1.5 1.5 0 0 1 1.5 1.5V7a1.5 1.5 0 0 1-3 0V3.5A1.5 1.5 0 0 1 12 2zm0 15a1.5 1.5 0 0 1 1.5 1.5V22a1.5 1.5 0 0 1-3 0v-3.5A1.5 1.5 0 0 1 12 17zm7.07-9.57a1.5 1.5 0 0 1 2.12 0l2.48 2.47a1.5 1.5 0 0 1-2.13 2.13L19.07 9.55a1.5 1.5 0 0 1 0-2.12zm-12.02 12a1.5 1.5 0 0 1 0-2.12l2.47-2.48a1.5 1.5 0 0 1 2.13 2.13l-2.48 2.47a1.5 1.5 0 0 1-2.12 0zm14.14 0a1.5 1.5 0 0 1-2.12 0l-2.47-2.47a1.5 1.5 0 0 1 2.12-2.13l2.47 2.48a1.5 1.5 0 0 1 0 2.12zM4.93 7.43a1.5 1.5 0 0 1 0 2.12L2.45 12.02a1.5 1.5 0 0 1-2.12-2.13l2.48-2.46a1.5 1.5 0 0 1 2.12 0z" />
        </svg>
      ),
    },
    {
      name: "LeetCode",
      category: "Guardian Standard",
      svg: (
        <svg viewBox="0 0 24 24" className="w-5 h-5 text-neutral-800" fill="currentColor">
          <path d="M13.483 0a1.374 1.374 0 0 0-.961.438L7.116 6.226l-3.854 4.126a5.266 5.266 0 0 0-1.209 2.104 5.35 5.35 0 0 0-.125.513 5.527 5.527 0 0 0 .062 2.362 5.83 5.83 0 0 0 .349 1.017 5.938 5.938 0 0 0 1.271 1.818l4.277 4.193.039.038c2.247 2.175 5.904 2.128 8.093-.105l3.87-3.95a1.442 1.442 0 1 0-2.062-2.015l-3.871 3.95c-1.127 1.15-3.045 1.173-4.205.048l-4.14-4.058a3.02 3.02 0 0 1-.655-.939 3.064 3.064 0 0 1-.225-.658 3.25 3.25 0 0 1 0-1.393 3.028 3.028 0 0 1 .69-1.22l3.855-4.126 5.4-5.787a1.444 1.444 0 0 0-.961-2.456z" />
          <path d="M19.167 11.25H9.667a1.25 1.25 0 1 0 0 2.5h9.5a1.25 1.25 0 1 0 0-2.5z" />
        </svg>
      ),
    },
    {
      name: "GeeksforGeeks",
      category: "Institute Rank 1",
      svg: (
        <svg viewBox="0 0 24 24" className="w-5 h-5 text-neutral-800" fill="currentColor">
          <path d="M12 2C6.48 2 2 6.48 2 12s4.48 10 10 10 10-4.48 10-10S17.52 2 12 2zm-1 15h-2v-6h2v6zm4 0h-2V7h2v10z" />
        </svg>
      ),
    },
    {
      name: "Goldman Sachs",
      category: "Analyst Cutoff",
      svg: (
        <svg viewBox="0 0 24 24" className="w-5 h-5 text-neutral-800" fill="currentColor">
          <rect x="3" y="3" width="18" height="18" rx="3" stroke="currentColor" strokeWidth="2" fill="none" />
          <path d="M8 12h8M12 8v8" stroke="currentColor" strokeWidth="2" strokeLinecap="round" />
        </svg>
      ),
    },
    {
      name: "Adobe",
      category: "Core Engineering",
      svg: (
        <svg viewBox="0 0 24 24" className="w-5 h-5 text-neutral-800" fill="currentColor">
          <path d="M13.966 22h10.034l-9.03-22h-3.238l9.03 22zM0 22h10.034l-9.034-22h-1l.004.011 8.03 19.589H2.868L0 22zm9.117-9.458l2.955 7.16h3.818l-4.862-11.79-1.911 4.63z" />
        </svg>
      ),
    },
  ];

  return (
    <section className="relative overflow-hidden bg-white border-b border-black/[0.08] pt-8 pb-12 sm:pt-16 sm:pb-20 lg:pt-20 lg:pb-24">
      {/* Subtle, clean architectural grid */}
      <div
        className="pointer-events-none absolute inset-0 bg-grid-editorial opacity-25 mask-radial-gentle"
        aria-hidden="true"
      />

      {/* Main Content */}
      <div className="relative z-10 max-w-5xl mx-auto px-4 sm:px-6 lg:px-8 text-center space-y-5 sm:space-y-8">
        {/* Mobile-Friendly Pill Badge (Clean single line or auto-wrap without awkward breaks) */}
        <div className="inline-flex items-center gap-2 bg-[#FAFAF8] border border-black/[0.1] px-3.5 py-1.5 rounded-full shadow-2xs max-w-full">
          <span className="w-1.5 h-1.5 rounded-full bg-[#04432e] shrink-0" />
          <span className="font-mono text-[11px] sm:text-xs font-semibold tracking-wider uppercase text-neutral-800 truncate">
            2-Day Free Campus Trial
          </span>
          <span className="hidden sm:inline text-neutral-300">|</span>
          <span className="hidden sm:inline text-xs text-neutral-600 font-sans">
            Flexible topic choice · Zero college budget
          </span>
        </div>

        {/* Master Headline - Tuned for Mobile Responsiveness */}
        <div className="space-y-3 sm:space-y-4 max-w-4xl mx-auto">
          <h1 className="text-2xl sm:text-4xl md:text-5xl lg:text-6xl font-sans tracking-tight text-[#04432e] leading-[1.15] font-normal">
            Placement training for engineering colleges. <br className="hidden sm:inline" />
            <span className="font-serif italic text-neutral-500">
              Taught on campus. Free for 2 days.
            </span>
          </h1>

          <p className="max-w-2xl mx-auto text-xs sm:text-sm md:text-base text-neutral-600 font-sans font-normal leading-relaxed px-1 sm:px-0">
            ClosePrep brings contest-grade peer mentorship directly into your college computer labs. We teach for <strong>2 days 100% free</strong> on any domain you choose — DSA, Full-Stack, System Design, or AI/ML. Review student feedback and diagnostic scores before deciding on full-time training.
          </p>
        </div>

        {/* Action Controls - Mobile Touch-Friendly */}
        <div className="flex flex-col sm:flex-row items-stretch sm:items-center justify-center gap-2.5 sm:gap-4 pt-1 sm:pt-2 w-full sm:w-auto">
          <a
            href="#contact"
            className="group relative bg-[#04432e] hover:bg-[#033423] text-white text-xs font-mono font-medium tracking-wider uppercase px-6 sm:px-8 py-3.5 rounded-full shadow-sm transition-all duration-200 hover:shadow-md inline-flex items-center justify-center gap-2 w-full sm:w-auto"
          >
            <span>Book 2-Day Free Trial</span>
            <ArrowRight className="w-3.5 h-3.5 transition-transform duration-200 group-hover:translate-x-1" />
          </a>

          <a
            href="#team"
            className="group bg-white hover:bg-neutral-50 text-neutral-800 border border-black/[0.12] hover:border-black text-xs font-mono font-medium tracking-wider uppercase px-6 sm:px-8 py-3.5 rounded-full transition-all duration-200 inline-flex items-center justify-center gap-2 w-full sm:w-auto"
          >
            <span>Meet the 3 Mentors</span>
            <ArrowRight className="w-3.5 h-3.5 transition-transform duration-200 group-hover:translate-x-1" />
          </a>
        </div>

        {/* 4 Value Pillars - 2x2 on Mobile, 4 Columns on Desktop */}
        <div className="grid grid-cols-2 lg:grid-cols-4 gap-2.5 sm:gap-4 pt-4 sm:pt-6 text-left">
          <div className="bg-[#FAFAF9] border border-black/[0.08] rounded-xl p-3 sm:p-5 space-y-1 shadow-2xs">
            <span className="font-serif italic text-xl sm:text-2xl text-[#04432e] block leading-tight">
              2 Days Free
            </span>
            <span className="font-mono text-[9px] sm:text-[10px] uppercase tracking-wider text-neutral-500 font-semibold block">
              100% Free on Campus
            </span>
            <p className="font-sans text-[11px] sm:text-xs text-neutral-600 leading-snug sm:leading-relaxed">
              We teach live in your computer labs with zero financial commitment or paperwork.
            </p>
          </div>

          <div className="bg-[#FAFAF9] border border-black/[0.08] rounded-xl p-3 sm:p-5 space-y-1 shadow-2xs">
            <span className="font-serif italic text-xl sm:text-2xl text-[#04432e] block leading-tight">
              Flexible Topic
            </span>
            <span className="font-mono text-[9px] sm:text-[10px] uppercase tracking-wider text-neutral-500 font-semibold block">
              College Choice
            </span>
            <p className="font-sans text-[11px] sm:text-xs text-neutral-600 leading-snug sm:leading-relaxed">
              Pick DSA, System Design, Full-Stack, or AI/ML based on student requirements.
            </p>
          </div>

          <div className="bg-[#FAFAF9] border border-black/[0.08] rounded-xl p-3 sm:p-5 space-y-1 shadow-2xs">
            <span className="font-serif italic text-xl sm:text-2xl text-[#04432e] block leading-tight">
              Review-First
            </span>
            <span className="font-mono text-[9px] sm:text-[10px] uppercase tracking-wider text-neutral-500 font-semibold block">
              Zero Risk Hiring
            </span>
            <p className="font-sans text-[11px] sm:text-xs text-neutral-600 leading-snug sm:leading-relaxed">
              Review student engagement and test results firsthand before engaging full-time.
            </p>
          </div>

          <div className="bg-[#FAFAF9] border border-black/[0.08] rounded-xl p-3 sm:p-5 space-y-1 shadow-2xs">
            <span className="font-serif italic text-xl sm:text-2xl text-[#04432e] block leading-tight">
              1,300+ Mentored
            </span>
            <span className="font-mono text-[9px] sm:text-[10px] uppercase tracking-wider text-neutral-500 font-semibold block">
              Top Practitioner Leads
            </span>
            <p className="font-sans text-[11px] sm:text-xs text-neutral-600 leading-snug sm:leading-relaxed">
              Taught by LeetCode Guardian (Rank 2,000) and former Nucleus Tech Leads.
            </p>
          </div>
        </div>
      </div>

      {/* Target Companies & Platforms Section - Moving Ticker with Authentic Brand Logo Placeholders */}
      <div className="relative z-10 max-w-6xl mx-auto px-4 sm:px-8 mt-12 sm:mt-16 pt-8 border-t border-black/[0.08] overflow-hidden">
        <div className="flex flex-col sm:flex-row items-center justify-between gap-2 pb-4 text-center sm:text-left">
          <span className="font-mono text-[10px] sm:text-[11px] uppercase tracking-[0.14em] text-neutral-500 font-medium">
            Preparing students for Tier-1 hiring rounds and OA screening at:
          </span>
          <span className="font-mono text-[10px] sm:text-[11px] text-[#04432e] font-semibold">
            Product &amp; High-Scale Engineering Cutoffs
          </span>
        </div>

        {/* Moving Company Logos Marquee with smooth gradient edge fade */}
        <div className="relative w-full overflow-hidden [mask-image:linear-gradient(to_right,transparent,black_6%,black_94%,transparent)] py-2">
          <div className="animate-marquee-scroll flex gap-3 sm:gap-4 items-center">
            {[...companyLogos, ...companyLogos].map((company, idx) => (
              <div
                key={idx}
                className="group bg-[#FAFAF8] border border-black/[0.08] hover:border-black/[0.2] rounded-xl p-3 flex items-center gap-3 transition-all duration-200 shrink-0 w-44 sm:w-52 shadow-2xs hover:shadow-xs"
              >
                <div className="w-8 h-8 rounded-lg bg-white border border-black/[0.06] flex items-center justify-center shrink-0 shadow-2xs text-neutral-800 group-hover:text-black transition-colors">
                  {company.svg}
                </div>
                <div className="text-left overflow-hidden">
                  <span className="font-sans font-semibold text-xs sm:text-sm text-neutral-900 tracking-tight block truncate">
                    {company.name}
                  </span>
                  <span className="font-mono text-[9px] sm:text-[10px] text-neutral-500 block truncate">
                    {company.category}
                  </span>
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
