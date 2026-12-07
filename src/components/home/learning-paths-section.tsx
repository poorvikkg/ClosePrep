"use client";

import { useState } from "react";
import Link from "next/link";
import { ArrowRight, ArrowUpRight, Code2, Cpu, Layers, Network, UserCheck } from "lucide-react";
import { TRAINING_TOPICS } from "@/lib/programs";

const TOPIC_ICONS = {
  dsa: Code2,
  "system-design": Network,
  "full-stack": Layers,
  "ai-ml": Cpu,
} as const;

export function LearningPathsSection() {
  const [selectedId, setSelectedId] = useState<string>(TRAINING_TOPICS[0].id);
  const activeTopic =
    TRAINING_TOPICS.find((t) => t.id === selectedId) ?? TRAINING_TOPICS[0];
  const ActiveIcon =
    TOPIC_ICONS[activeTopic.id as keyof typeof TOPIC_ICONS] ?? Code2;

  return (
    <section
      id="learning-paths"
      className="border-b border-[#04432e]/10 bg-white py-11 sm:py-18 lg:py-24"
    >
      <span id="topics" className="scroll-mt-24" aria-hidden="true" />
      <div className="mx-auto max-w-7xl px-4 sm:px-8 lg:px-14">
        <div className="mb-8 flex flex-col gap-4 border-b border-[#04432e]/10 pb-6 sm:mb-10 sm:flex-row sm:items-end sm:justify-between">
          <div>
            <p className="font-mono text-[11px] font-semibold uppercase tracking-[0.18em] text-[#04432e]/70">
              Course index / 01—04
            </p>
            <h2 className="mt-2 text-3xl font-semibold tracking-tight text-[#111a16] sm:text-4xl">
              Choose a{" "}
              <span className="font-serif font-normal italic text-[#04432e]">
                learning path.
              </span>
            </h2>
          </div>
          <Link
            href="/programs"
            className="inline-flex shrink-0 items-center gap-1.5 self-start rounded-full border border-[#04432e]/15 bg-[#fcfcfa] px-4 py-2 font-mono text-xs font-semibold text-[#04432e] transition-colors hover:border-[#04432e]/40 hover:bg-[#eff4f1] sm:self-auto"
          >
            All courses <ArrowUpRight className="h-4 w-4" />
          </Link>
        </div>

        {/* Mobile Track Switcher (< lg) */}
        <div
          className="mb-5 grid grid-cols-2 gap-2 sm:grid-cols-4 lg:hidden"
          role="tablist"
          aria-label="Choose a learning path"
        >
          {TRAINING_TOPICS.map((topic) => {
            const active = topic.id === activeTopic.id;
            return (
              <button
                key={topic.id}
                type="button"
                role="tab"
                aria-selected={active}
                onClick={() => setSelectedId(topic.id)}
                className={`cursor-pointer rounded-2xl border px-3 py-3 text-left transition-all ${
                  active
                    ? "border-[#04432e] bg-[#04432e] text-white shadow-xs"
                    : "border-[#04432e]/12 bg-[#fcfcfa] text-[#111a16]"
                }`}
              >
                <span
                  className={`block font-mono text-[10px] font-semibold ${
                    active ? "text-emerald-200" : "text-[#04432e]/70"
                  }`}
                >
                  {topic.number}
                </span>
                <span className="mt-0.5 block text-xs font-semibold leading-snug">
                  {topic.title.split(" ").slice(0, 2).join(" ")}
                </span>
              </button>
            );
          })}
        </div>

        {/* Interactive Split Course Map */}
        <div className="grid gap-8 lg:grid-cols-12 lg:items-start">
          {/* Left: Numbered Track Index (Desktop) */}
          <div className="hidden divide-y divide-[#04432e]/10 overflow-hidden rounded-3xl border border-[#04432e]/12 bg-[#fcfcfa] lg:col-span-5 lg:block">
            {TRAINING_TOPICS.map((topic) => {
              const Icon =
                TOPIC_ICONS[topic.id as keyof typeof TOPIC_ICONS] ?? Code2;
              const active = topic.id === activeTopic.id;

              return (
                <button
                  key={topic.id}
                  type="button"
                  onClick={() => setSelectedId(topic.id)}
                  aria-pressed={active}
                  className={`group flex w-full cursor-pointer items-start justify-between gap-4 p-6 text-left transition-all ${
                    active
                      ? "bg-[#04432e] text-white"
                      : "bg-transparent text-[#111a16] hover:bg-white"
                  }`}
                >
                  <div className="flex items-start gap-4">
                    <span
                      className={`mt-0.5 inline-flex h-10 w-10 shrink-0 items-center justify-center rounded-xl transition-colors ${
                        active
                          ? "bg-white/15 text-emerald-200"
                          : "bg-[#eff4f1] text-[#04432e]"
                      }`}
                    >
                      <Icon className="h-4 w-4" />
                    </span>
                    <div>
                      <span
                        className={`block font-mono text-[10px] font-semibold uppercase tracking-[0.16em] ${
                          active ? "text-emerald-200" : "text-[#04432e]/70"
                        }`}
                      >
                        Course {topic.number}
                      </span>
                      <h3 className="mt-1 text-lg font-semibold leading-snug">
                        {topic.title}
                      </h3>
                      <p
                        className={`mt-1 font-mono text-[11px] ${
                          active ? "text-emerald-100/80" : "text-neutral-500"
                        }`}
                      >
                        Lead: {topic.leadInstructor}
                      </p>
                    </div>
                  </div>
                  <ArrowRight
                    className={`mt-2 h-4 w-4 shrink-0 transition-transform ${
                      active
                        ? "translate-x-0.5 text-emerald-200"
                        : "text-neutral-400 group-hover:translate-x-0.5 group-hover:text-[#04432e]"
                    }`}
                  />
                </button>
              );
            })}
          </div>

          {/* Right: Live Selected Course Blueprint */}
          <div
            key={activeTopic.id}
            className="rounded-3xl border border-[#04432e]/12 bg-[#fcfcfa] p-5 shadow-2xs sm:p-8 lg:col-span-7 lg:p-10"
          >
            <div className="flex flex-col justify-between gap-4 border-b border-[#04432e]/10 pb-5 sm:flex-row sm:items-start sm:pb-6">
              <div>
                <div className="inline-flex items-center gap-2 rounded-full bg-[#eff4f1] px-3 py-1 font-mono text-[10px] font-semibold uppercase tracking-wider text-[#04432e]">
                  <ActiveIcon className="h-3.5 w-3.5" />
                  <span>Course {activeTopic.number} Blueprint</span>
                </div>
                <h3 className="mt-3 text-2xl font-semibold tracking-tight text-[#111a16] sm:text-3xl">
                  {activeTopic.title}
                </h3>
                <p className="mt-1.5 inline-flex items-center gap-1.5 font-mono text-xs text-neutral-500">
                  <UserCheck className="h-3.5 w-3.5 shrink-0 text-[#04432e]" />
                  <span>{activeTopic.leadInstructor}</span>
                </p>
              </div>

              <Link
                href={`/programs/${activeTopic.id}`}
                className="inline-flex shrink-0 items-center justify-center gap-2 rounded-full bg-[#04432e] px-5 py-2.5 font-mono text-xs font-semibold text-white transition-colors hover:bg-[#033222]"
              >
                Explore track <ArrowUpRight className="h-4 w-4" />
              </Link>
            </div>

            <p className="mt-5 text-sm leading-relaxed text-neutral-700 sm:text-base">
              {activeTopic.summary}
            </p>

            {/* 2-Day Trial vs Full-Time Comparison */}
            <div className="mt-5 grid gap-4 sm:mt-6 sm:grid-cols-2">
              <div className="rounded-2xl border border-[#04432e]/15 bg-white p-4 sm:p-5">
                <span className="block font-mono text-[10px] font-semibold uppercase tracking-[0.14em] text-[#04432e]">
                  2-Day Campus Trial
                </span>
                <p className="mt-2 text-sm leading-relaxed text-neutral-700">
                  {activeTopic.trialCoverage}
                </p>
              </div>
              <div className="rounded-2xl border border-[#04432e]/10 bg-white p-4 sm:p-5">
                <span className="block font-mono text-[10px] font-semibold uppercase tracking-[0.14em] text-neutral-500">
                  Full-Time Semester
                </span>
                <p className="mt-2 text-sm leading-relaxed text-neutral-700">
                  {activeTopic.fullTimeCoverage}
                </p>
              </div>
            </div>

            {/* Key Skills */}
            <div className="mt-5 border-t border-[#04432e]/10 pt-5 sm:mt-6">
              <span className="block font-mono text-[10px] font-semibold uppercase tracking-[0.14em] text-neutral-500">
                Core Skills Covered
              </span>
              <div className="mt-3 flex flex-wrap gap-2">
                {activeTopic.keySkills.map((skill) => (
                  <Link
                    key={skill}
                    href={`/programs/${activeTopic.id}`}
                    className="rounded-lg border border-[#04432e]/12 bg-white px-3 py-1.5 font-mono text-[11px] font-medium text-[#111a16] transition-colors hover:border-[#04432e] hover:text-[#04432e]"
                  >
                    {skill}
                  </Link>
                ))}
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
