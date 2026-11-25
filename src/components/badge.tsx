import type { LucideIcon } from "lucide-react";
import type { ReactNode } from "react";

type Tone = "neutral" | "accent" | "danger" | "success" | "warning" | "info";

const tones: Record<Tone, string> = {
  neutral: "bg-fill text-fg-muted",
  accent: "bg-accent/15 text-accent",
  danger: "bg-danger/15 text-danger",
  success: "bg-success/15 text-success",
  warning: "bg-warning/15 text-warning",
  info: "bg-info/15 text-info",
};

interface TagProps {
  children: ReactNode;
  icon?: LucideIcon;
  tone?: Tone;
}

export function Tag({ children, icon: Icon, tone = "neutral" }: TagProps) {
  return (
    <span
      className={`rounded-control inline-flex h-8 shrink-0 items-center gap-1.5 px-2.5 text-sm font-medium ${tones[tone]}`}
    >
      {Icon ? <Icon className="size-4" /> : null}
      {children}
    </span>
  );
}

interface CountBadgeProps {
  children: ReactNode;
  className?: string;
}

export function CountBadge({ children, className = "" }: CountBadgeProps) {
  return (
    <span
      className={`rounded-pill bg-danger inline-flex h-5 min-w-5 items-center justify-center px-1.5 text-[11px] font-semibold text-white tabular-nums ${className}`}
    >
      {children}
    </span>
  );
}
