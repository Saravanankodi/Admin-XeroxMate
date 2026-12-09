import { MapPin, UserRound } from "lucide-react";
import { Column, DataTable } from "@/components/data";
import { Avatar, Badge, ButtonLink, Card } from "@/components/ui";
import { customerStatusStyles, getStatusStyle } from "@/config/status";
import { formatCurrency } from "@/utils/format";
import type { CustomerAccount } from "@/types/domain/customer";

interface CustomersTableProps {
  rows: CustomerAccount[];
}

const columns: Column<CustomerAccount>[] = [
  {
    id: "customer",
    header: "Customer",
    minWidth: "17rem",
    cell: (row, index) => (
      <div className="flex items-center gap-3 text-left">
        <Avatar
          name={row.name}
          size="sm"
          tone={index % 2 === 0 ? "primary" : "brand"}
          className="size-9"
        />
        <div className="flex min-w-0 flex-col">
          <span className="font-display text-sm font-semibold leading-5 text-ink">
            {row.name}
          </span>
          <span
            title={row.id}
            className="max-w-[13rem] truncate font-body text-[11px] leading-4 tracking-[0.1px] text-ink-muted"
          >
            ID: {row.id}
          </span>
        </div>
      </div>
    ),
  },
  {
    id: "contact",
    header: "Contact",
    minWidth: "12rem",
    cell: (row) => (
      <div className="flex flex-col">
        <span className="whitespace-nowrap font-body text-[13px] leading-5 text-ink">
          {row.email}
        </span>
        <span className="whitespace-nowrap font-body text-xs leading-4 tracking-[0.1px] text-ink-soft">
          {row.phone ?? "Phone not linked"}
        </span>
      </div>
    ),
  },
  {
    id: "location",
    header: "Location",
    minWidth: "9rem",
    cell: (row) => (
      <span className="inline-flex items-center gap-1.5 whitespace-nowrap font-body text-xs leading-4 text-ink-muted">
        <MapPin aria-hidden="true" className="size-3.5" />
        {row.location ?? "Not provided"}
      </span>
    ),
  },
  {
    id: "orders",
    header: "Orders",
    cell: (row) => (
      <span className="font-display text-sm font-semibold leading-5 text-brand">
        {row.orders}
      </span>
    ),
  },
  {
    id: "status",
    header: "Status",
    cell: (row) => {
      const style = getStatusStyle(customerStatusStyles, row.status);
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
    id: "spend",
    header: "Spend",
    cell: (row) => (
      <span className="whitespace-nowrap font-display text-sm font-semibold leading-5 text-brand">
        {formatCurrency(row.spend)}
      </span>
    ),
  },
  {
    id: "actions",
    header: "Actions",
    cell: (row) => (
      <ButtonLink
        href={`/customers/${row.id}`}
        variant="secondary"
        size="xs"
        leftIcon={<UserRound aria-hidden="true" className="size-3.5" />}
        className="h-[30px] border border-line px-2.5 text-[11px]"
        aria-label={`View ${row.name} profile`}
      >
        Profile
      </ButtonLink>
    ),
  },
];

export function CustomersTable({ rows }: CustomersTableProps) {
  return (
    <Card className="overflow-hidden">
      <DataTable
        columns={columns}
        rows={rows}
        getRowKey={(row) => row.id}
        caption="Customer directory"
        selectedRowKey={rows[0]?.id}
        density="compact"
      />
    </Card>
  );
}
