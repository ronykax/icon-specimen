import type { LucideIcon } from "lucide-react";
import type { ButtonHTMLAttributes } from "react";

type Variant = "primary" | "secondary" | "ghost";

const variants: Record<Variant, string> = {
  primary: "bg-accent text-accent-fg hover:bg-accent/90",
  secondary: "bg-fill text-fg hover:bg-fill-strong",
  ghost: "text-fg-muted hover:bg-fill hover:text-fg",
};

interface ButtonProps extends ButtonHTMLAttributes<HTMLButtonElement> {
  icon?: LucideIcon;
  iconRight?: LucideIcon;
  variant?: Variant;
}

export function Button({
  icon: Icon,
  iconRight: IconRight,
  variant = "secondary",
  className = "",
  children,
  ...props
}: ButtonProps) {
  return (
    <button
      className={`rounded-control inline-flex h-10 items-center justify-center gap-2 px-4 text-sm font-medium transition-colors disabled:pointer-events-none disabled:opacity-40 ${variants[variant]} ${className}`}
      type="button"
      {...props}
    >
      {Icon ? <Icon className="size-4 shrink-0" /> : null}
      {children}
      {IconRight ? <IconRight className="size-4 shrink-0" /> : null}
    </button>
  );
}

type Size = "sm" | "md" | "lg";

const sizes: Record<Size, { box: string; icon: string }> = {
  sm: { box: "size-8", icon: "size-4" },
  md: { box: "size-10", icon: "size-[18px]" },
  lg: { box: "size-12", icon: "size-5" },
};

interface IconButtonProps extends ButtonHTMLAttributes<HTMLButtonElement> {
  icon: LucideIcon;
  iconClassName?: string;
  label: string;
  /** Toggle state. Omit for a plain action button. */
  pressed?: boolean;
  round?: boolean;
  size?: Size;
  variant?: Variant;
}

export function IconButton({
  icon: Icon,
  iconClassName = "",
  label,
  pressed,
  round = false,
  size = "md",
  variant = "ghost",
  className = "",
  children,
  ...props
}: IconButtonProps) {
  const look = pressed ? "bg-fill-strong text-fg" : variants[variant];

  return (
    <button
      aria-label={label}
      aria-pressed={pressed}
      className={`relative inline-flex shrink-0 items-center justify-center transition-colors disabled:pointer-events-none disabled:opacity-40 ${
        round ? "rounded-pill" : "rounded-control"
      } ${sizes[size].box} ${look} ${className}`}
      title={label}
      type="button"
      {...props}
    >
      <Icon className={`${sizes[size].icon} ${iconClassName}`} />
      {children}
    </button>
  );
}
