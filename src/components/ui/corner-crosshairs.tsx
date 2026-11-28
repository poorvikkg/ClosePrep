interface CornerCrosshairsProps {
  className?: string;
  size?: "sm" | "md";
}

export function CornerCrosshairs({
  className = "",
  size = "md",
}: CornerCrosshairsProps) {
  const sizeClasses = size === "sm" ? "text-[10px] -m-1" : "text-xs -m-1.5";

  return (
    <div
      className={`pointer-events-none absolute inset-0 select-none ${className}`}
      aria-hidden="true"
    >
      <span className={`absolute top-0 left-0 font-mono text-neutral-300 leading-none ${sizeClasses}`}>
        +
      </span>
      <span className={`absolute top-0 right-0 font-mono text-neutral-300 leading-none ${sizeClasses}`}>
        +
      </span>
      <span className={`absolute bottom-0 left-0 font-mono text-neutral-300 leading-none ${sizeClasses}`}>
        +
      </span>
      <span className={`absolute bottom-0 right-0 font-mono text-neutral-300 leading-none ${sizeClasses}`}>
        +
      </span>
    </div>
  );
}
