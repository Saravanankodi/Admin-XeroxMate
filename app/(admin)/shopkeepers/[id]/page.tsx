import { notFound } from "next/navigation";
import { ShopkeeperDetailsClient } from "@/components/shopkeepers";
import { shopkeeperRecords } from "@/lib/mock/shopkeepers-admin";

export const instant = false;

export default async function ShopkeeperDetailsPage({
  params,
}: {
  params: Promise<{ id: string }>;
}) {
  const { id } = await params;
  const shopkeeper = shopkeeperRecords.find((record) => record.id === id);

  if (!shopkeeper) notFound();

  return (
    <div className="mx-auto w-full px-4 py-6 sm:px-6">
      <ShopkeeperDetailsClient shopkeeper={shopkeeper} />
    </div>
  );
}
