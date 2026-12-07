"use client";

import { useState } from "react";
import Link from "next/link";
import { ArrowUpRight, CheckCircle2, Globe } from "lucide-react";
import { FOUNDERS } from "@/lib/founders";

const CRISP_SUMMARIES: Record<
  string,
  { badge: string; headline: string; teaches: string[] }
> = {
  poorvik: {
    badge: "DSA & Algorithms",
    headline: "National CP Winner · LeetCode Guardian (Global 2,000)",
    teaches: ["Graphs & DP", "OA Speed Tactics", "Backend & DBs"],
  },
  prajwal: {
    badge: "AI/ML & Architecture",
    headline: "National Hackathon Winner · Former Nucleus Tech Lead",
    teaches: ["System Design", "Applied AI & RAG", "Distributed Scale"],
  },
  rakshith: {
    badge: "Linux & Full-Stack",
    headline: "National Hackathon Winner · Former Nucleus Dev Lead",
    teaches: ["Full-Stack Web", "Linux & OS", "3D & Systems"],
  },
};

type CardTab = "stats" | "teaches" | "work";

export function TeamSection() {
  const [cardTabs, setCardTabs] = useState<Record<string, CardTab>>({});

  const getTab = (id: string): CardTab => cardTabs[id] ?? "stats";
  const setTab = (id: string, tab: CardTab) =>
    setCardTabs((prev) => ({ ...prev, [id]: tab }));

  return (
    <section
      id="team"
      className="relative overflow-hidden border-b border-[#04432e]/10 bg-white py-11 sm:py-18 lg:py-24"
    >
      <div
        className="pointer-events-none absolute inset-0 bg-dots-editorial opacity-25 mask-radial-gentle"
        aria-hidden="true"
      />

      <div className="relative mx-auto max-w-7xl space-y-10 px-4 sm:px-8 lg:px-14">
        {/* Header */}
        <div className="flex flex-col justify-between gap-4 border-b border-[#04432e]/10 pb-6 md:flex-row md:items-end">
          <div className="max-w-2xl space-y-2">
            <span className="block font-mono text-[11px] font-semibold uppercase tracking-[0.16em] text-[#04432e]/70">
              The Instructors
            </span>
            <h2 className="text-3xl font-semibold tracking-tight text-[#111a16] sm:text-4xl lg:text-5xl">
              Meet your{" "}
              <span className="font-serif font-normal italic text-[#04432e]">
                instructors.
              </span>
            </h2>
            <p className="text-sm leading-relaxed text-neutral-600 sm:text-base">
              Engineers and mentors teaching practical software skills.
            </p>
          </div>

          <Link
            href="/programs"
            className="inline-flex shrink-0 items-center gap-1.5 self-start rounded-full border border-[#04432e]/15 bg-[#fcfcfa] px-4 py-2 font-mono text-xs font-semibold text-[#04432e] transition-colors hover:border-[#04432e]/40 hover:bg-[#eff4f1] md:self-auto"
          >
            View courses <ArrowUpRight className="h-3.5 w-3.5" />
          </Link>
        </div>

        {/* 3 Crisp Interactive Mentor Cards */}
        <div className="grid grid-cols-1 gap-6 lg:grid-cols-3">
          {FOUNDERS.map((founder, idx) => {
            const crisp = CRISP_SUMMARIES[founder.id];
            const activeTab = getTab(founder.id);
            const initials = founder.name
              .split(" ")
              .slice(0, 2)
              .map((part) => part.charAt(0))
              .join("");

            return (
              <article
                key={founder.id}
                className="luxury-card flex flex-col justify-between rounded-3xl border border-[#04432e]/12 bg-[#fcfcfa] p-5 hover:bg-white sm:p-7"
              >
                <div>
                  {/* Top Row: Avatar + Domain Pill */}
                  <div className="flex items-center justify-between gap-3">
                    <div className="flex h-12 w-12 items-center justify-center rounded-2xl bg-[#04432e] font-mono text-sm font-bold text-white shadow-xs">
                      {initials}
                    </div>
                    <span className="rounded-full border border-[#04432e]/15 bg-[#eff4f1] px-3 py-1 font-mono text-[10px] font-semibold uppercase tracking-wider text-[#04432e]">
                      {crisp?.badge ?? founder.role}
                    </span>
                  </div>

                  {/* Name & 1-line Credential */}
                  <div className="mt-5">
                    <div className="flex items-center justify-between gap-2">
                      <h3 className="text-2xl font-semibold tracking-tight text-[#111a16]">
                        {founder.name}
                      </h3>
                      <span className="font-mono text-[11px] text-neutral-400">
                        0{idx + 1}
                      </span>
                    </div>
                    <p className="mt-1 font-mono text-xs font-medium text-[#04432e]">
                      {founder.role}
                    </p>
                    <p className="mt-2 text-xs leading-relaxed text-neutral-600">
                      {crisp?.headline ?? founder.title}
                    </p>
                  </div>

                  {/* Interactive Mini-Tabs inside Card */}
                  <div
                    className="mt-5 grid grid-cols-3 gap-1 rounded-xl border border-[#04432e]/10 bg-white p-1"
                    role="tablist"
                    aria-label={`${founder.name} profile views`}
                  >
                    {(
                      [
                        { id: "stats", label: "Stats" },
                        { id: "teaches", label: "Teaches" },
                        { id: "work", label: "Highlights" },
                      ] as const
                    ).map((tab) => (
                      <button
                        key={tab.id}
                        type="button"
                        role="tab"
                        aria-selected={activeTab === tab.id}
                        onClick={() => setTab(founder.id, tab.id)}
                        className={`cursor-pointer rounded-lg py-1.5 font-mono text-[10px] font-semibold uppercase tracking-wider transition-all ${
                          activeTab === tab.id
                            ? "bg-[#04432e] text-white shadow-2xs"
                            : "text-neutral-500 hover:text-[#04432e]"
                        }`}
                      >
                        {tab.label}
                      </button>
                    ))}
                  </div>

                  {/* Tab Content */}
                  {activeTab === "stats" && (
                    <div className="mt-4 space-y-4">
                      <div className="grid grid-cols-2 gap-2.5">
                        {founder.keyStats.map((stat) => (
                          <div
                            key={stat.label}
                            className="rounded-2xl border border-[#04432e]/8 bg-white p-3.5"
                          >
                            <span className="block font-serif text-xl italic leading-tight text-[#04432e] sm:text-2xl">
                              {stat.value}
                            </span>
                            <span className="mt-1 block font-mono text-[10px] uppercase leading-snug tracking-wider text-neutral-500">
                              {stat.label}
                            </span>
                          </div>
                        ))}
                      </div>
                      <div className="flex flex-wrap gap-1.5">
                        {(crisp?.teaches ?? []).map((item) => (
                          <span
                            key={item}
                            className="rounded-full border border-[#04432e]/10 bg-white px-2.5 py-1 font-mono text-[10px] font-medium text-neutral-700"
                          >
                            {item}
                          </span>
                        ))}
                      </div>
                    </div>
                  )}

                  {activeTab === "teaches" && (
                    <ul className="mt-4 space-y-2.5 rounded-2xl border border-[#04432e]/8 bg-white p-4 text-xs leading-relaxed text-neutral-700">
                      {founder.topicsTaught.map((topic) => (
                        <li key={topic} className="flex items-start gap-2">
                          <CheckCircle2 className="mt-0.5 h-3.5 w-3.5 shrink-0 text-[#04432e]" />
                          <span>{topic}</span>
                        </li>
                      ))}
                    </ul>
                  )}

                  {activeTab === "work" && (
                    <ul className="mt-4 space-y-2.5 rounded-2xl border border-[#04432e]/8 bg-white p-4 text-xs leading-relaxed text-neutral-700">
                      {founder.highlights.map((item) => (
                        <li key={item} className="flex items-start gap-2">
                          <span className="mt-1.5 h-1.5 w-1.5 shrink-0 rounded-full bg-[#04432e]" />
                          <span>{item}</span>
                        </li>
                      ))}
                    </ul>
                  )}
                </div>

                {/* Card Footer */}
                <div className="mt-6 flex items-center justify-between gap-3 border-t border-[#04432e]/10 pt-4">
                  <Link
                    href="/#contact"
                    className="inline-flex items-center gap-1 font-mono text-[11px] font-semibold text-[#04432e] hover:underline"
                  >
                    Book session <ArrowUpRight className="h-3.5 w-3.5" />
                  </Link>

                  {founder.portfolioUrl && (
                    <a
                      href={founder.portfolioUrl}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="inline-flex items-center gap-1 font-mono text-[11px] font-medium text-neutral-500 transition-colors hover:text-[#04432e]"
                    >
                      <Globe className="h-3.5 w-3.5" />
                      <span>{founder.portfolioUrl.replace("https://", "")}</span>
                      <ArrowUpRight className="h-3 w-3" />
                    </a>
                  )}
                </div>
              </article>
            );
          })}
        </div>
      </div>
    </section>
  );
}
