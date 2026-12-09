"use client";

import { useMemo, useState } from "react";
import { ArrowDown, ArrowUp, Search, X } from "lucide-react";
import { Button, Card } from "@/components/ui";
import { cn } from "@/lib/cn";
import { orders as allOrders } from "@/lib/mock/orders";
import type { OrderRecord } from "@/types/domain/order";
import { OrdersTable } from "./orders-table";

type SortOption = "date" | "amount";
type SortDirection = "asc" | "desc";

const orderStatusOptions = [
  { value: "all", label: "All Order Statuses" },
  { value: "New", label: "New" },
  { value: "Accepted", label: "Accepted" },
  { value: "Printing", label: "Printing" },
  { value: "Ready for Pickup", label: "Ready for Pickup" },
  { value: "Delivered", label: "Delivered" },
];

const paymentStatusOptions = [
  { value: "all", label: "All Payment Statuses" },
  { value: "Unpaid", label: "Unpaid" },
  { value: "Paid", label: "Paid" },
  { value: "Refunded", label: "Refunded" },
];

const deliveryTypeOptions = [
  { value: "all", label: "All Delivery Types" },
  { value: "Pickup", label: "Pickup" },
  { value: "Delivery", label: "Delivery" },
];

const sortOptions = [{ value: "date", label: "Sort by Date" }, { value: "amount", label: "Sort by Amount" }];

function parseDateLabel(label: string): number {
  const match = label.match(/^(\d{1,2})\s+([A-Za-z]+),\s+(\d{1,2}):(\d{2})\s+(am|pm)$/i);
  if (!match) return 0;
  const [, day, monthName, hourText, minuteText, meridiem] = match;
  const months = ["jan", "feb", "mar", "apr", "may", "jun", "jul", "aug", "sep", "oct", "nov", "dec"];
  const month = months.indexOf(monthName.toLowerCase());
  let hour = Number(hourText) % 12;
  if (meridiem.toLowerCase() === "pm") hour += 12;
  return new Date(2026, month, Number(day), hour, Number(minuteText)).getTime();
}

function matchesSearch(row: OrderRecord, query: string): boolean {
  if (!query) return true;
  const q = query.toLowerCase();
  return [row.id, row.customerName, row.customerPhone, row.shopName, row.status].some((v) =>
    v.toLowerCase().includes(q),
  );
}

function FilterSelect({
  label,
  value,
  options,
  onChange,
}: {
  label: string;
  value: string;
  options: { value: string; label: string }[];
  onChange: (value: string) => void;
}) {
  return (
    <select
      aria-label={label}
      value={value}
      onChange={(e) => onChange(e.target.value)}
      className="h-8.5 min-w-30 rounded-[12px] border border-line bg-surface-soft px-3 pr-4 font-display text-xs font-semibold tracking-[0.2px] text-ink focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-primary/40"
    >
      {options.map((option) => (
        <option key={option.value} value={option.value}>
          {option.label}
        </option>
      ))}
    </select>
  );
}

export function OrdersClient() {
  const [query, setQuery] = useState("");
  const [orderStatus, setOrderStatus] = useState("all");
  const [paymentStatus, setPaymentStatus] = useState("all");
  const [deliveryType, setDeliveryType] = useState("all");
  const [sortBy, setSortBy] = useState<SortOption>("date");
  const [direction, setDirection] = useState<SortDirection>("desc");

  const rows = useMemo(() => {
    const filtered = allOrders.filter((row) => {
      if (!matchesSearch(row, query.trim())) return false;
      if (orderStatus !== "all" && row.status !== orderStatus) return false;
      if (paymentStatus !== "all" && row.paymentStatus !== paymentStatus) return false;
      if (deliveryType !== "all" && row.deliveryType !== deliveryType) return false;
      return true;
    });

    return filtered.sort((a, b) => {
      const delta =
        sortBy === "amount"
          ? a.amount - b.amount
          : parseDateLabel(a.createdAt) - parseDateLabel(b.createdAt);
      return direction === "asc" ? delta : -delta;
    });
  }, [query, orderStatus, paymentStatus, deliveryType, sortBy, direction]);

  return (
    <div className="flex flex-col gap-5">
      <Card className="flex flex-wrap items-center gap-2 p-4">
        <div className="relative min-w-[240px] flex-1">
          <Search
            aria-hidden="true"
            className="pointer-events-none absolute left-3 top-1/2 size-3.5 -translate-y-1/2 text-ink-soft"
          />
          <input
            value={query}
            onChange={(e) => setQuery(e.target.value)}
            placeholder="Search by Order ID, customer, shop, or status..."
            aria-label="Search orders"
            className={cn(
              "h-9.5 w-full rounded-[12px] border border-line bg-surface-soft pl-9 pr-9 font-body text-sm text-ink placeholder:text-ink-soft",
              "focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-primary/40",
            )}
          />
          {query ? (
            <button
              type="button"
              onClick={() => setQuery("")}
              aria-label="Clear search"
              className="absolute right-2 top-1/2 inline-flex size-6 -translate-y-1/2 items-center justify-center rounded-nav text-ink-muted hover:bg-brand-soft"
            >
              <X aria-hidden="true" className="size-3.5" />
            </button>
          ) : null}
        </div>

        <FilterSelect label="Filter by order status" value={orderStatus} options={orderStatusOptions} onChange={setOrderStatus} />
        <FilterSelect label="Filter by payment status" value={paymentStatus} options={paymentStatusOptions} onChange={setPaymentStatus} />
        <FilterSelect label="Filter by delivery type" value={deliveryType} options={deliveryTypeOptions} onChange={setDeliveryType} />
        <FilterSelect label="Sort orders" value={sortBy} options={sortOptions} onChange={(v) => setSortBy(v as SortOption)} />

        <Button
          variant="secondary"
          size="xs"
          iconOnly
          className="h-9 w-9 border border-line bg-surface-soft"
          aria-label={`Sort ${direction === "desc" ? "descending" : "ascending"}`}
          onClick={() => setDirection((d) => (d === "desc" ? "asc" : "desc"))}
          leftIcon={
            direction === "desc" ? (
              <ArrowDown aria-hidden="true" className="size-3.5" />
            ) : (
              <ArrowUp aria-hidden="true" className="size-3.5" />
            )
          }
        />
      </Card>

      <OrdersTable rows={rows} />
    </div>
  );
}
