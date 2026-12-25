"use client";

import Link from "next/link";
import type { ReactNode } from "react";
import { ArrowLeft, ClipboardList, FileCheck2 } from "lucide-react";
import { Badge, Card } from "@/components/ui";

export function SettlementAdviceClient() {
  return (
    <div className="flex flex-col gap-5">
      <header className="flex flex-wrap items-start justify-between gap-4 border-b border-line pb-4">
        <div className="min-w-0">
          <div className="flex flex-wrap items-center gap-2">
            <h1 className="font-display text-3xl font-bold tracking-heading text-brand">Settlement Advice Receipt</h1>
            <Badge tone="brand">ADV-2026-904</Badge>
            <Badge tone="success">NPCI Verified</Badge>
            <Badge tone="neutral">Local mock</Badge>
          </div>
          <p className="mt-2 text-sm text-ink-soft">Official merchant settlement advice and bank UTR proof for batch PAY-904 • Issued 29 Oct 2026, 12:14 PM IST.</p>
        </div>
        <div className="flex flex-wrap gap-2">
          <Link href="/payout-requests" className="inline-flex h-10 items-center gap-2 rounded-nav bg-primary px-3 font-display text-xs font-bold text-white"><ClipboardList aria-hidden="true" className="size-4" />Pending Queue (4)</Link>
          <Link href="/payout-requests" className="inline-flex h-10 items-center gap-2 rounded-nav border border-line bg-surface px-3 font-display text-xs font-bold text-primary"><ArrowLeft aria-hidden="true" className="size-4" />Back to Payout Requests</Link>
        </div>
      </header>

      <Card className="overflow-hidden">
        <div className="flex flex-wrap items-center justify-between gap-4 bg-brand px-5 py-4 text-white sm:px-6">
          <div className="flex items-center gap-3">
            <span className="flex size-11 items-center justify-center rounded-panel bg-white text-brand"><FileCheck2 aria-hidden="true" className="size-5" /></span>
            <div>
              <p className="font-display text-xs font-semibold uppercase tracking-label text-brand-tint">XeroxMate Merchant Settlement Advice</p>
              <p className="mt-1 font-display text-xl font-bold">Batch PAY-904 · Advice #ADV-2026-904</p>
            </div>
          </div>
          <div className="text-right">
            <p className="text-xs font-semibold uppercase tracking-label text-brand-tint">Net Credited via IMPS</p>
            <p className="mt-1 font-display text-3xl font-bold">₹4,820.50</p>
          </div>
        </div>

        <div className="grid gap-4 p-5 sm:p-6 lg:grid-cols-2">
          <AdvicePanel title="Issued By (Escrow Operator)" lead="XeroxMate Network Inc.">
            <AdviceLine label="Platform GSTIN" value="33AAACX9041K1Z5" />
            <AdviceLine label="RazorpayX Payout ID" value="rpx_out_9047712" />
            <AdviceLine label="Settlement Cycle" value="T+0 Instant IMPS" />
          </AdvicePanel>
          <AdvicePanel title="Credited To (Beneficiary Hub)" lead="Tamil Printers • Saravanan K">
            <AdviceLine label="Hub Code & Bank" value="HUB-1008 • City Union Bank" />
            <AdviceLine label="Account & IFSC" value="•••• 3009 • CIUB0000473" />
            <AdviceLine label="NPCI UTR Reference" value="IMPS62904831209" emphasis />
          </AdvicePanel>
        </div>

        <section className="mx-5 mb-5 overflow-hidden rounded-panel border border-line sm:mx-6 sm:mb-6">
          <div className="flex flex-wrap items-center justify-between gap-3 border-b border-line bg-surface-soft px-4 py-3">
            <h2 className="font-display text-xs font-bold uppercase tracking-label text-ink-soft">Settlement &amp; Fee Breakdown</h2>
            <Badge tone="success">0% Commission Applied</Badge>
          </div>
          <div className="divide-y divide-line px-4">
            <AdviceBreakdown label="Gross Print Order Earnings (34 Completed Orders)" value="₹4,820.50" />
            <AdviceBreakdown label="Platform Commission (0% Merchant Launch Rate)" value="₹0.00" green />
            <AdviceBreakdown label="IMPS / RazorpayX Gateway Fee (Waived)" value="₹0.00" green />
            <AdviceBreakdown label="Counter Cash Offset / TDS Deduction" value="₹0.00" />
            <AdviceBreakdown label="Total Net Amount Credited via IMPS" value="₹4,820.50" strong />
          </div>
        </section>
        <div className="mx-5 mb-5 flex flex-wrap items-center justify-between gap-3 rounded-panel bg-success-soft px-4 py-3 text-xs text-success-strong sm:mx-6 sm:mb-6">
          <p>✓ System-generated GST settlement advice • Verified against Razorpay Penny-Drop &amp; NPCI UTR IMPS62904831209.</p>
          <p className="whitespace-nowrap font-semibold">29 Oct 2026 · 12:14:09 IST</p>
        </div>
      </Card>
    </div>
  );
}

function AdvicePanel({ title, lead, children }: { title: string; lead: string; children: ReactNode }) {
  return (
    <section className="rounded-panel border border-line bg-surface-soft p-4">
      <h2 className="font-display text-[11px] font-bold uppercase tracking-label text-ink-soft">{title}</h2>
      <p className="mt-2 font-display text-base font-bold text-brand">{lead}</p>
      <div className="mt-3 space-y-2">{children}</div>
    </section>
  );
}

function AdviceLine({ label, value, emphasis = false }: { label: string; value: string; emphasis?: boolean }) {
  return (
    <div className="flex flex-wrap justify-between gap-x-3 gap-y-1 border-t border-line/70 pt-2 text-xs">
      <span className="text-ink-soft">{label}</span>
      <span className={`text-right font-semibold ${emphasis ? "text-success-strong" : "text-ink"}`}>{value}</span>
    </div>
  );
}

function AdviceBreakdown({ label, value, strong = false, green = false }: { label: string; value: string; strong?: boolean; green?: boolean }) {
  return (
    <div className={`flex items-center justify-between gap-3 py-3 ${strong ? "bg-brand-tint/80" : ""}`}>
      <span className={`min-w-0 text-sm ${strong ? "font-bold text-brand" : "text-ink-soft"}`}>{label}</span>
      <span className={`whitespace-nowrap font-display font-bold ${strong ? "text-lg text-brand" : green ? "text-success-strong" : "text-ink"}`}>{value}</span>
    </div>
  );
}
