import { notFound } from "next/navigation";
import { PayoutDetailClient } from "@/components/payouts";
import { payoutRequests } from "@/lib/mock/payments";

export const instant = false;

export default async function PayoutDetailPage({
  params,
}: {
  params: Promise<{ id: string }>;
}) {
  const { id } = await params;
  const request = payoutRequests.find((item) => item.id === id);
  if (!request) notFound();
  return (
    <div className="mx-auto w-full px-4 py-6 sm:px-6">
      <PayoutDetailClient request={request} />
    </div>
  );
}
