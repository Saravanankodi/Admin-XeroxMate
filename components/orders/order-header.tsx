"use client";

import { Download } from "lucide-react";
import { Button } from "@/components/ui";
import { orders } from "@/lib/mock/orders";
import { downloadCsv } from "@/utils/export-csv";

export function OrderHeader() {
  function exportOrders() {
    downloadCsv(
      "xeroxmate-orders.csv",
      [
        { header: "Order ID", value: (row) => row.id },
        { header: "Created At", value: (row) => row.createdAt },
        { header: "Customer", value: (row) => row.customerName },
        { header: "Phone", value: (row) => row.customerPhone },
        { header: "Shopkeeper", value: (row) => row.shopName },
        { header: "Print Specs", value: (row) => row.printSpecs },
        { header: "Delivery", value: (row) => row.deliveryType },
        { header: "Amount", value: (row) => row.amount },
        { header: "Payment", value: (row) => row.paymentStatus },
        { header: "Status", value: (row) => row.status },
      ],
      orders,
    );
  }
  return (
    <header className="flex flex-wrap items-center justify-between gap-4">
      <div className="flex flex-col gap-1">
        <div className="flex flex-wrap items-center gap-2">
          <h1 className="font-display text-[28px] font-bold leading-9 tracking-heading text-brand">
            Order Monitoring
          </h1>
          <span className="inline-flex items-center rounded-pill bg-brand-tint px-2.5 py-1 font-sans text-[11px] font-semibold leading-[14px] tracking-[0.3px] text-brand">
            14 Active Jobs
          </span>
        </div>
        <p className="font-body text-sm leading-5 text-ink-soft">
          View, filter, and update print job progress and payment statuses.
        </p>
      </div>

      <Button
        variant="secondary"
        className="h-9 border border-line bg-surface px-4 text-[13px] text-brand"
        leftIcon={<Download aria-hidden="true" className="size-4" />}
        onClick={exportOrders}
      >
        Export Orders
      </Button>
    </header>
  );
}

