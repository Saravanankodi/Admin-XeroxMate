"use client";

import { useState } from "react";
import Link from "next/link";
import {
  ArrowLeft,
  Banknote,
  Ban,
  CheckCircle2,
  Clock3,
  FileImage,
  MapPin,
  Package,
  Phone,
  Printer,
  ShieldCheck,
  Store,
  UserRound,
} from "lucide-react";
import {
  Avatar,
  Badge,
  Button,
  Card,
  DetailRow,
  EmptyState,
  SectionCard,
} from "@/components/ui";
import type {
  ShopkeeperRecord,
  ShopkeeperStatus,
} from "@/types/domain/marketplace";
import { formatCurrency } from "@/utils/format";

function statusTone(status: ShopkeeperStatus) {
  if (status === "Active") return "success";
  if (status === "Pending") return "warning";
  if (status === "Suspended") return "danger";
  return "neutral";
}

function displayValue(value: string | null | undefined) {
  return value || "Not provided";
}

export function ShopkeeperDetailsClient({
  shopkeeper,
}: {
  shopkeeper: ShopkeeperRecord;
}) {
  const [status, setStatus] = useState(shopkeeper.status);
  const [verification, setVerification] = useState(shopkeeper.verification);
  const [notice, setNotice] = useState("");
  const [orderFilter, setOrderFilter] = useState("All");
  const details = shopkeeper.profile;

  const metrics = [
    ["Total Revenue", formatCurrency(details?.metrics.revenue ?? shopkeeper.revenue)],
    ["Completed Orders", String(details?.metrics.completedOrders ?? "Not provided")],
    ["Active Jobs", String(details?.metrics.activeOrders ?? "Not provided")],
    ["Rating", details ? String(details.metrics.rating.toFixed(0)) : "Not provided"],
    ["Total Orders", String(details?.metrics.totalOrders ?? shopkeeper.orders)],
    ["Cancelled Orders", String(details?.metrics.cancelledOrders ?? "Not provided")],
    ["Avg Order Value", details ? formatCurrency(details.metrics.averageOrder) : "Not provided"],
  ];

  function markVerified() {
    setVerification("Verified");
    setNotice("Documents marked verified in this local mock view only.");
  }

  function approveShop() {
    setVerification("Verified");
    setStatus("Active");
    setNotice("Shop approved locally for this mock view; no server data changed.");
  }

  function suspendShop() {
    setStatus("Suspended");
    setNotice("Shop suspended locally for this mock view; no server data changed.");
  }

  const filteredOrders =
    details?.orders.filter((order) =>
      orderFilter === "All"
        ? true
        : orderFilter === "Active"
          ? order.status === "Active"
          : orderFilter === "Completed"
            ? order.status === "Completed"
            : order.status === "Cancelled",
    ) ?? [];

  return (
    <div className="flex flex-col gap-4">
      <Card className="flex flex-wrap items-center justify-between gap-4 px-5 py-4">
        <div className="flex min-w-0 items-center gap-3">
          <Avatar name={shopkeeper.name} size="lg" tone="brand" />
          <div className="min-w-0">
            <div className="flex flex-wrap items-center gap-2">
              <h1 className="font-display text-xl font-bold tracking-heading text-brand">
                {shopkeeper.name}
              </h1>
              <Badge tone={statusTone(status)}>{status}</Badge>
              <Badge tone={verification === "Verified" ? "success" : "warning"}>
                {verification}
              </Badge>
            </div>
            <p className="mt-1 text-xs text-ink-soft">
              Owner: {shopkeeper.owner} <span className="text-ink-muted">• ID: {shopkeeper.id}</span>
            </p>
          </div>
        </div>
        <Link
          href="/shopkeepers"
          className="inline-flex items-center gap-2 rounded-nav border border-line bg-surface px-3 py-2 font-display text-xs font-semibold text-primary hover:bg-brand-soft"
        >
          <ArrowLeft aria-hidden="true" className="size-3.5" />
          Back to Dashboard
        </Link>
      </Card>

      <SectionCard
        title="Admin Status Controls"
        bodyClassName="p-4"
        action={
          <div className="flex flex-wrap gap-2">
            <Button
              variant="secondary"
              size="sm"
              leftIcon={<ShieldCheck aria-hidden="true" className="size-4" />}
              onClick={markVerified}
              disabled={verification === "Verified"}
            >
              Mark Docs Verified
            </Button>
            <Button
              size="sm"
              leftIcon={<CheckCircle2 aria-hidden="true" className="size-4" />}
              onClick={approveShop}
              disabled={status === "Active" && verification === "Verified"}
            >
              Approve &amp; Activate
            </Button>
            <Button
              variant="danger"
              size="sm"
              leftIcon={<Ban aria-hidden="true" className="size-4" />}
              onClick={suspendShop}
              disabled={status === "Suspended"}
            >
              Suspend Shop
            </Button>
          </div>
        }
      >
        {notice ? (
          <p role="status" className="rounded-panel bg-success-soft px-3 py-2 text-xs text-success-strong">
            {notice}
          </p>
        ) : null}
      </SectionCard>

      <SectionCard title="Performance Overview" bodyClassName="p-4">
        <div className="grid grid-cols-2 gap-3 xl:grid-cols-4">
          {metrics.slice(0, 4).map(([label, value]) => (
            <div key={label} className="rounded-panel border border-line px-4 py-3">
              <p className="text-xs text-ink-muted">{label}</p>
              <p className="mt-1 flex items-baseline gap-1 font-display text-xl font-bold text-brand">
                {label === "Rating" ? <span className="text-warning">★</span> : null}
                {value}
              </p>
            </div>
          ))}
        </div>
        <div className="mt-3 grid grid-cols-1 gap-3 sm:grid-cols-3">
          {metrics.slice(4).map(([label, value]) => (
            <div key={label} className="rounded-panel border border-line px-4 py-3">
              <p className="text-xs text-ink-muted">{label}</p>
              <p className="mt-1 font-display text-xl font-bold text-brand">{value}</p>
            </div>
          ))}
        </div>
      </SectionCard>

      <div className="grid gap-4 xl:grid-cols-2">
        <SectionCard title="Store Contact & Location" bodyClassName="grid gap-3 p-4 sm:grid-cols-2">
          <DetailRow icon={Phone} label="Phone Number" value={displayValue(details?.phone ?? shopkeeper.phone)} />
          <DetailRow icon={Store} label="Email Address" value={displayValue(details?.email ?? shopkeeper.email)} />
          <DetailRow icon={MapPin} label="Location / City" value={displayValue(details?.city ?? shopkeeper.location)} />
          <DetailRow icon={UserRound} label="Owner" value={shopkeeper.owner} />
        </SectionCard>
        <SectionCard title="Store Hours" bodyClassName="grid gap-3 p-4 sm:grid-cols-3">
          <DetailRow icon={Clock3} label="Opening Time" value="09:00 AM" />
          <DetailRow icon={Clock3} label="Closing Time" value="10:00 PM" />
          <DetailRow icon={Package} label="Working Days" value="Monday – Sunday" />
        </SectionCard>
      </div>

      <div className="grid gap-4 xl:grid-cols-[1.05fr_0.95fr]">
        <SectionCard
          title="Shop Address & GPS Geofence"
          badge={<Badge tone="brand">GPS Match: {displayValue(details?.gpsPrecision)} Precision</Badge>}
          bodyClassName="p-4"
        >
          <div className="grid gap-3 sm:grid-cols-3">
            <DetailRow label="Area" value={details?.address?.split(",")[0] ?? "Not provided"} />
            <DetailRow label="City" value={details?.city?.replace("Tamil Nadu", "").replace(/,\s*/, "") ?? "Not provided"} />
            <DetailRow label="State & Pin" value="TN • 612302" />
          </div>
          <div className="mt-3 grid gap-3 sm:grid-cols-2">
            <DetailRow icon={MapPin} label="GPS" value={displayValue(details?.gpsCoordinates)} />
            <DetailRow icon={Phone} label="Landline" value={displayValue(details?.landline)} />
          </div>
        </SectionCard>

        <SectionCard title="Payment Options & Fulfillment" bodyClassName="p-4">
          <div className="flex flex-col gap-2">
            {(details?.paymentOptions ?? []).map((option) => (
              <div key={option} className="flex items-center justify-between rounded-panel bg-surface-soft px-3 py-2 text-sm">
                <span>{option}</span>
                <Badge tone="success">Enabled</Badge>
              </div>
            ))}
            <div className="mt-1 flex items-center justify-between rounded-panel border border-line px-3 py-2 text-sm">
              <span>Pickup &amp; Delivery (₹50 • Free ≥ ₹500)</span>
              <Badge tone="brand">2–4 Hours</Badge>
            </div>
          </div>
        </SectionCard>
      </div>

      <div className="grid gap-4 xl:grid-cols-[1.05fr_0.95fr]">
        <SectionCard
          title="Banking & Payout Credentials"
          badge={<Badge tone="success">Verified by RazorpayX Penny Drop</Badge>}
          bodyClassName="p-4"
        >
          {details?.bank ? (
            <div className="grid gap-3 sm:grid-cols-2">
              <DetailRow label="Account Number" value={details.bank.accountNumber} />
              <DetailRow label="IFSC Code" value={details.bank.ifsc} />
              <DetailRow label="Branch" value={details.bank.branch} />
              <DetailRow label="Bank Name" value={details.bank.bankName} />
            </div>
          ) : (
            <EmptyState icon={Banknote} title="Bank details not provided" />
          )}
          <p className="mt-3 border-t border-line pt-3 text-xs text-ink-muted">
            Daily store print revenues are credited by 11:30 PM via T+0 IMPS/NEFT.
          </p>
        </SectionCard>

        <SectionCard
          title="Shop KYC Images"
          badge={<Badge tone="brand">{details?.kycImages.length ?? 0} / 2 Uploaded</Badge>}
          bodyClassName="p-4"
        >
          {details?.kycImages.length ? (
            <div className="flex flex-col gap-3">
              {details.kycImages.map((image) => (
                <div key={image.name} className="flex items-center gap-3 rounded-panel border border-line p-3">
                  <FileImage aria-hidden="true" className="size-5 text-primary" />
                  <div className="min-w-0 flex-1">
                    <p className="text-sm font-semibold text-ink">
                      {image.name.includes("front") ? "Shop Front & Signage" : "Shop Interior & Standee"}
                    </p>
                    <p className="truncate text-xs text-ink-muted">{image.name} • {image.size}</p>
                  </div>
                  <Badge tone="success">Uploaded</Badge>
                </div>
              ))}
            </div>
          ) : (
            <EmptyState icon={FileImage} title="No KYC images available" />
          )}
        </SectionCard>
      </div>

      <SectionCard
        title="Print Services & Pricing Engine"
        description="Admin audit of active paper types, B&W / colour sheet tariffs, and binding add-ons synced to student apps."
        badge={<Badge tone="success">Real-time Sync Active</Badge>}
        bodyClassName="p-4"
      >
        {details?.printServices.length ? (
          <div className="grid gap-4 xl:grid-cols-[1.25fr_0.75fr]">
            <Card className="overflow-hidden">
              <div className="border-b border-line bg-surface-soft px-4 py-3">
                <div className="flex items-center justify-between">
                  <h3 className="font-display text-sm font-bold text-brand">Paper Types &amp; Pricing</h3>
                  <span className="text-xs font-semibold text-primary">2 of 5 active</span>
                </div>
              </div>
              <table className="w-full text-left">
                <thead>
                  <tr className="border-b border-line text-[11px] text-ink-soft">
                    <th className="px-4 py-2">Paper Type</th>
                    <th className="px-4 py-2">Visibility</th>
                    <th className="px-4 py-2 text-right">B/W Price</th>
                    <th className="px-4 py-2 text-right">Colour Price</th>
                  </tr>
                </thead>
                <tbody>
                  {details.printServices.map((service) => (
                    <tr key={service.id} className="border-b border-line last:border-0">
                      <td className="px-4 py-3 text-sm font-semibold text-ink">{service.paper}</td>
                      <td className="px-4 py-3">
                        <Badge tone={service.visibility === "Active" ? "success" : "neutral"}>
                          {service.visibility}
                        </Badge>
                      </td>
                      <td className="px-4 py-3 text-right text-sm">{formatCurrency(service.bwPrice ?? 0)}</td>
                      <td className="px-4 py-3 text-right text-sm font-semibold text-brand">{formatCurrency(service.colourPrice ?? 0)}</td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </Card>
            <Card className="overflow-hidden">
              <div className="flex items-center justify-between border-b border-line bg-surface-soft px-4 py-3">
                <h3 className="font-display text-sm font-bold text-brand">Binding &amp; Finishing</h3>
                <span className="text-xs font-semibold text-primary">2 of 5 active</span>
              </div>
              <div className="space-y-2 p-3">
                {details.bindingOptions.map((option) => (
                  <div key={option.id} className="flex items-center justify-between rounded-panel border border-line px-3 py-2">
                    <div>
                      <p className="text-sm font-semibold text-ink">{option.name}</p>
                      {option.chargedPerDocumentSet ? (
                        <p className="text-[11px] text-ink-muted">Charged per document set</p>
                      ) : null}
                    </div>
                    {option.active ? (
                      <div className="flex items-center gap-2">
                        <Badge tone="success">Active</Badge>
                        {option.price ? <span className="font-display text-sm font-bold text-brand">{formatCurrency(option.price)}</span> : null}
                      </div>
                    ) : (
                      <span className="text-xs text-ink-muted">Hidden · ₹0</span>
                    )}
                  </div>
                ))}
              </div>
            </Card>
          </div>
        ) : (
          <EmptyState icon={Printer} title="Print services and prices not provided" />
        )}
      </SectionCard>

      <SectionCard
        title="Shopkeeper Order Details"
        description="Quick summary of print jobs, hubs, payment mode, and pickup status."
        action={
          <div className="flex flex-wrap gap-1">
            {["All", "Active", "Completed", "Cancelled"].map((filter) => (
              <button
                key={filter}
                type="button"
                aria-pressed={orderFilter === filter}
                onClick={() => setOrderFilter(filter)}
                className={`rounded-pill border px-2.5 py-1.5 font-display text-xs font-semibold ${
                  orderFilter === filter
                    ? "border-brand bg-brand text-white"
                    : "border-line bg-surface text-ink-soft"
                }`}
              >
                {filter} ({filter === "All" ? (details?.orders.length ?? 0) : details?.orders.filter((order) => filter === "Active" ? order.status === "Active" : filter === "Completed" ? order.status === "Completed" : order.status === "Cancelled").length ?? 0})
              </button>
            ))}
          </div>
        }
        bodyClassName="p-4"
      >
        {filteredOrders.length ? (
          <div className="flex flex-col gap-3">
            {filteredOrders.map((order) => (
              <div
                key={order.id}
                className={`grid gap-3 rounded-panel border px-4 py-4 md:grid-cols-[0.7fr_1.2fr_1fr_auto] md:items-center ${
                  order.status === "Active" ? "border-primary bg-primary/5" : "border-line"
                }`}
              >
                <div className="flex items-center gap-2">
                  <FileImage aria-hidden="true" className="size-4 text-primary" />
                  <span className="font-display text-sm font-bold">#{order.id}</span>
                  <Badge tone={order.status === "Completed" ? "success" : order.status === "Active" ? "warning" : "danger"}>
                    {order.status}
                  </Badge>
                </div>
                <div>
                  <p className="text-sm font-semibold text-ink">{order.customer}</p>
                  <p className="text-xs text-ink-muted">{order.placedAt}</p>
                </div>
                <div>
                  <p className="text-sm text-ink">{order.documentCount ?? "Not provided"} DOC</p>
                  <p className="text-xs text-ink-muted">{order.paymentMode}</p>
                </div>
                <div className="text-right">
                  <p className="font-display text-sm font-bold text-brand">{formatCurrency(order.amount)}</p>
                  <Badge tone={order.pickupStatus === "Awaiting Pickup" ? "warning" : "success"} className="mt-1">
                    {order.pickupStatus}
                  </Badge>
                </div>
              </div>
            ))}
          </div>
        ) : (
          <EmptyState icon={Package} title="No matching orders" />
        )}
      </SectionCard>
    </div>
  );
}
