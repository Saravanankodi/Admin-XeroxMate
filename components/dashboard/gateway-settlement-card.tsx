import { ArrowUpRight } from "lucide-react";
import { ButtonLink, Card, Progress } from "@/components/ui";
import {
  settlementChannels,
  settlementOnlineShare,
} from "@/lib/mock/dashboard";
import { formatCurrency } from "@/utils/format";

export function GatewaySettlementCard() {
  const [upi, cash] = settlementChannels;

  return (
    <Card className="flex flex-col gap-[15px] p-4">
      <div className="flex items-center justify-between gap-2">
        <h3 className="font-display text-lg font-bold leading-6 text-brand">
          Gateway Settlement Split
        </h3>
        <ArrowUpRight aria-hidden="true" className="size-4 text-primary" />
      </div>

      <div className="flex flex-col gap-2">
        <div className="flex items-baseline justify-between gap-3">
          <span className="font-body text-[13px] leading-5 text-ink-soft">
            {upi.label}
          </span>
          <span className="font-display text-[22px] font-bold leading-7 tracking-heading text-brand">
            {formatCurrency(upi.amount)}
          </span>
        </div>
        <Progress
          value={upi.share}
          tone="brand"
          label="UPI settlement share"
          className="h-2.5 bg-brand-soft"
        />
        <div className="flex items-center justify-between gap-3">
          <span className="font-body text-xs leading-4 tracking-[0.1px] text-ink-muted">
            {formatCurrency(cash.amount)} {cash.label}
          </span>
          <span className="font-body text-[11px] leading-[14px] tracking-[0.3px] text-success-strong">
            {settlementOnlineShare}% online
          </span>
        </div>
      </div>

      <ButtonLink
        href="/payments"
        variant="secondary"
        size="xs"
        className="h-8 w-full"
      >
        Open Payment Ledger
      </ButtonLink>
    </Card>
  );
}
