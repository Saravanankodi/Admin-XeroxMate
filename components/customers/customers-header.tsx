import { Download } from "lucide-react";
import { Button } from "@/components/ui";
import { customerMetrics } from "@/lib/mock/customers";

export function CustomersHeader() {
  return (
    <header className="flex flex-wrap items-center justify-between gap-4">
      <div className="flex flex-col gap-1">
        <div className="flex flex-wrap items-center gap-2">
          <h1 className="font-display text-[28px] font-bold leading-9 tracking-heading text-brand">
            User Management
          </h1>
          <span className="inline-flex items-center rounded-pill bg-brand-tint px-2.5 py-1 font-sans text-[11px] font-semibold leading-[14px] tracking-[0.3px] text-brand">
            {customerMetrics.registered} Registered
          </span>
        </div>
        <p className="font-body text-sm leading-5 text-ink-soft">
          Track registered users, order statistics, and customer accounts.
        </p>
      </div>

      <Button
        variant="secondary"
        className="h-9 border border-line bg-surface px-4 text-[13px] text-brand"
        leftIcon={<Download aria-hidden="true" className="size-4" />}
      >
        Export CSV
      </Button>
    </header>
  );
}
