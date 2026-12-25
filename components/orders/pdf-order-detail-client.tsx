"use client";

import { useState } from "react";
import Link from "next/link";
import {
  ArrowLeft,
  Clock3,
  FileText,
  Info,
  MapPin,
  Phone,
  Store,
  UserRound,
  Wallet,
} from "lucide-react";
import { Badge, Button, Card } from "@/components/ui";
import type { PdfOrderData } from "@/types/domain/order-pdf";

export function PdfOrderDetailClient({ order }: { order: PdfOrderData }) {
  const [settled, setSettled] = useState(false);

  return (
    <div className="flex flex-col gap-5">
      <Card className="h-[230px] p-5">
        <div className="flex flex-wrap items-start justify-between gap-4">
          <div className="min-w-0">
            <div className="flex flex-wrap items-start justify-between gap-4">
            <div className="flex flex-wrap items-center gap-2">
              <h1 className="font-display text-2xl font-bold leading-8 text-brand">Order</h1>
              <span className="rounded-pill bg-brand-tint px-3 py-1 font-mono text-sm font-bold text-primary">
                #{order.id}
              </span>
              <Badge tone="warning">New Order · Awaiting Acceptance</Badge>
              <Badge tone={settled ? "success" : "danger"}>
                {settled ? "Paid · Settled at Counter" : "Unpaid · Balance ₹1.54 at Counter"}
              </Badge>
            </div>
            <Link
              href={`/customers/${encodeURIComponent("lrCe2OAhoBWrTHLRrg2kCOuZcc62")}`}
              className="inline-flex h-10 items-center gap-2 rounded-nav border border-line px-4 font-display text-sm font-bold text-primary"
            >
              <ArrowLeft aria-hidden="true" className="size-4" />
              Back to Customer
            </Link></div>
            <p className="mt-4 text-sm text-ink-soft">
              Placed on: <span className="font-semibold text-ink">{order.placedAt}</span>
              <span className="mx-2">•</span>
              Customer: <span className="font-bold text-brand">{order.customerName}</span>{" "}
              <span className="text-ink-muted">({order.customerId})</span>
            </p>
            <div className="mt-6 flex items-start gap-3 rounded-panel border border-primary bg-primary/5 px-4 py-4 text-sm text-brand">
              <Info aria-hidden="true" className="mt-0.5 size-5 shrink-0 text-primary" />
              <p>{order.acceptanceMessage}</p>
            </div>
          </div>
          
        </div>
      </Card>

      <div className="grid gap-5 xl:grid-cols-[1.4fr_0.6fr]">
        <Card className="h-[244px] p-5">
          <div className="flex flex-wrap items-start justify-between gap-3">
            <div>
              <h2 className="flex items-center gap-2 font-display text-sm font-bold uppercase tracking-label text-brand">
                <Clock3 aria-hidden="true" className="size-4 text-primary" />
                Live Spooler Timeline (6 Stages)
              </h2>
              <p className="mt-1 text-sm text-ink-soft">
                Real-time status updates from Tamil Printers counter
              </p>
            </div>
            <Badge tone="brand">Queue Position: #{order.queuePosition} in Line</Badge>
          </div>
          <div className="mt-7 grid grid-cols-3 gap-4 md:grid-cols-6">
            {order.timeline.map((step, index) => (
              <div key={step.label} className="flex flex-col items-center text-center">
                <span
                  className={`flex size-10 items-center justify-center rounded-full font-display text-sm font-bold ${
                    step.state === "active"
                      ? "bg-primary text-white"
                      : "bg-brand-soft text-ink-muted"
                  }`}
                >
                  {index + 1}
                </span>
                <p className={`mt-2 font-display text-sm font-bold ${step.state === "active" ? "text-primary" : "text-ink-soft"}`}>
                  {step.label}
                </p>
                <p className="mt-1 text-xs text-ink-muted">{step.timestamp}</p>
              </div>
            ))}
          </div>
        </Card>

        <Card
          className="h-[142px] border-brand p-5 text-white"
          style={{ backgroundColor: "#0b2a75" }}
        >
          <Badge tone="brand" className="bg-primary text-white">Express Counter Pass</Badge>
          <div className="mt-4 flex items-end justify-between gap-4">
            <div>
              <p className="text-sm text-brand-tint">Counter Pickup Token</p>
              <p className="mt-2 font-mono text-sm text-brand-tint">4-Digit OTP</p>
            </div>
            <p className="font-mono text-3xl font-bold tracking-[0.35em] text-primary">
              {order.otp}
            </p>
          </div>
        </Card>
      </div>

      <div className="grid items-start gap-5 xl:grid-cols-[1.4fr_0.6fr]">
        <Card className="p-5">
          <h2 className="font-display text-sm font-bold uppercase tracking-label text-brand">
            Documents &amp; Print Configurations
          </h2>
          <div className="mt-4 flex flex-col gap-4">
            {order.documents.map((document, index) => (
              <div key={index} className="rounded-panel border border-line p-4">
                <div className="flex items-center justify-between border-b border-line pb-3">
                  <div className="flex items-center gap-2">
                    <FileText aria-hidden="true" className="size-4 text-primary" />
                    <span className="font-display text-sm font-bold text-brand">
                      {document.fileName}
                    </span>
                    <span className="text-xs text-ink-muted">({document.fileSize})</span>
                  </div>
                  <span className="font-display text-sm font-bold text-success-strong">₹0</span>
                </div>
                <div className="mt-4 grid grid-cols-2 gap-x-8 gap-y-3 text-sm sm:grid-cols-4">
                  <DocumentConfig label="Paper" value={document.paper} />
                  <DocumentConfig label="Type" value={document.type} />
                  <DocumentConfig label="Sides" value={document.sides} />
                  <DocumentConfig label="Copies" value={String(document.copies)} />
                  <DocumentConfig label="Pages" value={document.pages} />
                  <DocumentConfig label="Binding" value={document.binding} />
                  <DocumentConfig label="Extras" value={document.extras} />
                </div>
              </div>
            ))}
          </div>
        </Card>

        <div className="flex flex-col gap-5">
          <Card className="p-5">
            <div className="flex items-center justify-between">
              <h2 className="font-display text-sm font-bold uppercase tracking-label text-brand">
                Payment Breakdown
              </h2>
              <Badge tone={settled ? "success" : "danger"}>{settled ? "Paid" : "Unpaid"}</Badge>
            </div>
            <div className="mt-5">
              <div className="flex items-center justify-between">
                <div>
                  <p className="font-display text-sm font-bold text-brand">Document 1 (B/W)</p>
                  <p className="mt-1 text-xs text-ink-soft">2 pages × 1 copy @ ₹0.77 / page</p>
                </div>
                <p className="font-display text-sm font-bold text-brand">₹1.54</p>
              </div>
              <div className="mt-4 space-y-3 border-t border-line pt-4 text-sm">
                <PaymentLine label="High-speed Spooling & Preflight" value="FREE" green />
                <PaymentLine label="Campus Subsidized Convenience Fee" value="₹0.00" />
                <div className="flex items-end justify-between border-t border-line pt-4">
                  <div>
                    <p className="font-display text-lg font-bold text-brand">Final Total</p>
                    <p className="mt-1 text-xs text-ink-muted">Inclusive of all local taxes</p>
                  </div>
                  <p className="font-mono text-2xl font-bold text-primary">₹1.54</p>
                </div>
              </div>
              <Button
                className="mt-5 w-full"
                onClick={() => setSettled(true)}
                disabled={settled}
              >
                {settled ? "Counter Payment Settled" : "Mark Counter Payment Settled"}
              </Button>
              <p className="mt-3 text-center text-xs text-ink-soft">
                Pay at shop pickup counter (Cash / UPI)
              </p>
            </div>
          </Card>

          <Card className="p-5">
            <div className="flex items-center justify-between">
              <h2 className="flex items-center gap-2 font-display text-sm font-bold uppercase tracking-label text-brand">
                <Store aria-hidden="true" className="size-4 text-primary" />
                Assigned Shop
              </h2>
              <Badge tone="success">Open Now</Badge>
            </div>
            <div className="mt-4">
              <div className="flex items-start justify-between">
                <p className="font-display text-lg font-bold text-brand">{order.shop.name}</p>
                <p className="text-sm font-bold text-warning-strong">★ {order.shop.rating.toFixed(1)} ({order.shop.reviewCount})</p>
              </div>
              {order.shop.address.map((line) => (
                <p key={line} className="mt-1 text-sm text-ink-soft">{line}</p>
              ))}
              <div className="mt-5 flex justify-between border-t border-line pt-4 text-sm">
                <span className="text-ink-soft">Phone Support</span>
                <a href={`tel:${order.shop.phone}`} className="font-bold text-primary">{order.shop.phone}</a>
              </div>
              <div className="mt-3 flex justify-between text-sm">
                <span className="text-ink-soft">Today&apos;s Hours</span>
                <span className="font-bold text-ink">{order.shop.hours}</span>
              </div>
              <div className="mt-5 grid grid-cols-2 gap-3">
                <Link
                  href="/shopkeepers/XMX-SHOP-51204"
                  className="inline-flex h-10 items-center justify-center rounded-nav border border-line bg-surface font-display text-sm font-bold text-primary"
                >
                  Inspect Hub
                </Link>
                <a
                  href={`tel:${order.shop.phone}`}
                  className="inline-flex h-10 items-center justify-center rounded-nav border border-line bg-surface font-display text-sm font-bold text-primary"
                >
                  Call Operator
                </a>
              </div>
            </div>
          </Card>

          <Card className="p-5">
            <div className="flex items-center justify-between">
              <h2 className="font-display text-sm font-bold uppercase tracking-label text-brand">
                Customer Review Status
              </h2>
              <Badge tone="neutral">Locked</Badge>
            </div>
            <p className="mt-3 text-sm leading-5 text-ink-soft">
              Reviews open automatically once Tamil Printers marks this order as Ready for Pickup.
            </p>
          </Card>

          <Card className="p-5">
            <div className="flex items-center justify-between border-b border-line pb-3">
              <h2 className="flex items-center gap-2 font-display text-sm font-bold uppercase tracking-label text-brand">
                <UserRound aria-hidden="true" className="size-4 text-primary" />
                Delivery Information
              </h2>
              <Link
                href={`/customers/${encodeURIComponent("lrCe2OAhoBWrTHLRrg2kCOuZcc62")}`}
                className="text-xs font-bold text-primary"
              >
                View Profile
              </Link>
            </div>
            <div className="mt-4 flex items-center gap-3">
              <span className="flex size-10 items-center justify-center rounded-nav bg-brand-tint font-display text-sm font-bold text-brand">
                AK
              </span>
              <div>
                <p className="font-display text-lg font-bold text-brand">{order.customerDelivery.name}</p>
                <p className="text-xs text-ink-muted">
                  ID: {order.customerDelivery.id}
                </p>
              </div>
              <Badge tone="brand" className="ml-auto">{order.customerDelivery.type}</Badge>
            </div>
            <div className="mt-4 space-y-3 rounded-panel border border-line bg-surface-soft p-4 text-sm">
              <div className="flex items-center gap-2">
                <Phone aria-hidden="true" className="size-4 text-primary" />
                <span className="text-ink-soft">Phone Number</span>
                <a href={`tel:${order.customerDelivery.phone}`} className="ml-auto font-bold text-brand">
                  {order.customerDelivery.phone}
                </a>
              </div>
              <div className="flex items-center gap-2">
                <Wallet aria-hidden="true" className="size-4 text-primary" />
                <span className="text-ink-soft">Email Address</span>
                <span className="ml-auto font-semibold text-ink">{order.customerDelivery.email}</span>
              </div>
              <div className="flex items-start gap-2 border-t border-line pt-3">
                <MapPin aria-hidden="true" className="mt-0.5 size-4 shrink-0 text-primary" />
                <div>
                  <p className="text-ink-soft">Customer Address</p>
                  {order.customerDelivery.address.map((line) => (
                    <p key={line} className="mt-1 font-semibold text-ink">{line}</p>
                  ))}
                </div>
              </div>
            </div>
          </Card>
        </div>
      </div>
    </div>
  );
}

function DocumentConfig({ label, value }: { label: string; value: string }) {
  return (
    <p className="text-ink-soft">
      {label}: <span className="font-bold text-ink">{value}</span>
    </p>
  );
}

function PaymentLine({
  label,
  value,
  green = false,
}: {
  label: string;
  value: string;
  green?: boolean;
}) {
  return (
    <div className="flex items-center justify-between">
      <span className="text-ink-soft">{label}</span>
      <span className={`font-bold ${green ? "text-success-strong" : "text-ink"}`}>{value}</span>
    </div>
  );
}
