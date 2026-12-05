import { PageContainer } from "@/components/layout";
import {
  CustomerDetailsSection,
  DashboardHeader,
  DashboardKpiGrid,
  OperationalHealthRow,
  PayoutRequestsSection,
  ShopkeeperRequestsSection,
} from "@/components/dashboard";

export default function HomePage() {
  return (
    <PageContainer className="flex flex-col gap-6">
      <DashboardHeader />
      <DashboardKpiGrid />
      <ShopkeeperRequestsSection />
      <PayoutRequestsSection />
      <CustomerDetailsSection />
      <OperationalHealthRow />
    </PageContainer>
  );
}
