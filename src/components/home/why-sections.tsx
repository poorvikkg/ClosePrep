import Link from "next/link";
import {
  Code,
  TerminalSquare,
  Target,
  BarChart2,
  FileCheck2,
  MonitorSmartphone,
  ShieldCheck,
  Terminal,
  Code2,
  ArrowRight,
} from "lucide-react";
import { BRAND_NAME } from "@/lib/brand";
import { TechBadge } from "@/components/ui/tech-badge";
import { CornerCrosshairs } from "@/components/ui/corner-crosshairs";
import { CardDotPattern, DotCluster } from "@/components/ui/card-dots";

/* ── Why ClosePrep (3 Core Pillars) ── */
const PILLARS = [
  {
    icon: Terminal,
    num: "01",
    label: "INSTRUCTION LEADERSHIP",
    title: "Competition-Grade Instructors",
    description:
      "Sessions led by active Codeforces Masters, ICPC World Finalists, and senior engineering mentors — never corporate slide-readers.",
  },
  {
    icon: Code2,
    num: "02",
    label: "PEDAGOGICAL DISCIPLINE",
    title: "100% Code-First Delivery",
    description:
      "Every single class starts on an empty screen in real IDEs with production code synthesis, automated test cases, and live debugging.",
  },
  {
    icon: ShieldCheck,
    num: "03",
    label: "EVALUATION PROTOCOL",
    title: "Zero-Risk Campus Pilot",
    description:
      "One complete introductory course session delivered directly in your college computer labs with zero budget allocation or commitment.",
  },
];

