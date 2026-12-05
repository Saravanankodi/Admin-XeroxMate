import { GatewaySettlementCard } from "./gateway-settlement-card";
import { SupportPulseCard } from "./support-pulse-card";
import { TopPrintHubsCard } from "./top-print-hubs-card";

export function OperationalHealthRow() {
  return (
    <div className="grid grid-cols-1 gap-4 xl:grid-cols-3">
      <TopPrintHubsCard />
      <GatewaySettlementCard />
      <SupportPulseCard />
    </div>
  );
}
