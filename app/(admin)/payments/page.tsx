import { PaymentsLedgerClient } from "@/components/payments";

export const instant = false;

export default async function PaymentsPage({
  searchParams,
}: {
  searchParams: Promise<{ view?: string }>;
}) {
  const params = await searchParams;
  const initialChannel = params.view === "all-channels" ? "All Channels" : "All Transactions";
  return (
    <div className="mx-auto w-full px-4 py-6 sm:px-6">
      <PaymentsLedgerClient initialChannel={initialChannel} />
    </div>
  );
}
