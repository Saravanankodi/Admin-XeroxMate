import type { LucideIcon } from "lucide-react";
import type { StatusTone } from "@/config/status";
import { cn } from "@/lib/cn";

export type IconTileTone = StatusTone | "inverse";

export interface IconTileProps {
  icon: LucideIcon;
  tone?: IconTileTone;
  size?: "sm" | "md" | "lg";
  className?: string;
}

const toneClasses: Record<IconTileTone, string> = {
  neutral: "bg-surface-soft text-ink-soft",
  info: "bg-info-soft text-primary",
  brand: "bg-brand-tint text-brand",
  success: "bg-success-soft text-success-strong",
  warning: "bg-warning-soft text-warning-strong",
  danger: "bg-danger-soft text-danger-strong",
  inverse: "bg-white/10 text-white",
};

const sizeClasses = {
  sm: "size-8 rounded-nav",
  md: "size-10 rounded-panel",
  lg: "size-12 rounded-panel",
} as const;

const iconSizeClasses = {
  sm: "size-4",
  md: "size-5",
  lg: "size-6",
} as const;

export function IconTile({
  icon: Icon,
  tone = "brand",
  size = "md",
  className,
}: IconTileProps) {
  return (
    <span
      aria-hidden="true"
      className={cn(
        "inline-flex shrink-0 items-center justify-center",
        toneClasses[tone],
        sizeClasses[size],
        className,
      )}
    >
      <Icon className={iconSizeClasses[size]} strokeWidth={1.8} />
    </span>
  );
}
