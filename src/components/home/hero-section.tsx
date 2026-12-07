"use client";

import { useState } from "react";
import Link from "next/link";
import { ArrowRight, ArrowUpRight, PlayCircle } from "lucide-react";
import { CompanyLogoRotator } from "@/components/home/company-logo-rotator";
import { FAMOUS_COMPANIES } from "@/components/company-logos";

const DECK_CARDS = [
  {
    id: "dsa",
    title: "Data Structures",
    detail: "Patterns · Practice · OAs",
    color: "bg-[#04432e]",
    text: "text-[#e9f4ee]",
    barColors: ["bg-[#04432e]", "bg-emerald-300", "bg-amber-200"],
  },
  {
    id: "system-design",
    title: "System Design",
    detail: "Concepts · Cases · Builds",
    color: "bg-[#fff8e7]",
    text: "text-[#6d4528]",
    barColors: ["bg-[#8c5a35]", "bg-amber-300", "bg-emerald-300"],
  },
  {
    id: "full-stack",
    title: "Full-Stack",
    detail: "Build and ship projects",
    color: "bg-[#eff4f1]",
    text: "text-[#04432e]",
    barColors: ["bg-[#04432e]/70", "bg-emerald-400", "bg-amber-200"],
  },
] as const;

const STUDY_NOTES = [
  {
    step: "01 / 04",
    tag: "Learning note · 01",
    title: "Start with the fundamentals",
    body: "Build strong problem-solving habits, then apply them in real interviews.",
    footer: "DSA · Foundations",
  },
  {
    step: "02 / 04",
    tag: "Learning note · 02",
    title: "Think in system trade-offs",
    body: "Break down caching, queues, and scaling bottlenecks on a clean canvas.",
    footer: "System Design · HLD",
  },
  {
    step: "03 / 04",
    tag: "Learning note · 03",
    title: "Ship real full-stack apps",
    body: "Connect clean APIs, relational databases, and fast UIs in live lab sessions.",
    footer: "Full-Stack · Builds",
  },
  {
    step: "04 / 04",
    tag: "Learning note · 04",
    title: "Build applied AI workflows",
    body: "Turn embeddings, models, and data pipelines into working software.",
    footer: "Applied AI · ML",
  },
] as const;

// Slot visual transforms for back -> mid -> front positions in the fanned deck
const DECK_SLOTS = [
  "left-[-14px] top-[56px] -rotate-[12deg] z-10 scale-[0.96] group-hover/deck:left-[-26px] group-hover/deck:-rotate-[15deg]",
  "left-[86px] top-[86px] rotate-[9deg] z-20 scale-[0.98] group-hover/deck:left-[104px] group-hover/deck:rotate-[12deg]",
  "left-[32px] top-[158px] -rotate-[2deg] z-30 scale-100 shadow-[0_20px_40px_-10px_rgba(4,67,46,0.28)]",
] as const;

