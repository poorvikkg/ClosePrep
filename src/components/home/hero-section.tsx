import Link from "next/link";
import { ArrowRight, PlayCircle } from "lucide-react";
import { CompanyLogoRotator } from "@/components/home/company-logo-rotator";

const courseCards = [
  { title: "Data Structures", detail: "Patterns · Practice · OAs", color: "bg-[#173e2b]", text: "text-[#e7edba]", className: "left-[-16px] top-[82px] -rotate-[13deg]" },
  { title: "System Design", detail: "Concepts · Cases · Builds", color: "bg-[#fff6df]", text: "text-[#7b4933]", className: "left-[70px] top-[105px] rotate-[9deg]" },
  { title: "Full-Stack", detail: "Build and ship projects", color: "bg-[#f3edff]", text: "text-[#463274]", className: "left-[23px] top-[177px] -rotate-[3deg]" },
];

export function HeroSection() {
  return (
    <section className="relative isolate min-h-[690px] overflow-hidden bg-[radial-gradient(ellipse_at_center,#fff_38%,#f8f8f8_100%)] lg:min-h-[calc(100svh-130px)]">
      <div className="pointer-events-none absolute inset-x-0 bottom-0 h-36 bg-gradient-to-b from-transparent to-white/80" aria-hidden="true" />

      {/* Floating course notes frame the message, like the reference's study cards. */}
      <div className="pointer-events-none absolute left-[5%] top-10 hidden h-[310px] w-[310px] xl:block" aria-hidden="true">
        {courseCards.map((card) => (
          <div key={card.title} className={`absolute flex h-[216px] w-[146px] flex-col justify-between rounded-[17px] border-[5px] border-white p-4 shadow-[0_10px_24px_rgba(0,0,0,.16)] ${card.className} ${card.color} ${card.text}`}>
            <span className="font-mono text-[8px] uppercase tracking-[.14em] opacity-70">ClosePrep / Learning path</span>
            <div>
              <p className="font-serif text-[21px] leading-[1.05]">{card.title}</p>
              <p className="mt-2 text-[9px] leading-4 opacity-75">{card.detail}</p>
            </div>
            <div className="h-1 rounded-full bg-current opacity-20" />
          </div>
        ))}
        <div className="absolute left-[75px] top-[224px] z-10 w-[130px] rotate-[2deg] rounded-[14px] border-[5px] border-white bg-white p-3 shadow-[0_8px_22px_rgba(0,0,0,.15)]">
          <span className="font-mono text-[8px] uppercase tracking-widest text-slate-400">Your roadmap</span>
          <div className="mt-3 space-y-2"><div className="h-2 w-16 rounded bg-emerald-200" /><div className="h-2 w-20 rounded bg-blue-100" /><div className="h-2 w-12 rounded bg-amber-100" /></div>
        </div>
      </div>

      <div className="pointer-events-none absolute right-[6%] top-[72px] hidden w-[205px] rotate-[4deg] rounded-[21px] border border-slate-200 bg-white p-5 shadow-[0_8px_24px_rgba(0,0,0,.11)] xl:block" aria-hidden="true">
        <p className="font-mono text-[8px] uppercase tracking-[.16em] text-slate-400">Learning note · 047</p>
        <h2 className="mt-3 text-[18px] font-bold leading-5 tracking-tight text-slate-900">Start with the fundamentals</h2>
        <p className="mt-3 text-[10px] leading-[1.55] text-slate-500">Build strong problem-solving habits, then use them to tackle real interview questions.</p>
        <div className="mt-4 border-t border-slate-100 pt-3 font-mono text-[8px] text-slate-400">DSA · FOUNDATIONS</div>
        <div className="absolute -bottom-3 -left-3 flex items-center gap-2 rounded-xl bg-[#171717] px-3 py-2 text-white shadow-lg">
          <span className="rounded bg-white/15 px-2 py-1 text-[8px]">Study checkpoint</span><span className="text-[11px] font-semibold">01 / 04</span>
        </div>
      </div>

      <div className="pointer-events-none absolute bottom-[-76px] left-[7%] hidden w-[220px] -rotate-6 rounded-lg border border-slate-200 bg-white p-5 opacity-50 shadow-lg xl:block" aria-hidden="true">
        <span className="rounded bg-red-600 px-2 py-1 font-mono text-[9px] font-semibold text-white">PRACTICE</span>
        <p className="mt-4 text-center text-[12px] font-bold text-slate-600">A better way to prepare for coding rounds</p>
        <div className="mt-4 space-y-1.5 opacity-30"><div className="h-px bg-slate-500" /><div className="h-px bg-slate-500" /><div className="h-px bg-slate-500" /></div>
      </div>
      <div className="pointer-events-none absolute bottom-[-82px] right-[7%] hidden w-[220px] rotate-[-9deg] rounded-[20px] border border-slate-200 bg-white p-5 opacity-40 shadow-lg xl:block" aria-hidden="true">
        <span className="font-mono text-[8px] uppercase tracking-widest text-slate-400">Placement learning map</span>
        <p className="mt-4 text-[15px] font-semibold leading-5 text-slate-700">From your first concept to interview day</p>
        <div className="mt-4 flex gap-1"><i className="h-1.5 w-7 rounded bg-emerald-600" /><i className="h-1.5 w-7 rounded bg-emerald-400" /><i className="h-1.5 w-7 rounded bg-amber-300" /><i className="h-1.5 w-7 rounded bg-slate-200" /></div>
      </div>

      <div className="relative mx-auto flex min-h-[690px] max-w-6xl flex-col items-center justify-center px-5 pb-16 pt-14 text-center sm:px-8 lg:min-h-[calc(100svh-130px)] lg:pt-8">
        <Link href="/programs" className="inline-flex items-center gap-2 rounded-lg bg-sky-50 px-2.5 py-1.5 text-[10px] font-semibold text-blue-600 sm:text-[11px]">
          <span>Placement paths</span>
          <ArrowRight className="h-3 w-3" />
        </Link>

        <h1 className="mt-7 flex max-w-[1000px] flex-col items-center text-[clamp(2.65rem,7.1vw,5.9rem)] font-medium leading-[.99] tracking-[-.075em] text-[#262626]">
          <span className="max-w-full text-balance">Everything a beginner needs to know to get placed at</span>
        </h1>

        <div className="mt-1 text-[clamp(2.65rem,7.1vw,5.9rem)] leading-none text-[#262626]" aria-label="Company logo">
          <CompanyLogoRotator />
        </div>


        <div className="mt-8 flex w-full flex-col items-center justify-center gap-4 sm:w-auto sm:flex-row">
          <Link href="#learning-paths" className="inline-flex min-h-12 w-full items-center justify-center gap-3 rounded-lg border border-[#444] bg-[#272727] px-5 text-[13px] font-semibold text-white shadow-[0_3px_0_#aaa] transition hover:-translate-y-0.5 hover:bg-black sm:w-auto">
            Explore paths <ArrowRight className="h-4 w-4" />
          </Link>
          <Link href="/for-colleges" className="inline-flex items-center gap-2 text-[13px] font-semibold text-slate-600 underline decoration-slate-300 underline-offset-4 hover:text-slate-950">
            <PlayCircle className="h-4 w-4" /> For colleges
          </Link>
        </div>

      </div>
    </section>
  );
}
