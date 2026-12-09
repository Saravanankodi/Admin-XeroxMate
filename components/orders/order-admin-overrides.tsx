import { ChevronDown, XCircle } from "lucide-react";
import { Button, Card } from "@/components/ui";
import type { PaymentStatus } from "@/config/status";

export interface OrderAdminOverridesProps {
  paymentStatus: PaymentStatus;
}

export function OrderAdminOverrides({
  paymentStatus,
}: OrderAdminOverridesProps) {
  return (
    <Card className="flex flex-wrap items-center justify-between gap-4 p-4">
      <p className="font-display text-sm font-semibold leading-5 text-ink">
        Quick Admin Overrides:
      </p>

      <div className="flex flex-wrap items-center gap-2">
        <button
          type="button"
          className="inline-flex h-[34px] items-center gap-2 rounded-[12px] border border-line bg-surface-soft px-3 font-display text-xs font-semibold leading-4 tracking-[0.2px] text-ink transition-colors hover:bg-brand-soft focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-primary/40"
        >
          <span>Payment: {paymentStatus}</span>
          <ChevronDown aria-hidden="true" className="size-4 text-ink-muted" />
        </button>

        <Button
          variant="danger"
          leftIcon={<XCircle aria-hidden="true" className="size-3.5" />}
          className="h-[34px] gap-1.5 rounded-[12px] border border-danger px-4 text-xs"
        >
          Cancel Order
        </Button>
      </div>
    </Card>
  );
}
