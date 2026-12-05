import { Eye, FileText } from "lucide-react";
import { Column, DataTable } from "@/components/data";
import { Badge, ButtonLink, Card } from "@/components/ui";
import {
  deliveryTypeStyles,
  getStatusStyle,
  orderStatusStyles,
  paymentStatusStyles,
} from "@/config/status";
import { formatCurrency } from "@/utils/format";
import type { OrderRecord } from "@/types/domain/order";

interface OrdersTableProps {
  rows: OrderRecord[];
}

const columns: Column<OrderRecord>[] = [
  {
    id: "order",
    header: "Order ID",
    minWidth: "7.75rem",
    cell: (row) => (
      <div className="flex flex-col">
        <span className="font-display text-[11px] font-medium leading-4 text-brand">
          {row.id}
        </span>
        <span className="font-body text-xs leading-4 tracking-[0.1px] text-ink-soft">
          {row.createdAt}
        </span>
      </div>
    ),
  },
  {
    id: "customer",
    header: "Customer",
    cell: (row) => (
      <div className="flex flex-col">
        <span className="font-display text-sm font-semibold leading-5 text-ink">
          {row.customerName}
        </span>
        <span className="font-body text-xs leading-4 tracking-[0.1px] text-ink-soft">
          {row.customerPhone}
        </span>
      </div>
    ),
  },
  {
    id: "shop",
    header: "Shopkeeper",
    cell: (row) => (
      <span className="font-body text-sm leading-5 text-primary">
        {row.shopName}
      </span>
    ),
  },
  {
    id: "specs",
    header: "Print Specs",
    cell: (row) => (
      <span className="inline-flex items-center justify-center gap-1 font-body text-xs leading-4 tracking-[0.1px] text-ink-soft">
        <FileText aria-hidden="true" className="size-3.5 text-brand" />
        {row.printSpecs}
      </span>
    ),
  },
  {
    id: "delivery",
    header: "Delivery",
    cell: (row) => {
      const style = getStatusStyle(deliveryTypeStyles, row.deliveryType);
      return (
        <Badge
          tone={style.tone}
          className="rounded-[10px] px-2 py-0.5 font-display text-[11px] font-semibold leading-[14px] tracking-[0.3px]"
        >
          {style.label}
        </Badge>
      );
    },
  },
  {
    id: "amount",
    header: "Amount",
    cell: (row) => (
      <span className="whitespace-nowrap font-body text-sm leading-5 text-success-strong">
        {formatCurrency(row.amount)}
      </span>
    ),
  },
  {
    id: "payment",
    header: "Payment",
    cell: (row) => {
      const style = getStatusStyle(paymentStatusStyles, row.paymentStatus);
      return (
        <Badge
          tone={style.tone}
          className="rounded-[10px] px-2 py-0.5 font-display text-[11px] font-semibold leading-[14px] tracking-[0.3px]"
        >
          {style.label}
        </Badge>
      );
    },
  },
  {
    id: "status",
    header: "Status",
    cell: (row) => {
      const style = getStatusStyle(orderStatusStyles, row.status);
      return (
        <Badge
          tone={style.tone}
          className="px-2.5 py-0.5 font-display text-[11px] font-semibold leading-[14px] tracking-[0.3px]"
        >
          {style.label}
        </Badge>
      );
    },
  },
  {
    id: "actions",
    header: "Actions",
    cell: (row) => (
      <ButtonLink
        href={`/orders/${row.id}`}
        variant="secondary"
        size="xs"
        leftIcon={<Eye aria-hidden="true" className="size-3.5" />}
        className="h-[30px] border border-line px-2.5 text-xs"
      >
        Details
      </ButtonLink>
    ),
  },
];

export function OrdersTable({ rows }: OrdersTableProps) {
  return (
    <Card className="overflow-hidden">
      <DataTable
        columns={columns}
        rows={rows}
        getRowKey={(row) => row.id}
        caption="Order monitoring"
        selectedRowKey="OMX-3547"
        density="compact"
      />
    </Card>
  );
}
