"use client";

import Link from "next/link";
import { ArrowRight, Sparkles, CheckCircle2, ChevronRight, Play } from "lucide-react";
import { TechBadge } from "@/components/ui/tech-badge";
import { AnimatedDots } from "@/components/ui/animated-dots";

export function HeroSection() {
  return (
    <section className="relative overflow-hidden bg-white border-b border-black/[0.06] pt-10 pb-12 sm:pt-16 sm:pb-20 lg:pt-20 lg:pb-24">
      {/* Delicate background grid */}
      <div
        className="pointer-events-none absolute inset-0 bg-grid-editorial opacity-50 mask-radial-gentle"
        aria-hidden="true"
      />
      <AnimatedDots className="opacity-40" />

      {/* Floating Fanout-style Paper Cards (visible on lg screens, hidden on mobile for clean responsiveness) */}
      <div className="pointer-events-none absolute inset-0 max-w-7xl mx-auto hidden lg:block overflow-hidden" aria-hidden="true">
        {/* Top-Left: Stacked Book/Folder Cards */}
        <div className="absolute top-10 left-4 xl:left-8 w-64 transform -rotate-6 transition-transform hover:-rotate-3 duration-300 pointer-events-auto">
          <div className="relative bg-[#FAFAF8] border border-black/[0.08] rounded-xl p-4 shadow-[0_8px_30px_rgb(0,0,0,0.06)] space-y-2">
            <div className="flex items-center justify-between pb-2 border-b border-black/[0.05]">
              <span className="font-mono text-[9px] uppercase tracking-wider text-neutral-400">
                PRACTITIONER · 01
              </span>
              <span className="font-mono text-[9px] bg-[#04432e]/10 text-[#04432e] px-1.5 py-0.5 rounded font-semibold">
                LEETCODE GUARDIAN
              </span>
            </div>
            <div className="font-sans font-semibold text-xs text-neutral-900 leading-tight">
              4,000+ Algorithmic Problems Solved
            </div>
            <p className="font-sans text-[11px] text-neutral-600 leading-relaxed">
              Global Rank 2,000 on LeetCode &amp; Institute Rank 1 on GeeksforGeeks. Direct peer mentorship.
            </p>
          </div>
        </div>

        {/* Bottom-Left: Whitepaper Research Note */}
        <div className="absolute bottom-28 left-6 xl:left-12 w-60 transform -rotate-2 hover:rotate-0 transition-transform duration-300 pointer-events-auto">
          <div className="bg-white border border-black/[0.08] rounded-xl p-4 shadow-[0_10px_25px_rgba(0,0,0,0.05)] space-y-2">
            <div className="flex items-center justify-between">
              <span className="font-mono text-[9px] uppercase tracking-wider text-neutral-400">
                WHITE-PAPER · 01
              </span>
              <span className="w-1.5 h-1.5 rounded-full bg-emerald-500" />
            </div>
            <div className="font-mono text-[11px] font-semibold text-neutral-900">
              Campus Placement Baseline
            </div>
            <p className="font-sans text-[11px] text-neutral-600 leading-relaxed">
              Most students fail technical screening from lack of time-complexity intuition and pattern recognition.
            </p>
          </div>
        </div>

        {/* Top-Right: Reading Note with Study Checkpoint Badge */}
        <div className="absolute top-8 right-4 xl:right-8 w-72 transform rotate-3 hover:rotate-1 transition-transform duration-300 pointer-events-auto">
          <div className="bg-[#FFFFFF] border border-black/[0.08] rounded-2xl p-4 shadow-[0_12px_32px_rgba(0,0,0,0.07)] space-y-3">
            <div className="flex items-center justify-between border-b border-black/[0.05] pb-2">
              <span className="font-mono text-[9px] uppercase tracking-widest text-neutral-400">
                READING NOTE · 047
              </span>
              <span className="font-mono text-[9px] text-neutral-400">LAB DAY 01</span>
            </div>
            <div className="space-y-1">
              <div className="font-sans font-semibold text-xs text-neutral-900">
                Empty Screens, Zero Slides
              </div>
              <p className="font-sans text-[11px] text-neutral-600 leading-relaxed">
                Live line-by-line coding in college labs. Dissecting dynamic programming, trees, and system bottlenecks in real time.
              </p>
            </div>
            <div className="bg-[#0f1714] text-white rounded-lg px-3 py-1.5 flex items-center justify-between font-mono text-[10px]">
              <span className="text-neutral-300">Trial Checkpoint</span>
              <span className="text-emerald-400 font-semibold tracking-wider">|||||| 16h IN LAB</span>
            </div>
          </div>
        </div>

        {/* Bottom-Right: Diagnostic Decision Card */}
        <div className="absolute bottom-24 right-6 xl:right-12 w-64 transform rotate-2 hover:rotate-0 transition-transform duration-300 pointer-events-auto">
          <div className="bg-[#FAFAF9] border border-black/[0.08] rounded-xl p-4 shadow-[0_8px_24px_rgba(0,0,0,0.04)] space-y-2">
            <div className="flex items-center justify-between">
              <span className="font-mono text-[9px] uppercase tracking-wider text-neutral-400">
                DECISION · 02
              </span>
              <span className="font-mono text-[9px] text-[#04432e] font-semibold uppercase">
                100% FREE
              </span>
            </div>
            <div className="font-sans font-semibold text-xs text-neutral-900">
              Zero Financial Risk
            </div>
            <p className="font-sans text-[11px] text-neutral-600 leading-relaxed">
              We teach for 2 days free. Review student feedback and diagnostic scores before deciding on full-time training.
            </p>
          </div>
        </div>
      </div>

      {/* Main Centered Content */}
      <div className="relative z-10 max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 text-center space-y-6 sm:space-y-8">
        {/* Pill Live Badge */}
        <div className="inline-flex items-center gap-2 bg-[#FAFAF8] border border-black/[0.08] hover:border-black/[0.15] px-3.5 py-1.5 rounded-full shadow-2xs transition-all">
          <span className="relative flex h-2 w-2">
            <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-emerald-400 opacity-75" />
            <span className="relative inline-flex rounded-full h-2 w-2 bg-emerald-600" />
          </span>
          <span className="font-mono text-[10px] sm:text-xs font-semibold tracking-wider uppercase text-neutral-800">
            2-Day Campus Trial
          </span>
          <span className="text-neutral-300 text-xs">|</span>
          <a
            href="#trial"
            className="font-sans text-[11px] sm:text-xs text-neutral-600 hover:text-[#04432e] font-medium inline-flex items-center gap-1"
          >
            <span>Learn how the free trial works</span>
            <ChevronRight className="w-3 h-3 text-neutral-400" />
          </a>
        </div>

        {/* Master Headline - Fanout Editorial Style */}
        <div className="space-y-4">
          <h1 className="text-3xl sm:text-5xl md:text-6xl font-sans tracking-tight text-[#04432e] leading-[1.12] font-normal">
            Placement training for engineering colleges. <br />
            <span className="font-serif italic text-neutral-400">
              Taught for free for 2 days.
            </span>
          </h1>

          <p className="max-w-2xl mx-auto text-sm sm:text-base text-neutral-600 font-sans font-normal leading-relaxed">
            We visit your campus and teach for <strong>2 days 100% free</strong> on any domain you pick — DSA, Full-Stack, System Design, or AI/ML. Review student performance and engagement firsthand before committing any budget.
          </p>
        </div>

        {/* CTA Controls - Pill Shape */}
        <div className="flex flex-col sm:flex-row items-center justify-center gap-3 sm:gap-4 pt-2">
          <a
            href="#contact"
            className="group relative bg-[#04432e] hover:bg-[#033423] text-white text-xs font-mono font-medium tracking-[0.14em] uppercase px-8 py-3.5 rounded-full shadow-sm transition-all duration-200 hover:shadow-md inline-flex items-center justify-center gap-2.5 w-full sm:w-auto"
          >
            <span>Book 2-Day Free Trial</span>
            <ArrowRight className="w-3.5 h-3.5 transition-transform duration-200 group-hover:translate-x-1" />
          </a>

          <a
            href="#team"
            className="group bg-white hover:bg-neutral-50 text-neutral-800 border border-black/[0.12] hover:border-black text-xs font-mono font-medium tracking-[0.14em] uppercase px-8 py-3.5 rounded-full transition-all duration-200 inline-flex items-center justify-center gap-2 w-full sm:w-auto"
          >
            <span>Meet the 3 Mentors</span>
            <ArrowRight className="w-3.5 h-3.5 transition-transform duration-200 group-hover:translate-x-1" />
          </a>
        </div>

        {/* 4 Feature Highlights Grid */}
        <div className="grid grid-cols-2 lg:grid-cols-4 gap-3 sm:gap-4 pt-8 text-left">
          <div className="bg-[#FAFAF9] border border-black/[0.06] rounded-xl p-4 space-y-1">
            <span className="font-serif italic text-2xl text-[#04432e] block">2 Days</span>
            <span className="font-mono text-[10px] uppercase tracking-wider text-neutral-500 font-semibold block">
              100% Free on Campus
            </span>
            <p className="font-sans text-[11px] text-neutral-600">
              Zero cost, zero commitment. We teach in your computer labs.
            </p>
          </div>

          <div className="bg-[#FAFAF9] border border-black/[0.06] rounded-xl p-4 space-y-1">
            <span className="font-serif italic text-2xl text-[#04432e] block">Flexible</span>
            <span className="font-mono text-[10px] uppercase tracking-wider text-neutral-500 font-semibold block">
              Any Domain of Choice
            </span>
            <p className="font-sans text-[11px] text-neutral-600">
              DSA, System Design, Full-Stack, or AI/ML. You decide.
            </p>
          </div>

          <div className="bg-[#FAFAF9] border border-black/[0.06] rounded-xl p-4 space-y-1">
            <span className="font-serif italic text-2xl text-[#04432e] block">Review-First</span>
            <span className="font-mono text-[10px] uppercase tracking-wider text-neutral-500 font-semibold block">
              Evaluate Student Impact
            </span>
            <p className="font-sans text-[11px] text-neutral-600">
              Review diagnostic benchmarks before deciding on full-time training.
            </p>
          </div>

          <div className="bg-[#FAFAF9] border border-black/[0.06] rounded-xl p-4 space-y-1">
            <span className="font-serif italic text-2xl text-[#04432e] block">1,300+</span>
            <span className="font-mono text-[10px] uppercase tracking-wider text-neutral-500 font-semibold block">
              Students Mentored
            </span>
            <p className="font-sans text-[11px] text-neutral-600">
              LeetCode Guardian, GFG Rank 1 &amp; Nucleus Club Tech Leads.
            </p>
          </div>
        </div>
      </div>

      {/* Social Proof Bar (Company & Platform Standards) - Fanout Logo Grid */}
      <div className="relative z-10 max-w-6xl mx-auto px-4 sm:px-8 mt-12 sm:mt-16 pt-8 border-t border-black/[0.06]">
        <div className="flex flex-col md:flex-row items-center justify-between gap-4 pb-4">
          <span className="font-mono text-[10px] uppercase tracking-[0.2em] text-neutral-400">
            PROVEN ACROSS INDUSTRY BENCHMARKS &amp; RECRUITING STANDARDS
          </span>
          <div className="inline-flex items-center gap-2 bg-[#FAFAF8] border border-black/[0.06] px-3 py-1 rounded-full">
            <span className="w-2 h-2 rounded-full bg-emerald-500" />
            <span className="font-mono text-[10px] text-neutral-600">Campus trial bookings active for 2026/2027</span>
          </div>
        </div>

        {/* Clean Monochromatic Platform Logos */}
        <div className="grid grid-cols-2 sm:grid-cols-4 md:grid-cols-6 gap-4 sm:gap-6 items-center justify-center opacity-70 grayscale hover:grayscale-0 transition-all duration-300 pt-2">
          <div className="flex items-center justify-center py-2 px-3 bg-neutral-50/60 rounded-lg border border-black/[0.04]">
            <span className="font-mono text-xs font-semibold text-neutral-800 tracking-wider">
              LEETCODE
            </span>
          </div>
          <div className="flex items-center justify-center py-2 px-3 bg-neutral-50/60 rounded-lg border border-black/[0.04]">
            <span className="font-mono text-xs font-semibold text-neutral-800 tracking-wider">
              GEEKSFORGEEKS
            </span>
          </div>
          <div className="flex items-center justify-center py-2 px-3 bg-neutral-50/60 rounded-lg border border-black/[0.04]">
            <span className="font-mono text-xs font-semibold text-neutral-800 tracking-wider">
              NUCLEUS CLUB
            </span>
          </div>
          <div className="flex items-center justify-center py-2 px-3 bg-neutral-50/60 rounded-lg border border-black/[0.04]">
            <span className="font-mono text-xs font-semibold text-neutral-800 tracking-wider">
              GITHUB
            </span>
          </div>
          <div className="flex items-center justify-center py-2 px-3 bg-neutral-50/60 rounded-lg border border-black/[0.04]">
            <span className="font-mono text-xs font-semibold text-neutral-800 tracking-wider">
              LINUX
            </span>
          </div>
          <div className="flex items-center justify-center py-2 px-3 bg-neutral-50/60 rounded-lg border border-black/[0.04]">
            <span className="font-mono text-xs font-semibold text-neutral-800 tracking-wider">
              HACKATHONS
            </span>
          </div>
        </div>
      </div>
    </section>
  );
}
