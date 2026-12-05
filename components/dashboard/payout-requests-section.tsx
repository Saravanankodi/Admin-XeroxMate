import { Column, DataTable } from "@/components/data";
import { Badge, ButtonLink, InlineLink, SectionCard } from "@/components/ui";
import { payoutRequests, payoutSummary } from "@/lib/mock/dashboard";
import { formatCurrency } from "@/utils/format";
import type { PayoutRequest } from "@/types/domain/payout";

const columns: Column<PayoutRequest>[] = [
  {
    id: "request",
    header: "Request ID",
    cell: (row) => (
      <span className="font-display text-[13px] font-semibold leading-[18px] text-brand">
        {row.id}
      </span>
    ),
  },
  {
    id: "hub",
    header: "Merchant Hub",
    cell: (row) => (
      <span className="font-body text-sm leading-5 text-ink">
        {row.merchantHub}
      </span>
    ),
  },
  {
    id: "bank",
    header: "Bank / IFSC",
    minWidth: "13rem",
    cell: (row) => (
      <div className="flex flex-col">
        <span className="font-body text-[13px] leading-5 text-ink">
          {row.bankName} {row.accountMask}
        </span>
        <span className="font-body text-[11px] leading-4 text-ink-muted">
          IFSC: {row.ifsc}
        </span>
      </div>
    ),
  },
  {
    id: "amount",
    header: "Amount",
    cell: (row) => (
      <span className="whitespace-nowrap font-body text-sm leading-5 text-brand">
        {formatCurrency(row.amount)}
      </span>
    ),
  },
  {
    id: "action",
    header: "Action",
    cell: () => (
      <ButtonLink href="/payout-requests" size="xs">
        Release Payout
      </ButtonLink>
    ),
  },
];

export function PayoutRequestsSection() {
  return (
    <SectionCard
      title="New Payout Requests"
      badge={
        <Badge
          tone="info"
          className="bg-primary px-2.5 py-0.5 font-body text-xs leading-[14px] tracking-[0.3px] text-white"
        >
          {payoutSummary.queued} Queued • {formatCurrency(payoutSummary.total)}
        </Badge>
      }
      action={<InlineLink href="/payout-requests">Open payout queue</InlineLink>}
    >
      <DataTable
        columns={columns}
        rows={payoutRequests}
        getRowKey={(row) => row.id}
        caption="New payout requests"
      />
    </SectionCard>
  );
}
