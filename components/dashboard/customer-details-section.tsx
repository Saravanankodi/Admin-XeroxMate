import { Column, DataTable } from "@/components/data";
import { Badge, ButtonLink, InlineLink, SectionCard } from "@/components/ui";
import { customerStatusStyles, getStatusStyle } from "@/config/status";
import { dashboardCustomers } from "@/lib/mock/dashboard";
import { formatCurrency } from "@/utils/format";
import type { CustomerSummary } from "@/types/domain/customer";

const columns: Column<CustomerSummary>[] = [
  {
    id: "student",
    header: "Student",
    minWidth: "13rem",
    cell: (row) => (
      <div className="flex flex-col">
        <span className="font-display text-sm font-semibold leading-5 text-brand">
          {row.name}
        </span>
        <span className="font-body text-xs leading-4 text-ink-soft">
          {row.phone}
        </span>
      </div>
    ),
  },
  {
    id: "campus",
    header: "Campus / Dept",
    cell: (row) => (
      <span className="font-body text-[13px] leading-5 text-ink-soft">
        {row.campusDept}
      </span>
    ),
  },
  {
    id: "orders",
    header: "Orders",
    cell: (row) => (
      <span className="font-body text-[13px] leading-5 text-ink">
        {row.orders}
      </span>
    ),
  },
  {
    id: "spend",
    header: "Total Spend",
    cell: (row) => (
      <span className="whitespace-nowrap font-body text-sm leading-5 text-brand">
        {formatCurrency(row.spend)}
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
          className="px-2 py-0.5 font-display text-[11px] font-bold leading-[14px] tracking-[0.3px]"
        >
          {style.label}
        </Badge>
      );
    },
  },
  {
    id: "action",
    header: "Action",
    cell: (row) => (
      <ButtonLink
        href={`/customers/${row.id}`}
        size="xs"
        variant="secondary"
      >
        Inspect
      </ButtonLink>
    ),
  },
];

export function CustomerDetailsSection() {
  return (
    <SectionCard
      title="Customer Details"
      badge={
        <Badge
          tone="success"
          className="px-2.5 py-0.5 font-sans text-[11px] leading-[14px] tracking-[0.3px]"
        >
          100% Verified
        </Badge>
      }
      action={<InlineLink href="/customers">View all customers</InlineLink>}
    >
      <DataTable
        columns={columns}
        rows={dashboardCustomers}
        getRowKey={(row) => row.id}
        caption="Customer details"
      />
    </SectionCard>
  );
}
