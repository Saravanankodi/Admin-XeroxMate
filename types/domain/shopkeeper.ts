import type { KycStatus } from "@/config/status";

export type ShopkeeperAction = "verify" | "inspect";

export interface ShopkeeperRequest {
  id: string;
  shopName: string;
  licenseId: string;
  proprietorName: string;
  campusCity: string;
  kycStatus: KycStatus;
  action: ShopkeeperAction;
}

export interface PrintHub {
  id: string;
  name: string;
  campus: string;
  rating: number;
}
