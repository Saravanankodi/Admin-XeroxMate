import type { ReactNode } from "react";
import { cn } from "@/lib/cn";

export interface MetricGridProps {
  children: ReactNode;
  className?: string;
}

export function MetricGrid({ children, className }: MetricGridProps) {
  return (
    <div
      className={cn(
        "grid grid-cols-1 gap-4 sm:grid-cols-2 xl:grid-cols-5",
        className,
      )}
    >
      {children}
    </div>
  );
}
