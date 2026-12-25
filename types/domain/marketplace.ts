export type ShopkeeperStatus =
  | "Active"
  | "Pending"
  | "Offline"
  | "Suspended";

export type ShopkeeperVerification = "Verified" | "Unverified";

export interface ShopkeeperDirectoryRecord {
  id: string;
  name: string;
  owner: string;
  phone: string;
  email: string | null;
  location: string;
  status: ShopkeeperStatus;
  verification: ShopkeeperVerification;
  orders: number;
  revenue: number;
  rating: number;
}

export interface ShopkeeperKycImage {
  name: string;
  size: string;
}

export interface ShopkeeperOrder {
  id: string;
  customer: string;
  placedAt: string;
  amount: number;
  status: "Completed" | "Active" | "Cancelled";
  documentCount?: number;
  paymentMode?: string;
  pickupStatus?: string;
}

export interface ShopkeeperPrintService {
  id: string;
  name: string;
  paper: string;
  color: string;
  sides: string;
  pricePerPage: number | null;
  visibility: "Active" | "Hidden";
  bwPrice: number | null;
  colourPrice: number | null;
}

export interface ShopkeeperBindingOption {
  id: string;
  name: string;
  price: number | null;
  active: boolean;
  chargedPerDocumentSet?: boolean;
}

export interface ShopkeeperBankDetails {
  accountNumber: string;
  ifsc: string;
  branch: string;
  bankName: string;
  payoutProvider: string;
  pennyDropVerified: boolean;
}

export interface ShopkeeperProfileDetails {
  email: string | null;
  phone: string | null;
  city: string | null;
  hours: string | null;
  address: string | null;
  gpsCoordinates: string | null;
  gpsPrecision: string | null;
  landline: string | null;
  metrics: {
    revenue: number;
    completedOrders: number;
    activeOrders: number;
    totalOrders: number;
    cancelledOrders: number;
    rating: number;
    averageOrder: number;
  };
  paymentOptions: string[];
  fulfillment: {
    fee: number | null;
    freeOver: number | null;
    estimatedHours: string | null;
  };
  bank: ShopkeeperBankDetails | null;
  kycImages: ShopkeeperKycImage[];
  printServices: ShopkeeperPrintService[];
  bindingOptions: ShopkeeperBindingOption[];
  orders: ShopkeeperOrder[];
}

export interface ShopkeeperRecord extends ShopkeeperDirectoryRecord {
  profile?: ShopkeeperProfileDetails;
}

export type HubRatingMix = readonly [number, number, number];

export interface HubRatingRecord {
  hubId: string;
  shopkeeperId: string | null;
  name: string;
  owner: string;
  location: string;
  rating: number;
  ratingMix: HubRatingMix;
  verifiedReviews: number;
  replyRate: number;
  recommendationPercent: number | null;
  openDisputes: number | null;
  averageResponseTime: string | null;
  tier: string | null;
  phone: string | null;
  ownerAddress: string | null;
}

export interface StudentReview {
  id: string;
  student: string;
  orderId: string;
  institution: string;
  location: string;
  placedAt: string;
  rating: number;
  date: string;
  text: string;
  reply: string | null;
}

export interface HubReviewDetails extends HubRatingRecord {
  reviews: StudentReview[];
}
