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

export interface CustomerSavedAddress {
  id: string;
  label: string;
  recipient: string;
  address: string;
  isDefault?: boolean;
}

export interface CustomerProfileOrder {
  id: string;
  hubName: string;
  documentCount: number;
  amount: number;
  createdAt: string;
  paymentMethod: string;
  pickupStatus: string;
  status: "Active" | "Completed" | "Canceled";
}

export interface CustomerRefund {
  id: string;
  method: string;
  amount: number;
  reason: string;
  createdAt: string;
  status: "Settled" | "Failed" | "Processing";
}

export interface CustomerProfile extends CustomerAccount {
  registrationStatus: string | null;
  preferredHub: string | null;
  upiId: string | null;
  walletBalance: number | null;
  savedAddresses: CustomerSavedAddress[];
  lifetimeSpend: number;
  completedOrders: number | null;
  activeOrders: number | null;
  cancelledOrders: number | null;
  profileOrders: CustomerProfileOrder[];
  refunds: CustomerRefund[];
}
