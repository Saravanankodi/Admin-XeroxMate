import { Mail, MapPin, Phone, Star, Store, UserRound } from "lucide-react";
import { Badge } from "@/components/ui";
import { getInitials } from "@/utils/initials";
import type { OrderCustomer, OrderShopkeeper } from "@/types/domain/order-detail";
import { DetailSection, InfoField, SectionLink } from "./order-detail-primitives";

export interface OrderPartiesSectionProps {
  customer: OrderCustomer;
  shopkeeper: OrderShopkeeper;
}

export function OrderPartiesSection({
  customer,
  shopkeeper,
}: OrderPartiesSectionProps) {
  const statusLabel = shopkeeper.accepting
    ? shopkeeper.online
      ? "Online • Accepting"
      : "Online • Paused"
    : "Offline";

  return (
    <div className="grid gap-4 lg:grid-cols-2">
      <DetailSection
        title="Customer Information"
        icon={UserRound}
        action={
          <SectionLink href={`/customers/${customer.id}`}>
            View Profile
          </SectionLink>
        }
        headerClassName="border-b border-line pb-2"
        bodyClassName="flex flex-col gap-4"
      >
        <div className="flex flex-wrap items-center justify-between gap-3">
          <div className="flex items-center gap-2">
            <span
              aria-hidden="true"
              className="inline-flex size-11 shrink-0 items-center justify-center rounded-full bg-brand-tint font-display text-sm font-semibold leading-5 text-brand"
            >
              {getInitials(customer.name)}
            </span>
            <div className="flex flex-col">
              <span className="font-display text-lg font-bold leading-6 text-brand">
                {customer.name}
              </span>
              <span className="font-body text-[11px] leading-4 text-ink-soft">
                ID: {customer.id}
              </span>
            </div>
          </div>
          <Badge
            tone="brand"
            className="bg-brand-tint px-2.5 py-0.5 font-display text-[11px] font-semibold leading-[14px] tracking-[0.3px] text-brand"
          >
            {customer.tag}
          </Badge>
        </div>

        <div className="flex flex-col gap-2.5 rounded-panel border border-line bg-surface-soft p-3">
          <InfoField icon={Phone} label="Phone Number" value={customer.phone} />
          <InfoField
            icon={Mail}
            label="Email Address"
            value={customer.email}
            valueClassName="text-ink"
          />
          <div className="flex flex-col gap-1 border-t border-line pt-2">
            <span className="flex items-center gap-1.5 font-display text-xs font-bold leading-4 tracking-[0.1px] text-ink-soft">
              <MapPin
                aria-hidden="true"
                className="size-3.5 shrink-0 text-primary"
              />
              Customer Address
            </span>
            <p className="pl-6 font-body text-xs leading-4 tracking-[0.1px] text-ink">
              {customer.address}
            </p>
          </div>
        </div>
      </DetailSection>

      <DetailSection
        title="Assigned Shopkeeper"
        icon={Store}
        iconClassName="text-warning-strong"
        action={
          <SectionLink href={`/shopkeepers/${shopkeeper.hubId}`}>
            Hub Details
          </SectionLink>
        }
        headerClassName="border-b border-line pb-2"
        bodyClassName="flex flex-col gap-4"
      >
        <div className="flex flex-wrap items-center justify-between gap-3">
          <div className="flex items-center gap-2">
            <span
              aria-hidden="true"
              className="inline-flex size-11 shrink-0 items-center justify-center rounded-panel bg-warning-soft text-warning-strong"
            >
              <Store className="size-4" strokeWidth={1.8} />
            </span>
            <div className="flex flex-col">
              <span className="font-display text-lg font-bold leading-6 text-brand">
                {shopkeeper.name}
              </span>
              <span className="font-body text-[11px] leading-4 text-ink-soft">
                HUB: {shopkeeper.hubId}
              </span>
            </div>
          </div>
          <Badge
            tone={shopkeeper.online ? "success" : "neutral"}
            className="bg-success-soft px-2.5 py-0.5 font-display text-xs font-semibold leading-[14px] tracking-[0.3px] text-success-strong"
          >
            {statusLabel}
          </Badge>
        </div>

        <div className="flex flex-col gap-2.5 rounded-panel border border-line bg-surface-soft p-3">
          <InfoField
            icon={UserRound}
            tone="warning"
            label="Owner Name"
            value={shopkeeper.ownerName}
            valueClassName="font-body text-sm leading-5 text-brand"
          />
          <InfoField
            icon={Phone}
            tone="warning"
            label="Shop Contact & Hours"
            value={shopkeeper.contactHours}
            valueClassName="text-[11px] leading-4 text-ink"
          />
          <div className="flex flex-col gap-1 border-t border-line pt-2">
            <span className="flex items-center gap-1.5 font-display text-xs font-bold leading-4 tracking-[0.1px] text-ink-soft">
              <MapPin
                aria-hidden="true"
                className="size-3.5 shrink-0 text-warning-strong"
              />
              Shop Main Location &amp; Rating
            </span>
            <p className="pl-6 font-body text-xs flex items-center gap-2 leading-4 tracking-[0.1px] text-ink">
              {shopkeeper.location}
              <span className="flex items-center gap-1 justify-center text-center font-body text-xs text-ink-soft">
                <Star
                  aria-hidden="true"
                  className="size-3 fill-warning text-warning"
                />
                {shopkeeper.rating.toFixed(1)} • {shopkeeper.reviewCount} reviews
              </span>
            </p>
            
          </div>
        </div>
      </DetailSection>
    </div>
  );
}
