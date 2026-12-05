export type StatusTone =
  | "neutral"
  | "info"
  | "brand"
  | "success"
  | "warning"
  | "danger";

export interface StatusStyle {
  label: string;
  tone: StatusTone;
  dot?: boolean;
}

export const ORDER_STATUSES = [
  "New",
  "Accepted",
  "Printing",
  "Finishing",
  "Ready for Pickup",
  "Out for Delivery",
  "Delivered",
  "Cancelled",
] as const;

export type OrderStatus = (typeof ORDER_STATUSES)[number];

export const orderStatusStyles: Record<OrderStatus, StatusStyle> = {
  New: { label: "New", tone: "info" },
  Accepted: { label: "Accepted", tone: "warning" },
  Printing: { label: "Printing", tone: "brand" },
  Finishing: { label: "Finishing", tone: "brand" },
  "Ready for Pickup": { label: "Ready for Pickup", tone: "success" },
  "Out for Delivery": { label: "Out for Delivery", tone: "info" },
  Delivered: { label: "Delivered", tone: "success" },
  Cancelled: { label: "Cancelled", tone: "danger" },
};

export const PAYMENT_STATUSES = ["Unpaid", "Paid", "Refunded"] as const;

export type PaymentStatus = (typeof PAYMENT_STATUSES)[number];

export const paymentStatusStyles: Record<PaymentStatus, StatusStyle> = {
  Unpaid: { label: "Unpaid", tone: "danger" },
  Paid: { label: "Paid", tone: "success" },
  Refunded: { label: "Refunded", tone: "neutral" },
};

export const DELIVERY_TYPES = ["Pickup", "Delivery"] as const;

export type DeliveryType = (typeof DELIVERY_TYPES)[number];

export const deliveryTypeStyles: Record<DeliveryType, StatusStyle> = {
  Pickup: { label: "Pickup", tone: "info" },
  Delivery: { label: "Delivery", tone: "brand" },
};

export const KYC_STATUSES = [
  "Photo Pending",
  "Penny Drop Ready",
  "Rate Card Review",
  "Verified",
] as const;

export type KycStatus = (typeof KYC_STATUSES)[number];

export const kycStatusStyles: Record<KycStatus, StatusStyle> = {
  "Photo Pending": { label: "Photo Pending", tone: "warning" },
  "Penny Drop Ready": { label: "Penny Drop Ready", tone: "brand" },
  "Rate Card Review": { label: "Rate Card Review", tone: "warning" },
  Verified: { label: "Verified", tone: "success" },
};

export const CUSTOMER_STATUSES = [
  "Active",
  "Verified",
  "Inactive",
  "Blocked",
] as const;

export type CustomerStatus = (typeof CUSTOMER_STATUSES)[number];

export const customerStatusStyles: Record<CustomerStatus, StatusStyle> = {
  Active: { label: "Active", tone: "success" },
  Verified: { label: "Verified", tone: "success" },
  Inactive: { label: "Inactive", tone: "neutral" },
  Blocked: { label: "Blocked", tone: "danger" },
};

export const PAYOUT_STATUSES = [
  "Queued",
  "Processing",
  "Settled",
  "Failed",
] as const;

export type PayoutStatus = (typeof PAYOUT_STATUSES)[number];

export const payoutStatusStyles: Record<PayoutStatus, StatusStyle> = {
  Queued: { label: "Queued", tone: "warning" },
  Processing: { label: "Processing", tone: "info" },
  Settled: { label: "Settled", tone: "success" },
  Failed: { label: "Failed", tone: "danger" },
};

export function getStatusStyle(
  map: Partial<Record<string, StatusStyle>>,
  status: string,
): StatusStyle {
  return map[status] ?? { label: status, tone: "neutral" };
}
