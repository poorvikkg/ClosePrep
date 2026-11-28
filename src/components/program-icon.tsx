import {
  Binary,
  Calculator,
  Code2,
  Cpu,
  Database,
  Network,
  Terminal,
  type LucideIcon,
} from "lucide-react";

const ICONS: Record<string, LucideIcon> = {
  Binary,
  Code2,
  Cpu,
  Database,
  Network,
  Calculator,
  Terminal,
};

export function ProgramIcon({
  name,
  className,
}: {
  name: string;
  className?: string;
}) {
  const Icon = ICONS[name] ?? Binary;
  return <Icon className={className} />;
}