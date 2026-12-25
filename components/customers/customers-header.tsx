"use client";

import { Download } from "lucide-react";
import { Button } from "@/components/ui";
import { customerMetrics } from "@/lib/mock/customers";
import { customerAccounts } from "@/lib/mock/customers";
import { downloadCsv } from "@/utils/export-csv";

export function CustomersHeader() {
  function exportCustomers() {
    downloadCsv(
      "xeroxmate-customers.csv",
      [
        { header: "Customer", value: (row) => row.name },
        { header: "Customer ID", value: (row) => row.id },
        { header: "Email", value: (row) => row.email },
        { header: "Phone", value: (row) => row.phone ?? "" },
        { header: "Location", value: (row) => row.location ?? "Not provided" },
        { header: "Orders", value: (row) => row.orders },
        { header: "Spend", value: (row) => row.spend },
        { header: "Status", value: (row) => row.status },
      ],
      customerAccounts,
    );
  }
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
        onClick={exportCustomers}
      >
        Export CSV
      </Button>
    </header>
  );
}

