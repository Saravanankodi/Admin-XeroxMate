export type PaymentChannel = "UPI / Razorpay" | "Counter Cash" | "Refund";
export type PaymentStatus = "Auto-Settled" | "Balance Due" | "OTP Verified" | "Refund Pending" | "Refunded" | "Credited";

export interface PaymentTransaction {
  id: string;
  orderId: string;
  transactionId: string;
  customer: string;
  shop: string;
  channel: PaymentChannel;
  method: string;
  status: PaymentStatus;
  amount: number;
  time: string;
  date: string;
}

export interface PayoutRequest {
  id: string;
  shopName: string;
  ownerName: string;
  hubCode: string;
  bankName: string;
  accountSuffix: string;
  ifsc: string;
  orders: number;
  amount: number;
  status: "Pending" | "Settled" | "On Hold";
  kycVerified: boolean;
}
