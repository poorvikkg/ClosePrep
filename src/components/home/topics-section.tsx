import Link from "next/link";
import { ArrowRight, ArrowUpRight } from "lucide-react";
import { TRAINING_TOPICS } from "@/lib/programs";

export function TopicsSection() {
  return (
    <section id="topics" className="border-b border-black/10 bg-[#fafbf9] py-12 sm:py-16 lg:py-20">
      <div className="mx-auto max-w-7xl px-4 sm:px-8 lg:px-14">
        <div className="border-b border-black/10 pb-7">
          <p className="font-mono text-[10px] uppercase tracking-[0.18em] text-[#52734b]">ClosePrep / Course index</p>
          <h1 className="mt-3 max-w-3xl text-3xl font-semibold tracking-tight text-[#171a18] sm:text-4xl lg:text-5xl">
            Technical learning, mapped.
          </h1>
          <p className="mt-3 max-w-2xl text-sm leading-6 text-neutral-600 sm:text-base">
            Explore each track’s core topics, practical exercises, and semester curriculum. Choose a path to see where it leads.
          </p>
        </div>

        <div className="mt-8 grid gap-10 lg:grid-cols-[230px_minmax(0,1fr)] lg:gap-14">
          <aside className="lg:sticky lg:top-28 lg:self-start">
            <p className="font-mono text-[10px] uppercase tracking-[0.16em] text-neutral-400">On this page</p>
            <nav className="mt-3 grid grid-cols-2 gap-2 sm:grid-cols-4 lg:grid-cols-1" aria-label="Course index">
              {TRAINING_TOPICS.map((topic) => (
                <a key={topic.id} href={`#${topic.id}`} className="border border-black/10 bg-white px-3 py-2.5 text-xs text-neutral-700 transition-colors hover:border-[#52734b]/40 hover:text-[#315c2e] lg:border-x-0 lg:border-t-0 lg:border-b lg:bg-transparent lg:px-0">
                  <span className="mr-2 font-mono text-[10px] text-[#52734b]">{topic.number}</span>{topic.title}
                </a>
              ))}
            </nav>
            <div className="mt-6 hidden border border-black/10 bg-[#f1f4ef] p-4 lg:block">
              <p className="text-sm font-semibold text-[#171a18]">For college teams</p>
              <p className="mt-1 text-xs leading-5 text-neutral-600">Host a free two-day workshop and review the training with your students.</p>
              <Link href="/for-colleges" className="mt-3 inline-flex items-center gap-1 font-mono text-[10px] font-semibold text-[#315c2e]">
                Explore workshops <ArrowUpRight className="h-3.5 w-3.5" />
              </Link>
            </div>
          </aside>

          <div className="divide-y divide-black/10 border-y border-black/10">
            {TRAINING_TOPICS.map((topic) => (
              <article key={topic.id} id={topic.id} className="scroll-mt-24 py-8 sm:py-10">
                <div className="flex flex-col gap-3 sm:flex-row sm:items-start sm:justify-between">
                  <div>
                    <p className="font-mono text-[10px] uppercase tracking-[0.16em] text-[#52734b]">Course {topic.number} / {topic.instructorRole}</p>
                    <h2 className="mt-2 text-2xl font-semibold tracking-tight text-[#171a18] sm:text-3xl">{topic.title}</h2>
                  </div>
                  <Link href="/contact" className="inline-flex shrink-0 items-center gap-2 border border-black/15 px-3 py-2 font-mono text-[10px] font-semibold text-[#315c2e] hover:border-[#52734b]/50">
                    Ask about this track <ArrowRight className="h-3.5 w-3.5" />
                  </Link>
                </div>

                <p className="mt-3 max-w-3xl text-sm leading-6 text-neutral-600">{topic.summary}</p>

                <div className="mt-6 grid gap-4 md:grid-cols-2">
                  <div className="border border-black/10 bg-white p-4 sm:p-5">
                    <p className="font-mono text-[10px] uppercase tracking-[0.14em] text-[#52734b]">Two-day campus workshop</p>
                    <p className="mt-2 text-sm leading-6 text-neutral-700">{topic.trialCoverage}</p>
                  </div>
                  <div className="border border-black/10 bg-white p-4 sm:p-5">
                    <p className="font-mono text-[10px] uppercase tracking-[0.14em] text-neutral-400">Semester curriculum</p>
                    <p className="mt-2 text-sm leading-6 text-neutral-700">{topic.fullTimeCoverage}</p>
                  </div>
                </div>

                <div className="mt-4 flex flex-wrap gap-2">
                  {topic.keySkills.map((skill) => (
                    <span key={skill} className="border border-black/10 bg-white px-2.5 py-1.5 font-mono text-[10px] text-neutral-600">{skill}</span>
                  ))}
                </div>
              </article>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
