import type { CustomerStatus } from "@/config/status";

export interface CustomerSummary {
  id: string;
  name: string;
  email: string;
  phone: string;
  location: string;
  campusDept: string;
  orders: number;
  spend: number;
  status: CustomerStatus;
}
