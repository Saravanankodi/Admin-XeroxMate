import { Badge, ButtonLink, Card } from "@/components/ui";
import { supportPulse } from "@/lib/mock/dashboard";

export function SupportPulseCard() {
  return (
    <Card className="flex flex-col gap-2.5 p-4">
      <div className="flex items-center justify-between gap-2">
        <h3 className="font-display text-lg font-bold leading-6 text-brand">
          SLA &amp; Support Pulse
        </h3>
        <Badge
          tone="danger"
          className="px-2 py-0.5 font-sans text-[11px] leading-[14px] tracking-[0.3px]"
        >
          {supportPulse.flaggedReviews} Flagged
        </Badge>
      </div>

      <div className="flex flex-col gap-2">
        <div className="flex h-9 items-center justify-between gap-3 rounded-panel bg-surface-soft px-3">
          <span className="font-body text-[13px] leading-5 text-ink">
            Avg First Response
          </span>
          <span className="font-display text-xs font-semibold leading-4 tracking-[0.2px] text-success-strong">
            {supportPulse.avgFirstResponse}
          </span>
        </div>
        <div className="flex h-9 items-center justify-between gap-3 rounded-panel bg-surface-soft px-3">
          <span className="font-body text-[13px] leading-5 text-ink">
            Flagged Reviews (48h)
          </span>
          <span className="font-display text-xs font-semibold leading-4 tracking-[0.2px] text-warning-strong">
            {supportPulse.flaggedReviews} Pending
          </span>
        </div>
      </div>

      <ButtonLink href="/support" size="xs" className="h-8 w-full">
        Resolve Support Queue
      </ButtonLink>
    </Card>
  );
}
