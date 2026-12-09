import type {
  DeliveryType,
  OrderStatus,
  PaymentStatus,
} from "@/config/status";

export type OrderTimelineState = "complete" | "active" | "upcoming";

export interface OrderTimelineStep {
  status: OrderStatus;
  state: OrderTimelineState;
  timestamp?: string;
}

export interface OrderCustomer {
  id: string;
  name: string;
  phone: string;
  email: string;
  address: string;
  tag: string;
}

export interface OrderShopkeeper {
  hubId: string;
  name: string;
  ownerName: string;
  contactHours: string;
  location: string;
  rating: number;
  reviewCount: number;
  online: boolean;
  accepting: boolean;
}

export interface OrderPickup {
  method: DeliveryType;
  pin: string;
  hubName: string;
  counter: string;
  readyWindow: string;
  turnaround: string;
  instructions: string;
}

export interface PrintConfiguration {
  paper: string;
  colorMode: string;
  sides: string;
  copies: number;
  pages: string;
  binding: string;
  extras: string;
}

export interface OrderDocument {
  id: string;
  fileName: string;
  fileSize: string;
  processed: boolean;
  configuration: PrintConfiguration;
}

export interface OrderBilling {
  printingSubtotal: number;
  deliveryFee: number;
  additionalCharges: number;
  total: number;
}

export interface OrderPayment {
  totalAmount: number;
  amountPaid: number;
  balanceDue: number;
  status: PaymentStatus;
  hasRecord: boolean;
}

export interface OrderDetail {
  id: string;
  placedAt: string;
  status: OrderStatus;
  timeline: OrderTimelineStep[];
  customer: OrderCustomer;
  shopkeeper: OrderShopkeeper;
  pickup: OrderPickup;
  documents: OrderDocument[];
  billing: OrderBilling;
  payment: OrderPayment;
}
