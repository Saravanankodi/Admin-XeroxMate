import { Banknote, Printer, Store, Users, Wallet } from "lucide-react";
import { MetricGrid, StatCard } from "@/components/ui";
import { dashboardMetrics } from "@/lib/mock/dashboard";
import type { DashboardMetricIcon } from "@/lib/mock/dashboard";

const metricIcons: Record<DashboardMetricIcon, typeof Wallet> = {
  wallet: Wallet,
  printer: Printer,
  store: Store,
  users: Users,
  banknote: Banknote,
};

export function DashboardKpiGrid() {
  return (
    <MetricGrid>
      {dashboardMetrics.map((metric) => (
        <StatCard
          key={metric.id}
          label={metric.label}
          value={metric.value}
          icon={metricIcons[metric.icon]}
          iconTone={metric.iconTone === "inverse" ? "brand" : metric.iconTone}
          delta={metric.delta.label}
          deltaTone={metric.delta.tone}
          subLabel={metric.subLabel}
          variant={metric.variant}
        />
      ))}
    </MetricGrid>
  );
}
