import { PageContainer } from "@/components/layout";
import {
  CustomerMetricsGrid,
  CustomersClient,
  CustomersHeader,
} from "@/components/customers";

export default function CustomersPage() {
  return (
    <PageContainer className="flex flex-col gap-5">
      <CustomersHeader />
      <CustomerMetricsGrid />
      <CustomersClient />
    </PageContainer>
  );
}
