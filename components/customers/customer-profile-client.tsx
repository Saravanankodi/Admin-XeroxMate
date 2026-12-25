"use client";

import { useMemo, useState } from "react";
import Link from "next/link";
import {
  ArrowLeft, Ban, CalendarDays, CheckCircle2, Clock3,
  MapPin, Phone, ShieldCheck, Wallet, WalletCards, Mail, UserRound,
  Package, IndianRupee,
} from "lucide-react";
import {
  Avatar, Badge, Button, ButtonLink, Card, DetailRow,
  SectionCard, SegmentedTabs, StatCard,
} from "@/components/ui";
import { customerStatusStyles, getStatusStyle } from "@/config/status";
import { formatCurrency, formatDate, formatDateTime } from "@/utils/format";
import type { CustomerProfile, CustomerProfileOrder } from "@/types/domain/customer";

type OrderFilter = "all" | "active" | "completed" | "canceled";

function CustomerProfileHeader({ customer }: { customer: CustomerProfile }) {
  const style = getStatusStyle(customerStatusStyles, customer.status);
  return (
    <header className="flex flex-wrap items-center justify-between gap-4">
      <div className="flex min-w-0 items-center gap-3">
        <Avatar name={customer.name} size="lg" tone="primary" className="size-12" />
        <div className="min-w-0">
          <div className="flex flex-wrap items-center gap-2">
            <h1 className="font-display text-2xl font-bold tracking-heading text-brand">
              {customer.name}
            </h1>
            <Badge tone={style.tone} dot>{style.label}</Badge>
            <Badge tone="success"><CheckCircle2 className="size-3" /> {customer.registrationStatus}</Badge>
          </div>
          <p className="mt-1 break-all text-sm text-ink-soft">
            {customer.email} <span className="text-ink-muted">• ID: {customer.id}</span>
          </p>
        </div>
      </div>
      <div className="flex  items-center justify-center">
      <ButtonLink
        href="/customers"
        variant="ghost"
        size="sm"
        className="size-14 px-0"
        aria-label="Back to customers"
        leftIcon={<ArrowLeft className="size-4" />}
      />
      <Link href="/customers" className="text-sm font-semibold text-primary hover:underline">
        Back to Customers
      </Link>
      </div>
    </header>
  );
}

function CustomerAccessControls({ customerName }: { customerName: string }) {
  const [notice, setNotice] = useState("");
  return (
    <Card className="p-4">
      <div className="flex flex-wrap items-center justify-between gap-3">
        <div>
          <h2 className="font-display text-sm font-bold uppercase tracking-label text-ink-soft">
            Account Access Control
          </h2>
          <p className="mt-1 text-xs text-ink-muted">
            Administrative actions for {customerName}
          </p>
        </div>
        <div className="flex flex-wrap gap-2">
          <Button size="sm" variant="secondary" leftIcon={<Wallet className="size-4" />}
            onClick={() => setNotice("Wallet credit requires a connected backend. No balance has been changed.")}>
            Issue Wallet Credit
          </Button>
          <Button size="sm" variant="warning" leftIcon={<ShieldCheck className="size-4" />}
            onClick={() => setNotice("Account status changes are not connected to a backend yet.")}>
            Mark Inactive
          </Button>
          <Button size="sm" variant="danger" leftIcon={<Ban className="size-4" />}
            onClick={() => setNotice("Blocking is a privileged action. Connect the backend before enabling it.")}>
            Block User
          </Button>
        </div>
      </div>
      {notice ? (
        <p role="status" className="mt-3 rounded-panel bg-warning-soft px-3 py-2 text-xs text-warning-strong">
          {notice}
        </p>
      ) : null}
    </Card>
  );
}

function CustomerInformationCard({ customer }: { customer: CustomerProfile }) {
  return (
    <SectionCard title="Account Information" badge={<Badge tone="success">Verified Account</Badge>}>
      <div className="grid gap-4 p-4 sm:grid-cols-2">
        <DetailRow icon={UserRound} label="User ID" value={<span className="break-all">{customer.id}</span>} />
        <DetailRow icon={CheckCircle2} label="Registration" value={customer.registrationStatus} />
        <DetailRow icon={Mail} label="Email" value={customer.email} />
        <DetailRow icon={Phone} label="Phone" value={customer.phone ?? "Not linked"} />
        <DetailRow icon={CalendarDays} label="Joined Date" value={formatDate(customer.joinedAt)} />
        <DetailRow icon={MapPin} label="Preferred Pickup Hub" value={customer.preferredHub} />
      </div>
    </SectionCard>
  );
}

