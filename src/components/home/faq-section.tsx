"use client";

import { useState } from "react";
import Link from "next/link";
import { ChevronDown, MessageSquare } from "lucide-react";
import { FAQS, FAQ_CATEGORY_LABELS } from "@/lib/faqs";
import { TechBadge } from "@/components/ui/tech-badge";
import { CornerCrosshairs } from "@/components/ui/corner-crosshairs";

export function FaqSection() {
  const [openId, setOpenId] = useState<string | null>("faq-1");

  const toggleFaq = (id: string) => {
    setOpenId((prev) => (prev === id ? null : id));
  };

  return (
    <section id="faq" className="relative bg-[#FAFAF9] py-12 sm:py-20 lg:py-28 border-b border-black/[0.06] overflow-hidden">
      {/* Background Dots */}
      <div
        className="pointer-events-none absolute inset-0 bg-dots-editorial opacity-40 mask-radial-gentle"
        aria-hidden="true"
      />

      <div className="relative max-w-4xl mx-auto px-4 sm:px-8 lg:px-14 space-y-8 sm:space-y-12">
        {/* Section Header with Typographic Mix */}
        <div className="text-center space-y-2 sm:space-y-3 max-w-2xl mx-auto">
          <TechBadge variant="subtle" className="tracking-[0.14em] sm:tracking-[0.18em] text-[10px] sm:text-xs">
            [DISPATCH] // INSTITUTIONAL INQUIRIES
          </TechBadge>
          <h2 className="text-2xl sm:text-4xl lg:text-5xl text-[#04432e] tracking-tight font-normal">
            Frequently Answered <span className="font-serif italic text-neutral-400">Questions</span>
          </h2>
          <p className="text-xs sm:text-sm md:text-base text-neutral-600 leading-relaxed font-sans font-normal pt-1">
            Essential operational details for college training heads, department chairs, and placement officers.
          </p>
        </div>

        {/* Accordion with Vast Breathing Room */}
        <div className="relative bg-white rounded-2xl sm:rounded-3xl border border-black/[0.06] shadow-xs overflow-hidden divide-y divide-black/[0.06]">
          <CornerCrosshairs size="md" />

          {FAQS.map((faq, index) => {
            const isOpen = openId === faq.id;
            const categoryLabel =
              FAQ_CATEGORY_LABELS[faq.category] || faq.category;

            return (
              <div
                key={faq.id}
                className={`transition-colors duration-200 ${
                  isOpen ? "bg-[#FAFAF9]/80" : "bg-white hover:bg-neutral-50/50"
                }`}
              >
                <button
                  type="button"
                  onClick={() => toggleFaq(faq.id)}
                  className="w-full flex items-start justify-between text-left p-5 sm:p-8 gap-4 sm:gap-6 cursor-pointer focus-visible:ring-1 focus-visible:ring-black"
                  aria-expanded={isOpen}
                >
                  <div className="flex items-start gap-3 sm:gap-4 min-w-0">
                    <span className="shrink-0 mt-0.5 text-xs font-mono font-semibold text-neutral-400">
                      [0{index + 1}]
                    </span>
                    <span
                      className={`text-sm sm:text-base font-normal leading-snug font-sans ${
                        isOpen ? "text-black font-medium" : "text-neutral-800"
                      }`}
                    >
                      {faq.question}
                    </span>
                  </div>

                  <div className="flex items-center gap-2 sm:gap-3 shrink-0 mt-0.5">
                    <span className="hidden sm:inline text-[10px] font-mono font-medium text-neutral-400 uppercase tracking-widest">
                      {categoryLabel}
                    </span>
                    <ChevronDown
                      className={`w-4 h-4 shrink-0 transition-transform duration-300 stroke-[1.5] ${
                        isOpen ? "rotate-180 text-black" : "text-neutral-400"
                      }`}
                    />
                  </div>
                </button>

                {isOpen && (
                  <div className="px-5 pb-6 sm:px-8 sm:pb-8 pl-10 sm:pl-14 text-xs sm:text-sm md:text-base text-neutral-600 leading-relaxed font-sans font-normal border-t border-black/[0.04]">
                    {faq.answer}
                  </div>
                )}
              </div>
            );
          })}
        </div>

        {/* Bottom Direct Contact */}
        <div className="text-center space-y-3 pt-4">
          <p className="text-xs font-mono text-neutral-400 uppercase tracking-widest">
            Have a custom semester format or academic inquiry?
          </p>
          <Link
            href="/contact"
            className="inline-flex items-center gap-2 font-mono text-xs uppercase tracking-[0.14em] text-black font-semibold border-b border-black pb-0.5 hover:opacity-70 transition-opacity"
          >
            <MessageSquare className="w-3.5 h-3.5 stroke-[1.5]" />
            <span>Connect Directly with Technical Directors &rarr;</span>
          </Link>
        </div>
      </div>
    </section>
  );
}
