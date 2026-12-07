"use client";

import { useState } from "react";
import Link from "next/link";
import { ArrowRight, CheckCircle2, Circle } from "lucide-react";
import { TRAINING_TOPICS, type TrainingTopic } from "@/lib/programs";

type ScopeMode = "both" | "trial" | "full";

export function ProgramInteractiveExplorer({ topic }: { topic: TrainingTopic }) {
  const [scopeMode, setScopeMode] = useState<ScopeMode>("both");
  const [checkedSkills, setCheckedSkills] = useState<string[]>([
    topic.keySkills[0],
  ]);

  const toggleSkill = (skill: string) => {
    setCheckedSkills((prev) =>
      prev.includes(skill) ? prev.filter((s) => s !== skill) : [...prev, skill]
    );
  };

  const progressPct = Math.round(
    (checkedSkills.length / topic.keySkills.length) * 100
  );

  return (
    <div className="space-y-8">
      {/* Quick Track Switcher */}
      <div className="flex flex-wrap items-center justify-between gap-3 border-b border-[#04432e]/10 pb-5">
        <div className="flex flex-wrap gap-2">
          {TRAINING_TOPICS.map((t) => {
            const active = t.id === topic.id;
            return (
              <Link
                key={t.id}
                href={`/programs/${t.id}`}
                className={`rounded-full px-3.5 py-1.5 font-mono text-xs font-medium transition-colors ${
                  active
                    ? "bg-[#04432e] text-white"
                    : "border border-[#04432e]/15 bg-white text-neutral-600 hover:border-[#04432e]/40 hover:text-[#04432e]"
                }`}
              >
                {t.number} · {t.title.split(" ")[0]}
              </Link>
            );
          })}
        </div>

        {/* Scope Mode Tabs */}
        <div
          className="inline-flex rounded-full border border-[#04432e]/12 bg-white p-1"
          role="tablist"
          aria-label="Curriculum scope view"
        >
          {(
            [
              { id: "both", label: "Compare" },
              { id: "trial", label: "2-Day Trial" },
              { id: "full", label: "Semester" },
            ] as const
          ).map((mode) => (
            <button
              key={mode.id}
              type="button"
              role="tab"
              aria-selected={scopeMode === mode.id}
              onClick={() => setScopeMode(mode.id)}
              className={`cursor-pointer rounded-full px-3 py-1 font-mono text-[11px] font-semibold transition-colors ${
                scopeMode === mode.id
                  ? "bg-[#04432e] text-white"
                  : "text-neutral-600 hover:text-[#04432e]"
              }`}
            >
              {mode.label}
            </button>
          ))}
        </div>
      </div>

      {/* Scope Cards */}
      <div
        className={`grid gap-5 ${
          scopeMode === "both" ? "grid-cols-1 md:grid-cols-2" : "grid-cols-1"
        }`}
      >
        {(scopeMode === "both" || scopeMode === "trial") && (
          <div className="rounded-2xl border border-[#04432e]/20 bg-[#04432e] p-6 text-white sm:p-8">
            <span className="block font-mono text-[11px] font-semibold uppercase tracking-widest text-emerald-200">
              2-Day Free Trial Scope
            </span>
            <p className="mt-3 text-sm leading-relaxed text-emerald-50/95 sm:text-base">
              {topic.trialCoverage}
            </p>
          </div>
        )}

        {(scopeMode === "both" || scopeMode === "full") && (
          <div className="rounded-2xl border border-[#04432e]/12 bg-white p-6 sm:p-8">
            <span className="block font-mono text-[11px] font-semibold uppercase tracking-widest text-neutral-500">
              Full-Time Semester Scope
            </span>
            <p className="mt-3 text-sm leading-relaxed text-neutral-700 sm:text-base">
              {topic.fullTimeCoverage}
            </p>
          </div>
        )}
      </div>

      {/* Interactive Skill Checklist */}
      <div className="rounded-2xl border border-[#04432e]/12 bg-white p-5 sm:p-6">
        <div className="flex flex-wrap items-center justify-between gap-3">
          <div>
            <span className="block font-mono text-[11px] font-semibold uppercase tracking-wider text-[#04432e]">
              Interactive Skill Checklist
            </span>
            <p className="mt-0.5 text-xs text-neutral-500">
              Click skills to mark what you want to focus on or already practice.
            </p>
          </div>
          <span className="font-mono text-xs font-semibold text-[#04432e]">
            {checkedSkills.length} / {topic.keySkills.length} selected ({progressPct}%)
          </span>
        </div>

        <div className="mt-3 h-1.5 w-full overflow-hidden rounded-full bg-[#eff4f1]">
          <div
            className="h-full rounded-full bg-[#04432e] transition-all duration-300"
            style={{ width: `${progressPct}%` }}
          />
        </div>

        <div className="mt-4 flex flex-wrap gap-2">
          {topic.keySkills.map((skill) => {
            const checked = checkedSkills.includes(skill);
            return (
              <button
                key={skill}
                type="button"
                onClick={() => toggleSkill(skill)}
                aria-pressed={checked}
                className={`inline-flex cursor-pointer items-center gap-2 rounded-full border px-3.5 py-2 font-mono text-xs transition-all ${
                  checked
                    ? "border-[#04432e] bg-[#04432e] text-white"
                    : "border-[#04432e]/15 bg-[#fcfcfa] text-neutral-700 hover:border-[#04432e]/40"
                }`}
              >
                {checked ? (
                  <CheckCircle2 className="h-3.5 w-3.5 text-emerald-300" />
                ) : (
                  <Circle className="h-3.5 w-3.5 text-neutral-400" />
                )}
                <span>{skill}</span>
              </button>
            );
          })}
        </div>

        <div className="mt-5 flex justify-end border-t border-[#04432e]/8 pt-4">
          <a
            href="#contact"
            className="inline-flex items-center gap-2 font-mono text-xs font-semibold text-[#04432e] hover:underline"
          >
            Request this track for your campus <ArrowRight className="h-3.5 w-3.5" />
          </a>
        </div>
      </div>
    </div>
  );
}