export function WhyFixySection() {
  return (
    <section className="relative bg-white py-12 sm:py-20 lg:py-28 border-b border-black/[0.06] overflow-hidden">
      <div
        className="pointer-events-none absolute inset-0 bg-grid-editorial opacity-40 mask-radial-gentle"
        aria-hidden="true"
      />

      <div className="relative max-w-7xl mx-auto px-4 sm:px-8 lg:px-14 space-y-8 sm:space-y-12">
        <div className="max-w-3xl space-y-3 sm:space-y-4">
          <TechBadge variant="subtle" className="tracking-[0.14em] sm:tracking-[0.18em] text-[10px] sm:text-xs">
            [DIFF_SYS] // CORE PEDAGOGICAL PILLARS
          </TechBadge>
          <h2 className="text-2xl sm:text-4xl lg:text-5xl text-[#04432e] tracking-tight font-normal">
            Why <span className="font-serif italic text-neutral-400">{BRAND_NAME}</span>
          </h2>
          <p className="text-xs sm:text-sm md:text-base text-neutral-600 leading-relaxed font-sans font-normal max-w-2xl">
            Eliminating passive slideshow presentations in collegiate technical training in favor of live code construction and algorithmic defense.
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-5 sm:gap-8">
          {PILLARS.map((item, idx) => {
            const Icon = item.icon;
            return (
              <div
                key={idx}
                className="group relative bg-[#FAFAF9] rounded-2xl sm:rounded-3xl p-5 sm:p-8 border border-black/[0.06] flex flex-col justify-between overflow-hidden luxury-card space-y-6 sm:space-y-8"
              >
                <CardDotPattern />
                <CornerCrosshairs size="sm" />

                <div className="relative z-10 space-y-6">
                  <div className="flex items-center justify-between">
                    <div className="w-14 h-14 rounded-2xl bg-white border border-black/[0.06] flex items-center justify-center text-black group-hover:bg-[#04432e] group-hover:text-white transition-all duration-300 shadow-2xs">
                      <Icon className="w-6 h-6 stroke-[1.5]" />
                    </div>
                    <div className="flex items-center gap-3">
                      <span className="font-serif italic text-3xl text-neutral-300 group-hover:text-black transition-colors">
                        {item.num}
                      </span>
                      <DotCluster rows={2} cols={3} />
                    </div>
                  </div>

                  <div className="space-y-2">
                    <div className="font-mono text-[10px] font-semibold uppercase tracking-[0.18em] text-neutral-400">
                      {item.label}
                    </div>
                    <h3 className="text-xl font-normal text-[#04432e] tracking-tight leading-snug">
                      {item.title}
                    </h3>
                  </div>

                  <p className="text-sm text-neutral-600 leading-relaxed font-sans font-normal">
                    {item.description}
                  </p>
                </div>
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
}

/* ── Why Choose Us (6 Measurable Benefits) ── */
const BENEFITS = [
  {
    icon: Code,
    tag: "LIVE_CODING",
    title: "Code-First In-Lab Delivery",
    description:
      "Every single concept is reinforced by writing and executing test cases in real IDEs — never passive slide reading.",
  },
  {
    icon: TerminalSquare,
    tag: "INTERACTIVE_LAB",
    title: "Hands-On Problem Labs",
    description:
      "Students actively synthesize code, debug runtime faults, and optimize algorithmic complexity under instructor guidance.",
  },
  {
    icon: Target,
    tag: "MODULAR_ALIGN",
    title: "College-Specific Syllabi",
    description:
      "Institutions select exact target modules. We calibrate the depth to match semester benchmarks and hiring cutoffs.",
  },
  {
    icon: BarChart2,
    tag: "BENCHMARK_OA",
    title: "Diagnostic Online Assessments",
    description:
      "Standardized baseline tests before training and post-course proctored evaluations to quantify percentile improvements.",
  },
  {
    icon: FileCheck2,
    tag: "TPO_VISIBILITY",
    title: "Executive TPO Reporting",
    description:
      "Placement officers receive automated attendance audits, student submission rates, and diagnostic percentiles.",
  },
  {
    icon: MonitorSmartphone,
    tag: "CAMPUS_ONLINE",
    title: "Adaptive Delivery Formats",
    description:
      "On-campus resident bootcamps, continuous semester lab schedules, or hybrid workshops matching academic calendars.",
  },
];

export function WhyChooseUsSection() {
  return (
    <section className="relative bg-[#FAFAF9] py-28 sm:py-36 border-b border-black/[0.06] overflow-hidden">
      <div
        className="pointer-events-none absolute inset-0 bg-dots-editorial opacity-40 mask-radial-gentle"
        aria-hidden="true"
      />

      <div className="relative max-w-7xl mx-auto px-6 sm:px-10 lg:px-14 space-y-16">
        <div className="max-w-3xl space-y-4">
          <TechBadge variant="outline" className="tracking-[0.18em]">
            [RIGOR_PROTOCOL] // VERIFIABLE COMPETENCE
          </TechBadge>
          <h2 className="text-3xl sm:text-5xl lg:text-6xl text-[#04432e] tracking-tight font-normal">
            Built for <span className="font-serif italic text-neutral-400">Measurable Learning</span>
          </h2>
          <p className="text-base sm:text-lg text-neutral-600 leading-relaxed font-sans font-normal max-w-2xl">
            We eliminate the gap between collegiate theory exams and stringent Tier-1 technical hiring screening.
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
          {BENEFITS.map((item, idx) => {
            const Icon = item.icon;
            return (
              <div
                key={idx}
                className="group relative bg-white border border-black/[0.06] rounded-3xl p-8 sm:p-10 space-y-6 overflow-hidden luxury-card"
              >
                <CardDotPattern />
                <CornerCrosshairs size="sm" />

                <div className="relative z-10 flex items-center justify-between">
                  <div className="w-12 h-12 rounded-xl bg-[#FAFAF9] border border-black/[0.06] flex items-center justify-center text-black group-hover:bg-[#04432e] group-hover:text-white transition-all duration-300">
                    <Icon className="w-5 h-5 stroke-[1.5]" />
                  </div>
                  <div className="flex items-center gap-3">
                    <span className="font-mono text-[10px] font-semibold tracking-widest text-neutral-400 group-hover:text-black transition-colors">
                      {item.tag}
                    </span>
                    <DotCluster rows={2} cols={2} />
                  </div>
                </div>

                <div className="relative z-10 space-y-2">
                  <h3 className="text-lg font-medium text-black tracking-tight">{item.title}</h3>
                  <p className="text-sm text-neutral-600 leading-relaxed font-sans font-normal">
                    {item.description}
                  </p>
                </div>
              </div>
            );
          })}
        </div>

        {/* Institutional Ethics Ledger with Breathing Room */}
        <div className="relative bg-white border border-black/[0.08] rounded-2xl p-8 flex items-start gap-5 text-sm text-neutral-600 font-sans shadow-xs">
          <CornerCrosshairs size="sm" />
          <ShieldCheck className="w-5 h-5 text-black shrink-0 mt-0.5 stroke-[1.5]" />
          <div className="leading-relaxed">
            <strong className="text-black font-mono uppercase tracking-wider text-xs block sm:inline mr-2">
              Strict Institutional Integrity:
            </strong>
            We do not manufacture artificial placement guarantees or misrepresent hiring partnerships. Our singular mandate is building verifiable, contest-grade engineering capability.
          </div>
        </div>
      </div>
    </section>
  );
}

/* ── Trust Value (Why Colleges Work With Us) ── */
const TRUST = [
  {
    num: "01",
    tag: "TIMETABLE_INTEGRATION",
    title: "Synchronized with your timetable",
    description:
      "We adapt session duration, class frequency, and subject pacing to integrate seamlessly with your academic calendar and lab availability.",
  },
  {
    num: "02",
    tag: "SYNTHESIS_OVER_SLIDES",
    title: "Empty buffers, not passive decks",
    description:
      "Students build and debug software live in every class, followed by timed assessment drills replicating real online coding rounds.",
  },
  {
    num: "03",
    tag: "FLEXIBLE_DEPLOYMENT",
    title: "Tailored modules & formats",
    description:
      "Select focused tracks or comprehensive semester packages. Delivered directly on campus in your college computer labs, live online, or hybrid.",
  },
];

export function TrustValueSection() {
  return (
    <section className="relative bg-white py-28 sm:py-36 border-b border-black/[0.06] overflow-hidden">
      <div className="max-w-7xl mx-auto px-6 sm:px-10 lg:px-14 space-y-16">
        <div className="max-w-3xl space-y-4">
          <TechBadge variant="subtle" className="tracking-[0.18em]">
            [CAMPUS_PARTNERSHIP] // INSTITUTIONAL VALUE
          </TechBadge>
          <h2 className="text-3xl sm:text-5xl lg:text-6xl text-[#04432e] tracking-tight font-normal">
            Why Colleges <span className="font-serif italic text-neutral-400">Partner With Us</span>
          </h2>
          <p className="text-base sm:text-lg text-neutral-600 leading-relaxed font-sans font-normal max-w-2xl">
            Placement-grade technical training engineered to respect academic schedules while maximizing placement clearance rates.
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
          {TRUST.map((benefit, idx) => (
            <div
              key={idx}
              className="group relative bg-[#FAFAF9] border border-black/[0.06] rounded-3xl p-8 sm:p-10 space-y-6 overflow-hidden luxury-card flex flex-col justify-between"
            >
              <CardDotPattern />
              <CornerCrosshairs size="sm" />

              <div className="relative z-10 flex items-center justify-between">
                <span className="font-serif italic text-4xl text-neutral-300 group-hover:text-black transition-colors">
                  {benefit.num}
                </span>
                <DotCluster rows={2} cols={3} />
              </div>

              <div className="relative z-10 space-y-3">
                <span className="font-mono text-[10px] font-semibold uppercase tracking-[0.16em] text-neutral-400">
                  {benefit.tag}
                </span>
                <h3 className="text-xl font-normal text-black leading-snug">
                  {benefit.title}
                </h3>
                <p className="text-sm text-neutral-600 leading-relaxed font-sans font-normal">
                  {benefit.description}
                </p>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}

/* ── Training Approach (5 Steps) ── */
const STEPS = [
  {
    num: "01",
    tag: "COHORT_DIAGNOSTIC",
    title: "Diagnostic Intake",
    description: "Evaluate batch sizes, semester schedules, and placement benchmarks to establish performance baselines.",
  },
  {
    num: "02",
    tag: "SYLLABUS_CALIBRATION",
    title: "Curriculum Calibration",
    description: "Tailor lab problem sets and project specifications to student starting baselines and target hiring tiers.",
  },
  {
    num: "03",
    tag: "IN_LAB_SYNTHESIS",
    title: "Code-First Lab Training",
    description: "Hands-on algorithmic synthesis and system debugging in real development environments — strictly zero slides.",
  },
  {
    num: "04",
    tag: "PROCTORED_EVALUATION",
    title: "Proctored Testing",
    description: "Timed algorithmic assessments and code reviews evaluating speed, complexity, and architectural sanity.",
  },
  {
    num: "05",
    tag: "TPO_SCORECARDS",
    title: "Placement Intelligence",
    description: "Comprehensive diagnostics, attendance analytics, and cohort hiring readiness reports dispatched to TPOs.",
  },
];

export function TrainingApproachSection() {
  return (
    <section className="relative bg-[#FAFAF9] py-28 sm:py-36 border-b border-black/[0.06] overflow-hidden">
      <div
        className="pointer-events-none absolute inset-0 bg-grid-editorial opacity-40 mask-radial-gentle"
        aria-hidden="true"
      />

      <div className="relative max-w-7xl mx-auto px-6 sm:px-10 lg:px-14 space-y-16">
        <div className="max-w-3xl space-y-4">
          <TechBadge variant="subtle" className="tracking-[0.18em]">
            [LIFECYCLE] // 5-STAGE OPERATIONAL LIFECYCLE
          </TechBadge>
          <h2 className="text-3xl sm:text-5xl lg:text-6xl text-[#04432e] tracking-tight font-normal">
            From Initial Assessment to <span className="font-serif italic text-neutral-400">TPO Reporting</span>
          </h2>
          <p className="text-base sm:text-lg text-neutral-600 leading-relaxed font-sans font-normal max-w-2xl">
            Every institutional partnership executes through a transparent, 5-phase operational protocol.
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-5 gap-6">
          {STEPS.map((step, idx) => (
            <div
              key={idx}
              className="group relative bg-white border border-black/[0.06] rounded-3xl p-7 space-y-4 overflow-hidden luxury-card flex flex-col justify-between"
            >
              <CardDotPattern />
              <CornerCrosshairs size="sm" />

              <div className="relative z-10 flex items-center justify-between">
                <span className="font-serif italic text-3xl text-neutral-300 group-hover:text-black transition-colors">
                  {step.num}
                </span>
                <DotCluster rows={2} cols={2} />
              </div>

              <div className="relative z-10 space-y-2">
                <span className="font-mono text-[10px] font-semibold uppercase tracking-[0.16em] text-neutral-400">
                  {step.tag}
                </span>
                <h3 className="text-base font-medium text-black leading-snug">
                  {step.title}
                </h3>
                <p className="text-xs sm:text-sm text-neutral-500 leading-relaxed font-sans">
                  {step.description}
                </p>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}

/* ── Pilot Process (4 Steps) ── */
const PILOT_STEPS = [
  {
    step: "01",
    tag: "REQUIREMENTS",
    title: "Share Academic Objectives",
    description:
      "Inform us of your student cohort, semester timeline, and desired technical training focus.",
  },
  {
    step: "02",
    tag: "SELECT_TRACK",
    title: "Select an Introductory Track",
    description: "Choose any single domain for the on-campus evaluation session.",
  },
  {
    step: "03",
    tag: "LAB_EXECUTION",
    title: "Experience the In-Lab Session",
    description:
      "Our team conducts an empty-screen live coding masterclass directly in your college labs.",
  },
  {
    step: "04",
    tag: "TPO_REVIEW",
    title: "Review Student Feedback",
    description:
      "Examine attendance logs and student response before committing institutional budget. Zero obligation.",
  },
];

export function PilotProcessSection() {
  return (
    <section className="relative bg-white py-12 sm:py-20 lg:py-28 border-b border-black/[0.06] overflow-hidden">
      <div
        className="pointer-events-none absolute inset-0 bg-dots-editorial opacity-40 mask-radial-gentle"
        aria-hidden="true"
      />

      <div className="relative max-w-7xl mx-auto px-4 sm:px-8 lg:px-14 space-y-8 sm:space-y-12">
        <div className="max-w-3xl space-y-3 sm:space-y-4">
          <TechBadge variant="outline" className="tracking-[0.14em] sm:tracking-[0.18em] text-[10px] sm:text-xs">
            [ZERO_RISK] // ZERO INSTITUTIONAL BUDGET TRIAL
          </TechBadge>
          <h2 className="text-2xl sm:text-4xl lg:text-5xl text-[#04432e] tracking-tight font-normal">
            Begin With a <span className="font-serif italic text-neutral-400">Free Introductory Pilot</span>
          </h2>
          <p className="text-xs sm:text-sm md:text-base text-neutral-600 leading-relaxed font-sans font-normal max-w-2xl">
            Evaluate our code-first pedagogy firsthand directly in your campus labs before allocating any budget.
          </p>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4 sm:gap-6">
          {PILOT_STEPS.map((item, idx) => (
            <div
              key={idx}
              className="group relative bg-[#FAFAF9] border border-black/[0.06] rounded-2xl sm:rounded-3xl p-5 sm:p-6 space-y-4 overflow-hidden luxury-card"
            >
              <CardDotPattern />
              <CornerCrosshairs size="sm" />

              <div className="relative z-10 flex items-center justify-between">
                <span className="font-serif italic text-3xl text-neutral-300 group-hover:text-black transition-colors">
                  {item.step}
                </span>
                <DotCluster rows={2} cols={3} />
              </div>

              <div className="relative z-10 space-y-2">
                <span className="font-mono text-[10px] font-semibold uppercase tracking-[0.16em] text-neutral-400">
                  {item.tag}
                </span>
                <h3 className="text-lg font-medium text-black leading-snug">
                  {item.title}
                </h3>
                <p className="text-xs sm:text-sm text-neutral-600 leading-relaxed font-sans font-normal">
                  {item.description}
                </p>
              </div>
            </div>
          ))}
        </div>

        <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-6 pt-8 border-t border-black/[0.06]">
          <p className="text-xs sm:text-sm text-neutral-600 max-w-xl leading-relaxed font-sans font-normal">
            Zero cost, zero contractual commitment. Pacing and logistical details are coordinated in direct communication with your TPO.
          </p>

          <Link
            href="/contact"
            className="group bg-[#04432e] hover:bg-[#033423] text-white text-xs font-mono font-medium uppercase tracking-[0.14em] px-7 py-3.5 sm:py-4 rounded-full transition-all duration-300 shadow-sm hover:shadow-md inline-flex items-center justify-center gap-3 shrink-0 w-full sm:w-auto"
          >
            <span>Schedule Campus Pilot</span>
            <ArrowRight className="w-3.5 h-3.5 transition-transform duration-300 group-hover:translate-x-1" />
          </Link>
        </div>
      </div>
    </section>
  );
}