export function HeroSection() {
  const [frontCardIdx, setFrontCardIdx] = useState(2);
  const [noteIdx, setNoteIdx] = useState(0);
  const [trialStep, setTrialStep] = useState(2);

  const activeDeckCard = DECK_CARDS[frontCardIdx];
  const activeNote = STUDY_NOTES[noteIdx];

  // Order cards into back (0), middle (1), front (2) relative to frontCardIdx
  const getSlotIndex = (cardIdx: number) => {
    if (cardIdx === frontCardIdx) return 2;
    const others = DECK_CARDS.map((_, i) => i).filter((i) => i !== frontCardIdx);
    return others.indexOf(cardIdx);
  };

  return (
    <section className="relative isolate flex min-h-[560px] flex-col justify-between overflow-hidden border-b border-[#04432e]/10 bg-[radial-gradient(ellipse_75%_60%_at_50%_38%,#ffffff_40%,#f3f6f4_100%)] lg:min-h-[calc(100svh-96px)]">
      {/* Subtle architectural dot backdrop */}
      <div
        className="pointer-events-none absolute inset-0 bg-dots-editorial opacity-35 mask-radial-gentle"
        aria-hidden="true"
      />

      {/* Left Interactive Fanned Deck */}
      <div className="group/deck absolute left-[4%] top-12 z-20 hidden h-[360px] w-[320px] xl:block">
        {DECK_CARDS.map((card, idx) => {
          const slot = getSlotIndex(idx);
          const isFront = slot === 2;

          return (
            <div
              key={card.id}
              role="button"
              tabIndex={0}
              aria-label={`Select ${card.title} path`}
              onClick={() => setFrontCardIdx(idx)}
              onKeyDown={(e) => {
                if (e.key === "Enter" || e.key === " ") {
                  e.preventDefault();
                  setFrontCardIdx(idx);
                }
              }}
              className={`absolute flex h-[218px] w-[154px] cursor-pointer flex-col justify-between rounded-2xl border-[4px] border-white p-4 text-left shadow-[0_14px_32px_-8px_rgba(4,67,46,0.18)] transition-all duration-500 ease-[cubic-bezier(0.16,1,0.3,1)] hover:-translate-y-2 ${DECK_SLOTS[slot]} ${card.color} ${card.text}`}
            >
              <div className="flex items-center justify-between gap-1">
                <span className="font-mono text-[8px] uppercase tracking-[.14em] opacity-75">
                  ClosePrep / Path
                </span>
                {isFront && (
                  <span className="h-1.5 w-1.5 rounded-full bg-current opacity-80" />
                )}
              </div>

              <div>
                <p className="font-serif text-[22px] leading-[1.05]">
                  {card.title}
                </p>
                <p className="mt-2 text-[10px] leading-4 opacity-80">
                  {card.detail}
                </p>
              </div>

              {isFront ? (
                <Link
                  href={`/programs/${card.id}`}
                  onClick={(e) => e.stopPropagation()}
                  className="inline-flex items-center gap-1 font-mono text-[9px] font-semibold uppercase tracking-wider underline decoration-current/40 underline-offset-4 transition-opacity hover:opacity-80"
                >
                  Open track <ArrowUpRight className="h-3 w-3" />
                </Link>
              ) : (
                <div className="h-1 rounded-full bg-current opacity-25" />
              )}
            </div>
          );
        })}

        {/* Interactive Roadmap Mini-Widget */}
        <button
          type="button"
          onClick={() => setFrontCardIdx((prev) => (prev + 1) % DECK_CARDS.length)}
          title="Click to cycle learning paths"
          className="animate-float-slow absolute left-[116px] top-[248px] z-40 w-[144px] rotate-[2deg] cursor-pointer rounded-2xl border-[4px] border-white bg-white p-3.5 text-left shadow-[0_14px_30px_-8px_rgba(4,67,46,0.2)] transition-transform duration-300 hover:scale-105 hover:rotate-0"
        >
          <div className="flex items-center justify-between">
            <span className="font-mono text-[8px] uppercase tracking-widest text-neutral-400">
              Your roadmap
            </span>
            <span className="font-mono text-[8px] font-semibold text-[#04432e]">
              0{frontCardIdx + 1}/03
            </span>
          </div>
          <div className="mt-2.5 space-y-2">
            <div
              className={`h-2 rounded-full transition-all duration-300 ${
                frontCardIdx === 0 ? "w-24" : "w-16"
              } ${activeDeckCard.barColors[0]}`}
            />
            <div
              className={`h-2 rounded-full transition-all duration-300 ${
                frontCardIdx === 1 ? "w-24" : "w-20"
              } ${activeDeckCard.barColors[1]}`}
            />
            <div
              className={`h-2 rounded-full transition-all duration-300 ${
                frontCardIdx === 2 ? "w-24" : "w-12"
              } ${activeDeckCard.barColors[2]}`}
            />
          </div>
        </button>
      </div>

      {/* Right Interactive Study Note + Trial Stepper */}
      <div className="absolute right-[5%] top-14 z-20 hidden w-[224px] xl:block">
        <div className="relative rotate-[3deg] rounded-3xl border border-[#04432e]/12 bg-white p-5 shadow-[0_16px_38px_-12px_rgba(4,67,46,0.16)] transition-all duration-300 hover:rotate-0 hover:shadow-[0_22px_45px_-12px_rgba(4,67,46,0.24)]">
          <div className="flex items-center justify-between">
            <p className="font-mono text-[8px] uppercase tracking-[.16em] text-[#04432e]/60">
              {activeNote.tag}
            </p>
            <div className="flex gap-1">
              {STUDY_NOTES.map((note, i) => (
                <button
                  key={note.step}
                  type="button"
                  aria-label={`View ${note.tag}`}
                  onClick={() => setNoteIdx(i)}
                  className={`h-1.5 cursor-pointer rounded-full transition-all ${
                    i === noteIdx
                      ? "w-4 bg-[#04432e]"
                      : "w-1.5 bg-neutral-200 hover:bg-[#04432e]/40"
                  }`}
                />
              ))}
            </div>
          </div>

          <h2 className="mt-3 text-[18px] font-semibold leading-snug tracking-tight text-[#111a16]">
            {activeNote.title}
          </h2>
          <p className="mt-2.5 text-[11px] leading-relaxed text-neutral-500">
            {activeNote.body}
          </p>
          <div className="mt-4 border-t border-[#04432e]/8 pt-3 font-mono text-[8px] uppercase tracking-wider text-neutral-400">
            {activeNote.footer}
          </div>

          <button
            type="button"
            onClick={() => setNoteIdx((prev) => (prev + 1) % STUDY_NOTES.length)}
            className="animate-float-slow absolute -bottom-4 -left-4 flex cursor-pointer items-center gap-2 rounded-xl bg-[#04432e] px-3.5 py-2 text-white shadow-lg transition-transform hover:scale-105 active:scale-95"
          >
            <span className="rounded bg-white/15 px-2 py-0.5 font-mono text-[9px]">
              Checkpoint
            </span>
            <span className="font-mono text-[11px] font-semibold">
              {activeNote.step}
            </span>
          </button>
        </div>

        {/* Interactive Milestone Card */}
        <button
          type="button"
          onClick={() => setTrialStep((prev) => (prev % 4) + 1)}
          className="mt-10 ml-auto block w-[212px] -rotate-[3.5deg] cursor-pointer rounded-2xl border border-[#04432e]/12 bg-white/95 p-4 text-left shadow-[0_12px_28px_-10px_rgba(4,67,46,0.14)] transition-all duration-300 hover:rotate-0 hover:-translate-y-1 hover:border-[#04432e]/30"
        >
          <div className="flex items-center justify-between">
            <span className="font-mono text-[8px] uppercase tracking-widest text-[#04432e]/70">
              2-Day Campus Trial
            </span>
            <span className="font-mono text-[8px] font-semibold text-[#04432e]">
              Step {trialStep}/4
            </span>
          </div>
          <p className="mt-2 text-xs font-semibold leading-5 text-[#111a16]">
            From your first concept to interview day
          </p>
          <div className="mt-3 flex gap-1.5">
            {[1, 2, 3, 4].map((step) => (
              <i
                key={step}
                className={`h-1.5 w-8 rounded-full transition-colors duration-300 ${
                  step <= trialStep ? "bg-[#04432e]" : "bg-neutral-200"
                }`}
              />
            ))}
          </div>
        </button>
      </div>

      {/* Centered Minimal Hero Content */}
      <div className="relative mx-auto flex w-full max-w-4xl flex-1 flex-col items-center justify-center px-4 pb-10 pt-10 text-center sm:px-8 sm:pb-12 sm:pt-14">
        <Link
          href="/programs"
          className="inline-flex items-center gap-2 rounded-full border border-[#04432e]/15 bg-[#eff4f1] px-3.5 py-1.5 font-mono text-[11px] font-semibold text-[#04432e] transition-colors hover:bg-[#e1ede7]"
        >
          <span>Placement paths</span>
          <ArrowRight className="h-3 w-3" />
        </Link>

        <h1 className="mt-6 max-w-[820px] text-balance text-[clamp(2.15rem,7.2vw,4.9rem)] font-semibold leading-[1.04] tracking-tight text-[#111a16] sm:mt-7">
          Everything a beginner needs to know{" "}
          <span className="font-serif font-normal italic text-[#04432e]">
            to get placed at
          </span>
        </h1>

        <div className="mt-5 sm:mt-6" aria-label="Company logo">
          <CompanyLogoRotator />
        </div>

        <div className="mt-8 flex w-full max-w-sm flex-col items-center justify-center gap-3 sm:mt-9 sm:w-auto sm:max-w-none sm:flex-row sm:gap-3.5">
          <Link
            href="#learning-paths"
            className="inline-flex min-h-12 w-full items-center justify-center gap-2.5 rounded-full bg-[#04432e] px-7 text-sm font-semibold text-white shadow-[0_12px_26px_-10px_rgba(4,67,46,0.55)] transition-all hover:-translate-y-0.5 hover:bg-[#033222] sm:w-auto"
          >
            Explore paths <ArrowRight className="h-4 w-4" />
          </Link>
          <Link
            href="/for-colleges"
            className="inline-flex min-h-12 w-full items-center justify-center gap-2 rounded-full border border-[#04432e]/20 bg-white px-6 text-sm font-semibold text-[#04432e] transition-colors hover:border-[#04432e]/45 hover:bg-[#eff4f1] sm:w-auto"
          >
            <PlayCircle className="h-4 w-4" /> For colleges
          </Link>
        </div>

        {/* Compact Interactive Card Switcher for Mobile & Tablet (< xl) */}
        <div className="mt-8 w-full max-w-md xl:hidden">
          <div className="rounded-3xl border border-[#04432e]/12 bg-white/95 p-4 text-left shadow-[0_14px_34px_-14px_rgba(4,67,46,0.16)]">
            <div className="flex items-center justify-between gap-2 pb-3">
              <div className="flex flex-wrap gap-1.5">
                {DECK_CARDS.map((card, idx) => (
                  <button
                    key={card.id}
                    type="button"
                    onClick={() => setFrontCardIdx(idx)}
                    className={`cursor-pointer rounded-full px-3 py-1.5 font-mono text-[10px] font-semibold transition-colors ${
                      frontCardIdx === idx
                        ? "bg-[#04432e] text-white"
                        : "bg-[#eff4f1] text-[#04432e]"
                    }`}
                  >
                    {card.title}
                  </button>
                ))}
              </div>
              <span className="shrink-0 font-mono text-[10px] font-semibold text-neutral-400">
                0{frontCardIdx + 1}/03
              </span>
            </div>

            <div
              className={`flex items-center justify-between gap-3 rounded-2xl p-4 transition-colors duration-300 ${activeDeckCard.color} ${activeDeckCard.text}`}
            >
              <div>
                <span className="font-mono text-[9px] uppercase tracking-[0.14em] opacity-75">
                  ClosePrep / Path
                </span>
                <p className="mt-1 font-serif text-2xl leading-tight">
                  {activeDeckCard.title}
                </p>
                <p className="mt-1 text-xs opacity-85">{activeDeckCard.detail}</p>
              </div>
              <Link
                href={`/programs/${activeDeckCard.id}`}
                className="inline-flex shrink-0 items-center gap-1 rounded-full bg-white px-3.5 py-2 font-mono text-[10px] font-semibold text-[#04432e] shadow-2xs"
              >
                Open <ArrowUpRight className="h-3.5 w-3.5" />
              </Link>
            </div>
          </div>
        </div>
      </div>

      {/* Quiet Company Marquee */}
      <div className="relative border-t border-[#04432e]/8 bg-white/80 py-3.5">
        <div className="overflow-hidden">
          <div className="animate-marquee-scroll flex items-center gap-10 px-4">
            {[...FAMOUS_COMPANIES, ...FAMOUS_COMPANIES].map((company, idx) => {
              const CompanyLogo = company.Logo;
              return (
                <div
                  key={`${company.id}-${idx}`}
                  className="flex shrink-0 items-center gap-2 text-neutral-400 transition-colors hover:text-[#04432e]"
                >
                  <CompanyLogo size={16} className="shrink-0" />
                  <span className="font-mono text-xs font-medium tracking-tight">
                    {company.name}
                  </span>
                </div>
              );
            })}
          </div>
        </div>
      </div>
    </section>
  );
}
