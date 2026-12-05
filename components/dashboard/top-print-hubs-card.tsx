import Link from "next/link";
import { Card } from "@/components/ui";
import { topPrintHubs, topPrintHubsTotal } from "@/lib/mock/dashboard";

export function TopPrintHubsCard() {
  return (
    <Card className="flex flex-col gap-2 p-4">
      <div className="flex items-center justify-between gap-2">
        <h3 className="font-display text-lg font-bold leading-6 text-brand">
          Top Print Hubs
        </h3>
        <Link
          href="/shopkeepers"
          className="font-display text-xs font-semibold leading-4 tracking-[0.2px] text-primary hover:underline"
        >
          View all {topPrintHubsTotal}
        </Link>
      </div>

      <div className="flex flex-col gap-2">
        {topPrintHubs.map((hub) => (
          <div
            key={hub.id}
            className="flex h-9 items-center justify-between gap-3 rounded-panel bg-surface-soft px-3"
          >
            <span className="truncate font-body text-[13px] leading-5 text-ink">
              {hub.name} • {hub.campus}
            </span>
            <span className="shrink-0 font-display text-xs font-semibold leading-4 tracking-[0.2px] text-brand">
              {hub.rating.toFixed(1)} ★
            </span>
          </div>
        ))}
      </div>
    </Card>
  );
}
