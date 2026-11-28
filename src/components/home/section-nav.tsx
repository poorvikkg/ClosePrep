"use client";

import { useEffect, useState } from "react";

const SECTIONS = [
  { id: "tracks", label: "01 Curricula" },
  { id: "recruiters", label: "02 Recruiters" },
  { id: "pedagogy", label: "03 Pedagogy" },
  { id: "roadmap", label: "04 4-Year Matrix" },
  { id: "faq", label: "05 FAQ" },
];

export function SectionNav() {
  const [activeSection, setActiveSection] = useState<string>("tracks");

  useEffect(() => {
    const handleScroll = () => {
      const scrollPos = window.scrollY + 200;
      for (const section of SECTIONS) {
        const el = document.getElementById(section.id);
        if (el) {
          const top = el.offsetTop;
          const height = el.offsetHeight;
          if (scrollPos >= top && scrollPos < top + height) {
            setActiveSection(section.id);
            break;
          }
        }
      }
    };

    window.addEventListener("scroll", handleScroll, { passive: true });
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  const scrollToSection = (id: string) => {
    const el = document.getElementById(id);
    if (el) {
      const yOffset = -90;
      const y = el.getBoundingClientRect().top + window.pageYOffset + yOffset;
      window.scrollTo({ top: y, behavior: "smooth" });
    }
  };

  return (
    <div className="sticky top-16 md:top-20 z-40 bg-white/95 backdrop-blur-md border-b border-black/[0.06] py-2 md:py-3 transition-all">
      <div className="max-w-7xl mx-auto px-4 sm:px-8 lg:px-14 flex items-center justify-between">
        <div className="flex items-center gap-1.5 sm:gap-2 overflow-x-auto scrollbar-none py-0.5 max-w-full -mx-1 px-1">
          <span className="font-mono text-[10px] uppercase tracking-widest text-neutral-400 mr-1 hidden md:inline shrink-0">
            QUICK JUMP:
          </span>
          {SECTIONS.map((sec) => {
            const isActive = activeSection === sec.id;
            return (
              <button
                key={sec.id}
                type="button"
                onClick={() => scrollToSection(sec.id)}
                className={`font-mono text-[11px] sm:text-xs px-3 sm:px-3.5 py-1 sm:py-1.5 rounded-full transition-all duration-200 cursor-pointer whitespace-nowrap shrink-0 ${
                  isActive
                    ? "bg-[#04432e] text-white font-medium shadow-xs"
                    : "text-neutral-500 hover:text-black hover:bg-neutral-100"
                }`}
              >
                {sec.label}
              </button>
            );
          })}
        </div>

        <div className="hidden lg:flex items-center gap-3 text-xs font-mono text-neutral-400 shrink-0">
          <span>CAMPUS PILOT</span>
          <span>&bull;</span>
          <span className="text-black font-semibold">100% FREE</span>
        </div>
      </div>
    </div>
  );
}
