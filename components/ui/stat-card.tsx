import type { ReactNode } from "react";
import type { LucideIcon } from "lucide-react";
import type { BadgeTone } from "./badge";
import type { StatusTone } from "@/config/status";
import { cn } from "@/lib/cn";
import { Badge } from "./badge";

const iconColorClasses: Record<StatusTone, string> = {
  neutral: "text-ink-soft",
  info: "text-primary",
  brand: "text-brand",
  success: "text-success-strong",
  warning: "text-warning-strong",
  danger: "text-danger-strong",
};

export interface StatCardProps {
  label: ReactNode;
  value: ReactNode;
  icon?: LucideIcon;
  iconTone?: StatusTone;
  delta?: ReactNode;
  deltaTone?: BadgeTone;
  subLabel?: ReactNode;
  variant?: "default" | "inverse";
  className?: string;
}

export function StatCard({
  label,
  value,
  icon: Icon,
  iconTone = "brand",
  delta,
  deltaTone = "success",
  subLabel,
  variant = "default",
  className,
}: StatCardProps) {
  const inverse = variant === "inverse";

  return (
    <div
      className={cn(
        "flex min-h-[154px] flex-col gap-2 rounded-card border p-4 shadow-card",
        inverse
          ? "border-brand bg-brand text-white shadow-none"
          : "border-line bg-surface",
        className,
      )}
    >
      <div className="flex items-center justify-between gap-2">
        <span
          className={cn(
            "font-display text-sm font-semibold leading-5",
            inverse ? "text-brand-tint" : "text-ink-soft",
          )}
        >
          {label}
        </span>
        {Icon ? (
          <span
            aria-hidden="true"
            className={cn(
              "inline-flex size-9 shrink-0 items-center justify-center rounded-panel",
              inverse
                ? "bg-white/10 text-white"
                : cn("bg-brand-soft", iconColorClasses[iconTone]),
            )}
          >
            <Icon className="size-4" strokeWidth={1.8} />
          </span>
        ) : null}
      </div>

      <div className="flex items-center gap-2">
        <span
          className={cn(
            "font-display text-[28px] font-bold leading-9 tracking-heading",
            inverse ? "text-white" : "text-brand",
          )}
        >
          {value}
        </span>
        {delta ? (
          <Badge
            tone={deltaTone}
            className="px-2 py-0.5 text-[11px] font-sans leading-none"
          >
            {delta}
          </Badge>
        ) : null}
      </div>

      {subLabel ? (
        <span
          className={cn(
            "font-body text-xs leading-4",
            inverse ? "text-brand-tint" : "text-ink-muted",
          )}
        >
          {subLabel}
        </span>
      ) : null}
    </div>
  );
}
