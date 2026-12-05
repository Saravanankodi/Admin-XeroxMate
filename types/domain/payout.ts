import type { PayoutStatus } from "@/config/status";

export interface PayoutRequest {
  id: string;
  merchantHub: string;
  bankName: string;
  accountMask: string;
  ifsc: string;
  amount: number;
  status: PayoutStatus;
}
