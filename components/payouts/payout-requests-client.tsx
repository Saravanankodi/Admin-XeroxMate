"use client";

import { useMemo, useState } from "react";
import Link from "next/link";
import { Zap } from "lucide-react";
import { SearchField } from "@/components/forms";
import { Avatar, Badge, Button, Card } from "@/components/ui";
import { payoutRequests } from "@/lib/mock/payments";
import { formatCurrency } from "@/utils/format";

export function PayoutRequestsClient() {
  const [tab, setTab] = useState<"Pending" | "Settled" | "On Hold">("Pending");
  const [query, setQuery] = useState("");
  const [selected, setSelected] = useState<Set<string>>(new Set(["PAY-904"]));
  const [rows, setRows] = useState(payoutRequests);
  const [notice, setNotice] = useState("");

  const visible = useMemo(() => {
    const term = query.trim().toLowerCase();
    return rows.filter((request) =>
      request.status === tab &&
      (!term ||
        [request.id, request.shopName, request.ownerName, request.ifsc].some((value) =>
          value.toLowerCase().includes(term),
        )),
    );
  }, [query, rows, tab]);

  return (
    <div className="flex flex-col gap-5">
      <header className="flex flex-wrap items-start justify-between gap-4">
        <div>
          <h1 className="font-display text-[32px] font-bold leading-10 tracking-heading text-brand">
            Shopkeeper Payment Requests
          </h1>
          <p className="mt-1 text-sm text-ink-soft">
            Verify merchant bank accounts, inspect order settlement audits, and release instant IMPS / UPI withdrawal requests.
          </p>
        </div>
        <div className="flex gap-2">
          <Button
            leftIcon={<Zap aria-hidden="true" className="size-4" />}
            onClick={() => {
              if (selected.size === 0) {
                setNotice("Select a payout request before preparing a local batch.");
                return;
              }
              setRows((current) =>
                current.map((request) =>
                  selected.has(request.id) ? { ...request, status: "Settled" } : request,
                ),
              );
              setSelected(new Set());
              setTab("Settled");
              setNotice("Selected payout requests moved to the local mock Settled state. No bank transfer occurred.");
            }}
          >
            Release Selected Batch
          </Button>
          <Button variant="secondary">04/12/2026</Button>
        </div>
      </header>

      <div className="grid grid-cols-1 gap-4 sm:grid-cols-3">
        <Card className="h-[142px] border-brand bg-brand p-5 text-white">
          <p className="font-display text-sm font-semibold text-white">Total Requested Pool</p>
          <p className="mt-3 font-display text-3xl font-bold">₹18,420.50</p>
          <p className="mt-2 text-xs text-white">Auto-Sweep fallback: 11:30 PM</p>
        </Card>
        <Card className="h-[142px] p-5">
          <p className="font-display text-sm font-semibold text-ink-soft">Pending Requests</p>
          <p className="mt-3 font-display text-3xl font-bold text-brand">5</p>
          <p className="mt-2 text-xs text-[#92400E]">All KYC & Penny-Drop Verified</p>
        </Card>
        <Card className="h-[142px] p-5">
          <p className="font-display text-sm font-semibold text-ink-soft">Settled Today</p>
          <p className="mt-3 font-display text-3xl font-bold text-success-strong">₹31,240.00</p>
          <p className="mt-2 text-xs text-ink-muted">19 IMPS batches cleared</p>
        </Card>
      </div>

      <Card className="overflow-hidden">
        <div className="flex flex-wrap items-center gap-3 border-b border-line px-5 py-4">
          <div className="flex gap-2">
            {(["Pending", "Settled", "On Hold"] as const).map((item) => (
              <button
                key={item}
                type="button"
                aria-pressed={tab === item}
                onClick={() => setTab(item)}
                className={`rounded-nav px-3 py-2 font-display text-xs font-semibold ${tab === item ? "bg-brand text-white" : "border border-line text-ink-soft"
                  }`}
              >
                {item} ({item === "Pending" ? 5 : item === "Settled" ? 42 : 0})
              </button>
            ))}
          </div>
          <SearchField
            value={query}
            onChange={(event) => setQuery(event.target.value)}
            onClear={() => setQuery("")}
            placeholder="Search merchant or request ID..."
            aria-label="Search payout requests"
            wrapperClassName="w-full lg:max-w-sm lg:ml-auto"
          />
        </div>
        <div className="overflow-x-auto">
          <table className="w-full min-w-[1050px] text-left">
            <thead className="bg-surface-soft text-[11px] font-bold uppercase tracking-label text-ink">
              <tr>
                <th className="w-12 px-5 py-3 text-center">
                  <span className="sr-only">Select</span>
                </th>
                <th className="px-5 py-3">Customer Details</th>
                <th className="px-4 py-3">Destination Bank / IFSC</th>
                <th className="px-4 py-3">Orders</th>
                <th className="px-4 py-3">Amount</th>
                <th className="px-5 py-3 text-right">Action</th>
              </tr>
            </thead>
            <tbody>
              {visible.map((request, index) => (
                <tr key={`${request.id}-${index}`} className="h-[86px] border-b border-line last:border-0">
                  <td className="px-5 py-3 text-center">
                    <input
                      type="checkbox"
                      aria-label={`Select ${request.id}`}
                      checked={selected.has(request.id)}
                      onChange={(event) =>
                        setSelected((current) => {
                          const next = new Set(current);
                          if (event.target.checked) next.add(request.id);
                          else next.delete(request.id);
                          return next;
                        })
                      }
                      className="size-4 rounded border-line accent-primary"
                    />
                  </td>
                  <td className="px-5 py-3">
                    <div className="flex items-center justify-start gap-3">
                      <Avatar name={request.shopName} size="sm" tone="brand" />
                      <div className="flex min-w-0 flex-col gap-1 items-start justify-start">
                        <div className="flex gap-1 items-center justify-start">
                          <p className="font-mono text-xs font-bold text-primary">{request.id}</p>
                          <Badge tone="success" className="ml-2">KYC Verified</Badge>
                        </div>
                        <div className="flex gap-1 items-center justify-start">
                          <p className="mt-1 font-display text-sm font-bold text-brand">{request.shopName}</p> •
                          <p className="mt-1 text-xs text-ink-muted">{request.ownerName}</p>
                        </div>
                      </div>
                    </div>
                  </td>
                  <td className="px-4 py-3">
                    <p className="text-sm font-semibold text-ink">{request.bankName} •••• {request.accountSuffix}</p>
                    <p className="mt-1 text-xs text-ink-muted">IFSC: {request.ifsc}</p>
                  </td>
                  <td className="px-4 py-3 font-display text-sm font-bold text-brand">{request.orders}</td>
                  <td className="px-4 py-3 font-display text-sm font-bold text-brand">
                    {formatCurrency(request.amount, { minimumFractionDigits: 2, maximumFractionDigits: 2 })}
                  </td>
                  <td className="px-5 py-3 text-right">
                    {request.status === "Pending" ? (
                      <div className="flex justify-end gap-2">
                        <Link
                          href={`/payout-requests/${encodeURIComponent(request.id)}`}
                          className="inline-flex h-9 items-center rounded-nav bg-brand px-3 font-display text-xs font-bold text-white"
                        >
                          Approve
                        </Link>
                        <button
                          type="button"
                          onClick={() => {
                            setRows((current) =>
                              current.map((item, itemIndex) =>
                                itemIndex === index ? { ...item, status: "On Hold" } : item,
                              ),
                            );
                            setTab("On Hold");
                            setNotice("Payout moved to the local mock On Hold state.");
                          }}
                          className="inline-flex h-9 items-center rounded-nav border border-line px-3 font-display text-xs font-bold text-ink-soft"
                        >
                          Hold
                        </button>
                      </div>
                    ) : (
                      <Link
                        href={`/payout-requests/${encodeURIComponent(request.id)}/released`}
                        className="text-xs font-bold text-primary"
                      >
                        View
                      </Link>
                    )}
                  </td>
                </tr>
              ))}
              {visible.length === 0 ? (
                <tr>
                  <td colSpan={6} className="px-5 py-12 text-center text-sm text-ink-muted">
                    No payout requests in this state.
                  </td>
                </tr>
              ) : null}
            </tbody>
          </table>
        </div>
      </Card>
      {notice ? (
        <p role="status" className="rounded-panel bg-warning-soft px-4 py-3 text-sm text-warning-strong">
          {notice}
        </p>
      ) : null}
    </div>
  );
}
