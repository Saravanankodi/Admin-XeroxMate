import { UserCheck, UserX, Users, Wallet } from "lucide-react";
import { Card, IconTile } from "@/components/ui";
import { customerMetrics } from "@/lib/mock/customers";
import { formatCurrency, formatNumber } from "@/utils/format";

export function CustomerMetricsGrid() {
  const metrics = [
    {
      label: "Registered Customers",
      value: formatNumber(customerMetrics.registered),
      icon: Users,
      tone: "brand" as const,
      valueClass: "text-brand",
    },
    {
      label: "Active Customers",
      value: formatNumber(customerMetrics.active),
      icon: UserCheck,
      tone: "success" as const,
      valueClass: "text-success-strong",
    },
    {
      label: "Total Spend",
      value: formatCurrency(customerMetrics.totalSpend),
      icon: Wallet,
      tone: "info" as const,
      valueClass: "text-primary",
    },
    {
      label: "Blocked Accounts",
      value: formatNumber(customerMetrics.blocked),
      icon: UserX,
      tone: "danger" as const,
      valueClass: "text-danger-strong",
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
