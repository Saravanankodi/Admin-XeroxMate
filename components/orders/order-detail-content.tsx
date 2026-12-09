import { getOrderDetail } from "@/lib/mock/order-detail";
import { OrderAdminOverrides } from "./order-admin-overrides";
import { OrderBillingSection } from "./order-billing-section";
import { OrderDetailHeader } from "./order-detail-header";
import { OrderDocumentsSection } from "./order-documents-section";
import { OrderPartiesSection } from "./order-parties-section";
import { OrderPaymentSection } from "./order-payment-section";
import { OrderPickupSection } from "./order-pickup-section";
import { OrderStatusProgression } from "./order-status-progression";

export interface OrderDetailContentProps {
  params: Promise<{ id: string }>;
}

export async function OrderDetailContent({
  params,
}: OrderDetailContentProps) {
  const { id } = await params;
  const order = getOrderDetail(id);

  return (
    <div className="flex flex-col gap-3">
      <OrderDetailHeader
        id={order.id}
        status={order.status}
        placedAt={order.placedAt}
      />
      <OrderStatusProgression timeline={order.timeline} />
      <OrderAdminOverrides paymentStatus={order.payment.status} />
      <OrderPartiesSection
        customer={order.customer}
        shopkeeper={order.shopkeeper}
      />
      <OrderPickupSection pickup={order.pickup} />
      <OrderDocumentsSection documents={order.documents} />
      <OrderBillingSection billing={order.billing} />
      <OrderPaymentSection payment={order.payment} />
    </div>
  );
}
