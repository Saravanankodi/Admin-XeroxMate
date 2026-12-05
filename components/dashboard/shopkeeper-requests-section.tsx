import { Column, DataTable } from "@/components/data";
import { Badge, ButtonLink, InlineLink, SectionCard } from "@/components/ui";
import { getStatusStyle, kycStatusStyles } from "@/config/status";
import { shopkeeperRequests } from "@/lib/mock/dashboard";
import type { ShopkeeperRequest } from "@/types/domain/shopkeeper";

const columns: Column<ShopkeeperRequest>[] = [
  {
    id: "shop",
    header: "Shop & License",
    minWidth: "13rem",
    cell: (row) => (
      <div className="flex flex-col">
        <span className="font-display text-sm font-semibold leading-5 text-brand">
          {row.shopName}
        </span>
        <span className="font-body text-[11px] leading-4 text-ink-muted">
          {row.licenseId}
        </span>
      </div>
    ),
  },
  {
    id: "proprietor",
    header: "Proprietor",
    cell: (row) => (
      <span className="font-body text-[13px] leading-5 text-ink">
        {row.proprietorName}
      </span>
    ),
  },
  {
    id: "campus",
    header: "Campus / City",
    cell: (row) => (
      <span className="font-body text-[13px] leading-5 text-ink-soft">
        {row.campusCity}
      </span>
    ),
  },
  {
    id: "kyc",
    header: "KYC Status",
    cell: (row) => {
      const style = getStatusStyle(kycStatusStyles, row.kycStatus);
      return (
        <Badge
          tone={style.tone}
          className="px-2 py-0.5 font-display text-xs font-medium leading-[14px] tracking-[0.3px]"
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
        href={`/shopkeepers/${row.id}`}
        size="xs"
        variant={row.action === "verify" ? "primary" : "secondary"}
      >
        {row.action === "verify" ? "Verify Hub" : "Inspect"}
      </ButtonLink>
    ),
  },
];

export function ShopkeeperRequestsSection() {
  return (
    <SectionCard
      title="New Shopkeeper Requests"
      badge={
        <Badge
          tone="warning"
          className="px-2.5 py-0.5 font-body text-xs leading-3.5 tracking-[0.3px]"
        >
          {shopkeeperRequests.length} Pending KYC
        </Badge>
      }
      action={<InlineLink href="/shopkeepers">Manage all hubs</InlineLink>}
    >
      <DataTable
        columns={columns}
        rows={shopkeeperRequests}
        getRowKey={(row) => row.id}
        caption="New shopkeeper requests"
      />
    </SectionCard>
  );
}
