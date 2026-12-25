import type { ReactNode } from "react";
import { Star } from "lucide-react";
import { Card } from "@/components/ui";

export function PageHeading({
  title,
  description,
  eyebrow,
  actions,
}: {
  title: string;
  description?: string;
  eyebrow?: string;
  actions?: ReactNode;
}) {
  return (
    <header className="flex flex-wrap items-end justify-between gap-4">
      <div>
        {eyebrow ? (
          <p className="mb-1 font-display text-[11px] font-semibold uppercase tracking-[0.12em] text-primary">
            {eyebrow}
          </p>
        ) : null}
        <h1 className="font-display text-3xl font-bold tracking-heading text-brand sm:text-[34px]">
          {title}
        </h1>
        {description ? (
          <p className="mt-1 max-w-2xl text-sm leading-6 text-ink-soft">
            {description}
          </p>
        ) : null}
      </div>
      {actions}
    </header>
  );
}

export function SectionCard({
  title,
  description,
  action,
  children,
  className = "",
}: {
  title: string;
  description?: string;
  action?: ReactNode;
  children: ReactNode;
  className?: string;
}) {
  return (
    <Card className={`overflow-hidden ${className}`}>
      <div className="flex flex-wrap items-center justify-between gap-3 border-b border-line px-5 py-4">
        <div>
          <h2 className="font-display text-base font-bold text-brand">{title}</h2>
          {description ? (
            <p className="mt-0.5 text-xs leading-5 text-ink-muted">
              {description}
            </p>
          ) : null}
        </div>
        {action}
      </div>
      <div className="p-5">{children}</div>
    </Card>
  );
}

export function StatusPill({
  children,
  tone = "neutral",
}: {
  children: ReactNode;
  tone?: "success" | "warning" | "info" | "neutral";
}) {
  const styles = {
    success: "bg-success-soft text-success-strong",
    warning: "bg-warning-soft text-warning-strong",
    info: "bg-info-soft text-primary",
    neutral: "bg-slate-100 text-ink-soft",
  };

  return (
    <span
      className={`inline-flex items-center rounded-pill px-2.5 py-1 font-display text-xs font-semibold ${styles[tone]}`}
    >
      {children}
    </span>
  );
}

export function MetricCard({
  label,
  value,
  note,
}: {
  label: string;
  value: string;
  note?: string;
}) {
  return (
    <Card className="p-4 sm:p-5">
      <p className="font-display text-xs font-semibold uppercase tracking-label text-ink-muted">
        {label}
      </p>
      <p className="mt-2 break-words font-display text-xl font-bold leading-8 text-brand sm:text-2xl">
        {value}
      </p>
      {note ? <p className="mt-1 text-xs text-ink-muted">{note}</p> : null}
    </Card>
  );
}

export function RatingStars({
  rating,
  count = 5,
}: {
  rating: number;
  count?: number;
}) {
  return (
    <span
      className="inline-flex items-center gap-0.5 text-warning"
      aria-label={`${rating} out of ${count} stars`}
    >
      {Array.from({ length: count }, (_, index) => (
        <Star
          key={index}
          aria-hidden="true"
          className={`size-4 ${
            index < Math.floor(rating)
              ? "fill-warning"
              : index < rating
                ? "fill-warning/50"
                : ""
          }`}
        />
      ))}
    </span>
  );
}
