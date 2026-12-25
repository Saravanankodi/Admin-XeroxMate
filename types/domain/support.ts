export type SupportQueue = "All" | "Customer" | "Shopkeeper";
export type SupportStatus = "New" | "Pending" | "Solved";
export type SupportPriority = "Urgent (< 2h)" | "Standard";

export interface SupportTicket {
  id: string;
  raisedByType: "Customer" | "Shopkeeper";
  raisedBy: string;
  raisedMeta: string;
  subject: string;
  category: string;
  attachmentLabel?: string;
  priority: SupportPriority;
  status: SupportStatus;
  age: string;
  sla: string;
  resolution?: string;
}
