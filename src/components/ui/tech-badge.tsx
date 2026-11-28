interface TechBadgeProps {
  children: React.ReactNode;
  dot?: boolean;
  className?: string;
  variant?: "outline" | "subtle" | "dark";
}

export function TechBadge({
  children,
  dot = true,
  className = "",
  variant = "outline",
}: TechBadgeProps) {
  const variantStyles = {
    outline: "border border-neutral-300 bg-white text-neutral-800 shadow-2xs",
    subtle: "border border-neutral-200 bg-neutral-100/80 text-neutral-700",
    dark: "border border-neutral-800 bg-neutral-900 text-neutral-100",
  }[variant];

  return (
    <span
      className={`inline-flex items-center gap-2 rounded-full px-3 py-1 font-mono text-[11px] font-medium uppercase tracking-widest ${variantStyles} ${className}`}
    >
      {dot && (
        <span className="relative flex h-1.5 w-1.5">
          <span className="absolute inline-flex h-full w-full animate-ping rounded-full bg-neutral-400 opacity-75" />
          <span className="relative inline-flex h-1.5 w-1.5 rounded-full bg-neutral-900 dark:bg-white" />
        </span>
      )}
      <span>{children}</span>
    </span>
  );
}
