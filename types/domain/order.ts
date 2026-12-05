import type {
  DeliveryType,
  OrderStatus,
  PaymentStatus,
} from "@/config/status";

export interface OrderRecord {
  id: string;
  createdAt: string;
  customerName: string;
  customerPhone: string;
  customerNote?: string;
  shopName: string;
  printSpecs: string;
  deliveryType: DeliveryType;
  amount: number;
  paymentStatus: PaymentStatus;
  status: OrderStatus;
}
