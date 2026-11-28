interface GridBackgroundProps {
  variant?: "grid" | "dots" | "both";
  animated?: boolean;
  fade?: boolean;
  className?: string;
  children?: React.ReactNode;
}

export function GridBackground({
  variant = "both",
  animated = false,
  fade = true,
  className = "",
  children,
}: GridBackgroundProps) {
  return (
    <div className={`relative overflow-hidden ${className}`}>
      {/* Background layer */}
      <div
        className={`pointer-events-none absolute inset-0 ${
          variant === "grid"
            ? animated
              ? "bg-grid-animated"
              : "bg-grid-mono"
            : variant === "dots"
            ? "bg-dots-mono"
            : animated
            ? "bg-grid-animated bg-dots-mono"
            : "bg-grid-mono bg-dots-mono"
        } ${fade ? "mask-radial-faded" : ""}`}
        aria-hidden="true"
      />

      {/* Content */}
      <div className="relative z-10">{children}</div>
    </div>
  );
}
