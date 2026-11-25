import type { ReactNode } from "react";

interface CardProps {
  children: ReactNode;
  className?: string;
}

export function Card({ children, className = "" }: CardProps) {
  return (
    <section
      className={`rounded-card border-border bg-surface flex min-h-[300px] flex-col justify-center gap-6 border p-8 ${className}`}
    >
      {children}
    </section>
  );
}
