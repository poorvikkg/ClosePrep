"use client";

import { useState } from "react";
import { ArrowRight, CheckCircle2, Users } from "lucide-react";
import { TRAINING_TOPICS } from "@/lib/programs";

const BATCH_OPTIONS = [
  { id: "60", label: "60 Students", labs: "1 Computer Lab" },
  { id: "120", label: "120 Students", labs: "2 Computer Labs" },
  { id: "180+", label: "180+ Students", labs: "Auditorium + Labs" },
] as const;

export function ForCollegesPlanner() {
  const [topicId, setTopicId] = useState<string>(TRAINING_TOPICS[0].id);
  const [batchId, setBatchId] = useState<string>("120");

  const activeTopic =
    TRAINING_TOPICS.find((t) => t.id === topicId) ?? TRAINING_TOPICS[0];
  const activeBatch =
    BATCH_OPTIONS.find((b) => b.id === batchId) ?? BATCH_OPTIONS[1];

  return (
    <section className="border-b border-[#04432e]/10 bg-[#fcfcfa] py-14 sm:py-18">
      <div className="mx-auto max-w-7xl px-4 sm:px-8 lg:px-14">
        <div className="grid items-center gap-8 rounded-3xl border border-[#04432e]/12 bg-white p-6 shadow-2xs sm:p-8 lg:grid-cols-12 lg:p-10">
          {/* Left Controls */}
          <div className="space-y-6 lg:col-span-7">
            <div>
              <span className="font-mono text-[11px] font-semibold uppercase tracking-[0.16em] text-[#04432e]/70">
                Interactive Campus Workshop Planner
              </span>
              <h1 className="mt-2 text-3xl font-semibold tracking-tight text-[#111a16] sm:text-4xl lg:text-5xl">
                Plan your free{" "}
                <span className="font-serif font-normal italic text-[#04432e]">
                  2-day campus trial.
                </span>
              </h1>
            </div>

            <div className="space-y-2.5">
              <span className="block font-mono text-[11px] font-semibold uppercase tracking-wider text-neutral-500">
                1. Choose workshop topic
              </span>
              <div className="flex flex-wrap gap-2">
                {TRAINING_TOPICS.map((topic) => (
                  <button
                    key={topic.id}
                    type="button"
                    onClick={() => setTopicId(topic.id)}
                    className={`cursor-pointer rounded-full px-4 py-2 font-mono text-xs font-medium transition-all ${
                      topicId === topic.id
                        ? "bg-[#04432e] text-white"
                        : "border border-[#04432e]/15 bg-[#fcfcfa] text-neutral-700 hover:border-[#04432e]/40"
                    }`}
                  >
                    {topic.title}
                  </button>
                ))}
              </div>
            </div>

            <div className="space-y-2.5">
              <span className="block font-mono text-[11px] font-semibold uppercase tracking-wider text-neutral-500">
                2. Select student batch size
              </span>
              <div className="flex flex-wrap gap-2">
                {BATCH_OPTIONS.map((batch) => (
                  <button
                    key={batch.id}
                    type="button"
                    onClick={() => setBatchId(batch.id)}
                    className={`inline-flex cursor-pointer items-center gap-1.5 rounded-full px-4 py-2 font-mono text-xs font-medium transition-all ${
                      batchId === batch.id
                        ? "bg-[#04432e] text-white"
                        : "border border-[#04432e]/15 bg-[#fcfcfa] text-neutral-700 hover:border-[#04432e]/40"
                    }`}
                  >
                    <Users className="h-3.5 w-3.5" />
                    <span>{batch.label}</span>
                  </button>
                ))}
              </div>
            </div>
          </div>

          {/* Right Live Summary */}
          <div className="rounded-2xl bg-[#04432e] p-6 text-white lg:col-span-5 sm:p-7">
            <div className="flex items-center justify-between border-b border-white/15 pb-4">
              <span className="font-mono text-[10px] font-semibold uppercase tracking-wider text-emerald-200">
                Your 2-Day Campus Plan
              </span>
              <span className="font-serif text-3xl italic">₹0</span>
            </div>

            <h2 className="mt-4 text-xl font-semibold">{activeTopic.title}</h2>
            <p className="mt-1 font-mono text-xs text-emerald-200/80">
              Lead: {activeTopic.leadInstructor}
            </p>
            <p className="mt-3 text-sm leading-relaxed text-emerald-50/90">
              {activeTopic.trialCoverage}
            </p>

            <ul className="mt-5 space-y-2 border-t border-white/15 pt-4 font-mono text-xs text-emerald-100">
              <li className="flex items-center gap-2">
                <CheckCircle2 className="h-3.5 w-3.5 text-emerald-300" />
                <span>Batch: {activeBatch.label} ({activeBatch.labs})</span>
              </li>
              <li className="flex items-center gap-2">
                <CheckCircle2 className="h-3.5 w-3.5 text-emerald-300" />
                <span>Duration: 16 Hours Live Lab Coding</span>
              </li>
            </ul>

            <a
              href="#contact"
              className="mt-6 inline-flex w-full items-center justify-center gap-2 rounded-full bg-white py-3 font-mono text-xs font-semibold uppercase tracking-wider text-[#04432e] transition-colors hover:bg-emerald-50"
            >
              Book This Trial <ArrowRight className="h-3.5 w-3.5" />
            </a>
          </div>
        </div>
      </div>
    </section>
  );
}
