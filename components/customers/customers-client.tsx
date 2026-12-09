"use client";

import { useMemo, useState } from "react";
import { ArrowDown, ArrowUp, ChevronDown, Search, X } from "lucide-react";
import { Card } from "@/components/ui";
import { CUSTOMER_STATUSES } from "@/config/status";
import { customerAccounts } from "@/lib/mock/customers";
import { cn } from "@/lib/cn";
import type { CustomerAccount } from "@/types/domain/customer";
import { CustomersTable } from "./customers-table";

type SortOption = "date" | "spend";
type SortDirection = "asc" | "desc";

const statusOptions = [
  { value: "all", label: "All Statuses" },
  ...CUSTOMER_STATUSES.map((status) => ({ value: status, label: status })),
];

const sortOptions: { value: SortOption; label: string }[] = [
  { value: "date", label: "Sort by Date Joined" },
  { value: "spend", label: "Sort by Total Spend" },
];

function matchesSearch(row: CustomerAccount, query: string): boolean {
  if (!query) return true;
  const q = query.toLowerCase();
  return [row.name, row.id, row.email, row.phone ?? ""].some((value) =>
    value.toLowerCase().includes(q),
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
    <div className="relative flex min-w-0 items-center">
      <select
        aria-label={label}
        value={value}
        onChange={(event) => onChange(event.target.value)}
        className="h-[38px] w-full appearance-none rounded-[12px] border border-line bg-surface-soft px-3 pr-8 font-display text-xs font-semibold tracking-[0.2px] text-ink-soft focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-primary/40"
      >
        {options.map((option) => (
          <option key={option.value} value={option.value}>
            {option.label}
          </option>
        ))}
      </select>
      <ChevronDown
        aria-hidden="true"
        className="pointer-events-none absolute right-2.5 size-3.5 text-ink-muted"
      />
    </div>
  );
}

export function CustomersClient() {
  const [query, setQuery] = useState("");
  const [status, setStatus] = useState("all");
  const [sortBy, setSortBy] = useState<SortOption>("date");
  const [direction, setDirection] = useState<SortDirection>("desc");

  const rows = useMemo(() => {
    const filtered = customerAccounts.filter((row) => {
      if (!matchesSearch(row, query.trim())) return false;
      if (status !== "all" && row.status !== status) return false;
      return true;
    });

    return filtered.sort((a, b) => {
      const delta =
        sortBy === "spend"
          ? a.spend - b.spend
          : Date.parse(a.joinedAt) - Date.parse(b.joinedAt);
      return direction === "asc" ? delta : -delta;
    });
  }, [query, status, sortBy, direction]);

  return (
    <div className="flex flex-col gap-5">
      <Card className="flex flex-wrap items-center gap-3 p-4">
        <div className="relative min-w-[240px] flex-1">
          <Search
            aria-hidden="true"
            className="pointer-events-none absolute left-3 top-1/2 size-3.5 -translate-y-1/2 text-ink-muted"
          />
          <input
            value={query}
            onChange={(event) => setQuery(event.target.value)}
            placeholder="Search by name, email, ID, or phone..."
            aria-label="Search customers"
            className={cn(
              "h-[38px] w-full rounded-[12px] border border-line bg-surface-soft pl-9 pr-9 font-body text-[13px] text-ink placeholder:text-ink-soft",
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

        <div className="w-full sm:w-44">
          <FilterSelect
            label="Filter by status"
            value={status}
            options={statusOptions}
            onChange={setStatus}
          />
        </div>
        <div className="w-full sm:w-52">
          <FilterSelect
            label="Sort customers"
            value={sortBy}
            options={sortOptions}
            onChange={(value) => setSortBy(value as SortOption)}
          />
        </div>

        <button
          type="button"
          aria-label={`Sort ${direction === "desc" ? "descending" : "ascending"}`}
          onClick={() =>
            setDirection((current) => (current === "desc" ? "asc" : "desc"))
          }
          className="inline-flex size-[38px] shrink-0 items-center justify-center rounded-[12px] border border-line bg-surface-soft text-ink-soft transition-colors hover:bg-brand-soft focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-primary/40"
        >
          {direction === "desc" ? (
            <ArrowDown aria-hidden="true" className="size-3.5" />
          ) : (
            <ArrowUp aria-hidden="true" className="size-3.5" />
          )}
        </button>
      </Card>

      <CustomersTable rows={rows} />
    </div>
  );
}
