import { RefundClient } from "@/components/payments";

export const instant = false;

export default async function RefundPage({
  params,
}: {
  params: Promise<{ transactionId: string }>;
}) {
  const { transactionId } = await params;
  return (
    <div className="mx-auto w-full px-4 py-6 sm:px-6">
      <RefundClient transactionId={transactionId} />
    </div>
  );
}
