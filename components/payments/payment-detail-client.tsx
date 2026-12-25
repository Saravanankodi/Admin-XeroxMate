"use client";

import { useState } from "react";
import Link from "next/link";
import {
  ArrowLeft,
} from "lucide-react";
import { Avatar, Badge, Button, Card } from "@/components/ui";

export function PaymentDetailClient({ transactionId }: { transactionId: string }) {
  const [notice, setNotice] = useState("");

  return (
    <div className="flex flex-col gap-5">
      <header className="flex flex-wrap items-start justify-between gap-4">
        <div>
          <h1 className="font-display text-3xl font-bold tracking-heading text-brand">
            Payment Details
          </h1>
          <p className="mt-2 text-sm text-ink-soft">
            Customer order payment record for Saravanan K at Tamil Printers • Verified via Instant UPI / QR.
          </p>
          <p className="mt-1 font-mono text-xs text-ink-muted">Transaction: {transactionId}</p>
        </div>
        <div className="flex gap-2">
          <Link href="/orders" className="inline-flex h-10 items-center gap-2 rounded-nav border border-line px-3 font-display text-xs font-bold text-primary">
            <ArrowLeft aria-hidden="true" className="size-4" /> View Order #XM-9028-TN
          </Link>
          <Link href="/reviews" className="inline-flex h-10 items-center rounded-nav border border-line px-3 font-display text-xs font-bold text-primary">
            Back to Hub Ratings
          </Link>
        </div>
      </header>

      <div className="grid gap-4 xl:grid-cols-[1fr_3fr]">
        <Card className="flex min-h-[164px] flex-col justify-between bg-brand p-5 text-white">
          <p className="font-display text-sm font-semibold text-brand-tint">Total Amount Paid</p>
          <p className="font-mono text-4xl font-bold">₹1.50</p>
          <p className="text-xs text-brand-tint">Paid in full • Incl. all taxes</p>
        </Card>
        <Card className="p-5">
          <h2 className="font-display text-sm font-bold uppercase tracking-label text-brand">Order &amp; File Details</h2>
          <div className="mt-4 grid gap-4 sm:grid-cols-3">
            <Detail label="Order ID" value="#XM-9028-TN" />
            <Detail label="Fulfillment" value="Pickup At Shop" />
            <Detail label="Documents" value="1 File(s)" />
            <Detail label="Operator Notes" value="None provided" />
            <Detail label="Payment Type" value="Pay Full" />
            <Detail label="Instant UPI / QR" value="Ready to Print" />
          </div>
        </Card>
      </div>

      <div className="grid gap-5 xl:grid-cols-[1.25fr_0.75fr]">
        <div className="flex flex-col gap-5">
          <Card className="p-5">
            <h2 className="font-display text-sm font-bold uppercase tracking-label text-brand">Payment Type</h2>
            <div className="mt-4 grid gap-3 sm:grid-cols-2">
              <PaymentOption name="Pay Full" detail="Instant UPI / QR" active />
              <PaymentOption name="Pickup Pay" detail="Cash / Counter QR" />
              <PaymentOption name="Pay Advance (50%)" detail="Token commitment" />
              <PaymentOption name="Delivery Pay" detail="Cash On Delivery" />
            </div>
          </Card>
          <Card className="p-5">
            <h2 className="font-display text-sm font-bold uppercase tracking-label text-brand">Payment Full Details</h2>
            <div className="mt-4 space-y-3 text-sm">
              <PaymentLine label="Document Base Print Charges" value="₹1.54" />
              <PaymentLine label="Campus Student Subsidy" value="-₹0.04" green />
              <PaymentLine label="Campus Pickup Fee" value="FREE" green />
              <PaymentLine label="Platform Fee & Integrated GST" value="₹0.00" />
              <div className="border-t border-line pt-4">
                <PaymentLine label="Total Amount Paid" value="₹1.50" strong />
                <p className="mt-1 font-mono text-xs text-ink-muted">TXN: pay_Rzp99412A</p>
              </div>
            </div>
          </Card>
        </div>

        <div className="flex flex-col gap-5">
          <Card className="p-5">
            <div className="flex items-center justify-between">
              <h2 className="font-display text-sm font-bold uppercase tracking-label text-brand">Customer Details</h2>
              <Link href="/customers" className="text-xs font-bold text-primary">View Profile</Link>
            </div>
            <div className="mt-4 flex items-center gap-3">
              <Avatar name="Saravanan K" size="md" tone="brand" />
              <div>
                <p className="font-display text-lg font-bold text-brand">SK Saravanan K</p>
                <p className="mt-2 text-xs text-ink-muted">UPI Handle</p>
                <p className="text-sm font-semibold text-ink">saravanan.k@okicici</p>
              </div>
            </div>
          </Card>
          <Card className="p-5">
            <h2 className="font-display text-sm font-bold uppercase tracking-label text-brand">Print Hub Details</h2>
            <div className="mt-4 flex items-start gap-3">
              <Avatar name="Tamil Printers" size="md" tone="brand" />
              <div className="flex-1">
                <p className="font-display text-lg font-bold text-brand">Tamil Printers</p>
                <p className="mt-1 text-sm text-ink-soft">5.0 ★ • 142 verified student ratings • Anna Univ Partner</p>
                <p className="mt-3 text-sm text-ink-muted">No.4 Bismi Nagar, Baburajapuram, Kumbakonam, Tamil Nadu 612302</p>
                <p className="mt-2 text-sm text-ink-soft">Live Queue &amp; Timings 9:00 AM – 11:00 PM</p>
              </div>
              <Link href="/shopkeepers/shop-6nG9cwvT" className="text-xs font-bold text-primary">View Hub</Link>
            </div>
          </Card>
          <Card className="h-fit p-5">
            <h2 className="font-display text-sm font-bold uppercase tracking-label text-brand">Ledger &amp; Dispute Actions</h2>
            <div className="mt-3 flex flex-col gap-2">
              <Button
                variant="secondary"
                onClick={() => setNotice("UPI/Razorpay ledger opened in local mock mode.")}
              >
                Open UPI / Razorpay Ledger
              </Button>
              <Link
                href={`/payments/${encodeURIComponent(transactionId)}/refund`}
                className="inline-flex h-10 items-center justify-center rounded-nav border border-line bg-surface font-display text-sm font-bold text-primary"
              >
                Issue Refund to Wallet
              </Link>
            </div>
            {notice ? <p role="status" className="mt-3 rounded-panel bg-brand-soft px-3 py-2 text-xs text-brand">{notice}</p> : null}
          </Card>
        </div>
      </div>
    </div>
  );
}

function Detail({ label, value }: { label: string; value: string }) {
  return (
    <div>
      <p className="text-xs text-ink-muted">{label}</p>
      <p className="mt-1 font-display text-sm font-semibold text-brand">{value}</p>
    </div>
  );
}

function PaymentOption({ name, detail, active = false }: { name: string; detail: string; active?: boolean }) {
  return (
    <div className={`rounded-panel border p-4 ${active ? "border-primary bg-primary/5" : "border-line"}`}>
      <p className="font-display text-sm font-bold text-brand">{name}</p>
      <p className="mt-1 text-xs text-ink-muted">{detail}</p>
      {active ? <Badge tone="success" className="mt-3">Paid Full Selected</Badge> : null}
    </div>
  );
}

function PaymentLine({
  label,
  value,
  green = false,
  strong = false,
}: {
  label: string;
  value: string;
  green?: boolean;
  strong?: boolean;
}) {
  return (
    <div className="flex items-center justify-between">
      <span className={strong ? "font-bold text-brand" : "text-ink-soft"}>{label}</span>
      <span className={strong ? "font-mono text-xl font-bold text-brand" : green ? "font-bold text-success-strong" : "font-bold text-ink"}>{value}</span>
    </div>
  );
}
