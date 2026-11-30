import Link from "next/link";
import { ArrowRight } from "lucide-react";
import { TRAINING_TOPICS } from "@/lib/programs";

export function SubjectDirectorySection() {
  return (
    <section id="subjects" className="border-b border-black/10 bg-[#f4f5f3] py-12 sm:py-16">
      <div className="mx-auto max-w-7xl px-4 sm:px-8 lg:px-14">
        <div className="mb-7 max-w-3xl">
          <p className="font-mono text-[10px] uppercase tracking-[0.18em] text-[#52734b]">Topic index / Fundamentals to practice</p>
          <h2 className="text-2xl font-semibold tracking-tight text-[#171a18] sm:text-3xl">Popular topics</h2>
        </div>

        <div className="grid gap-4 sm:grid-cols-2 xl:grid-cols-4">
          {TRAINING_TOPICS.map((topic) => (
            <div key={topic.id} className="border-t border-black/15 py-4">
              <h3 className="text-sm font-semibold text-[#171a18]">{topic.title}</h3>
              <div className="mt-3 flex flex-wrap gap-2">
                {topic.keySkills.map((skill) => (
                  <Link
                    key={skill}
                    href={`/programs#${topic.id}`}
                    className="border border-black/10 bg-white px-2.5 py-1.5 font-mono text-[10px] text-neutral-600 transition-colors hover:border-[#52734b]/50 hover:text-[#315c2e]"
                  >
                    {skill}
                  </Link>
                ))}
              </div>
            </div>
          ))}
        </div>

        <Link href="/programs" className="mt-6 inline-flex items-center gap-2 text-sm font-semibold text-[#087a55] hover:underline">
          All courses <ArrowRight className="h-4 w-4" />
        </Link>
      </div>
    </section>
  );
}
