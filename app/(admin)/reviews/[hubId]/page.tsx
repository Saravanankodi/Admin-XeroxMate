import { notFound } from "next/navigation";
import { HubReviewDetailsClient } from "@/components/reviews";
import { getHubReviewDetails } from "@/lib/mock/hub-reviews";

export const instant = false;

export default async function HubReviewPage({
  params,
}: {
  params: Promise<{ hubId: string }>;
}) {
  const { hubId } = await params;
  const hub = getHubReviewDetails(hubId);

  if (!hub) notFound();

  return (
    <div className="mx-auto w-full px-4 py-6 sm:px-6">
      <HubReviewDetailsClient hub={hub} />
    </div>
  );
}
