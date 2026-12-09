import { PackageCheck } from "lucide-react";
import { Badge } from "@/components/ui";
import type { OrderPickup } from "@/types/domain/order-detail";
import { DetailSection } from "./order-detail-primitives";

export interface OrderPickupSectionProps {
  pickup: OrderPickup;
}

export function OrderPickupSection({ pickup }: OrderPickupSectionProps) {
  return (
    <DetailSection
      title="Pickup & Fulfillment Information"
      icon={PackageCheck}
      action={
        <>
          <Badge
            tone="brand"
            className="bg-brand-tint px-2.5 py-0.5 font-display text-[11px] font-bold leading-[14px] tracking-[0.3px] text-brand"
          >
            {pickup.method === "Pickup" ? "Counter Pickup" : "Home Delivery"}
          </Badge>
          <Badge
            tone="success"
            className="bg-success-soft px-2.5 py-1 font-display text-[11px] font-medium leading-4 tracking-[0.3px] text-success-strong"
          >
            PIN: {pickup.pin}
          </Badge>
        </>
      }
    >
      <div className="grid gap-4 md:grid-cols-3">
        <div className="flex flex-col gap-0.5 rounded-panel border border-line bg-surface-soft p-3">
          <span className="font-display text-xs font-semibold uppercase leading-[14px] tracking-[0.55px] text-ink-soft">
            Pickup Hub Counter
          </span>
          <span className="font-display text-sm font-semibold leading-5 text-brand">
            {pickup.hubName}
          </span>
          <span className="font-body text-xs leading-4 tracking-[0.1px] text-ink-soft">
            {pickup.counter}
          </span>
        </div>

        <div className="flex flex-col gap-0.5 rounded-panel border border-line bg-surface-soft p-3">
          <span className="font-display text-xs font-semibold uppercase leading-[14px] tracking-[0.55px] text-ink-soft">
            Estimated Ready Window
          </span>
          <span className="font-display text-sm font-semibold leading-5 text-ink">
            {pickup.readyWindow}
          </span>
          <span className="font-body text-xs leading-4 tracking-[0.1px] text-ink-soft">
            {pickup.turnaround}
          </span>
        </div>

        <div className="flex flex-col gap-1 rounded-panel border border-line bg-surface-soft p-3">
          <span className="font-display text-xs font-semibold uppercase leading-[14px] tracking-[0.55px] text-ink-soft">
            Verification Instructions
          </span>
          <span className="font-body text-xs leading-4 tracking-[0.1px] text-ink">
            {pickup.instructions}
          </span>
        </div>
      </div>
    </DetailSection>
  );
}
