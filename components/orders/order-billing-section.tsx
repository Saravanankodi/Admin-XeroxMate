import { Receipt } from "lucide-react";
import { formatCurrency } from "@/utils/format";
import type { OrderBilling } from "@/types/domain/order-detail";
import { DetailSection } from "./order-detail-primitives";

export interface OrderBillingSectionProps {
  billing: OrderBilling;
}

function BillingRow({ label, value }: { label: string; value: number }) {
  return (
    <div className="flex items-center justify-between gap-3 py-1">
      <span className="font-display text-[13px] font-medium leading-5 text-ink-soft">
        {label}
      </span>
      <span className="font-body text-[13px] leading-5 text-ink">
        {formatCurrency(value)}
      </span>
    </div>
  );
}

export function OrderBillingSection({ billing }: OrderBillingSectionProps) {
  return (
    <DetailSection title="Billing Breakdown" icon={Receipt}>
      <div className="flex flex-col gap-0.5">
        <BillingRow label="Printing Subtotal" value={billing.printingSubtotal} />
        <BillingRow label="Delivery Fee" value={billing.deliveryFee} />
        <BillingRow
          label="Additional Charges"
          value={billing.additionalCharges}
        />
        <div className="mt-1 flex items-center justify-between gap-3 border-t border-line pt-3">
          <span className="font-display text-base font-semibold leading-6 text-brand">
            Total Order Amount
          </span>
          <span className="font-display text-lg font-bold leading-6 text-success-strong">
            {formatCurrency(billing.total)}
          </span>
        </div>
      </div>
    </DetailSection>
  );
}
