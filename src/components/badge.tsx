import type { ReactNode } from "react";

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
