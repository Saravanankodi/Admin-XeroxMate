export interface PdfOrderDocument {
  fileName: string;
  fileSize: string;
  paper: string;
  type: string;
  sides: string;
  copies: number;
  pages: string;
  binding: string;
  extras: string;
  amount: number;
}

export interface PdfOrderData {
  id: string;
  placedAt: string;
  customerName: string;
  customerId: string;
  acceptanceMessage: string;
  timeline: Array<{
    label: string;
    timestamp: string;
    state: "active" | "pending";
  }>;
  queuePosition: number;
  otp: string;
  documents: PdfOrderDocument[];
  shop: {
    name: string;
    rating: number;
    reviewCount: number;
    address: string[];
    phone: string;
    hours: string;
  };
  customerDelivery: {
    name: string;
    id: string;
    type: string;
    phone: string;
    email: string;
    address: string[];
  };
  balance: number;
}
