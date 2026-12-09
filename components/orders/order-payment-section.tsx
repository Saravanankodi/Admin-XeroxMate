import { Wallet } from "lucide-react";
import { Badge } from "@/components/ui";
import { getStatusStyle, paymentStatusStyles } from "@/config/status";
import { formatCurrency } from "@/utils/format";
import type { OrderPayment } from "@/types/domain/order-detail";
import { DetailSection, SectionLink } from "./order-detail-primitives";

export interface OrderPaymentSectionProps {
  payment: OrderPayment;
}

function PaymentMetric({
  label,
  value,
  valueClassName,
}: {
  label: string;
  value: string;
  valueClassName: string;
}) {
  return (
    <div className="flex flex-col gap-1">
      <span className="font-display text-xs font-medium leading-4 tracking-[0.1px] text-ink-soft">
        {label}
      </span>
      <span
        className={`font-display text-base font-semibold leading-6 ${valueClassName}`}
      >
        {value}
      </span>
    </div>
  );
}

export function OrderPaymentSection({ payment }: OrderPaymentSectionProps) {
  const style = getStatusStyle(paymentStatusStyles, payment.status);

  return (
    <DetailSection
      title="Payment Information"
      icon={Wallet}
      action={<SectionLink href="/payments">View in Payments</SectionLink>}
    >
      <div className="flex flex-col gap-4">
        <div className="grid grid-cols-2 gap-4 border-b border-line pb-4 lg:grid-cols-4">
          <PaymentMetric
            label="Total Amount"
            value={formatCurrency(payment.totalAmount)}
            valueClassName="text-brand"
          />
          <PaymentMetric
            label="Amount Paid"
            value={formatCurrency(payment.amountPaid)}
            valueClassName="text-success-strong"
          />
          <PaymentMetric
            label="Balance Due"
            value={formatCurrency(payment.balanceDue)}
            valueClassName="text-warning-strong"
          />
          <div className="flex flex-col gap-1">
            <span className="font-display text-xs font-medium leading-4 tracking-[0.1px] text-ink-soft">
              Payment Status
            </span>
            <Badge
              tone={style.tone}
              className="w-fit px-2.5 py-1 font-display text-[11px] font-semibold leading-[14px] tracking-[0.3px]"
            >
              {style.label}
            </Badge>
          </div>
        </div>

        {!payment.hasRecord ? (
          <p className="font-body text-xs leading-4 tracking-[0.1px] text-ink-soft">
            No linked payment record yet.
          </p>
        ) : null}
      </div>
    </DetailSection>
  );
}
