"use client";

import Image from "next/image";
import { useEffect, useState } from "react";

const COMPANIES = [
  { name: "Google", asset: "/brands/google.svg", color: "#4285f4" },
  { name: "Microsoft", color: "#4a4a4a" },
  { name: "TCS", asset: "/brands/tcs.svg", color: "#0067b1", wordmarkOnly: true },
  { name: "Accenture", asset: "/brands/accenture.svg", color: "#a100ff" },
  { name: "IBM", color: "#1f70c1" },
  { name: "Infosys", asset: "/brands/infosys.svg", color: "#007cc3", wordmarkOnly: true },
  { name: "Anthropic", asset: "/brands/anthropic.svg", color: "#111111" },
  { name: "Amazon", color: "#232f3e" },
  { name: "Meta", asset: "/brands/meta.svg", color: "#0866ff" },
  { name: "Adobe", color: "#ed1c24" },
] as const;

export function CompanyLogoRotator() {
  const [index, setIndex] = useState(0);

  useEffect(() => {
    const reduceMotion = window.matchMedia("(prefers-reduced-motion: reduce)");
    if (reduceMotion.matches) return;

    const timer = window.setInterval(() => {
      setIndex((current) => (current + 1) % COMPANIES.length);
    }, 2200);
    return () => window.clearInterval(timer);
  }, []);

  const company = COMPANIES[index];

  return (
    <div
      className="inline-flex min-h-[58px] min-w-[200px] max-w-full items-center justify-center rounded-2xl border border-[#04432e]/15 bg-white px-5 py-2.5 shadow-[0_14px_34px_-14px_rgba(4,67,46,0.2)] sm:min-h-[76px] sm:min-w-[280px] sm:px-8 sm:py-3"
      aria-live="polite"
      aria-atomic="true"
      aria-label={company.name}
    >
      <span
        key={company.name}
        className="company-logo-enter inline-flex items-center gap-3 text-2xl sm:text-4xl"
        style={{ color: company.color }}
      >
        {"asset" in company ? (
          <span
            aria-hidden="true"
            className="inline-grid h-9 w-9 shrink-0 place-items-center rounded-lg bg-[#fcfcfa] p-1 sm:h-11 sm:w-11"
          >
            <Image
              src={company.asset}
              alt=""
              width={44}
              height={44}
              className="h-full w-full object-contain"
            />
          </span>
        ) : company.name === "Microsoft" ? (
          <span
            aria-hidden="true"
            className="grid h-8 w-8 shrink-0 grid-cols-2 grid-rows-2 gap-[3px] rounded-md bg-white p-0.5 sm:h-10 sm:w-10"
          >
            <i className="bg-[#f25022]" />
            <i className="bg-[#7fba00]" />
            <i className="bg-[#00a4ef]" />
            <i className="bg-[#ffb900]" />
          </span>
        ) : null}

        {"wordmarkOnly" in company && company.wordmarkOnly ? null : (
          <span
            className={`font-semibold tracking-tight ${
              company.name === "IBM" ? "font-mono font-bold tracking-tighter" : ""
            }`}
          >
            {company.name}
          </span>
        )}
      </span>
    </div>
  );
}
