"use client";

import { useMemo, useState } from "react";
import Link from "next/link";
import {
  Banknote,
  Download,
  IndianRupee,
  ShoppingBag,
  WalletCards,
} from "lucide-react";
import { SearchField } from "@/components/forms";
import { Badge, Button, Card } from "@/components/ui";
import { paymentLedgerSummary, paymentTransactions } from "@/lib/mock/payments";
import type { PaymentChannel, PaymentTransaction } from "@/types/domain/payments";
import { downloadCsv } from "@/utils/export-csv";
import { formatCurrency } from "@/utils/format";

export function PaymentsLedgerClient({
  initialChannel = "All Transactions",
}: {
  initialChannel?: "All Transactions" | "All Channels";
}) {
  const [channel, setChannel] = useState<"All Transactions" | "All Channels" | PaymentChannel>(initialChannel);
  const [query, setQuery] = useState("");


  const visible = useMemo(() => {
    const term = query.trim().toLowerCase();
    return paymentTransactions.filter((tx) => {
      if (
        channel !== "All Transactions" &&
        channel !== "All Channels" &&
        tx.channel !== channel
      ) return false;
      if (!term) return true;
      return [tx.orderId, tx.transactionId, tx.customer, tx.shop].some((value) =>
        value.toLowerCase().includes(term),
      );
    });
  }, [channel, query]);

  function exportLedger() {
    downloadCsv(
      "xeroxmate-payments-ledger.csv",
      [
        { header: "Order ID", value: (tx: PaymentTransaction) => tx.orderId },
        { header: "Transaction ID", value: (tx: PaymentTransaction) => tx.transactionId },
        { header: "Customer", value: (tx: PaymentTransaction) => tx.customer },
        { header: "Print Hub", value: (tx: PaymentTransaction) => tx.shop },
        { header: "Channel", value: (tx: PaymentTransaction) => tx.channel },
        { header: "Method", value: (tx: PaymentTransaction) => tx.method },
        { header: "Status", value: (tx: PaymentTransaction) => tx.status },
        { header: "Amount", value: (tx: PaymentTransaction) => tx.amount },
        { header: "Date", value: (tx: PaymentTransaction) => tx.date },
      ],
      visible,
    );
  }

  return (
    <div className="flex flex-col gap-5">
      {channel !== "All Channels" ? (
      <header className="flex flex-wrap items-start justify-between gap-4">
        <div>
          <div className="flex flex-wrap items-center gap-3">
            <h1 className="font-display text-[32px] font-bold leading-10 tracking-heading text-brand">
              Platform Payments &amp; Ledger
            </h1>
            <Badge tone="success" dot>Razorpay Live</Badge>
          </div>
          <p className="mt-1 max-w-4xl text-sm text-ink-soft">
            Inspect every customer UPI payment, counter cash handover, GST invoice, and gateway settlement across the XeroxMate network.
          </p>
        </div>
        <Button
          variant="secondary"
          leftIcon={<Download aria-hidden="true" className="size-4" />}
          onClick={exportLedger}
        >
          Export GST Ledger
        </Button>
        <span className="inline-flex h-10 items-center rounded-nav border border-line bg-surface px-3 font-display text-xs font-semibold text-ink-soft">04/12/2026</span>
      </header>
      ) : null}

      {channel !== "All Channels" ? (
      <div className="grid grid-cols-1 gap-4 sm:grid-cols-2 xl:grid-cols-4">
        <KpiCard label="Total Income" value={paymentLedgerSummary.totalIncome} delta="+14.2% vs last month" inverse className="h-[142px]" />
        <KpiCard label="Online Payment" value={paymentLedgerSummary.onlinePayment} sub="UPI / Razorpay (78.0%)" className="h-[142px]" />
        <KpiCard label="Offline Payments" value={paymentLedgerSummary.offlinePayments} sub="Hub cash & QR (22.0%)" className="h-[142px]" />
        <KpiCard label="Pay Fully" value={paymentLedgerSummary.payFully} sub="100% prepaid online orders" className="h-[142px]" />
      </div>
      ) : null}

      {channel !== "All Channels" ? (
      <div className="grid grid-cols-2 gap-4 lg:grid-cols-5">
        {[
          ["Pay Advance", paymentLedgerSummary.payAdvance, "Upfront booking deposits"],
          ["Pickup Pay", paymentLedgerSummary.pickupPay, "Collected at counter pickup"],
          ["COD", paymentLedgerSummary.cod, "Collected at counter pickup"],
          ["Counter Cash Logged", paymentLedgerSummary.counterCash, "Verified OTP handovers"],
          ["Balance Income", paymentLedgerSummary.balanceIncome, "Pending pickup dues & float"],
        ].map(([label, value, sub]) => (
          <Card key={String(label)} className="h-[128px] p-4">
            <p className="font-display text-xs font-semibold uppercase tracking-label text-ink-soft">{label}</p>
            <p className="mt-2 font-display text-xl font-bold text-brand">{formatCurrency(Number(value))}</p>
            <p className="mt-1 text-xs text-ink-muted">{sub}</p>
          </Card>
        ))}
      </div>
      ) : null}

      <Card className="overflow-hidden">
        <div className="flex flex-wrap items-center gap-3 border-b border-line px-5 py-4">
          <div className="order-1 flex flex-wrap gap-2">
            {(channel === "All Channels" ? (["All Channels", "UPI / Razorpay", "Counter Cash", "Refund"] as const) : (["All Transactions", "UPI / Razorpay", "Counter Cash", "Refund"] as const)).map((item) => (
              <button key={item} type="button" aria-pressed={channel === item} onClick={() => setChannel(item)} className={`rounded-nav px-3 py-2 font-display text-xs font-semibold ${channel === item ? "bg-brand text-white" : "border border-line bg-surface text-ink-soft"}`}>
                {item} ({item === "All Transactions" || item === "All Channels" ? 10 : item === "UPI / Razorpay" ? 4 : 3})
              </button>
            ))}
          </div>
          <SearchField
            value={query}
            onChange={(event) => setQuery(event.target.value)}
            onClear={() => setQuery("")}
            placeholder="Search Order ID, UTR, or Shop..."
            aria-label="Search payment ledger"
            wrapperClassName="order-2 w-full lg:ml-auto lg:max-w-lg"
          />
        </div>
        {channel === "All Channels" ? (
          <div className="grid gap-5 p-5">
            <ChannelLedgerSection
              title="UPI / Razorpay Settlements"
              subtitle="Instant GPay, PhonePe, and Razorpay UPI captures with 0% gateway fee"
              total="₹3,76,669 MTD"
              rows={[
                ["OMX-10022", "Sneha R", "Tamil Printers", "GPay UPI", "₹148.00"],
                ["OMX-10021", "Akash K", "Sri Balaji Xerox", "PhonePe UPI", "₹215.50"],
                ["OMX-10018", "Karthik V", "Madurai Print Hub", "Paytm UPI", "₹120.00"],
                ["OMX-10015", "Divya S", "Cauvery Copy Point", "BHIM / Intent", "₹94.00"],
              ]}
            />
            <ChannelLedgerSection
              title="Counter Cash Handovers"
              subtitle="Offline cash & pickup-pay collections verified via 4-digit pickup OTP"
              total="₹1,06,241 MTD"
              rows={[
                ["OMX-3547", "Saravanan K", "Tamil Printers", "OTP Pending", "₹1.54"],
                ["OMX-3519", "Arjun P", "AK Printer", "OTP #4821", "₹180.00"],
                ["OMX-3498", "Meena N", "Sri Balaji Xerox", "OTP #9104", "₹65.00"],
              ]}
            />
            <ChannelLedgerSection
              title="Customer Refunds & Reversals"
              subtitle="Duplicate UPI reversals and instant XeroxMate Wallet credits"
              total="₹1,420 MTD"
              rows={[
                ["OMX-3612", "Priya M", "Sri Balaji Xerox", "Refund Pending", "₹240.00"],
                ["OMX-3410", "Rahul T", "Tamil Printers", "Refunded", "₹85.00"],
                ["OMX-3385", "Kavya R", "Madurai Print Hub", "Credited", "₹195.00"],
              ]}
            />
          </div>
        ) : (
        <div className="overflow-x-auto">
          <table className="w-full min-w-[1050px] border-collapse text-left">
            <thead className="bg-surface-soft text-[11px] font-bold uppercase tracking-label text-ink">
              <tr>
                <th className="px-5 py-3">Order &amp; Transaction</th>
                <th className="px-4 py-3">Customer</th>
                <th className="px-4 py-3">Print Hub</th>
                <th className="px-4 py-3">UPI App / Mode</th>
                <th className="px-4 py-3">Status</th>
                <th className="px-4 py-3 text-right">Amount</th>
              </tr>
            </thead>
            <tbody>
              {(channel === "All Transactions" ? visible.slice(0, 3) : visible).map((tx) => (
                <tr key={tx.id} className="h-[82px] border-b border-line last:border-0">
                  <td className="px-5 py-3">
                    <p className="font-display text-sm font-bold text-brand">#{tx.orderId}</p>
                    <p className="mt-1 font-mono text-xs text-ink-muted">{tx.transactionId}</p>
                    <p className="mt-1 text-xs text-ink-muted">{tx.time}</p>
                  </td>
                  <td className="px-4 py-3 font-display text-sm font-semibold text-ink">{tx.customer}</td>
                  <td className="px-4 py-3 text-sm text-ink-soft">{tx.shop}</td>
                  <td className="px-4 py-3 text-sm text-ink-soft">{tx.method}</td>
                  <td className="px-4 py-3">
                    <Badge tone={tx.status === "Balance Due" ? "warning" : tx.status.includes("Refund") ? "danger" : "success"}>
                      {tx.status}
                    </Badge>
                  </td>
                  <td className="px-4 py-3 text-right">
                    <p className="font-display text-sm font-bold text-brand">
                      {formatCurrency(tx.amount, tx.amount < 10 ? { minimumFractionDigits: 2, maximumFractionDigits: 2 } : undefined)}
                    </p>
                    {tx.channel === "UPI / Razorpay" ? (
                      <Link
                        href={`/payments/${encodeURIComponent(tx.id)}`}
                        className="mt-1 inline-flex text-xs font-bold text-primary"
                      >
                        View Details
                      </Link>
                    ) : null}
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
        )}
      </Card>
    </div>
  );
}

function ChannelLedgerSection({
  title,
  subtitle,
  total,
  rows,
}: {
  title: string;
  subtitle: string;
  total: string;
  rows: string[][];
}) {
  const columns =
    title.startsWith("UPI")
      ? ["Order & Razorpay TXN", "Customer", "Print Hub", "UPI App / Mode", "Pay Type", "Status", "Amount"]
      : title.startsWith("Counter")
        ? ["Order & OTP Log", "Customer", "Print Hub", "Collection Type", "Status", "Amount"]
        : ["Refund & Ticket ID", "Customer", "Print Hub", "Refund Channel", "Status", "Amount"];

  return (
    <Card className="overflow-hidden">
      <div className="flex items-start justify-between gap-4 border-b border-line px-5 py-4">
        <div>
          <p className="font-display text-[22px] font-bold leading-7 text-brand">{title}</p>
          <p className="mt-1 text-sm text-ink-muted">{subtitle}</p>
        </div>
        <p className="whitespace-nowrap font-mono text-lg font-bold text-success-strong">{total}</p>
      </div>
      <div className="overflow-x-auto">
        <table className="w-full min-w-[900px] border-collapse text-left">
          <thead className="bg-surface-soft text-[11px] font-bold uppercase tracking-label text-ink">
            <tr>
              {columns.map((column) => (
                <th key={column} className="px-5 py-3">{column}</th>
              ))}
            </tr>
          </thead>
          <tbody>
            {rows.map((row) => (
              <tr key={row.join("-")} className="h-[82px] border-b border-line last:border-0">
                {title.startsWith("UPI") ? (
                  <>
                    <td className="px-5 py-3"><p className="font-bold text-brand">#{row[0]}</p><p className="mt-1 text-xs text-ink-muted">pay_{row[0]}</p></td>
                    <td className="px-5 py-3 text-sm text-ink">{row[1]}</td>
                    <td className="px-5 py-3 text-sm text-ink">{row[2]}</td>
                    <td className="px-5 py-3 text-sm text-ink">{row[3]}</td>
                    <td className="px-5 py-3"><Badge tone={row[0] === "OMX-10018" ? "brand" : "success"}>{row[0] === "OMX-10018" ? "Pay Advance (40%)" : "Pay Fully"}</Badge></td>
                    <td className="px-5 py-3"><Badge tone="success">Auto-Settled</Badge></td>
                    <td className="px-5 py-3 text-right font-bold text-success-strong">{row[4]}</td>
                  </>
                ) : title.startsWith("Counter") ? (
                  <>
                    <td className="px-5 py-3"><p className="font-bold text-brand">#{row[0]}</p><p className="mt-1 text-xs text-ink-muted">{row[3]}</p></td>
                    <td className="px-5 py-3 text-sm text-ink">{row[1]}</td>
                    <td className="px-5 py-3 text-sm text-ink">{row[2]}</td>
                    <td className="px-5 py-3 text-sm text-ink">{row[3].includes("OTP") ? "Pickup Pay (Balance)" : "Pay at Counter"}</td>
                    <td className="px-5 py-3"><Badge tone={row[0] === "OMX-3547" ? "warning" : "success"}>{row[0] === "OMX-3547" ? "Balance Due" : "OTP Verified"}</Badge></td>
                    <td className="px-5 py-3 text-right font-bold text-brand">{row[4]}</td>
                  </>
                ) : (
                  <>
                    <td className="px-5 py-3"><p className="font-bold text-brand">#{row[0]} • TK-{row[0].slice(-4)}</p><p className="mt-1 text-xs text-ink-muted">{row[3]}</p></td>
                    <td className="px-5 py-3 text-sm text-ink">{row[1]}</td>
                    <td className="px-5 py-3 text-sm text-ink">{row[2]}</td>
                    <td className="px-5 py-3 text-sm text-ink">{row[3]}</td>
                    <td className="px-5 py-3"><Badge tone={row[3] === "Refund Pending" ? "warning" : "success"}>{row[3]}</Badge></td>
                    <td className="px-5 py-3 text-right font-bold text-danger-strong">{row[4]}</td>
                  </>
                )}
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </Card>
  );
}

function KpiCard({
  label,
  value,
  sub,
  delta,
  inverse = false,
  className,
}: {
  label: string;
  value: number;
  sub?: string;
  delta?: string;
  inverse?: boolean;
  className?: string;
}) {
  return (
    <Card className={`${inverse ? "border-brand bg-brand p-5 text-white" : "p-5"} ${className ?? "h-[142px]"}`}>
      <div className="flex h-full items-start justify-between">
        <div>
          <p className={`font-display text-sm font-semibold ${inverse ? "text-brand-tint" : "text-ink-soft"}`}>{label}</p>
          <p className={`mt-3 font-display text-3xl font-bold ${inverse ? "text-white" : "text-brand"}`}>
            {formatCurrency(value)}
          </p>
          <p className={`mt-2 text-xs ${inverse ? "text-brand-tint" : "text-ink-muted"}`}>
            {delta ?? sub}
          </p>
        </div>
        <span className={inverse ? "text-white" : "text-primary"}>
          {label === "Total Income" ? <IndianRupee className="size-5" /> : label === "Online Payment" ? <WalletCards className="size-5" /> : label === "Offline Payments" ? <Banknote className="size-5" /> : <ShoppingBag className="size-5" />}
        </span>
      </div>
    </Card>
  );
}
