import type { HTMLAttributes, ReactNode } from "react";
import type { StatusTone } from "@/config/status";
import { cn } from "@/lib/cn";

export type BadgeTone = StatusTone;

export interface BadgeProps extends HTMLAttributes<HTMLSpanElement> {
  tone?: BadgeTone;
  dot?: boolean;
  children: ReactNode;
}

const toneClasses: Record<BadgeTone, string> = {
  neutral: "border border-line bg-surface-soft text-ink-soft",
  info: "bg-info-soft text-primary",
  brand: "bg-brand-tint text-brand",
  success: "bg-success-soft text-success-strong",
  warning: "bg-warning-soft text-warning-strong",
  danger: "bg-danger-soft text-danger-strong",
};

const dotClasses: Record<BadgeTone, string> = {
  neutral: "bg-ink-muted",
  info: "bg-primary",
  brand: "bg-brand",
  success: "bg-success",
  warning: "bg-warning",
  danger: "bg-danger",
};

export function Badge({
  tone = "neutral",
  dot = false,
  className,
  children,
  ...props
}: BadgeProps) {
  return (
    <span
      className={cn(
        "inline-flex items-center gap-1.5 rounded-pill px-2.5 py-1 font-sans text-xs font-semibold leading-none whitespace-nowrap",
        toneClasses[tone],
        className,
      )}
      {...props}
    >
      {dot ? (
        <span
          aria-hidden="true"
          className={cn("size-1.5 rounded-full", dotClasses[tone])}
        />
      ) : null}
      {children}
    </span>
  );
}
