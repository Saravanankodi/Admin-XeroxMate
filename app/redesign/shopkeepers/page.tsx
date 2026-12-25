"use client";

import { useState } from "react";
import { PageContainer } from "@/components/layout";
import { Search } from "lucide-react";
import {
  MetricCard,
  PageHeading,
  SectionCard,
  StatusPill,
} from "../_components/primitives";

const partners = [
  {
    name: "srcutpiece",
    owner: "SR XEROX",
    id: "shop-5l4xjkkj",
    phone: "9629941440",
    email: "srcutpiece@gmail.com",
    location: "Not provided",
    status: "Pending",
    verification: "Unverified",
    orders: "0",
    revenue: "₹0",
  },
  {
    name: "haran printers",
    owner: "Hariharan S",
    id: "shop-qPOYFIX",
    phone: "8098949154",
    email: "hariharan@mail.com",
    location: "Ariyalur, Tamilnadu",
    status: "Active",
    verification: "Verified",
    orders: "0",
    revenue: "₹0",
  },
  {
    name: "Tamil Printer",
    owner: "Saravanan Kodi",
    id: "shop-ae9zA6fc",
    phone: "9092579460",
    email: "saravanankodi5@gmailcom",
    location: "Kumbakonam TN",
    status: "Active",
    verification: "Verified",
    orders: "0",
    revenue: "₹0",
  },
  {
    name: "Tamil Printers",
    owner: "SaravananKodi",
    id: "shop-6nG9cwvT",
    phone: "9092579460",
    email: "saravanankodi@gmail.com",
    location: "Kumbakonam TN",
    status: "Active",
    verification: "Verified",
    orders: "2",
    revenue: "₹6.83",
  },
  {
    name: "saraesavi11",
    owner: "Sara Xerorx",
    id: "shop-fDT9A6TI",
    phone: "9442077055",
    email: "saraesavi11@gmail.com",
    location: "Not provided",
    status: "Active",
    verification: "Verified",
    orders: "0",
    revenue: "₹0",
  },
];

type HubFilter = "All Hubs" | "KYC Pending" | "Offline" | "Suspended";

const directoryTabs: Array<{ label: HubFilter; count: string }> = [
  { label: "All Hubs", count: "54" },
  { label: "KYC Pending", count: "3" },
  { label: "Offline", count: "5" },
  { label: "Suspended", count: "1" },
];

export default function ShopkeeperDirectoryPage() {
  const [query, setQuery] = useState("");
  const [filter, setFilter] = useState<HubFilter>("All Hubs");
  const normalizedQuery = query.trim().toLocaleLowerCase();
  const visiblePartners = partners.filter((partner) => {
    const matchesQuery =
      normalizedQuery.length === 0 ||
      [
        partner.name,
        partner.owner,
        partner.id,
        partner.phone,
        partner.email,
        partner.location,
      ].some((value) => value.toLocaleLowerCase().includes(normalizedQuery));
    const matchesFilter =
      filter === "All Hubs" ||
      (filter === "KYC Pending" && partner.verification === "Unverified") ||
      (filter === "Offline" && partner.status === "Offline") ||
      (filter === "Suspended" && partner.status === "Suspended");

    return matchesQuery && matchesFilter;
  });

  return (
    <PageContainer className="flex flex-col gap-6">
      <PageHeading
        eyebrow="Marketplace"
        title="Shopkeeper Directory"
      />

      <div className="grid gap-4 sm:grid-cols-2 xl:grid-cols-4">
        <MetricCard label="Partners" value="7" />
        <MetricCard label="Active shops" value="6" />
        <MetricCard label="Pending approval" value="1" />
        <MetricCard label="Partner revenue" value="₹1,052.91" />
      </div>

      <SectionCard title="Hubs">
        <div className="mb-5 flex flex-wrap gap-2" aria-label="Hub categories">
          {directoryTabs.map((tab) => (
            <button
              key={tab.label}
              type="button"
              aria-pressed={filter === tab.label}
              onClick={() => setFilter(tab.label)}
              className={`rounded-pill px-3 py-2 font-display text-xs font-semibold transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-primary/40 ${
                filter === tab.label
                  ? "bg-brand text-white"
                  : "border border-line bg-white text-ink-soft hover:bg-brand-soft hover:text-brand"
              }`}
            >
              {tab.label} ({tab.count})
            </button>
          ))}
          <label className="ml-auto flex h-10 min-w-56 items-center gap-2 rounded-nav border border-line bg-white px-3 text-sm text-ink-muted focus-within:ring-2 focus-within:ring-primary/30">
            <Search aria-hidden="true" className="size-4 shrink-0" />
            <span className="sr-only">Search shopkeepers</span>
            <input
              value={query}
              onChange={(event) => setQuery(event.target.value)}
              placeholder="Search shopkeepers"
              className="min-w-0 flex-1 bg-transparent outline-none placeholder:text-ink-muted"
            />
          </label>
        </div>

        <div className="overflow-x-auto">
          <table className="w-full min-w-[1050px] border-collapse text-left">
            <thead>
              <tr className="border-b border-line text-[11px] font-semibold uppercase tracking-label text-ink-muted">
                <th scope="col" className="pb-3 pr-4">Shopkeeper</th>
                <th scope="col" className="pb-3 pr-4">Contact</th>
                <th scope="col" className="pb-3 pr-4">Location</th>
                <th scope="col" className="pb-3 pr-4">Status</th>
                <th scope="col" className="pb-3 pr-4">Verification</th>
                <th scope="col" className="pb-3 pr-4 text-right">Orders</th>
                <th scope="col" className="pb-3 text-right">Revenue</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-line">
              {visiblePartners.map((partner) => (
                <tr key={partner.id}>
                  <td className="py-4 pr-4">
                    <p className="font-display text-sm font-bold text-brand">
                      {partner.name}
                    </p>
                    <p className="mt-1 text-xs text-ink-soft">{partner.owner}</p>
                    <p className="mt-1 font-mono text-[11px] text-ink-muted">
                      {partner.id}
                    </p>
                  </td>
                  <td className="py-4 pr-4 text-xs leading-5 text-ink-soft">
                    <p>{partner.phone}</p>
                    <p>{partner.email}</p>
                  </td>
                  <td className="py-4 pr-4 text-sm text-ink-soft">
                    {partner.location}
                  </td>
                  <td className="py-4 pr-4">
                    <StatusPill
                      tone={partner.status === "Pending" ? "warning" : "success"}
                    >
                      {partner.status}
                    </StatusPill>
                  </td>
                  <td className="py-4 pr-4">
                    <StatusPill
                      tone={
                        partner.verification === "Verified"
                          ? "success"
                          : "warning"
                      }
                    >
                      {partner.verification}
                    </StatusPill>
                  </td>
                  <td className="py-4 pr-4 text-right text-sm text-ink">
                    {partner.orders}
                  </td>
                  <td className="py-4 text-right font-display text-sm font-semibold text-ink">
                    {partner.revenue}
                  </td>
                </tr>
              ))}
              {visiblePartners.length === 0 ? (
                <tr>
                  <td
                    colSpan={7}
                    className="py-10 text-center text-sm text-ink-muted"
                  >
                    No shopkeepers match this search and filter.
                  </td>
                </tr>
              ) : null}
            </tbody>
          </table>
        </div>
      </SectionCard>
    </PageContainer>
  );
}
