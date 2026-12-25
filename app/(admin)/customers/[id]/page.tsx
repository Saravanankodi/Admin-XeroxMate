
import { Suspense } from "react";
import { notFound } from "next/navigation";
import { PageContainer } from "@/components/layout";
import { CustomerProfileClient } from "@/components/customers/customer-profile-client";
import { customerProfiles } from "@/lib/mock/customer-profile";

type CustomerProfilePageProps = PageProps<"/customers/[id]">;

export const instant = false;

export default function CustomerProfilePage(props: CustomerProfilePageProps) {
  return (
    <Suspense
      fallback={
        <PageContainer className="flex flex-col gap-5">
          <div className="h-40 animate-pulse rounded-xl bg-gray-100" />
          <div className="h-64 animate-pulse rounded-xl bg-gray-100" />
        </PageContainer>
      }
    >
      <CustomerProfileContent params={props.params} />
    </Suspense>
  );
}

async function CustomerProfileContent({
  params,
}: {
  params: Promise<{ id: string }>;
}) {
  const { id } = await params;

  const customer = customerProfiles.find((item) => item.id === id);

  if (!customer) {
    notFound();
  }

  return (
    <PageContainer className="flex flex-col gap-5">
      <CustomerProfileClient customer={customer} />
    </PageContainer>
  );
}