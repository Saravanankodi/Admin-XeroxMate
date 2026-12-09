import { Suspense } from "react";
import { PageContainer } from "@/components/layout";
import { OrderDetailContent, OrderDetailSkeleton } from "@/components/orders";

export const instant = false;

export default function OrderDetailsPage(props: PageProps<"/orders/[id]">) {
  return (
    <PageContainer className="flex flex-col gap-3">
      <Suspense fallback={<OrderDetailSkeleton />}>
        <OrderDetailContent params={props.params} />
      </Suspense>
    </PageContainer>
  );
}
