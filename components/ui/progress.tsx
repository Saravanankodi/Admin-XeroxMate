import { cn } from "@/lib/cn";

export interface ProgressProps {
  value: number;
  label?: string;
  tone?: "primary" | "brand" | "success" | "warning";
  className?: string;
}

const toneClasses = {
  primary: "bg-primary",
  brand: "bg-brand",
  success: "bg-success",
  warning: "bg-warning",
} as const;

export function Progress({
  value,
  label,
  tone = "primary",
  className,
}: ProgressProps) {
  const bounded = Math.min(100, Math.max(0, value));

  return (
    <div
      role="progressbar"
      aria-label={label}
      aria-valuemin={0}
      aria-valuemax={100}
      aria-valuenow={bounded}
      className={cn("h-2 w-full overflow-hidden rounded-pill bg-brand-soft", className)}
    >
      <div
        className={cn("h-full rounded-pill transition-[width]", toneClasses[tone])}
        style={{ width: `${bounded}%` }}
      />
    </div>
  );
}
