"use client";

import { useMemo, useState } from "react";
import Link from "next/link";
import {
  ArrowDown,
  ArrowUp,
  ArrowUpDown,
  Banknote,
  CheckCircle2,
  ChevronDown,
  Clock3,
  Plus,
  Users,
  X,
  MapPin,
  StarIcon,
} from "lucide-react";
import type { FormEvent } from "react";
import { DataTable } from "@/components/data";
import type { Column } from "@/components/data";
import { Field, FormLabel, SearchField } from "@/components/forms";
import {
  Avatar,
  Badge,
  Button,
  Card,
  StatCard,
} from "@/components/ui";
import { shopkeeperDirectorySummary, shopkeeperDirectory } from "@/lib/mock/shopkeepers-admin";
import type {
  ShopkeeperDirectoryRecord,
  ShopkeeperStatus,
} from "@/types/domain/marketplace";
import { formatCurrency } from "@/utils/format";

type DirectoryFilter = "All Hubs" | "KYC Pending" | "Offline" | "Suspended";

const filterCounts: Array<{ label: DirectoryFilter; count: number }> = [
  { label: "All Hubs", count: shopkeeperDirectorySummary.allHubs },
  { label: "KYC Pending", count: shopkeeperDirectorySummary.kycPending },
  { label: "Offline", count: shopkeeperDirectorySummary.offline },
  { label: "Suspended", count: shopkeeperDirectorySummary.suspended },
];

function getStatusTone(status: ShopkeeperStatus) {
  if (status === "Active") return "success";
  if (status === "Pending") return "warning";
  if (status === "Suspended") return "danger";
  return "neutral";
}

function matchesFilter(
  row: ShopkeeperDirectoryRecord,
  filter: DirectoryFilter,
): boolean {
  if (filter === "KYC Pending") return row.verification === "Unverified";
  if (filter === "Offline" || filter === "Suspended") {
    return row.status === filter;
  }
  return true;
}

