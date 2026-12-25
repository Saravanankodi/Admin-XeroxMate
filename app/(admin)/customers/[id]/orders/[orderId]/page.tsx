import { notFound } from "next/navigation";
import { PdfOrderDetailClient } from "@/components/orders/pdf-order-detail-client";
import { pdfOrderData } from "@/lib/mock/order-pdf";
import { customerProfiles } from "@/lib/mock/customer-profile";
import Link from "next/link";
import { Card } from "@/components/ui";
import { formatCurrency, formatDateTime } from "@/utils/format";

export const instant = false;

export default async function CustomerOrderDetailsPage({
  params,
}: {
  params: Promise<{ id: string; orderId: string }>;
}) {
  const { id, orderId } = await params;
  const customer = customerProfiles.find((item) => item.id === id);

  const order = customer?.profileOrders.find((item) => item.id === orderId);
  if (!customer || !order) notFound();

  if (customer.id !== pdfOrderData.customerId || orderId !== pdfOrderData.id) {
    return (
      <div className="space-y-4 px-4 py-6 sm:px-6">
        <Link href={`/customers/${encodeURIComponent(customer.id)}`} className="text-sm font-semibold text-primary">Back to Customer</Link>
        <Card className="p-5">
          <h1 className="font-display text-2xl font-bold text-brand">Order #{order.id}</h1>
          <dl className="mt-4 grid gap-4 sm:grid-cols-2">
            {[["Customer", customer.name], ["Print Hub", order.hubName], ["Status", order.status], ["Placed", formatDateTime(order.createdAt)], ["Documents", String(order.documentCount)], ["Payment", order.paymentMethod], ["Pickup", order.pickupStatus], ["Amount", formatCurrency(order.amount)]].map(([label, value]) => (
              <div key={label}><dt className="text-xs text-ink-muted">{label}</dt><dd className="mt-1 text-sm font-semibold text-ink">{value}</dd></div>
            ))}
          </dl>
        </Card>
      </div>
    );
  }

  return (
    <div className="mx-auto w-full px-4 py-6 sm:px-6">
      <PdfOrderDetailClient order={pdfOrderData} />
    </div>
  );
}
