import type { PdfOrderData } from "@/types/domain/order-pdf";

export const pdfOrderData: PdfOrderData = {
  id: "OMX-3547",
  placedAt: "27/11/2026, 12:05:39 pm",
  customerName: "Kathiravan",
  customerId: "lrCe2OAhoBWrTHLRrg2kCOuZcc62",
  acceptanceMessage:
    "Waiting for Tamil Printers to accept this order: Payload verified and synced with the shopkeeper's desktop terminal queue. Typical acceptance time is 2–3 minutes.",
  timeline: [
    { label: "New", timestamp: "12:05 PM", state: "active" },
    { label: "Accepted", timestamp: "Pending", state: "pending" },
    { label: "Printing", timestamp: "Pending", state: "pending" },
    { label: "Finishing", timestamp: "Pending", state: "pending" },
    { label: "Ready", timestamp: "Pending", state: "pending" },
    { label: "Completed", timestamp: "Pending", state: "pending" },
  ],
  queuePosition: 2,
  otp: "8492",
  documents: Array.from({ length: 4 }, () => ({
    fileName: "IMG-20261005-WA0038.jpg",
    fileSize: "274.9 KB",
    paper: "A4 Paper",
    type: "Black & White",
    sides: "Single Side",
    copies: 3,
    pages: "All Pages",
    binding: "None",
    extras: "None",
    amount: 0,
  })),
  shop: {
    name: "Tamil Printers",
    rating: 5,
    reviewCount: 142,
    address: [
      "No.4 Bismi Nagar, Baburajapuram",
      "Kumbakonam, Tamil Nadu, 612302",
    ],
    phone: "9092579460",
    hours: "09:00 – 23:00",
  },
  customerDelivery: {
    name: "Akash Kumar",
    id: "CUST-4821",
    type: "Registered Student",
    phone: "+91 80989 49154",
    email: "akash.kumar@sastra.edu",
    address: [
      "Room 204, Emerald Hostel Block B, SASTRA",
      "Campus Road",
      "Thanjavur - 613401",
    ],
  },
  balance: 1.54,
};
