import { ArrowLeft } from "lucide-react";
import { Badge, ButtonLink } from "@/components/ui";
import { getStatusStyle, orderStatusStyles } from "@/config/status";
import type { OrderStatus } from "@/config/status";

export interface OrderDetailHeaderProps {
  id: string;
  status: OrderStatus;
  placedAt: string;
}

export function OrderDetailHeader({
  id,
  status,
  placedAt,
}: OrderDetailHeaderProps) {
  const style = getStatusStyle(orderStatusStyles, status);

  return (
    <header className="flex flex-wrap items-center justify-between gap-4 border-b border-line pb-4">
      <div className="flex flex-col gap-1">
        <div className="flex flex-wrap items-center gap-2">
          <h1 className="font-display text-[28px] font-bold leading-9 tracking-heading text-brand">
            {id}
          </h1>
          <Badge
            tone={style.tone}
            className="bg-brand-tint px-2.5 py-0.5 font-display text-xs font-semibold leading-[14px] tracking-[0.3px] text-primary"
          >
            {style.label}
          </Badge>
        </div>
        <p className="font-body text-[13px] leading-5 text-ink-soft">
          Placed on {placedAt}
        </p>
      </div>

      <ButtonLink
        href="/orders"
        variant="secondary"
        leftIcon={<ArrowLeft aria-hidden="true" className="size-4" />}
        className="h-9 rounded-[12px] border border-line bg-surface px-4 text-[13px] text-brand"
      >
        Back to Orders
      </ButtonLink>
    </header>
  );
}