function CustomerPaymentCard({ customer }: { customer: CustomerProfile }) {
  return (
    <SectionCard title="Payout & Refund Details" badge={<Badge tone="success" dot>Instant UPI Live</Badge>}>
      <div className="space-y-4 p-4">
        <div className="rounded-panel border border-primary/15 bg-brand-tint/30 p-3">
          <div className="flex items-center gap-2 text-sm font-semibold text-ink ">
            <WalletCards className="size-4 text-brand" /> Instant UPI Transfer
            <Badge tone="success">Default</Badge>
          </div>
          <p className="mt-1 text-xs text-ink-muted">Google Pay, PhonePe, Paytm, BHIM</p>
        </div>
          <div className="mt-3 grid grid-cols-2 gap-3">
            <div className="rounded-panel border border-primary/15 bg-brand-tint/30 p-3">
              <p className="text-[11px] font-semibold uppercase tracking-label text-ink-muted">Registered UPI ID</p>
              <p className="mt-1 break-all text-sm font-semibold text-ink">{customer.upiId || "Not linked"}</p>
            </div>
            <div className="rounded-panel border border-primary/15 bg-brand-tint/30 p-3">
              <p className="text-[11px] font-semibold uppercase tracking-label text-ink-muted">Wallet Balance</p>
              <p className="mt-1 font-display text-xl font-bold text-brand">{formatCurrency(customer.walletBalance ?? 0)}</p>
            </div>
          </div>
        
        <div>
          <h3 className="mb-2 text-xs font-bold uppercase tracking-label text-ink-soft">Recent Refund Payouts</h3>
          {customer.refunds.map((refund) => (
            <div key={refund.id} className="flex flex-wrap items-center justify-between gap-3 border-t border-line py-3">
              <div>
                <p className="text-sm font-semibold text-ink">#{refund.id} · {refund.method}</p>
                <p className="mt-0.5 text-xs text-ink-muted">{refund.reason} · {formatDate(refund.createdAt)}</p>
              </div>
              <div className="text-right">
                <p className="text-sm font-bold text-brand">{formatCurrency(refund.amount)}</p>
                <Badge tone={refund.status === "Settled" ? "success" : refund.status === "Failed" ? "danger" : "warning"}>{refund.status}</Badge>
              </div>
            </div>
          ))}
          {customer.refunds.length === 0 ? <p className="text-sm text-ink-muted">No refund payouts recorded.</p> : null}
        </div>
      </div>
    </SectionCard>
  );
}

function CustomerAddressesSection({ customer }: { customer: CustomerProfile }) {
  return (
    <SectionCard
      title="Saved Addresses & Hubs"
      badge={<Badge tone="neutral">{customer.savedAddresses.length} Saved Locations</Badge>}
    >
      <div className="grid gap-3 p-4 md:grid-cols-2">
        {customer.savedAddresses.map((address) => (
          <div key={address.id} className="rounded-panel border border-line bg-surface-soft p-3">
            <div className="flex items-center gap-3">
              <span className="flex size-9 shrink-0 items-center justify-center rounded-panel bg-brand text-white"><MapPin aria-hidden="true" className="size-4" /></span>
              <div className="min-w-0 flex-1">
                <div className="flex flex-wrap items-center gap-2 text-sm font-bold text-brand">
                  <span>{address.label}</span>
                  {address.isDefault ? <Badge tone="success">Default</Badge> : null}
                </div>
                <p className="mt-1 text-sm font-semibold text-ink">{address.recipient}</p>
                <p className="mt-1 text-xs leading-5 text-ink-soft">{address.address}</p>
              </div>
            </div>
          </div>
        ))}
      </div>
    </SectionCard>
  );
}

