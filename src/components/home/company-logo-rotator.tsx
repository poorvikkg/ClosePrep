"use client";

import Image from "next/image";
import { useEffect, useState } from "react";

const COMPANIES = [
  { name: "Google", asset: "/brands/google.svg", color: "#4285f4" },
  { name: "Microsoft", color: "#5e5e5e" },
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
    <span className="mapped-hero-company-slot inline-flex w-[195px] items-center justify-center whitespace-nowrap align-baseline text-[24px] tracking-[-.075em]" aria-live="polite" aria-atomic="true" aria-label={company.name}>
      <span key={company.name} className="mapped-hero-company company-logo-enter inline-flex items-center gap-[.16em]" style={{ color: company.color }}>
        {"asset" in company ? (
          <span aria-hidden="true" className="mapped-hero-logo-plate mapped-hero-logo-plate-light inline-grid h-[54px] w-[54px] shrink-0 place-items-center rounded-[5px] border border-black/[.08] bg-white p-[5px] shadow-sm">
            <Image src={company.asset} alt="" width={54} height={54} className="h-full w-full object-contain" />
          </span>
        ) : company.name === "Microsoft" ? (
          <span aria-hidden="true" className="mapped-hero-logo-plate mapped-hero-logo-plate-light grid h-[54px] w-[54px] shrink-0 grid-cols-2 grid-rows-2 gap-[2px] rounded-[5px] border border-black/[.08] bg-white p-[5px] shadow-sm">
            <i className="bg-[#f25022]" /><i className="bg-[#7fba00]" /><i className="bg-[#00a4ef]" /><i className="bg-[#ffb900]" />
          </span>
        ) : null}
        {"wordmarkOnly" in company && company.wordmarkOnly ? null : (
          <span className={`font-semibold ${company.name === "IBM" ? "font-mono font-bold tracking-[-.12em]" : ""} ${company.name === "Amazon" ? "font-sans font-bold tracking-[-.06em]" : ""} ${company.name === "Adobe" ? "font-sans font-semibold tracking-[-.05em]" : ""}`}>
            {company.name}
          </span>
        )}
      </span>
    </span>
  );
}
