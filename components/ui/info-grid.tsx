import type { ReactNode } from "react";
import type { LucideIcon } from "lucide-react";
import { cn } from "@/lib/cn";

export interface InfoGridProps {
  children: ReactNode;
  className?: string;
}

export function InfoGrid({ children, className }: InfoGridProps) {
  return (
    <div
      className={cn(
        "grid gap-3 grid-template-columns:repeat(auto-fit,minmax(min(100%,12rem),1fr))",
        className,
      )}
    >
      {children}
    </div>
  );
}

export interface InfoItemProps {
  label: ReactNode;
  value: ReactNode;
  icon?: LucideIcon;
  className?: string;
}

export function InfoItem({ label, value, icon: Icon, className }: InfoItemProps) {
  return (
    <div
      className={cn(
        "flex min-w-0 flex-col gap-1.5 rounded-panel bg-surface-soft p-4",
        className,
      )}
    >
      <span className="flex items-center gap-1.5 font-display text-xs font-semibold uppercase tracking-label text-ink-muted">
        {Icon ? <Icon aria-hidden="true" className="size-3.5" /> : null}
        {label}
      </span>
      <span className="font-body text-sm wrap-break-word text-ink">{value}</span>
    </div>
  );
}
