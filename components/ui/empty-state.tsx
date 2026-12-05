import type { ReactNode } from "react";
import type { LucideIcon } from "lucide-react";
import { cn } from "@/lib/cn";

export interface EmptyStateProps {
  icon?: LucideIcon;
  title: ReactNode;
  description?: ReactNode;
  action?: ReactNode;
  className?: string;
}

export function EmptyState({
  icon: Icon,
  title,
  description,
  action,
  className,
}: EmptyStateProps) {
  return (
    <div
      className={cn(
        "flex flex-col items-center justify-center gap-2 px-6 py-12 text-center",
        className,
      )}
    >
      {Icon ? (
        <span className="mb-1 inline-flex size-12 items-center justify-center rounded-panel bg-brand-soft text-brand">
          <Icon aria-hidden="true" className="size-6" />
        </span>
      ) : null}
      <p className="font-display text-lg font-bold text-ink">{title}</p>
      {description ? (
        <p className="max-w-sm font-body text-sm text-ink-muted">
          {description}
        </p>
      ) : null}
      {action ? <div className="mt-3">{action}</div> : null}
    </div>
  );
}
