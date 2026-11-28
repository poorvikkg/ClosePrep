import { BRAND_NAME } from "@/lib/brand";

export function LogoMark({ className = "h-7 w-7" }: { className?: string }) {
  return (
    <svg
      fill="#04432e"
      viewBox="0 0 48 48"
      className={className}
      aria-hidden="true"
      xmlns="http://www.w3.org/2000/svg"
    >
      <g>
        <polygon points="26.142,38.143 26.142,32.484 17.657,24 26.142,15.516 26.142,9.857 12,24 " />
        <polygon points="33.858,9.857 33.858,15.516 42.343,24 33.858,32.484 33.858,38.143 48,24 " />
        <polygon points="9.021,0 0,48 4.07,48 13.092,0 " />
      </g>
    </svg>
  );
}

export function Logo({
  className = "",
  inverted = false,
}: {
  className?: string;
  inverted?: boolean;
}) {
  return (
    <span className={`inline-flex items-center gap-3 ${className}`}>
      <div
        className={`w-9 h-9 rounded-xl flex items-center justify-center shrink-0 border ${
          inverted
            ? "bg-white text-[#04432e] border-white/20"
            : "bg-[#04432e]/5 border-[#04432e]/10 text-[#04432e]"
        }`}
      >
        <svg
          fill="currentColor"
          viewBox="0 0 48 48"
          className="w-5 h-5 shrink-0"
          aria-hidden="true"
          xmlns="http://www.w3.org/2000/svg"
        >
          <g>
            <polygon points="26.142,38.143 26.142,32.484 17.657,24 26.142,15.516 26.142,9.857 12,24 " />
            <polygon points="33.858,9.857 33.858,15.516 42.343,24 33.858,32.484 33.858,38.143 48,24 " />
            <polygon points="9.021,0 0,48 4.07,48 13.092,0 " />
          </g>
        </svg>
      </div>

      <div className="flex items-baseline gap-1.5">
        <span
          className={`font-sans text-lg font-bold tracking-tight ${
            inverted ? "text-white" : "text-[#04432e]"
          }`}
        >
          {BRAND_NAME}
        </span>
        <span
          className={`font-mono text-[10px] uppercase tracking-[0.2em] font-semibold ${
            inverted ? "text-white/70" : "text-[#04432e]/60"
          }`}
        >
          INSTITUTE
        </span>
      </div>
    </span>
  );
}
