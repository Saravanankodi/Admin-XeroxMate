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

export interface CustomerAccount {
  id: string;
  name: string;
  email: string;
  phone: string | null;
  location: string | null;
  orders: number;
  spend: number;
  status: CustomerStatus;
  joinedAt: string;
}
