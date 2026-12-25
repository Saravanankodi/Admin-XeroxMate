import type { StatusTone } from "@/config/status";
import type { CustomerSummary } from "@/types/domain/customer";
import type { PayoutRequest } from "@/types/domain/payout";
import type { PrintHub, ShopkeeperRequest } from "@/types/domain/shopkeeper";

export interface SettlementChannel {
  label: string;
  amount: number;
  share: number;
}

export type DashboardMetricIcon =
  | "wallet"
  | "printer"
  | "store"
  | "users"
  | "banknote";

export interface DashboardMetric {
  id: string;
  label: string;
  value: string;
  icon: DashboardMetricIcon;
  iconTone: StatusTone | "inverse";
  delta: { label: string; tone: StatusTone };
  subLabel: string;
  variant?: "inverse";
}

export const dashboardMetrics: DashboardMetric[] = [
  {
    id: "gmv",
    label: "Today's Gross GMV",
    value: "₹42,890",
    icon: "wallet",
    iconTone: "brand",
    delta: { label: "+18.4%", tone: "success" },
    subLabel: "78% via UPI Auto-Collect",
  },
  {
    id: "print-jobs",
    label: "Active Print Jobs",
    value: "128",
    icon: "printer",
    iconTone: "info",
    delta: { label: "Live", tone: "info" },
    subLabel: "41 awaiting counter OTP pickup",
  },
  {
    id: "shops",
    label: "Active Shops",
    value: "128",
    icon: "store",
    iconTone: "info",
    delta: { label: "Live", tone: "info" },
    subLabel: "41 awaiting counter OTP pickup",
  },
  {
    id: "customers",
    label: "Active Customers",
    value: "1,420",
    icon: "users",
    iconTone: "brand",
    delta: { label: "+64 today", tone: "success" },
    subLabel: "14 university campuses",
  },
  {
    id: "payouts",
    label: "Pending Payouts",
    value: "₹18,420",
    icon: "banknote",
    iconTone: "inverse",
    delta: { label: "5 Due", tone: "warning" },
    subLabel: "Next auto-sweep at 11:30 PM",
    variant: "inverse",
  },
];

export const shopkeeperRequests: ShopkeeperRequest[] = [
  {
    id: "XMX-SHOP-51209",
    shopName: "AK Printer",
    licenseId: "XMX-SHOP-51209",
    proprietorName: "Arun Kumar",
    campusCity: "Baburajapuram, Kumbakonam",
    kycStatus: "Photo Pending",
    action: "verify",
  },
  {
    id: "XMX-SHOP-51214",
    shopName: "Madurai Print Hub",
    licenseId: "XMX-SHOP-51214",
    proprietorName: "Vignesh S",
    campusCity: "Madurai West Campus",
    kycStatus: "Penny Drop Ready",
    action: "verify",
  },
  {
    id: "XMX-SHOP-51221",
    shopName: "Surya Digital Xerox",
    licenseId: "XMX-SHOP-51221",
    proprietorName: "Prakash R",
    campusCity: "Ariyalur Main Road",
    kycStatus: "Rate Card Review",
    action: "inspect",
  },
];

export const payoutRequests: PayoutRequest[] = [
  {
    id: "PAY-904",
    merchantHub: "Tamil Printers • Saravanan K",
    bankName: "City Union Bank",
    accountMask: "•••• 3009",
    ifsc: "CIUB0000473",
    amount: 4820.5,
    status: "Queued",
  },
  {
    id: "PAY-903",
    merchantHub: "Sri Balaji Xerox & Digital",
    bankName: "HDFC Bank",
    accountMask: "•••• 9201",
    ifsc: "HDFC0001842",
    amount: 6150,
    status: "Queued",
  },
  {
    id: "PAY-902",
    merchantHub: "Cauvery Copy Point",
    bankName: "Indian Bank",
    accountMask: "•••• 4418",
    ifsc: "IDIB000K042",
    amount: 7450,
    status: "Queued",
  },
];

export const payoutSummary = {
  queued: 5,
  total: 18420.5,
} as const;

export const dashboardCustomers: CustomerSummary[] = [
  {
    id: "USR-3381",
    name: "Saravanan K",
    email: "saravanan.k@example.com",
    phone: "+91 9092579460",
    location: "Kumbakonam, Tamil Nadu",
    campusDept: "Dept. of Computer Science",
    orders: 9,
    spend: 1240.5,
    status: "Verified",
  },
  {
    id: "USR-3382",
    name: "Akash K",
    email: "akash.k@example.com",
    phone: "+91 9840112233",
    location: "Chennai, Tamil Nadu",
    campusDept: "Anna Univ. Student Hub",
    orders: 14,
    spend: 2118,
    status: "Verified",
  },
  {
    id: "USR-3383",
    name: "Sneha R",
    email: "sneha.r@example.com",
    phone: "+91 9443298765",
    location: "Kumbakonam, Tamil Nadu",
    campusDept: "SASTRA Kumbakonam",
    orders: 7,
    spend: 845.2,
    status: "Verified",
  },
];

export const topPrintHubs: PrintHub[] = [
  {
    id: "HUB-01",
    name: "Tamil Printers",
    campus: "Madurai West",
    rating: 5.0,
  },
  {
    id: "HUB-02",
    name: "Sri Balaji Xerox",
    campus: "Ariyalur",
    rating: 4.8,
  },
  {
    id: "HUB-03",
    name: "Cauvery Copy Point",
    campus: "Kumbakonam",
    rating: 4.9,
  },
];

export const topPrintHubsTotal = 54;

export const settlementChannels: SettlementChannel[] = [
  { label: "UPI / Razorpay Instant", amount: 33454.2, share: 80 },
  { label: "Counter Cash", amount: 9435.8, share: 20 },
];

export const settlementOnlineShare = 78;

export const supportPulse = {
  avgFirstResponse: "9m 14s",
  flaggedReviews: 2,
} as const;
