interface DotClusterProps {
  rows?: number;
  cols?: number;
  className?: string;
  dotSize?: "xs" | "sm";
}

export function DotCluster({
  rows = 3,
  cols = 3,
  className = "",
  dotSize = "xs",
}: DotClusterProps) {
  const sizeClass = dotSize === "xs" ? "w-0.5 h-0.5" : "w-1 h-1";

  return (
    <div
      className={`inline-grid gap-1.5 pointer-events-none select-none opacity-25 group-hover:opacity-60 transition-opacity duration-300 ${className}`}
      style={{ gridTemplateColumns: `repeat(${cols}, minmax(0, 1fr))` }}
      aria-hidden="true"
    >
      {Array.from({ length: rows * cols }).map((_, i) => (
        <span
          key={i}
          className={`${sizeClass} rounded-full bg-[#04432e]/70 transition-transform duration-300 group-hover:scale-125`}
        />
      ))}
    </div>
  );
}

interface CardDotPatternProps {
  className?: string;
  dense?: boolean;
}

export function CardDotPattern({
  className = "",
  dense = false,
}: CardDotPatternProps) {
  return (
    <div
      className={`pointer-events-none absolute inset-0 ${
        dense ? "bg-dots-fine" : "bg-dots-editorial"
      } opacity-[0.4] group-hover:opacity-[0.65] transition-opacity duration-300 mask-radial-gentle ${className}`}
      aria-hidden="true"
    />
  );
}