export function ShopkeepersClient() {
  const [rows, setRows] = useState(shopkeeperDirectory);
  const [query, setQuery] = useState("");
  const [sortDirection, setSortDirection] = useState<"asc" | "desc" | null>(null);
  const [filter, setFilter] = useState<DirectoryFilter>("All Hubs");
  const [onboardingOpen, setOnboardingOpen] = useState(false);
  const [notice, setNotice] = useState("");
  const [addedCount, setAddedCount] = useState(0);

  const visibleRows = useMemo(() => {
    const normalizedQuery = query.trim().toLocaleLowerCase();
    const filteredRows = rows.filter((row) => {
      if (!matchesFilter(row, filter)) return false;
      if (!normalizedQuery) return true;
      return [
        row.name,
        row.owner,
        row.id,
        row.phone,
        row.email ?? "",
        row.location,
      ].some((value) => value.toLocaleLowerCase().includes(normalizedQuery));
    });

    if (!sortDirection) return filteredRows;
    return filteredRows.sort((left, right) => {
      const comparison = left.name.localeCompare(right.name);
      return sortDirection === "asc" ? comparison : -comparison;
    });
  }, [filter, query, rows, sortDirection]);

  const columns: Column<ShopkeeperDirectoryRecord>[] = [
    {
      id: "shop",
      header: "Shopkeeper",
      minWidth: "14rem",
      cell: (row) => (
        <div className="flex min-w-0 items-center gap-3 text-left">
          <Avatar name={row.name} size="sm" tone="brand" />
          <div className="min-w-0">
            <Link
              href={`/shopkeepers/${encodeURIComponent(row.id)}`}
              className="block truncate font-display text-sm font-semibold text-ink hover:text-primary hover:underline"
            >
              {row.name}
            </Link>
            <div className="flex gap-1">
            <p className="mt-0.5 text-xs text-ink-muted">{row.owner}</p> • 
            <p className="mt-0.5 truncate font-mono text-[10px] text-ink-muted">
              {row.id}
            </p>
            </div>
          </div>
        </div>
      ),
    },
    {
      id: "contact",
      header: "Contact",
      minWidth: "13rem",
      cell: (row) => (
        <div className="text-left">
          <p className="whitespace-nowrap text-sm text-ink">{row.phone}</p>
          <p className="mt-0.5 max-w-52 truncate text-xs text-ink-muted">
            {row.email ?? "Not provided"}
          </p>
        </div>
      ),
    },
    {
      id: "location",
      header: "Location",
      minWidth: "10rem",
      cell: (row) => <span className="flex items-center gap-1.5 text-xs text-ink-soft"><MapPin aria-hidden="true" className="size-3.5 shrink-0 text-primary" />{row.location}</span>,
    },
    {
      id: "status",
      header: "Hub status",
      cell: (row) => (
        <Badge tone={getStatusTone(row.status)} dot>
          {row.status}
        </Badge>
      ),
    },
    {
      id: "verification",
      header: "KYC",
      cell: (row) => (
        <Badge tone={row.verification === "Verified" ? "success" : "warning"}>
          {row.verification}
        </Badge>
      ),
    },
    {
      id: "orders-revenue",
      header: "Orders & Revenue",
      minWidth: "9rem",
      align: "center",
      cell: (row) => (
        <span className="flex flex-col items-center gap-0.5 whitespace-nowrap font-display text-xs font-semibold text-brand">
          <span>{formatCurrency(row.revenue)}</span>
          <div className="flex flex-wrap items-center justify-center gap-1 text-ink-soft">
            <span>{row.orders} orders</span> • 
            <span className="flex gap-1">{row.rating} <StarIcon className="size-3.5 text-brand fill-brand" /></span>
          </div>
        </span>
      ),
    },
    {
      id: "view",
      header: "Actions",
      align: "right",
      cell: (row) => (
        <Link
          href={`/shopkeepers/${encodeURIComponent(row.id)}`}
          className="inline-flex items-center gap-1 whitespace-nowrap px-2 py-1.5 font-display text-xs font-semibold text-primary hover:bg-brand-soft focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-primary/40 rounded-panel border border-primary/15 bg-brand-tint/30 p-3"
          aria-label={`View ${row.name}`}
        >
          View <ChevronDown aria-hidden="true" className="size-3.5 -rotate-90" />
        </Link>
      ),
    },
  ];

  function handleOnboard(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    const formData = new FormData(event.currentTarget);
    const name = String(formData.get("shopName") ?? "").trim();
    const owner = String(formData.get("owner") ?? "").trim();
    const phone = String(formData.get("phone") ?? "").trim();
    const email = String(formData.get("email") ?? "").trim();
    const location = String(formData.get("location") ?? "").trim();

    if (!name || !owner || !phone || !location) return;

    const record: ShopkeeperDirectoryRecord = {
      id: `local-${Date.now()}`,
      name,
      owner,
      phone,
      email: email || null,
      location,
      status: "Pending",
      verification: "Unverified",
      orders: 0,
      revenue: 0,
      rating: 0,
    };

    setRows((current) => [record, ...current]);
    setAddedCount((current) => current + 1);
    setFilter("All Hubs");
    setQuery("");
    setOnboardingOpen(false);
    setNotice(`${name} was added to this local mock directory only.`);
  }

  const updatedFilterCounts = filterCounts.map((item) => ({
    ...item,
    count:
      item.label === "All Hubs"
        ? item.count + addedCount
        : item.label === "KYC Pending"
          ? item.count + addedCount
          : item.count,
  }));

  return (
    <div className="flex flex-col gap-5">
      <header className="flex flex-wrap items-end justify-between gap-4">
        <div>
          <div className="flex flex-wrap items-center gap-2">
            <h1 className="font-display text-[28px] font-bold leading-9 tracking-heading text-brand">
              Shopkeeper Directory
            </h1>
            <Badge tone="brand">{shopkeeperDirectorySummary.partners + addedCount} Partners</Badge>
          </div>
          <p className="mt-1 font-body text-sm leading-5 text-ink-soft">
            Print hub partners, verification status, and order performance.
          </p>
        </div>
        <Button
          onClick={() => setOnboardingOpen(true)}
          leftIcon={<Plus aria-hidden="true" className="size-4" />}
        >
          Onboard Print Hub
        </Button>
      </header>

      <div className="grid grid-cols-1 gap-4 sm:grid-cols-2 xl:grid-cols-4">
        <StatCard
          label="Total Partners"
          value={shopkeeperDirectorySummary.partners + addedCount}
          icon={Users}
          iconTone="brand"
          className="h-[112px] min-h-0"
        />
        <StatCard
          label="Active Shops"
          value={shopkeeperDirectorySummary.activeShops}
          icon={CheckCircle2}
          iconTone="success"
          className="h-[112px] min-h-0"
        />
        <StatCard
          label="Pending Approval"
          value={shopkeeperDirectorySummary.pendingApproval + addedCount}
          icon={Clock3}
          iconTone="warning"
          className="h-[112px] min-h-0"
        />
        <StatCard
          label="Partner Revenue"
          value={formatCurrency(shopkeeperDirectorySummary.partnerRevenue)}
          icon={Banknote}
          iconTone="info"
          className="h-[112px] min-h-0"
        />
      </div>

      <Card className="overflow-hidden p-0">
        <div className="flex flex-col gap-4 p-4">
          <div className="flex flex-wrap items-center gap-2">
            <SearchField
              value={query}
              onChange={(event) => setQuery(event.target.value)}
              onClear={() => setQuery("")}
              placeholder="Search shops, owner, phone, email..."
              aria-label="Search shopkeepers"
              wrapperClassName="w-full sm:max-w-md"
            />
            <div className="ml-auto flex flex-wrap gap-2">
              {updatedFilterCounts.map((item) => (
                <button
                  key={item.label}
                  type="button"
                  aria-pressed={filter === item.label}
                  onClick={() => setFilter(item.label)}
                  className={`rounded-pill border px-3 py-2 font-display text-xs font-semibold transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-primary/40 ${filter === item.label
                    ? "border-brand bg-brand text-white"
                    : "border-line bg-surface text-ink-soft hover:bg-brand-soft hover:text-brand"
                    }`}
                >
                  {item.label} ({item.count})
                </button>
              ))}
              <button
                type="button"
                aria-label={
                  sortDirection
                    ? `Sort shopkeepers by name (${sortDirection})`
                    : "Sort shopkeepers by name"
                }
                onClick={() =>
                  setSortDirection((current) =>
                    current === null ? "asc" : current === "asc" ? "desc" : "asc",
                  )
                }
                className="inline-flex size-10 shrink-0 items-center justify-center rounded-panel border border-line bg-surface text-ink-soft transition-colors hover:bg-brand-soft hover:text-brand focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-primary/40"
              >
                {sortDirection === "asc" ? (
                  <ArrowUp aria-hidden="true" className="size-4" />
                ) : sortDirection === "desc" ? (
                  <ArrowDown aria-hidden="true" className="size-4" />
                ) : (
                  <ArrowUpDown aria-hidden="true" className="size-4" />
                )}
              </button>
            </div>
          </div>
          <Card className="overflow-hidden">
            <DataTable
              columns={columns}
              rows={visibleRows}
              getRowKey={(row) => row.id}
              caption="Shopkeeper directory"
              density="compact"
              emptyTitle="No shopkeepers found"
              emptyDescription="Try a different search or hub status filter."
              tableClassName="min-w-[1100px] [&_tbody_tr]:h-[82px]"
            />
          </Card>
        </div>
      </Card>

      {notice ? (
        <p role="status" className="rounded-panel bg-success-soft px-4 py-3 text-sm text-success-strong">
          {notice}
        </p>
      ) : null}

      {onboardingOpen ? (
        <div
          className="fixed inset-0 z-50 flex items-center justify-center overflow-y-auto bg-ink/50 p-4"
          onMouseDown={(event) => {
            if (event.target === event.currentTarget) setOnboardingOpen(false);
          }}
        >
          <Card
            role="dialog"
            aria-modal="true"
            aria-labelledby="onboard-hub-title"
            className="my-auto w-full max-w-xl p-5 sm:p-6"
          >
            <div className="flex items-start justify-between gap-4">
              <div>
                <h2
                  id="onboard-hub-title"
                  className="font-display text-xl font-bold text-brand"
                >
                  Onboard Print Hub
                </h2>
                <p className="mt-1 text-sm text-ink-muted">
                  Add a local mock profile. Nothing is sent to a server.
                </p>
              </div>
              <Button
                variant="ghost"
                size="sm"
                iconOnly
                aria-label="Close onboarding form"
                onClick={() => setOnboardingOpen(false)}
                leftIcon={<X aria-hidden="true" className="size-4" />}
              />
            </div>
            <form onSubmit={handleOnboard} className="mt-5 grid gap-4 sm:grid-cols-2">
              <Field>
                <FormLabel htmlFor="shopName">Shop name</FormLabel>
                <input
                  id="shopName"
                  name="shopName"
                  required
                  className="h-10 rounded-panel border border-line bg-surface px-3 text-sm focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-primary/40"
                />
              </Field>
              <Field>
                <FormLabel htmlFor="owner">Owner</FormLabel>
                <input
                  id="owner"
                  name="owner"
                  required
                  className="h-10 rounded-panel border border-line bg-surface px-3 text-sm focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-primary/40"
                />
              </Field>
              <Field>
                <FormLabel htmlFor="phone">Phone</FormLabel>
                <input
                  id="phone"
                  name="phone"
                  required
                  type="tel"
                  className="h-10 rounded-panel border border-line bg-surface px-3 text-sm focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-primary/40"
                />
              </Field>
              <Field>
                <FormLabel htmlFor="email">Email</FormLabel>
                <input
                  id="email"
                  name="email"
                  type="email"
                  className="h-10 rounded-panel border border-line bg-surface px-3 text-sm focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-primary/40"
                />
              </Field>
              <Field className="sm:col-span-2">
                <FormLabel htmlFor="location">Location</FormLabel>
                <input
                  id="location"
                  name="location"
                  required
                  className="h-10 rounded-panel border border-line bg-surface px-3 text-sm focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-primary/40"
                />
              </Field>
              <div className="flex justify-end gap-2 sm:col-span-2">
                <Button
                  variant="secondary"
                  onClick={() => setOnboardingOpen(false)}
                >
                  Cancel
                </Button>
                <Button type="submit">Add mock hub</Button>
              </div>
            </form>
          </Card>
        </div>
      ) : null}
    </div>
  );
}
