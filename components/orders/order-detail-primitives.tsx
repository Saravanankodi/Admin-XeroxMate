import type { ReactNode } from "react";
import Link from "next/link";
import type { LucideIcon } from "lucide-react";
import { Card } from "@/components/ui";
import { cn } from "@/lib/cn";

export interface DetailSectionProps {
  title: ReactNode;
  icon?: LucideIcon;
  iconClassName?: string;
  action?: ReactNode;
  children: ReactNode;
  className?: string;
  headerClassName?: string;
  bodyClassName?: string;
}

export function DetailSection({
  title,
  icon: Icon,
  iconClassName,
  action,
  children,
  className,
  headerClassName,
  bodyClassName,
}: DetailSectionProps) {
  return (
    <Card className={cn("flex flex-col gap-4 p-4", className)}>
      <div
        className={cn(
          "flex flex-wrap items-center justify-between gap-2",
          headerClassName,
        )}
      >
        <h2 className="flex items-center gap-1.5 font-display text-xs font-semibold uppercase leading-4 tracking-label text-ink-soft">
          {Icon ? (
            <Icon
              aria-hidden="true"
              className={cn("size-3.5 shrink-0 text-primary", iconClassName)}
            />
          ) : null}
          {title}
        </h2>
        {action ? (
          <div className="flex flex-wrap items-center gap-2">{action}</div>
        ) : null}
      </div>
      <div className={bodyClassName}>{children}</div>
    </Card>
  );
}

export interface SectionLinkProps {
  href: string;
  children: ReactNode;
}

export function SectionLink({ href, children }: SectionLinkProps) {
  return (
    <Link
      href={href}
      className="font-display text-[11px] font-semibold leading-[14px] tracking-[0.3px] text-primary hover:underline"
    >
      {children}
    </Link>
  );
}

export type InfoFieldTone = "primary" | "warning";

export interface InfoFieldProps {
  icon: LucideIcon;
  label: ReactNode;
  value: ReactNode;
  tone?: InfoFieldTone;
  valueClassName?: string;
  className?: string;
}

export function InfoField({
  icon: Icon,
  label,
  value,
  tone = "primary",
  valueClassName,
  className,
}: InfoFieldProps) {
  return (
    <div className={cn("flex items-center justify-between gap-3", className)}>
      <span className="flex items-center gap-1.5 font-display text-xs font-bold leading-4 tracking-[0.1px] text-ink-soft">
        <Icon
          aria-hidden="true"
          className={cn(
            "size-3.5 shrink-0",
            tone === "warning" ? "text-warning-strong" : "text-primary",
          )}
        />
        {label}
      </span>
      <span
        className={cn(
          "text-right font-body text-[13px] leading-[18px] text-brand",
          valueClassName,
        )}
      >
        {value}
      </span>
    </div>
  );
}

export interface ConfigItemProps {
  label: string;
  value: ReactNode;
}

export function ConfigItem({ label, value }: ConfigItemProps) {
  return (
    <p className="flex min-w-0 items-baseline gap-1 font-body text-xs leading-4 tracking-[0.1px] text-ink-soft">
      <span className="shrink-0">{label}:</span>
      <span className="truncate font-display text-sm font-semibold leading-5 text-ink">
        {value}
      </span>
    </p>
  );
}
