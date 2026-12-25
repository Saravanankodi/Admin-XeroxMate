"use client";

import Link from "next/link";
import { CheckCircle2, CircleCheck } from "lucide-react";
import { Avatar, Badge, Card } from "@/components/ui";

export function PayoutReleasedClient() {
  return (
    <div className="flex flex-col gap-5">
      <header className="flex flex-wrap items-start justify-between gap-4">
        <div>
          <div className="flex flex-wrap items-center gap-2"><h1 className="font-display text-3xl font-bold tracking-heading text-brand">Payout Released</h1><Badge tone="brand">PAY-904</Badge><Badge tone="success">Settled</Badge><Badge tone="neutral">Local mock</Badge></div>
          <p className="mt-2 text-sm text-ink-soft">
            Instant T+0 IMPS transfer of ₹4,820.50 to Tamil Printers completed and recorded in the settlement ledger.
          </p>
          <p className="mt-2 text-xs font-semibold text-warning-strong">
            Local mock payout — no real bank transfer occurred.
          </p>
        </div>
        <div className="flex gap-2">
          <Link href="/payout-requests" className="inline-flex h-10 items-center rounded-nav border border-line px-3 font-display text-xs font-bold text-primary">
            Settlement History
          </Link>
          <Link href="/payout-requests" className="inline-flex h-10 items-center rounded-nav bg-primary px-3 font-display text-xs font-bold text-white">
            ← Back to Payout
          </Link>
        </div>
      </header>

      <Card className="border border-success/25 bg-success-soft p-4 sm:p-5">
        <div className="flex flex-wrap items-center gap-3">
          <CircleCheck aria-hidden="true" className="size-8 shrink-0 text-success" />
          <div className="min-w-0 flex-1">
            <p className="font-display text-base font-bold text-success-strong">₹4,820.50 Credited via IMPS · UTR IMPS62904831209</p>
            <p className="mt-1 text-xs text-success-strong">RazorpayX ref rpx_out_9047712 · Cleared 29 Oct 2026 at 12:14 PM IST</p>
          </div>
          <Badge tone="success">NPCI Confirmed</Badge>
        </div>
      </Card>

      <div className="grid gap-4 xl:grid-cols-[1.1fr_0.9fr] xl:items-start">
      <div className="flex flex-col gap-4">
      <Card className="p-4 sm:p-5">
        <div className="flex flex-wrap items-start justify-between gap-4">
          <div>
            <h2 className="font-display text-sm font-bold uppercase tracking-label text-brand">Settlement Receipt (34 Orders)</h2>
            <p className="mt-1 text-xs text-success-strong">0% Commission</p>
          </div>
          <div className="grid w-full gap-2 sm:grid-cols-3 xl:w-auto">
            <ReceiptMetric label="Gross Earnings" value="₹4,820.50" />
            <ReceiptMetric label="Main Balance" value="₹500.00" green />
            <ReceiptMetric label="Net IMPS Credited" value="₹4,320.50" inverse />
          </div>
        </div>
        <div className="mt-5 rounded-panel border border-line bg-surface-soft p-4">
          <p className="font-display text-sm font-bold text-brand">Merchant Wallet Advice Note</p>
          <p className="mt-2 text-sm text-ink-soft">
            Batch PAY-904 cleared 34 completed campus print orders verified with 0% commission.
          </p>
            <p className="mt-3 font-mono text-lg font-bold text-primary">
            ₹4,820.50 Credited via IMPS • UTR IMPS62904831209
          </p>
          <p className="mt-1 text-xs text-ink-muted">
            RazorpayX Ref: rpx_out_9047712 • Cleared on 29 Oct 2026, 12:14 PM IST
          </p>
        </div>
      </Card>

      <Card className="p-4 sm:p-5">
          <div className="flex items-center justify-between gap-3">
            <h2 className="font-display text-sm font-bold uppercase tracking-label text-brand">Dispatch &amp; Notification Trail</h2>
            <Badge tone="success">4/4 Completed</Badge>
          </div>
          <div className="mt-4 space-y-4">
            {[
              ["Admin Payout Authorized", "Approved by Admin Ops · Penny-drop & escrow verified", "12:14:02 PM"],
              ["RazorpayX IMPS Transfer Dispatched", "Payout ID rpx_out_9047712 queued to NPCI", "12:14:04 PM"],
              ["NPCI Credit Confirmed", "UTR IMPS62904831209 settled", "12:14:09 PM"],
              ["Merchant SMS & GST Advice Sent", "Saravanan K notified via SMS & Shopkeeper App", "12:14:11 PM"],
            ].map(([title, detail, time]) => (
              <div key={title} className="flex gap-3">
                <CheckCircle2 aria-hidden="true" className="mt-0.5 size-4 shrink-0 text-success" />
                <div className="min-w-0 flex-1"><p className="text-sm font-bold text-brand">{title}</p><p className="mt-1 text-xs text-ink-soft">{detail}</p></div>
                <p className="whitespace-nowrap text-xs text-ink-muted">{time}</p>
              </div>
            ))}
          </div>
        </Card>
      </div>
      <div className="flex flex-col gap-4">
        <Card className="p-4 sm:p-5">
          <h2 className="font-display text-sm font-bold uppercase tracking-label text-brand">Beneficiary Bank Receipt</h2>
          <div className="mt-4 flex items-center gap-3">
            <Avatar name="Tamil Printers" size="md" tone="brand" />
            <div>
              <p className="font-display text-lg font-bold text-brand">Tamil Printers</p>
              <p className="text-xs text-ink-muted">HUB-1008 • Owner: Saravanan K</p>
            </div>
            <Badge tone="success" className="ml-auto">NPCI Confirmed</Badge>
          </div>
          <div className="mt-4 grid grid-cols-2 gap-4 text-sm">
            <ReceiptField label="Bank Name" value="City Union Bank" />
            <ReceiptField label="Account Number" value="•••• •••• 3009" />
            <ReceiptField label="IFSC Code" value="CIUB0000473" />
            <ReceiptField label="UTR Reference" value="IMPS62904831209" />
            <ReceiptField label="Transfer Mode" value="IMPS T+0 Instant" />
          </div>
          <Link href="/shopkeepers/shop-6nG9cwvT" className="mt-4 inline-flex text-xs font-bold text-primary">View Hub</Link>
        </Card>

        <Card className="p-4 sm:p-5">
          <h2 className="font-display text-sm font-bold uppercase tracking-label text-brand">Next Operations</h2>
          <p className="mt-2 text-sm text-ink-soft">4 pending payout requests remain in the active queue. Continue reviewing or inspect the full settled ledger.</p>
          <div className="mt-4 flex flex-col gap-2">
            <Link href="/payout-requests" className="inline-flex h-10 items-center justify-center rounded-nav bg-primary px-4 font-display text-xs font-bold text-white">Process Next Pending Payout</Link>
            <Link href="/payout-requests" className="inline-flex h-10 items-center justify-center rounded-nav border border-line px-4 font-display text-xs font-bold text-primary">View in Settlement History</Link>
          </div>
        </Card>
      </div>
      </div>

    </div>
  );
}

function ReceiptMetric({ label, value, green = false, inverse = false }: { label: string; value: string; green?: boolean; inverse?: boolean }) {
  return (
    <div className={`min-w-0 rounded-panel border p-3 ${inverse ? "border-brand bg-brand text-white" : green ? "border-success/20 bg-success-soft" : "border-line bg-surface-soft"}`}>
      <p className={`text-xs ${inverse ? "text-brand-tint" : "text-ink-muted"}`}>{label}</p>
      <p className={`mt-1 font-display text-base font-bold ${inverse ? "text-white" : green ? "text-success-strong" : "text-brand"}`}>{value}</p>
    </div>
  );
}

function ReceiptField({ label, value }: { label: string; value: string }) {
  return (
    <div>
      <p className="text-xs text-ink-muted">{label}</p>
      <p className="mt-1 font-semibold text-ink">{value}</p>
    </div>
  );
}
