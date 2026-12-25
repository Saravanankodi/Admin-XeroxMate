"use client";

import { useState } from "react";
import { useRouter } from "next/navigation";
import Link from "next/link";
import { ArrowLeft } from "lucide-react";
import { Avatar, Badge, Button, Card } from "@/components/ui";
import type { PayoutRequest } from "@/types/domain/payments";
import { shopkeeperRecords } from "@/lib/mock/shopkeepers-admin";
import { formatCurrency } from "@/utils/format";

export function PayoutDetailClient({ request }: { request: PayoutRequest }) {
  const router = useRouter();
  const [sms, setSms] = useState(true);
  const [advice, setAdvice] = useState(true);
  const [notice, setNotice] = useState("");
  const hub = shopkeeperRecords.find((item) => item.name === request.shopName);

  function release() {
    router.push(`/payout-requests/${encodeURIComponent(request.id)}/released`);
  }

  return (
    <div className="flex flex-col gap-5">
      <header className="flex flex-wrap items-start justify-between gap-4">
        <div>
          <h1 className="font-display text-3xl font-bold tracking-heading text-brand">
            Approve Payout {request.id}
          </h1>
          <p className="mt-2 text-sm text-ink-soft">
            Release instant T+0 IMPS settlement of {formatCurrency(request.amount, { minimumFractionDigits: 2, maximumFractionDigits: 2 })} to {request.shopName}
            ({request.bankName} •••• {request.accountSuffix}).
          </p>
          <div className="mt-2 flex gap-2">
            <Badge tone="success">KYC Verified</Badge>
            <Badge tone="brand">Ready to Release</Badge>
          </div>
        </div>
        <Link href="/payout-requests" className="inline-flex h-10 items-center gap-2 rounded-nav border border-line px-3 font-display text-xs font-bold text-primary">
          <ArrowLeft aria-hidden="true" className="size-4" /> Back to Payout Requests
        </Link>
      </header>

      <div className="grid gap-5 xl:grid-cols-[1.25fr_0.75fr]">
        <div className="flex flex-col gap-5">
          <Card className="p-5">
            <div className="flex items-center justify-between gap-3"><h2 className="font-display text-sm font-bold uppercase tracking-label text-brand">Settlement Audit ({request.orders} Orders)</h2><Badge tone="brand">0% Commission</Badge></div>
            <div className="mt-4 grid grid-cols-1 gap-3 sm:grid-cols-3">
              <PayoutMetric label="Gross Earnings" value={formatCurrency(request.amount, { minimumFractionDigits: 2, maximumFractionDigits: 2 })} />
              <PayoutMetric label="Main Balance" value="₹500.00" />
              <PayoutMetric label="Net IMPS Release" value={formatCurrency(Math.max(request.amount - 500, 0), { minimumFractionDigits: 2, maximumFractionDigits: 2 })} strong />
            </div>
          </Card>

          <Card className="p-5">
            <div className="flex items-center justify-between gap-3 border-b border-line pb-4">
              <h2 className="font-display text-sm font-bold uppercase tracking-label text-ink-muted">IMPS Dispatch &amp; Authorization</h2>
              <p className="mt-3 font-display text-xs font-bold uppercase tracking-label text-ink-muted">RazorpayX T+0 Node</p>
            </div>
            <h2 className="font-display text-sm font-bold uppercase my-3 tracking-label text-brand">Settlement Advice Note (Shown in Merchant Wallet)</h2>
            <div className="flex  rounded-panel border border-primary/15 bg-brand-tint/30 items-center justify-start p-3">
              <p className=" font-body text-xs font-normal  tracking-label text-black">
                Batch PAY-904 cleared — 34 completed campus print orders verified with 0%
                commission.</p>
            </div>
            <label className="mt-4 flex gap-2 text-sm text-ink-soft">
              <input type="checkbox" checked={sms} onChange={(event) => setSms(event.target.checked)} />
              Send UTR confirmation via SMS &amp; Merchant App
            </label>
            <label className="mt-3 flex gap-2 text-sm text-ink-soft">
              <input type="checkbox" checked={advice} onChange={(event) => setAdvice(event.target.checked)} />
              Generate GST-compliant settlement advice PDF
            </label>
            <div className="mt-5 flex flex-wrap gap-3">
              <Button variant="secondary" onClick={() => setNotice("Payout moved to On Hold in local mock state.")}>Put on Hold</Button>
              <Button className="flex-1" onClick={release}>Confirm &amp; Release {formatCurrency(request.amount, { minimumFractionDigits: 2, maximumFractionDigits: 2 })} IMPS</Button>
            </div>

            {notice ? <p role="status" className="mt-3 rounded-panel bg-warning-soft px-3 py-2 text-xs text-warning-strong">{notice}</p> : null}
          </Card>
        </div>

        <div className="flex flex-col gap-5">
          <Card className="p-5">
            <div className="flex items-center justify-between">
              <h2 className="font-display text-sm font-bold uppercase tracking-label text-brand">Beneficiary Bank &amp; KYC</h2>
              {hub ? <Link href={`/shopkeepers/${encodeURIComponent(hub.id)}`} className=" inline-flex text-xs font-bold text-primary">View Hub</Link> : <p className="mt-4 text-xs text-ink-muted">Hub profile unavailable in local data.</p>}</div>
            <div className="mt-4 flex items-center gap-3">
              <Avatar name={request.shopName} size="md" tone="brand" />
              <div>
                <p className="font-display text-lg font-bold text-brand">{request.shopName}</p>
                <p className="text-xs text-ink-muted">HUB-{request.hubCode} • Owner: {request.ownerName}</p>
              </div>
            </div>
            <div className="mt-4 space-y-3 text-sm rounded-panel border border-primary/15 bg-brand-tint/30 p-3">
              <PayoutInfo label="Bank Name" value={request.bankName} />
              <PayoutInfo label="Account Number" value={`•••• •••• ${request.accountSuffix}`} />
              <PayoutInfo label="IFSC Code" value={request.ifsc} />
              <PayoutInfo label="Penny-Drop Match" value="100% Match" green />
            </div>
          </Card>

          <Card className="p-5">
            <h2 className="font-display text-sm font-bold uppercase tracking-label text-brand">Pre-Dispatch Gateway Checks</h2>
            <div className="mt-4 space-y-3 text-sm rounded-panel border border-primary/15 bg-brand-tint/30 p-3">
              <PayoutInfo label="Escrow Pool Balance" value="₹64,120.00 (OK)" green />
              <PayoutInfo label="Counter Cash Offset" value="₹0.00 Due" green />
              <PayoutInfo label="Open Disputes" value="0 Active" green />
            </div>

          </Card>
        </div>
      </div>
    </div>
  );
}

function PayoutMetric({ label, value, strong = false, green = false }: { label: string; value: string; strong?: boolean; green?: boolean }) {
  return (
    <div className={`rounded-panel border p-4 ${strong ? "border-primary bg-primary/5" : green ? "border-success/20 bg-success-soft" : "border-line bg-surface-soft"}`}>
      <p className="text-xs text-ink-muted">{label}</p>
      <p className={`mt-2 font-display text-xl font-bold ${strong ? "text-primary" : green ? "text-success-strong" : "text-brand"}`}>{value}</p>
    </div>
  );
}

function PayoutInfo({ label, value, green = false }: { label: string; value: string; green?: boolean }) {
  return (
    <div className="flex items-center justify-between">
      <span className="text-ink-muted">{label}</span>
      <span className={`font-semibold ${green ? "text-success-strong" : "text-ink"}`}>{value}</span>
    </div>
  );
}
