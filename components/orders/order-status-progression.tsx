import { Check } from "lucide-react";
import { DetailSection } from "./order-detail-primitives";
import { cn } from "@/lib/cn";
import type { OrderTimelineStep } from "@/types/domain/order-detail";

export interface OrderStatusProgressionProps {
  timeline: OrderTimelineStep[];
}

export function OrderStatusProgression({
  timeline,
}: OrderStatusProgressionProps) {
  return (
    <DetailSection title="Order Status Progression">
      <div className="grid grid-cols-2 gap-2 sm:grid-cols-4 xl:grid-cols-7">
        {timeline.map((step, index) => {
          const isUpcoming = step.state === "upcoming";

          return (
            <div
              key={step.status}
              className={cn(
                "flex min-h-[118px] flex-col items-center justify-center gap-1.5 rounded-panel border p-3 text-center",
                step.state === "active" && "border-primary bg-brand-tint",
                step.state === "complete" &&
                  "border-success/30 bg-success-soft",
                isUpcoming && "border-line bg-surface-soft",
              )}
            >
              <span
                className={cn(
                  "inline-flex size-7 shrink-0 items-center justify-center rounded-full font-display text-[11px] font-semibold leading-[14px] tracking-[0.3px]",
                  isUpcoming
                    ? "bg-brand-soft text-ink-soft"
                    : "bg-success text-white",
                )}
              >
                {isUpcoming ? (
                  index + 1
                ) : (
                  <Check aria-hidden="true" className="size-3.5" strokeWidth={2.5} />
                )}
              </span>
              <span
                className={cn(
                  "font-display text-sm font-semibold leading-5",
                  isUpcoming ? "text-ink-soft" : "text-brand",
                )}
              >
                {step.status}
              </span>
              {step.timestamp ? (
                <span className="font-body text-xs leading-4 tracking-[0.1px] text-ink-soft">
                  {step.timestamp}
                </span>
              ) : null}
            </div>
          );
        })}
      </div>
    </DetailSection>
  );
}
