import { CalendarDays, Download } from "lucide-react";
import { Button } from "@/components/ui";

export function DashboardHeader() {
  return (
    <header className="flex flex-wrap items-center justify-between gap-4">
      <div className="flex flex-wrap items-center gap-2">
        <h1 className="font-display text-[28px] font-bold leading-9 tracking-heading text-brand">
          Dashboard
        </h1>
        <span className="inline-flex items-center gap-1.5 rounded-pill bg-brand-tint px-2.5 py-1 font-body text-xs leading-[14px] tracking-[0.3px] text-brand">
          <span aria-hidden="true" className="size-1.5 rounded-full bg-primary" />
          Real-time Platform Feed
        </span>
      </div>

      <div className="flex flex-wrap items-center gap-2">
        <span className="inline-flex h-[34px] items-center gap-1.5 rounded-panel border border-line bg-surface px-3 font-body text-xs leading-4 tracking-[0.2px] text-ink-soft">
          <CalendarDays aria-hidden="true" className="size-3.5 text-brand" />
          Today • 13 Oct 2026
        </span>
        <Button
          className="h-[34px] px-4 text-[13px]"
          leftIcon={<Download aria-hidden="true" className="size-4" />}
        >
          Export Daily Audit
        </Button>
      </div>
    </header>
  );
}
