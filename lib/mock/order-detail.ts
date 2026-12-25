import type { OrderStatus } from "@/config/status";
import { orders } from "@/lib/mock/orders";
import type {
  OrderDetail,
  OrderTimelineStep,
  PrintConfiguration,
} from "@/types/domain/order-detail";

const progression: OrderStatus[] = [
  "New",
  "Accepted",
  "Printing",
  "Finishing",
  "Ready for Pickup",
  "Out for Delivery",
  "Delivered",
];

const printConfiguration: PrintConfiguration = {
  paper: "A4 Paper",
  colorMode: "Black & White",
  sides: "Single Side",
  copies: 3,
  pages: "All Pages",
  binding: "None",
  extras: "None",
};

function buildTimeline(
  status: OrderStatus,
  placedAt: string,
): OrderTimelineStep[] {
  const currentIndex = progression.indexOf(status);

  return progression.map((step, index) => ({
    status: step,
    state:
      index < currentIndex
        ? "complete"
        : index === currentIndex
          ? "active"
          : "upcoming",
    timestamp: index === currentIndex ? placedAt : undefined,
  }));
}

export function getOrderDetail(id: string): OrderDetail {
  const record = orders.find((order) => order.id === id);
  const status: OrderStatus = record?.status ?? "New";
  const placedAt = (
    record?.createdAt ?? "29 Oct, 08:26 am"
  ).replace(", ", " 2026, ");

  return {
    id,
    placedAt,
    status,
    timeline: buildTimeline(status, placedAt),
    customer: {
      id: "CUST-4821",
      name: "Akash Kumar",
      phone: "+91 80989 49154",
      email: "akash.kumar@sastra.edu",
      address:
        "Room 204, Emerald Hostel Block B, SASTRA Campus Road, Thanjavur - 613401",
      tag: "Registered Student",
    },
    shopkeeper: {
      hubId: "XMX-SHOP-51204",
      name: "Tamil Printers & Xerox Hub",
      ownerName: "Muruganandam S",
      contactHours: "+91 98421 77310 • 08:00 AM–09:30 PM",
      location:
        "Shop No. 4, Vallam Main Gate Complex, Opp. University Arch, Thanjavur - 613401",
      rating: 4.8,
      reviewCount: 312,
      online: true,
      accepting: true,
    },
    pickup: {
      method: "Pickup",
      pin: "4829",
      hubName: "Tamil Printers & Xerox Hub",
      counter: "Counter 1 • Vallam Main Gate Complex",
      readyWindow: "29 Oct 2026, 08:40 am",
      turnaround: "~15 mins turnaround after acceptance",
      instructions: `Present Order ID #${id} or 4-digit Pickup PIN at the counter.`,
    },
    documents: [
      {
        id: "doc-1",
        fileName: "IMG-20261005-WA0038.jpg",
        fileSize: "274.9 KB",
        processed: true,
        configuration: printConfiguration,
      },
      {
        id: "doc-2",
        fileName: "IMG-20261005-WA0038.jpg",
        fileSize: "274.9 KB",
        processed: true,
        configuration: printConfiguration,
      },
    ],
    billing: {
      printingSubtotal: 2.25,
      deliveryFee: 0,
      additionalCharges: 0.06,
      total: 2.31,
    },
    payment: {
      totalAmount: 2.31,
      amountPaid: 0,
      balanceDue: 2.31,
      status: record?.paymentStatus ?? "Unpaid",
      hasRecord: false,
    },
  };
}
