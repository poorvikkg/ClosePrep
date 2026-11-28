"use client";

import Link from "next/link";
import { ArrowRight, ChevronRight, CheckCircle2 } from "lucide-react";

export function HeroSection() {
  const targetCompanies = [
    { name: "Google", role: "Software Engineer" },
    { name: "Microsoft", role: "SDE I / II" },
    { name: "Amazon", role: "SDE Prep" },
    { name: "Uber", role: "Backend Engineer" },
    { name: "Atlassian", role: "Systems Engineer" },
    { name: "Oracle", role: "Cloud Infrastructure" },
    { name: "Cisco", role: "Network & Systems" },
    { name: "Walmart", role: "Full-Stack SDE" },
    { name: "Goldman Sachs", role: "Engineering Analyst" },
    { name: "Adobe", role: "Core Systems" },
  ];

  return (
    <section className="relative overflow-hidden bg-white border-b border-black/[0.08] pt-12 pb-14 sm:pt-18 sm:pb-20 lg:pt-22 lg:pb-24">
      {/* Subtle, clean architectural grid */}
      <div
        className="pointer-events-none absolute inset-0 bg-grid-editorial opacity-35 mask-radial-gentle"
        aria-hidden="true"
      />

      {/* Main Centered Content */}
      <div className="relative z-10 max-w-5xl mx-auto px-4 sm:px-6 lg:px-8 text-center space-y-6 sm:space-y-8">
        {/* Clean Static Pill Badge (No Blinking, No AI Slop) */}
        <div className="inline-flex items-center gap-2 bg-[#FAFAF8] border border-black/[0.1] px-4 py-1.5 rounded-full shadow-2xs">
          <span className="w-2 h-2 rounded-full bg-[#04432e]" />
          <span className="font-mono text-xs font-semibold tracking-wider uppercase text-neutral-800">
            2-Day Free Campus Trial
          </span>
          <span className="text-neutral-300">|</span>
          <span className="text-xs text-neutral-600 font-sans">
            Flexible topic choice · Zero college budget
          </span>
        </div>

        {/* Master Headline */}
        <div className="space-y-4 max-w-4xl mx-auto">
          <h1 className="text-3xl sm:text-5xl md:text-6xl font-sans tracking-tight text-[#04432e] leading-[1.12] font-normal">
            Placement training for engineering colleges. <br />
            <span className="font-serif italic text-neutral-500">
              Taught on campus. Free for 2 days.
            </span>
          </h1>

          <p className="max-w-2xl mx-auto text-sm sm:text-base text-neutral-600 font-sans font-normal leading-relaxed">
            ClosePrep brings contest-grade peer mentorship directly into your college computer labs. We teach for <strong>2 days 100% free</strong> on any domain you choose — DSA, Full-Stack, System Design, or AI/ML. Review student feedback and diagnostic scores before deciding on full-time training.
          </p>
        </div>

        {/* Action Controls */}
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

        {/* 4 Value Pillars - Clean, Non-Gimmicky */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4 pt-6 text-left">
          <div className="bg-[#FAFAF9] border border-black/[0.08] rounded-xl p-4 sm:p-5 space-y-1.5 shadow-2xs">
            <span className="font-serif italic text-2xl text-[#04432e] block leading-tight">
              2 Days Free
            </span>
            <span className="font-mono text-[10px] uppercase tracking-wider text-neutral-500 font-semibold block">
              100% Free on Campus
            </span>
            <p className="font-sans text-xs text-neutral-600 leading-relaxed">
              We teach live in your computer labs with zero financial commitment or paperwork.
            </p>
          </div>

          <div className="bg-[#FAFAF9] border border-black/[0.08] rounded-xl p-4 sm:p-5 space-y-1.5 shadow-2xs">
            <span className="font-serif italic text-2xl text-[#04432e] block leading-tight">
              Flexible Topic
            </span>
            <span className="font-mono text-[10px] uppercase tracking-wider text-neutral-500 font-semibold block">
              College Choice
            </span>
            <p className="font-sans text-xs text-neutral-600 leading-relaxed">
              Pick DSA, System Design, Full-Stack, or AI/ML based on student requirements.
            </p>
          </div>

          <div className="bg-[#FAFAF9] border border-black/[0.08] rounded-xl p-4 sm:p-5 space-y-1.5 shadow-2xs">
            <span className="font-serif italic text-2xl text-[#04432e] block leading-tight">
              Review-First
            </span>
            <span className="font-mono text-[10px] uppercase tracking-wider text-neutral-500 font-semibold block">
              Zero Risk Hiring
            </span>
            <p className="font-sans text-xs text-neutral-600 leading-relaxed">
              Review student engagement and test results firsthand before engaging full-time.
            </p>
          </div>

          <div className="bg-[#FAFAF9] border border-black/[0.08] rounded-xl p-4 sm:p-5 space-y-1.5 shadow-2xs">
            <span className="font-serif italic text-2xl text-[#04432e] block leading-tight">
              1,300+ Mentored
            </span>
            <span className="font-mono text-[10px] uppercase tracking-wider text-neutral-500 font-semibold block">
              Top Practitioner Leads
            </span>
            <p className="font-sans text-xs text-neutral-600 leading-relaxed">
              Taught by LeetCode Guardian (Rank 2,000) and former Nucleus Tech Leads.
            </p>
          </div>
        </div>
      </div>

      {/* Target Companies Strip - Clean & Professional */}
      <div className="relative z-10 max-w-6xl mx-auto px-4 sm:px-8 mt-14 sm:mt-16 pt-8 border-t border-black/[0.08]">
        <div className="flex flex-col sm:flex-row items-center justify-between gap-3 pb-4">
          <span className="font-mono text-[11px] uppercase tracking-[0.16em] text-neutral-500 font-medium">
            Preparing students for Tier-1 hiring rounds and OA screening at:
          </span>
          <span className="font-mono text-[11px] text-[#04432e] font-semibold">
            Product &amp; High-Scale Engineering Cutoffs
          </span>
        </div>

        {/* Real Company Badges */}
        <div className="grid grid-cols-2 sm:grid-cols-5 gap-3 pt-2">
          {targetCompanies.map((company, idx) => (
            <div
              key={idx}
              className="bg-[#FAFAF8] border border-black/[0.06] hover:border-black/[0.15] rounded-lg py-2.5 px-3 flex flex-col items-center justify-center text-center transition-colors"
            >
              <span className="font-sans font-semibold text-sm text-neutral-900 tracking-tight">
                {company.name}
              </span>
              <span className="font-mono text-[10px] text-neutral-500">
                {company.role}
              </span>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
