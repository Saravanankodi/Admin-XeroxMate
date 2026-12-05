import type { LucideIcon } from "lucide-react";
import {
  Banknote,
  CreditCard,
  Headset,
  LayoutDashboard,
  ReceiptText,
  Star,
  Store,
  Users,
} from "lucide-react";

export type NavBadgeTone = "info" | "warning";

export interface AdminNavItem {
  label: string;
  href: string;
  icon: LucideIcon;
  badge?: number;
  badgeTone?: NavBadgeTone;
}

export const adminNavigation: AdminNavItem[] = [
  { label: "Dashboard", href: "/", icon: LayoutDashboard },
  { label: "Order Details", href: "/orders", icon: ReceiptText },
  { label: "Customers", href: "/customers", icon: Users },
  { label: "Shopkeepers", href: "/shopkeepers", icon: Store },
  { label: "Reviews", href: "/reviews", icon: Star },
  {
    label: "Support",
    href: "/support",
    icon: Headset,
    badge: 1,
    badgeTone: "info",
  },
  { label: "Payments", href: "/payments", icon: CreditCard },
  {
    label: "Payout Requests",
    href: "/payout-requests",
    icon: Banknote,
    badge: 1,
    badgeTone: "warning",
  },
];

export const adminWorkspace = {
  name: "XeroxMate Admin",
  hubsOnline: 54,
} as const;
