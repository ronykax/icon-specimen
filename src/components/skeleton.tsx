type Variant = "fill" | "strong" | "tinted";

const variants: Record<Variant, string> = {
  fill: "bg-fill",
  strong: "bg-fill-strong",
  /** Inherits the parent's text color, for use on colored surfaces. */
  tinted: "bg-current opacity-25",
};

interface SkeletonProps {
  className?: string;
  variant?: Variant;
}

export function Skeleton({ className = "", variant = "fill" }: SkeletonProps) {
  return (
    <span
      aria-hidden="true"
      className={`rounded-pill block h-2.5 ${variants[variant]} ${className}`}
    />
  );
}

const widths = ["w-full", "w-[94%]", "w-[86%]", "w-[97%]", "w-[90%]"];

interface SkeletonTextProps {
  className?: string;
  lines?: number;
  variant?: Variant;
}

export function SkeletonText({
  className = "",
  lines = 3,
  variant = "fill",
}: SkeletonTextProps) {
  const rows = Array.from({ length: lines }, (_, i) => ({
    id: `line-${i}`,
    width: i === lines - 1 && lines > 1 ? "w-2/5" : widths[i % widths.length],
  }));

  return (
    <div className={`space-y-3 ${className}`}>
      {rows.map((row) => (
        <Skeleton className={row.width} key={row.id} variant={variant} />
      ))}
    </div>
  );
}
