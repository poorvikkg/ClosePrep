import Link from "next/link";
import { ArrowRight, ChevronDown, Search } from "lucide-react";

export function SiteHeader() {
  return (
    <header className="relative z-20 bg-white">
      <div className="relative flex h-9 items-center justify-center overflow-hidden bg-[#111] px-4 text-center text-[11px] font-semibold text-white sm:h-10 sm:text-sm">
        <div className="pointer-events-none absolute inset-y-0 left-0 w-1/3 bg-[linear-gradient(105deg,#65d36e,#46b5e8,#9847ef,#f14277)] opacity-90 blur-md" />
        <div className="pointer-events-none absolute inset-y-0 right-0 w-1/3 bg-[linear-gradient(255deg,#63d78a,#37b8dc,#a341f2,#fa493e)] opacity-90 blur-md" />
        <span className="relative">Your placement roadmap starts here</span>
        <Link href="#learning-paths" className="relative ml-2 bg-[#1756ff] px-1.5 py-0.5 font-mono text-[10px] uppercase tracking-wide sm:ml-3 sm:text-xs">Explore the map</Link>
      </div>

      <div className="flex h-9 items-center justify-center border-b border-sky-100 bg-sky-50 px-4 text-[10px] text-slate-700 sm:h-10 sm:text-xs">
        <span className="mr-2 rounded bg-red-600 px-1.5 py-0.5 text-[9px] font-bold uppercase tracking-wide text-white">Live</span>
        <span className="font-semibold">Placement prep, made easier to navigate</span>
        <Link href="/programs" className="ml-2 hidden items-center gap-1 text-blue-600 sm:inline-flex">Browse the course index <ArrowRight className="h-3 w-3" /></Link>
      </div>

      <nav aria-label="Main navigation" className="border-b border-black/[0.07] bg-[#fafafa]">
        <div className="mx-auto flex h-14 max-w-6xl items-center justify-between gap-5 px-4 sm:px-7">
          <Link href="/" className="flex shrink-0 items-center gap-2 text-slate-900" aria-label="ClosePrep home">
            <span aria-hidden="true" className="grid h-7 w-7 grid-cols-2 gap-0.5 rotate-[-8deg]">
              <i className="rounded-sm border border-current" /><i className="mt-1 rounded-sm border border-current" /><i className="-mt-1 rounded-sm border border-current" /><i className="rounded-sm border border-current" />
            </span>
            <span className="font-mono text-[17px] font-semibold tracking-tight">closeprep</span>
            <span className="rounded-full bg-slate-900 px-1.5 py-0.5 text-[8px] font-bold uppercase tracking-wide text-white">Learn</span>
          </Link>

          <div className="hidden items-center gap-6 text-[12px] font-medium text-slate-700 md:flex">
            <Link href="#learning-paths" className="inline-flex items-center gap-1 hover:text-black">Learning <ChevronDown className="h-3 w-3" /></Link>
            <Link href="/programs" className="hover:text-black">Programs</Link>
            <Link href="#subjects" className="hover:text-black">Subjects</Link>
            <Link href="#team" className="hover:text-black">Mentors</Link>
            <Link href="/for-colleges" className="hover:text-black">For colleges</Link>
          </div>

          <div className="flex shrink-0 items-center gap-2">
            <Link href="/programs" className="hidden items-center gap-2 rounded-full border border-slate-200 bg-white px-3.5 py-2 text-[11px] font-semibold text-slate-800 hover:border-slate-400 sm:inline-flex">Course index <ArrowRight className="h-3 w-3" /></Link>
            <Link href="/programs" aria-label="Search courses" className="grid h-8 w-8 place-items-center rounded-full border border-slate-200 bg-white text-slate-700 shadow-sm hover:border-slate-400"><Search className="h-4 w-4" /></Link>
            <Link href="/programs" className="rounded-md border border-slate-300 bg-white px-3 py-1.5 text-[11px] font-semibold text-slate-800 shadow-[0_2px_0_#d1d5db] hover:bg-slate-50">Get started</Link>
          </div>
        </div>
      </nav>
    </header>
  );
}
