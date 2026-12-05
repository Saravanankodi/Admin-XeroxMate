import { ArrowUpDown, CheckCircle2, Printer, Wallet } from "lucide-react";
import { Card, IconTile } from "@/components/ui";
import { orderMetrics } from "@/lib/mock/orders";
import { formatCurrency } from "@/utils/format";

export function OrderMetricsGrid() {
  const metrics = [
    {
      label: "Total Print Jobs",
      value: String(orderMetrics.totalJobs),
      icon: Printer,
      tone: "brand" as const,
      valueClass: "text-brand",
    },
    {
      label: "Active In-Progress",
      value: String(orderMetrics.activeInProgress),
      icon: ArrowUpDown,
      tone: "warning" as const,
      valueClass: "text-warning-strong",
    },
    {
      label: "Completed / Delivered",
      value: String(orderMetrics.completedDelivered),
      icon: CheckCircle2,
      tone: "success" as const,
      valueClass: "text-success-strong",
    },
    {
      label: "Filtered Volume",
      value: formatCurrency(orderMetrics.filteredVolume),
      icon: Wallet,
      tone: "brand" as const,
      valueClass: "text-primary",
    },
  ];

  return (
    <div className="grid grid-cols-1 gap-4 sm:grid-cols-2 xl:grid-cols-4">
      {metrics.map((metric) => (
        <Card
          key={metric.label}
          className="flex min-h-20 items-center justify-between gap-3 px-4 py-4"
        >
          <div className="flex flex-col gap-1">
            <p className="font-display text-xs font-semibold leading-[14px] tracking-label uppercase text-ink-soft">
              {metric.label}
            </p>
            <p
              className={`font-display text-[22px] font-bold leading-7 tracking-heading ${metric.valueClass}`}
            >
              {metric.value}
            </p>
          </div>
          <IconTile
            icon={metric.icon}
            tone={metric.tone}
            className="size-10 rounded-card"
          />
        </Card>
      ))}
    </div>
  );
}
