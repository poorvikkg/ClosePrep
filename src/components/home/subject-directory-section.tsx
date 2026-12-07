"use client";

import { useState } from "react";
import Link from "next/link";
import { ArrowRight } from "lucide-react";
import { TRAINING_TOPICS } from "@/lib/programs";

export function SubjectDirectorySection() {
  const [activeTrack, setActiveTrack] = useState<string>("all");

  const visibleTopics =
    activeTrack === "all"
      ? TRAINING_TOPICS
      : TRAINING_TOPICS.filter((topic) => topic.id === activeTrack);

  return (
    <section id="subjects" className="border-b border-[#04432e]/10 bg-[#f4f7f5] py-11 sm:py-18">
      <div className="mx-auto max-w-7xl px-4 sm:px-8 lg:px-14">
        <div className="mb-8 flex flex-col gap-5 lg:flex-row lg:items-end lg:justify-between">
          <div className="max-w-2xl">
            <p className="font-mono text-[11px] font-semibold uppercase tracking-[0.18em] text-[#04432e]/70">
              Topic index / Fundamentals to practice
            </p>
            <h2 className="mt-2 text-2xl font-semibold tracking-tight text-[#111a16] sm:text-3xl">
              Popular topics
            </h2>
          </div>

          {/* Interactive Track Filter */}
          <div className="flex flex-wrap gap-2" role="tablist" aria-label="Filter topics by track">
            <button
              type="button"
              onClick={() => setActiveTrack("all")}
              className={`cursor-pointer rounded-full px-3.5 py-1.5 font-mono text-xs font-medium transition-colors ${
                activeTrack === "all"
                  ? "bg-[#04432e] text-white"
                  : "border border-[#04432e]/15 bg-white text-neutral-600 hover:border-[#04432e]/40 hover:text-[#04432e]"
              }`}
            >
              All Tracks
            </button>
            {TRAINING_TOPICS.map((topic) => (
              <button
                key={topic.id}
                type="button"
                onClick={() => setActiveTrack(topic.id)}
                className={`cursor-pointer rounded-full px-3.5 py-1.5 font-mono text-xs font-medium transition-colors ${
                  activeTrack === topic.id
                    ? "bg-[#04432e] text-white"
                    : "border border-[#04432e]/15 bg-white text-neutral-600 hover:border-[#04432e]/40 hover:text-[#04432e]"
                }`}
              >
                {topic.number} · {topic.title.split(" ")[0]}
              </button>
            ))}
          </div>
        </div>

        <div
          className={`grid gap-5 ${
            visibleTopics.length === 1
              ? "grid-cols-1"
              : "sm:grid-cols-2 xl:grid-cols-4"
          }`}
        >
          {visibleTopics.map((topic) => (
            <div
              key={topic.id}
              className="rounded-2xl border border-[#04432e]/10 bg-white p-5 shadow-2xs transition-shadow hover:shadow-sm"
            >
              <div className="flex items-center justify-between border-b border-[#04432e]/8 pb-3">
                <h3 className="text-sm font-semibold text-[#111a16]">{topic.title}</h3>
                <span className="font-mono text-[10px] font-semibold text-[#04432e]">
                  {topic.number}
                </span>
              </div>
              <div className="mt-4 flex flex-wrap gap-2">
                {topic.keySkills.map((skill) => (
                  <Link
                    key={skill}
                    href={`/programs/${topic.id}`}
                    className="rounded-lg border border-[#04432e]/10 bg-[#fcfcfa] px-2.5 py-1.5 font-mono text-[11px] text-neutral-700 transition-colors hover:border-[#04432e]/45 hover:bg-[#eff4f1] hover:text-[#04432e]"
                  >
                    {skill}
                  </Link>
                ))}
              </div>
            </div>
          ))}
        </div>

        <div className="mt-8">
          <Link
            href="/programs"
            className="inline-flex items-center gap-2 text-sm font-semibold text-[#04432e] hover:underline"
          >
            All courses <ArrowRight className="h-4 w-4" />
          </Link>
        </div>
      </div>
    </section>
  );
}
