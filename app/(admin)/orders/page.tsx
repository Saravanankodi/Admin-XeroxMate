import { PageContainer } from "@/components/layout";
import { OrderHeader, OrderMetricsGrid, OrdersClient } from "@/components/orders";

export default function OrdersPage() {
  return (
    <PageContainer className="flex flex-col gap-5">
      <OrderHeader />
      <OrderMetricsGrid />
      <OrdersClient />
    </PageContainer>
  );
}
