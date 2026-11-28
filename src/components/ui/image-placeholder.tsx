import React from "react";
import { CornerCrosshairs } from "@/components/ui/corner-crosshairs";
import { CardDotPattern, DotCluster } from "@/components/ui/card-dots";

interface ImagePlaceholderProps {
  label: string;
  category?: string;
  aspect?: "16/9" | "4/3" | "21/9" | "square";
  caption?: string;
  className?: string;
  showBlueprintOverlay?: boolean;
}

export function ImagePlaceholder({
  label,
  category = "CAMPUS_LAB_DISPATCH",
  aspect = "16/9",
  caption,
  className = "",
  showBlueprintOverlay = true,
}: ImagePlaceholderProps) {
  const aspectClass = {
    "16/9": "aspect-[16/9]",
    "4/3": "aspect-[4/3]",
    "21/9": "aspect-[21/9]",
    square: "aspect-square",
  }[aspect];

  return (
    <div
      className={`relative group bg-[#FAFAF9] border border-black/[0.08] rounded-3xl overflow-hidden luxury-card ${aspectClass} ${className}`}
    >
      <CardDotPattern />
      <CornerCrosshairs size="md" />

      {/* Internal Framing & Blueprint Markings */}
      <div className="absolute inset-0 p-6 sm:p-8 flex flex-col justify-between z-10 pointer-events-none select-none">
        {/* Top Ledger: Metadata Coordinates */}
        <div className="flex items-center justify-between text-neutral-400 font-mono text-[10px]">
          <div className="flex items-center gap-2">
            <span className="w-1.5 h-1.5 rounded-full bg-[#04432e]/70 animate-pulse" />
            <span className="tracking-[0.18em] uppercase font-semibold text-neutral-600">
              [{category}]
            </span>
          </div>
          <DotCluster rows={2} cols={3} />
        </div>

        {/* Center: Architectural Schematic / Lens Vector */}
        <div className="flex flex-col items-center justify-center space-y-3 text-center my-auto">
          <div className="w-16 h-16 rounded-2xl bg-white border border-black/[0.08] flex items-center justify-center text-neutral-800 shadow-2xs group-hover:scale-105 transition-transform duration-300">
            <svg
              viewBox="0 0 32 32"
              width="24"
              height="24"
              fill="none"
              stroke="currentColor"
              strokeWidth="1.5"
              strokeLinecap="round"
              strokeLinejoin="round"
              aria-hidden="true"
            >
              {/* Technical Camera / Viewfinder Framing SVG */}
              <rect x="3" y="6" width="26" height="20" rx="4" />
              <circle cx="16" cy="16" r="5" />
              <circle cx="23" cy="10" r="1" fill="currentColor" />
              <path d="M10 6 L12 3 L20 3 L22 6" />
            </svg>
          </div>

          <div className="space-y-1 max-w-sm">
            <span className="font-sans font-medium text-sm text-neutral-900 block tracking-tight">
              {label}
            </span>
            <span className="font-mono text-[11px] text-neutral-400 uppercase tracking-widest block">
              // HIGH-FIDELITY CAMPUS LAB CAPTURE
            </span>
          </div>
        </div>

        {/* Bottom Bar: Coordinates & Viewfinder Dimensions */}
        <div className="flex items-center justify-between text-neutral-400 font-mono text-[10px] border-t border-black/[0.04] pt-3">
          <span>COORDINATES: 12.91° N // 74.85° E</span>
          <span>FORMAT: ARCHITECTURAL_RAW</span>
        </div>
      </div>

      {caption && (
        <div className="sr-only">
          <p>{caption}</p>
        </div>
      )}
    </div>
  );
}