function CustomerOrderMetrics({ customer }: { customer: CustomerProfile }) {
  const metrics = [
    { label: "Lifetime Spend", value: formatCurrency(customer.lifetimeSpend), icon: IndianRupee, tone: "brand" as const },
    { label: "Total Orders", value: customer.orders, icon: Package, tone: "info" as const },
    { label: "Completed", value: customer.completedOrders, icon: CheckCircle2, tone: "success" as const },
    { label: "Active", value: customer.activeOrders, icon: Clock3, tone: "warning" as const },
    { label: "Cancelled", value: customer.cancelledOrders, icon: Ban, tone: "danger" as const },
  ];
  return (
    <div className="grid grid-cols-1 gap-3 sm:grid-cols-2 xl:grid-cols-5">
      {metrics.map((metric) => (
        <StatCard key={metric.label} label={metric.label} value={metric.value} icon={metric.icon} iconTone={metric.tone} className="min-h-[122px]" />
      ))}
    </div>
  );
}

const orderTabs = [
  { id: "all", label: "All", count: 5 },
  { id: "active", label: "Active", count: 1 },
  { id: "completed", label: "Completed", count: 4 },
  { id: "canceled", label: "Canceled", count: 0 },
] as const;

function CustomerOrderRow({
  order,
  customerId,
}: {
  order: CustomerProfileOrder;
  customerId: string;
}) {
  const tone = order.status === "Active" ? "warning" : order.status === "Completed" ? "success" : "danger";
  return (
    <Link
      href={`/customers/${encodeURIComponent(customerId)}/orders/${encodeURIComponent(order.id)}`}
      className="grid gap-3 rounded-panel border border-line px-4 py-4 transition-colors hover:border-primary hover:bg-brand-soft focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-primary focus-visible:ring-offset-2 md:grid-cols-[minmax(130px,0.8fr)_minmax(180px,1.4fr)_minmax(150px,1fr)_auto] md:items-center"
      aria-label={`Open order ${order.id}`}
    >
      <div>
        <p className="font-display text-sm font-bold text-brand">#{order.id}</p>
        <Badge tone={tone} className="mt-1">{order.status}</Badge>
      </div>
      <div>
        <p className="text-sm font-semibold text-ink">{order.hubName}</p>
        <p className="mt-0.5 text-xs text-ink-muted">{order.documentCount} DOC · {formatDateTime(order.createdAt)}</p>
      </div>
      <div>
        <p className="text-xs text-ink-soft">{order.paymentMethod}</p>
        <p className="mt-1 text-xs font-semibold text-ink">{order.pickupStatus}</p>
      </div>
      <p className="font-display text-sm font-bold text-brand md:text-right">{formatCurrency(order.amount)}</p>
    </Link>
  );
}

function CustomerOrdersSection({ customer }: { customer: CustomerProfile }) {
  const [filter, setFilter] = useState<OrderFilter>("all");
  const filteredOrders = useMemo(() => {
    if (filter === "all") return customer.profileOrders;
    const map: Record<Exclude<OrderFilter, "all">, CustomerProfileOrder["status"]> = {
      active: "Active", completed: "Completed", canceled: "Canceled",
    };
    return customer.profileOrders.filter((order) => order.status === map[filter]);
  }, [customer.profileOrders, filter]);

  return (
    <SectionCard
      title="Customer Order Details"
      description="Quick summary of print jobs, hubs, payment mode, and pickup status."
      action={<SegmentedTabs items={orderTabs} value={filter} onChange={setFilter} label="Filter customer orders" />}
      bodyClassName="pt-0"
    >
      {filteredOrders.length ? filteredOrders.map((order) => <CustomerOrderRow key={order.id} order={order} customerId={customer.id} />) : (
        <p className="px-4 py-8 text-center text-sm text-ink-muted">No {filter} orders found.</p>
      )}
    </SectionCard>
  );
}

export function CustomerProfileClient({ customer }: { customer: CustomerProfile }) {
  return (
    <div className="flex flex-col gap-5">
      <CustomerProfileHeader customer={customer} />
      <CustomerAccessControls customerName={customer.name} />
      <div className="grid gap-5 xl:grid-cols-[1.15fr_0.85fr]">
        <CustomerInformationCard customer={customer} />
        <CustomerPaymentCard customer={customer} />
      </div>
      <CustomerAddressesSection customer={customer} />
      <CustomerOrderMetrics customer={customer} />
      <CustomerOrdersSection customer={customer} />
    </div>
  );
}
