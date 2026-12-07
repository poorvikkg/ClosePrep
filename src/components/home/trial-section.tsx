"use client";

import { useState } from "react";
import { ArrowRight, CheckCircle2, ChevronDown } from "lucide-react";
import { TRIAL_PROCESS } from "@/lib/founders";
import { TRAINING_TOPICS } from "@/lib/programs";

const FAQS = [
  {
    question: "Why is the trial free?",
    answer: "It lets colleges assess our teaching before choosing a program.",
  },
  {
    question: "Can our college choose which topic is taught during the trial?",
    answer: "Yes. Choose DSA, system design, full-stack, or AI/ML.",
  },
  {
    question: "Are there any hidden charges, travel fees, or student fees?",
    answer: "No. The two-day trial is free for the college and its students.",
  },
  {
    question: "What lab infrastructure does the college need to provide?",
    answer: "A computer lab, internet access, and a projector. No special software is needed.",
  },
  {
    question: "What happens after the 2-day trial concludes?",
    answer: "We share student feedback and discuss longer programs if there's a fit.",
  },
];

export function TrialSection() {
  const [openFaq, setOpenFaq] = useState<number | null>(0);
  const [activeStep, setActiveStep] = useState<number>(1);
  const [trialTopicId, setTrialTopicId] = useState<string>(TRAINING_TOPICS[0].id);

  const selectedTopic =
    TRAINING_TOPICS.find((t) => t.id === trialTopicId) ?? TRAINING_TOPICS[0];
  const currentStep =
    TRIAL_PROCESS.steps.find((s) => s.step === activeStep) ??
    TRIAL_PROCESS.steps[0];

  return (
    <section
      id="trial"
      className="relative overflow-hidden border-b border-[#04432e]/10 bg-[#fcfcfa] py-11 sm:py-18 lg:py-24"
    >
      <div
        className="pointer-events-none absolute inset-0 bg-grid-editorial opacity-30 mask-radial-gentle"
        aria-hidden="true"
      />

      <div className="relative mx-auto max-w-7xl space-y-14 px-4 sm:px-8 lg:px-14">
        {/* Header */}
        <div className="flex flex-col justify-between gap-4 border-b border-[#04432e]/10 pb-6 md:flex-row md:items-end">
          <div className="max-w-3xl space-y-2">
            <span className="block font-mono text-[11px] font-semibold uppercase tracking-[0.16em] text-[#04432e]/70">
              Engagement Model
            </span>
            <h2 className="text-3xl font-semibold tracking-tight text-[#111a16] sm:text-4xl lg:text-5xl">
              Try a session.{" "}
              <span className="font-serif font-normal italic text-[#04432e]">
                Then decide.
              </span>
            </h2>
            <p className="max-w-2xl text-sm leading-relaxed text-neutral-600 sm:text-base">
              {TRIAL_PROCESS.subtitle}
            </p>
          </div>

          <a
            href="#contact"
            className="inline-flex shrink-0 items-center gap-1.5 self-start rounded-full border border-[#04432e]/15 bg-white px-4 py-2 font-mono text-xs font-semibold text-[#04432e] transition-colors hover:border-[#04432e]/40 hover:bg-[#eff4f1] md:self-auto"
          >
            Schedule Campus Visit <ArrowRight className="h-3.5 w-3.5" />
          </a>
        </div>

        {/* Mobile 3-Step Switcher (< md) */}
        <div className="space-y-3 md:hidden">
          <div className="grid grid-cols-3 gap-2">
            {TRIAL_PROCESS.steps.map((item) => {
              const isActive = activeStep === item.step;
              return (
                <button
                  key={item.step}
                  type="button"
                  onClick={() => setActiveStep(item.step)}
                  className={`cursor-pointer rounded-xl border px-2.5 py-2.5 text-left transition-all ${
                    isActive
                      ? "border-[#04432e] bg-[#04432e] text-white"
                      : "border-[#04432e]/12 bg-white text-[#111a16]"
                  }`}
                >
                  <span
                    className={`block font-mono text-[10px] font-semibold ${
                      isActive ? "text-emerald-200" : "text-[#04432e]"
                    }`}
                  >
                    0{item.step}
                  </span>
                  <span className="mt-0.5 block text-[11px] font-semibold leading-tight">
                    {item.title}
                  </span>
                </button>
              );
            })}
          </div>
          <div className="rounded-2xl border border-[#04432e]/12 bg-white p-4">
            <p className="text-xs leading-relaxed text-neutral-700">
              {currentStep.desc}
            </p>
          </div>
        </div>

        {/* Interactive 3-Step Trial Process (Desktop) */}
        <div className="hidden gap-4 md:grid md:grid-cols-3">
          {TRIAL_PROCESS.steps.map((item) => {
            const isActive = activeStep === item.step;
            return (
              <button
                key={item.step}
                type="button"
                onClick={() => setActiveStep(item.step)}
                aria-pressed={isActive}
                className={`cursor-pointer rounded-2xl border p-5 text-left transition-all sm:p-6 ${
                  isActive
                    ? "border-[#04432e] bg-[#04432e] text-white shadow-[0_14px_30px_-14px_rgba(4,67,46,0.45)]"
                    : "border-[#04432e]/10 bg-white text-[#111a16] hover:border-[#04432e]/35"
                }`}
              >
                <span
                  className={`inline-flex h-7 w-7 items-center justify-center rounded-full font-mono text-xs font-semibold ${
                    isActive
                      ? "bg-white/15 text-emerald-100"
                      : "bg-[#eff4f1] text-[#04432e]"
                  }`}
                >
                  0{item.step}
                </span>
                <h3 className="mt-4 text-lg font-semibold">{item.title}</h3>
                <p
                  className={`mt-1.5 text-sm leading-relaxed ${
                    isActive ? "text-emerald-50/85" : "text-neutral-600"
                  }`}
                >
                  {item.desc}
                </p>
              </button>
            );
          })}
        </div>

        {/* 2 Plans Side by Side */}
        <div className="grid grid-cols-1 gap-6 lg:grid-cols-2 lg:gap-8">
          {/* Card 1: Featured Interactive 2-Day Free Trial */}
          <div className="relative flex flex-col justify-between space-y-7 overflow-hidden rounded-3xl border border-[#04432e] bg-[#04432e] p-6 text-white shadow-[0_24px_50px_-20px_rgba(4,67,46,0.5)] sm:p-8 lg:p-10">
            <div className="space-y-5">
              <div className="flex items-start justify-between gap-4 border-b border-white/15 pb-5">
                <div>
                  <span className="inline-block rounded-full bg-white/15 px-3 py-1 font-mono text-[10px] font-semibold uppercase tracking-wider text-emerald-100">
                    Zero Risk Trial
                  </span>
                  <h3 className="mt-3 text-2xl font-semibold tracking-tight sm:text-3xl">
                    2-Day On-Campus Trial
                  </h3>
                </div>
                <div className="shrink-0 text-right">
                  <span className="font-serif text-4xl italic leading-none text-white sm:text-5xl">
                    ₹0
                  </span>
                  <span className="mt-1 block font-mono text-[11px] text-emerald-200/80">
                    Free for 2 Days
                  </span>
                </div>
              </div>

              {/* Interactive Topic Picker for the 2-Day Trial */}
              <div className="rounded-2xl border border-white/15 bg-white/[0.06] p-4">
                <span className="block font-mono text-[10px] font-semibold uppercase tracking-wider text-emerald-200/90">
                  Preview a 2-Day Trial Topic:
                </span>
                <div className="mt-2.5 flex flex-wrap gap-1.5">
                  {TRAINING_TOPICS.map((topic) => {
                    const active = topic.id === selectedTopic.id;
                    return (
                      <button
                        key={topic.id}
                        type="button"
                        onClick={() => setTrialTopicId(topic.id)}
                        className={`cursor-pointer rounded-full px-3 py-1 font-mono text-[11px] font-medium transition-all ${
                          active
                            ? "bg-white text-[#04432e]"
                            : "bg-white/10 text-emerald-100 hover:bg-white/20"
                        }`}
                      >
                        {topic.title.split(" ")[0]}
                      </button>
                    );
                  })}
                </div>
                <p className="mt-3 text-xs leading-relaxed text-emerald-50/90">
                  {selectedTopic.trialCoverage}
                </p>
                <p className="mt-1 font-mono text-[10px] text-emerald-200/75">
                  Lead: {selectedTopic.leadInstructor}
                </p>
              </div>

              <ul className="space-y-2.5 text-sm text-emerald-50/90">
                <li className="flex items-start gap-2.5">
                  <CheckCircle2 className="mt-0.5 h-4 w-4 shrink-0 text-emerald-300" />
                  <span>16 hours of live hands-on lab sessions on blank IDE screens</span>
                </li>
                <li className="flex items-start gap-2.5">
                  <CheckCircle2 className="mt-0.5 h-4 w-4 shrink-0 text-emerald-300" />
                  <span>Zero institutional budget, zero advance fees, zero paperwork</span>
                </li>
                <li className="flex items-start gap-2.5">
                  <CheckCircle2 className="mt-0.5 h-4 w-4 shrink-0 text-emerald-300" />
                  <span>Diagnostic benchmark test and student feedback report</span>
                </li>
              </ul>
            </div>

            <a
              href="#contact"
              className="inline-flex w-full items-center justify-center gap-2 rounded-full bg-white py-3.5 font-mono text-xs font-semibold uppercase tracking-wider text-[#04432e] transition-transform hover:-translate-y-0.5 hover:bg-emerald-50"
            >
              <span>Book 2-Day Free Trial</span>
              <ArrowRight className="h-3.5 w-3.5" />
            </a>
          </div>

          {/* Card 2: Full-Time Partnership */}
          <div className="flex flex-col justify-between space-y-8 rounded-3xl border border-[#04432e]/12 bg-white p-6 shadow-2xs sm:p-8 lg:p-10">
            <div className="space-y-6">
              <div className="flex items-start justify-between gap-4 border-b border-[#04432e]/10 pb-6">
                <div>
                  <span className="inline-block rounded-full bg-[#eff4f1] px-3 py-1 font-mono text-[10px] font-semibold uppercase tracking-wider text-[#04432e]">
                    Full Partnership
                  </span>
                  <h3 className="mt-3 text-2xl font-semibold tracking-tight text-[#111a16] sm:text-3xl">
                    Full-Time Partnership
                  </h3>
                </div>
                <div className="shrink-0 text-right">
                  <span className="block text-xl font-semibold text-[#111a16] sm:text-2xl">
                    Custom Plan
                  </span>
                  <span className="mt-1 block font-mono text-[11px] text-neutral-500">
                    Semester Engagement
                  </span>
                </div>
              </div>

              <p className="text-sm leading-relaxed text-neutral-600">
                Long-term placement acceleration designed to systematically convert college batches into top-tier software offers.
              </p>

              <div className="space-y-3">
                <span className="block font-mono text-[11px] font-semibold uppercase tracking-wider text-neutral-500">
                  Semester Program Capabilities:
                </span>
                <ul className="space-y-2.5 text-sm text-neutral-700">
                  <li className="flex items-start gap-2.5">
                    <CheckCircle2 className="mt-0.5 h-4 w-4 shrink-0 text-[#04432e]" />
                    <span>Comprehensive curriculum covering DSA, System Design, Full-Stack &amp; AI</span>
                  </li>
                  <li className="flex items-start gap-2.5">
                    <CheckCircle2 className="mt-0.5 h-4 w-4 shrink-0 text-[#04432e]" />
                    <span>Weekly timed OA screening simulations mimicking FAANG/Tier-1 patterns</span>
                  </li>
                  <li className="flex items-start gap-2.5">
                    <CheckCircle2 className="mt-0.5 h-4 w-4 shrink-0 text-[#04432e]" />
                    <span>Production-grade capstone engineering projects for candidate resumes</span>
                  </li>
                  <li className="flex items-start gap-2.5">
                    <CheckCircle2 className="mt-0.5 h-4 w-4 shrink-0 text-[#04432e]" />
                    <span>1-on-1 mock technical interviews and behavioral communication drills</span>
                  </li>
                  <li className="flex items-start gap-2.5">
                    <CheckCircle2 className="mt-0.5 h-4 w-4 shrink-0 text-[#04432e]" />
                    <span>Continuous student tracking portal with batch-wide performance analytics</span>
                  </li>
                </ul>
              </div>
            </div>

            <a
              href="#contact"
              className="inline-flex w-full items-center justify-center gap-2 rounded-full border border-[#04432e]/20 bg-[#fcfcfa] py-3.5 font-mono text-xs font-semibold uppercase tracking-wider text-[#04432e] transition-colors hover:border-[#04432e] hover:bg-[#eff4f1]"
            >
              <span>Request College Proposal</span>
              <ArrowRight className="h-3.5 w-3.5" />
            </a>
          </div>
        </div>

        {/* FAQ Accordion */}
        <div id="faq" className="grid gap-8 border-t border-[#04432e]/10 pt-10 lg:grid-cols-12">
          <div className="space-y-2 lg:col-span-4">
            <span className="block font-mono text-[11px] font-semibold uppercase tracking-[0.16em] text-[#04432e]/70">
              Frequently Asked Questions
            </span>
            <h3 className="text-2xl font-semibold tracking-tight text-[#111a16] sm:text-3xl">
              Questions colleges ask before joining.
            </h3>
            <p className="text-sm leading-relaxed text-neutral-600">
              Clear answers regarding our 2-day on-campus trial, curriculum topics, and partnership model.
            </p>
          </div>

          <div className="divide-y divide-[#04432e]/10 rounded-2xl border border-[#04432e]/10 bg-white px-5 sm:px-6 lg:col-span-8">
            {FAQS.map((faq, idx) => {
              const isOpen = openFaq === idx;

              return (
                <div key={faq.question} className="py-4 sm:py-5">
                  <button
                    type="button"
                    onClick={() => setOpenFaq(isOpen ? null : idx)}
                    aria-expanded={isOpen}
                    className="flex w-full cursor-pointer items-center justify-between gap-4 text-left text-sm font-semibold text-[#111a16] transition-colors hover:text-[#04432e] sm:text-base"
                  >
                    <span>{faq.question}</span>
                    <ChevronDown
                      className={`h-4 w-4 shrink-0 text-neutral-400 transition-transform duration-200 sm:h-5 sm:w-5 ${
                        isOpen ? "rotate-180 text-[#04432e]" : ""
                      }`}
                    />
                  </button>

                  {isOpen && (
                    <p className="pt-2.5 pr-6 text-sm leading-relaxed text-neutral-600">
                      {faq.answer}
                    </p>
                  )}
                </div>
              );
            })}
          </div>
        </div>
      </div>
    </section>
  );
}
