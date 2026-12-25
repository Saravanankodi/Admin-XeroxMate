"use client";

import { useState } from "react";
import Link from "next/link";
import { ArrowLeft, Building2, Landmark, UserRound } from "lucide-react";
import { Avatar, Badge, Button, Card } from "@/components/ui";

export function RefundClient({ transactionId }: { transactionId: string }) {
  const [amount, setAmount] = useState("1.50");
  const [reason, setReason] = useState("Hub Settlement Impact (PAY-901)");
  const [sms, setSms] = useState(true);
  const [updateStatus, setUpdateStatus] = useState(true);
  const [notice, setNotice] = useState("");

  function confirmRefund() {
    const value = Number(amount);
    if (!Number.isFinite(value) || value <= 0 || !/^\d+(\.\d{1,2})?$/.test(amount)) {
      setNotice("Enter a positive refund amount with at most two decimal places.");
      return;
    }
    setNotice(`Mock refund of ₹${amount} prepared. No backend or wallet transaction occurred.`);
  }

  return (
    <div className="flex flex-col gap-5">
      <header className="flex flex-wrap items-start justify-between gap-4">
        <div>
          <h1 className="font-display text-3xl font-bold tracking-heading text-brand">Issue Order Refund</h1>
          <p className="mt-2 text-sm text-ink-soft">
            Issue a full, partial, or goodwill refund to Saravanan K for order #XM-9028-TN
            (SaravananK(UIUX).pdf • Tamil Printers).
          </p>
        </div>
        <div className="flex gap-2">
          <Link href="/orders" className="inline-flex h-10 items-center gap-2 rounded-nav border border-line px-3 font-display text-xs font-bold text-primary">
            <ArrowLeft aria-hidden="true" className="size-4" /> View Order #XM-9028-TN
          </Link>
          <Link href={`/payments/${encodeURIComponent(transactionId)}`} className="inline-flex h-10 items-center rounded-nav border border-line px-3 font-display text-xs font-bold text-primary">
            Back to Payment
          </Link>
        </div>
      </header>

      <div className="grid gap-5 xl:grid-cols-[1.05fr_0.95fr]">
        <Card className="p-5">
          <h2 className="font-display text-sm font-bold uppercase tracking-label text-brand">Refund Destination &amp; Amount</h2>
          <div className="mt-4 grid gap-3 sm:grid-cols-2">
            <button type="button" className="rounded-panel border-2 border-primary bg-primary/5 p-4 text-left">
              <div className="flex items-center gap-3">
                <span className="flex size-10 items-center justify-center rounded-panel bg-primary text-white">₹</span>
                <div>
                  <p className="font-display text-sm font-bold text-brand">Customer UPI</p>
                  <p className="mt-1 text-xs text-ink-muted">saravanan.k@okicici • Instant</p>
                </div>
              </div>
            </button>
            <button type="button" className="rounded-panel border border-line p-4 text-left">
              <div className="flex items-center gap-3">
                <Landmark aria-hidden="true" className="size-10 rounded-panel bg-surface-soft p-2 text-primary" />
                <div>
                  <p className="font-display text-sm font-bold text-brand">Customer Bank Account</p>
                  <p className="mt-1 text-xs text-ink-muted">SBI •••• 4821 • SBIN0001428</p>
                </div>
              </div>
            </button>
          </div>
          <p className="mt-4 text-sm font-bold text-ink-muted">Paid: ₹1.50 (Instant UPI)</p>
          <div className="mt-4 flex flex-wrap gap-2">
            <button type="button" onClick={() => setAmount("1.50")} className={`rounded-nav px-3 py-2 text-xs font-bold ${amount === "1.50" ? "bg-brand text-white" : "border border-line text-primary"}`}>Full ₹1.50</button>
            <button type="button" onClick={() => setAmount("0.75")} className={`rounded-nav px-3 py-2 text-xs font-bold ${amount === "0.75" ? "bg-brand text-white" : "border border-line text-primary"}`}>Half ₹0.75</button>
            <button type="button" onClick={() => setAmount("10.00")} className={`rounded-nav px-3 py-2 text-xs font-bold ${amount === "10.00" ? "bg-brand text-white" : "border border-line text-primary"}`}>+₹10 Goodwill</button>
          </div>

          <div className="mt-5">
            <label className="text-xs font-bold uppercase tracking-label text-ink-muted">Refund Amount (INR)</label>
            <div className="mt-2 flex h-12 items-center rounded-panel border border-line px-3">
              <span className="mr-2 font-display text-lg font-bold text-ink">₹</span>
              <input
                value={amount}
                onChange={(event) => setAmount(event.target.value)}
                inputMode="decimal"
                aria-label="Refund amount"
                className="w-full bg-transparent font-display text-lg font-bold outline-none"
              />
            </div>
          </div>

          <div className="mt-5">
            <label className="text-xs font-bold uppercase tracking-label text-ink-muted">Refund Reason</label>
            <select
              value={reason}
              onChange={(event) => setReason(event.target.value)}
              className="mt-2 h-11 w-full rounded-panel border border-line bg-surface px-3 text-sm"
            >
              <option>Hub Settlement Impact (PAY-901)</option>
              <option>Order Cancelled Before Print</option>
              <option>Deduct from Next Payout</option>
            </select>
          </div>

          <div className="mt-5">
            <label className="text-xs font-bold uppercase tracking-label text-ink-muted">Note to Customer</label>
            <textarea
              defaultValue="Refund for order #XM-9028-TN (SaravananK(UIUX).pdf) at Tamil Printers. Credited to your XeroxMate Wallet for instant use."
              className="mt-2 h-24 w-full resize-none rounded-panel border border-line p-3 text-sm outline-none focus:ring-2 focus:ring-primary/40"
            />
          </div>

          <label className="mt-4 flex items-start gap-2 text-sm text-ink-soft">
            <input type="checkbox" checked={sms} onChange={(event) => setSms(event.target.checked)} />
            Send instant SMS &amp; Email confirmation to Saravanan K
          </label>
          <label className="mt-3 flex items-start gap-2 text-sm text-ink-soft">
            <input type="checkbox" checked={updateStatus} onChange={(event) => setUpdateStatus(event.target.checked)} />
            Update transaction pay_Rzp99412A status to Refunded
          </label>

          <div className="mt-5 flex gap-3">
            <Link href={`/payments/${encodeURIComponent(transactionId)}`} className="inline-flex items-center justify-center rounded-nav border border-line px-4 text-sm font-bold text-primary">Cancel</Link>
            <Button className="flex-1" onClick={confirmRefund}>Confirm ₹{amount}</Button>
          </div>
          {notice ? <p role="status" className="mt-3 rounded-panel bg-warning-soft px-3 py-2 text-xs text-warning-strong">{notice}</p> : null}
        </Card>

        <div className="flex flex-col gap-5">
          <Card className="p-5">
            <h2 className="font-display text-sm font-bold uppercase tracking-label text-brand">Customer UPI &amp; Bank Details</h2>
            <div className="mt-4 flex items-center gap-3">
              <Avatar name="Saravanan K" size="md" tone="brand" />
              <div>
                <p className="font-display text-lg font-bold text-brand">SK</p>
                <p className="text-xs text-ink-muted">Verified UPI ID</p>
              </div>
              <Badge tone="success" className="ml-auto">Verified</Badge>
            </div>
            <div className="mt-4 space-y-3 text-sm">
              <RefundInfo icon={UserRound} label="Customer UPI" value="saravanan.k@okicici • Instant" />
              <RefundInfo icon={Building2} label="Bank Name" value="State Bank of India" />
              <RefundInfo icon={Landmark} label="Account Number" value="XXXX XXXX 4821" />
              <RefundInfo icon={Landmark} label="IFSC Code" value="SBIN0001428" />
              <RefundInfo icon={UserRound} label="Refund Amount" value={`₹${amount}`} />
            </div>
          </Card>

          <Card className="p-5">
            <h2 className="font-display text-sm font-bold uppercase tracking-label text-brand">Linked Order &amp; Txn Audit</h2>
            <div className="mt-4 grid grid-cols-2 gap-4 text-sm">
              <div><p className="text-xs text-ink-muted">Order ID</p><p className="mt-1 font-bold text-brand">#XM-9028-TN</p></div>
              <div><p className="text-xs text-ink-muted">Document</p><p className="mt-1 text-ink-soft">1 File(s)</p></div>
              <div><p className="text-xs text-ink-muted">Razorpay Txn ID</p><p className="mt-1 text-ink-soft">{transactionId === "XM-9028-TN" ? "pay_Rzp99412A" : transactionId}</p></div>
              <div><p className="text-xs text-ink-muted">Original Mode</p><p className="mt-1 text-ink-soft">Pay Full</p></div>
              <div className="col-span-2"><p className="text-xs text-ink-muted">Print Hub</p><p className="mt-1 font-semibold text-brand">Tamil Printers (PAY-901)</p></div>
            </div>
            <div className="mt-4 flex justify-between">
              <Link href="/payments" className="text-xs font-bold text-primary">View Ledger</Link>
              <Link href="/customers" className="text-xs font-bold text-primary">View Profile</Link>
            </div>
          </Card>
        </div>
      </div>
    </div>
  );
}

function RefundInfo({ icon: Icon, label, value }: { icon: typeof UserRound; label: string; value: string }) {
  return (
    <div className="flex items-center gap-2">
      <Icon aria-hidden="true" className="size-4 text-primary" />
      <span className="text-ink-soft">{label}</span>
      <span className="ml-auto font-semibold text-ink">{value}</span>
    </div>
  );
}
