"use client";

import { useState } from "react";
import Link from "next/link";
import { ArrowRight, ArrowUpRight, Search } from "lucide-react";
import { TRAINING_TOPICS } from "@/lib/programs";

type ViewFilter = "all" | "trial" | "full";

export function TopicsSection() {
  const [query, setQuery] = useState("");
  const [viewMode, setViewMode] = useState<ViewFilter>("all");

  const normalized = query.trim().toLowerCase();
  const filteredTopics = TRAINING_TOPICS.filter((topic) => {
    if (!normalized) return true;
    return (
      topic.title.toLowerCase().includes(normalized) ||
      topic.summary.toLowerCase().includes(normalized) ||
      topic.leadInstructor.toLowerCase().includes(normalized) ||
      topic.keySkills.some((skill) => skill.toLowerCase().includes(normalized))
    );
  });

  return (
    <section
      id="topics"
      className="border-b border-[#04432e]/10 bg-[#fcfcfa] py-11 sm:py-16 lg:py-20"
    >
      <div className="mx-auto max-w-7xl px-4 sm:px-8 lg:px-14">
        <div className="flex flex-col justify-between gap-6 border-b border-[#04432e]/10 pb-8 lg:flex-row lg:items-end">
          <div>
            <p className="font-mono text-[11px] font-semibold uppercase tracking-[0.18em] text-[#04432e]/70">
              ClosePrep / Course index
            </p>
            <h1 className="mt-3 max-w-3xl text-3xl font-semibold tracking-tight text-[#111a16] sm:text-4xl lg:text-5xl">
              Technical learning,{" "}
              <span className="font-serif font-normal italic text-[#04432e]">
                mapped.
              </span>
            </h1>
            <p className="mt-3 max-w-2xl text-sm leading-relaxed text-neutral-600 sm:text-base">
              Explore each track’s core topics, practical exercises, and semester curriculum.
            </p>
          </div>

          {/* Interactive Search & Mode Controls */}
          <div className="flex flex-col gap-3 sm:flex-row sm:items-center">
            <div className="relative">
              <Search className="pointer-events-none absolute left-3.5 top-1/2 h-4 w-4 -translate-y-1/2 text-neutral-400" />
              <input
                type="search"
                value={query}
                onChange={(e) => setQuery(e.target.value)}
                placeholder="Filter topics or skills..."
                aria-label="Filter topics or skills"
                className="w-full rounded-full border border-[#04432e]/15 bg-white py-2 pl-10 pr-4 text-base text-[#111a16] focus:border-[#04432e] focus:outline-none sm:w-56 sm:text-xs"
              />
            </div>

            <div className="inline-flex rounded-full border border-[#04432e]/15 bg-white p-1">
              {(
                [
                  { id: "all", label: "Both" },
                  { id: "trial", label: "2-Day Trial" },
                  { id: "full", label: "Semester" },
                ] as const
              ).map((tab) => (
                <button
                  key={tab.id}
                  type="button"
                  onClick={() => setViewMode(tab.id)}
                  className={`cursor-pointer rounded-full px-3 py-1 font-mono text-[11px] font-medium transition-colors ${
                    viewMode === tab.id
                      ? "bg-[#04432e] text-white"
                      : "text-neutral-600 hover:text-[#04432e]"
                  }`}
                >
                  {tab.label}
                </button>
              ))}
            </div>
          </div>
        </div>

        <div className="mt-8 grid gap-10 lg:grid-cols-[240px_minmax(0,1fr)] lg:gap-14">
          <aside className="hidden lg:sticky lg:top-28 lg:block lg:self-start">
            <p className="font-mono text-[10px] uppercase tracking-[0.16em] text-neutral-400">
              On this page
            </p>
            <nav
              className="mt-3 grid grid-cols-2 gap-2 sm:grid-cols-4 lg:grid-cols-1"
              aria-label="Course index"
            >
              {TRAINING_TOPICS.map((topic) => (
                <a
                  key={topic.id}
                  href={`#${topic.id}`}
                  className="rounded-xl border border-[#04432e]/10 bg-white px-3 py-2.5 text-xs font-medium text-neutral-700 transition-colors hover:border-[#04432e]/40 hover:text-[#04432e] lg:rounded-none lg:border-x-0 lg:border-t-0 lg:border-b lg:bg-transparent lg:px-0"
                >
                  <span className="mr-2 font-mono text-[10px] text-[#04432e]">
                    {topic.number}
                  </span>
                  {topic.title}
                </a>
              ))}
            </nav>
            <div className="mt-6 hidden rounded-2xl border border-[#04432e]/12 bg-[#eff4f1] p-4 lg:block">
              <p className="text-sm font-semibold text-[#111a16]">For college teams</p>
              <p className="mt-1 text-xs leading-5 text-neutral-600">
                Host a free two-day workshop and review the training with your students.
              </p>
              <Link
                href="/for-colleges"
                className="mt-3 inline-flex items-center gap-1 font-mono text-[11px] font-semibold text-[#04432e] hover:underline"
              >
                Explore workshops <ArrowUpRight className="h-3.5 w-3.5" />
              </Link>
            </div>
          </aside>

          <div className="space-y-6">
            {filteredTopics.length === 0 ? (
              <div className="rounded-3xl border border-[#04432e]/10 bg-white p-8 text-center">
                <p className="text-sm font-medium text-neutral-700">
                  No tracks match &ldquo;{query}&rdquo;.
                </p>
                <button
                  type="button"
                  onClick={() => setQuery("")}
                  className="mt-3 cursor-pointer font-mono text-xs font-semibold text-[#04432e] underline"
                >
                  Clear filter
                </button>
              </div>
            ) : (
              filteredTopics.map((topic) => (
                <article
                  key={topic.id}
                  id={topic.id}
                  className="scroll-mt-28 rounded-3xl border border-[#04432e]/10 bg-white p-6 shadow-2xs sm:p-8"
                >
                  <div className="flex flex-col gap-3 sm:flex-row sm:items-start sm:justify-between">
                    <div>
                      <p className="font-mono text-[11px] font-semibold uppercase tracking-[0.16em] text-[#04432e]">
                        Course {topic.number} / {topic.instructorRole}
                      </p>
                      <h2 className="mt-2 text-2xl font-semibold tracking-tight text-[#111a16] sm:text-3xl">
                        {topic.title}
                      </h2>
                    </div>
                    <Link
                      href={`/programs/${topic.id}`}
                      className="inline-flex shrink-0 items-center gap-2 rounded-full border border-[#04432e]/15 bg-[#fcfcfa] px-4 py-2 font-mono text-[11px] font-semibold text-[#04432e] transition-colors hover:border-[#04432e] hover:bg-[#eff4f1]"
                    >
                      Interactive track <ArrowRight className="h-3.5 w-3.5" />
                    </Link>
                  </div>

                  <p className="mt-3 max-w-3xl text-sm leading-relaxed text-neutral-600">
                    {topic.summary}
                  </p>

                  <div
                    className={`mt-6 grid gap-4 ${
                      viewMode === "all" ? "md:grid-cols-2" : "grid-cols-1"
                    }`}
                  >
                    {(viewMode === "all" || viewMode === "trial") && (
                      <div className="rounded-2xl border border-[#04432e]/10 bg-[#eff4f1]/60 p-4 sm:p-5">
                        <p className="font-mono text-[10px] font-semibold uppercase tracking-[0.14em] text-[#04432e]">
                          Two-day campus workshop
                        </p>
                        <p className="mt-2 text-sm leading-6 text-neutral-700">
                          {topic.trialCoverage}
                        </p>
                      </div>
                    )}
                    {(viewMode === "all" || viewMode === "full") && (
                      <div className="rounded-2xl border border-[#04432e]/10 bg-[#fcfcfa] p-4 sm:p-5">
                        <p className="font-mono text-[10px] font-semibold uppercase tracking-[0.14em] text-neutral-500">
                          Semester curriculum
                        </p>
                        <p className="mt-2 text-sm leading-6 text-neutral-700">
                          {topic.fullTimeCoverage}
                        </p>
                      </div>
                    )}
                  </div>

                  <div className="mt-5 flex flex-wrap gap-2">
                    {topic.keySkills.map((skill) => (
                      <button
                        key={skill}
                        type="button"
                        onClick={() => setQuery(skill)}
                        className="cursor-pointer rounded-lg border border-[#04432e]/10 bg-[#fcfcfa] px-2.5 py-1.5 font-mono text-[11px] text-neutral-700 transition-colors hover:border-[#04432e]/40 hover:text-[#04432e]"
                      >
                        {skill}
                      </button>
                    ))}
                  </div>
                </article>
              ))
            )}
          </div>
        </div>
      </div>
    </section>
  );
}
