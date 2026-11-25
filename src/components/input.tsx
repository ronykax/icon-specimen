import type { LucideIcon } from "lucide-react";
import type { InputHTMLAttributes } from "react";

interface InputProps extends InputHTMLAttributes<HTMLInputElement> {
  icon?: LucideIcon;
}

export function Input({ icon: Icon, className = "", ...props }: InputProps) {
  return (
    <label
      className={`rounded-control bg-fill text-fg-muted focus-within:ring-accent/40 flex h-11 items-center gap-3 px-3.5 transition-shadow focus-within:ring-2 ${className}`}
    >
      {Icon ? <Icon className="size-[18px] shrink-0" /> : null}
      <input
        aria-label={props.placeholder}
        className="text-fg placeholder:text-fg-muted h-full min-w-0 flex-1 bg-transparent text-sm outline-none"
        {...props}
      />
    </label>
  );
}
