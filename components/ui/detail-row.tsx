import type { ReactNode } from "react";
import type { LucideIcon } from "lucide-react";
import { cn } from "@/lib/cn";
import { IconTile } from "./icon-tile";

export interface DetailRowProps {
  icon?: LucideIcon;
  label: ReactNode;
  value: ReactNode;
  className?: string;
}

export function DetailRow({ icon, label, value, className }: DetailRowProps) {
  return (
    <div className={cn("flex items-start gap-3 rounded-panel border border-primary/15 bg-brand-tint/30 p-3", className)}>
      {icon ? <IconTile icon={icon} size="sm" tone="brand" /> : null}
      <div className="flex min-w-0 flex-col gap-0.5">
        <span className="font-display text-xs font-semibold uppercase tracking-label text-ink-muted">
          {label}
        </span>
        <span className="font-body text-sm text-ink">{value}</span>
      </div>
    </div>
  );
}
