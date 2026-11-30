import Link from "next/link";
import { ArrowUpRight } from "lucide-react";
import { TRAINING_TOPICS } from "@/lib/programs";

export function LearningPathsSection() {
  return (
    <section id="learning-paths" className="border-b border-black/10 bg-white py-14 sm:py-20 lg:py-24">
      <span id="topics" className="scroll-mt-24" aria-hidden="true" />
      <div className="mx-auto max-w-7xl px-4 sm:px-8 lg:px-14">
        <div className="mb-8 flex flex-col gap-5 border-b border-black/10 pb-6 sm:mb-10 sm:flex-row sm:items-end sm:justify-between">
          <div>
            <p className="font-mono text-[10px] uppercase tracking-[0.18em] text-[#52734b]">Course index / 01—04</p>
            <h2 className="mt-2 text-3xl font-semibold tracking-tight text-[#171a18] sm:text-4xl">Choose a learning path</h2>
          </div>
          <Link href="/programs" className="inline-flex shrink-0 items-center gap-2 font-mono text-xs font-semibold text-[#315c2e] hover:underline">
            All courses <ArrowUpRight className="h-4 w-4" />
          </Link>
        </div>

        <div className="grid gap-px border border-black/10 bg-black/10 sm:grid-cols-2 xl:grid-cols-4">
          {TRAINING_TOPICS.map((topic) => (
            <article key={topic.id} className="group flex min-h-[310px] flex-col bg-[#fafbf9] p-5 transition-colors hover:bg-[#f1f5ef] sm:p-6">
              <div className="flex items-center justify-between border-b border-black/10 pb-3">
                <span className="font-mono text-[10px] tracking-[0.14em] text-[#52734b]">COURSE {topic.number}</span>
                <ArrowUpRight className="h-4 w-4 text-neutral-400 transition-colors group-hover:text-[#315c2e]" />
              </div>
              <h3 className="mt-5 text-lg font-semibold leading-snug text-[#171a18]">{topic.title}</h3>
              <p className="mt-2 line-clamp-2 text-sm leading-6 text-neutral-600">{topic.keySkills.slice(0, 3).join(" / ")}</p>
              <Link href={`/programs#${topic.id}`} className="mt-auto pt-5 font-mono text-[11px] font-semibold text-[#315c2e]">
                Explore <span aria-hidden="true">↗</span>
              </Link>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}
