import type { ReactNode } from "react";
import { cn } from "@/lib/cn";

export interface ContentGridProps {
  children: ReactNode;
  variant?: "equal" | "detail";
  className?: string;
}

export function ContentGrid({
  children,
  variant = "equal",
  className,
}: ContentGridProps) {
  return (
    <div
      className={cn(
        "grid grid-cols-1 gap-6",
        variant === "detail"
          ? "lg:grid-cols-[minmax(0,1.6fr)_minmax(0,1fr)]"
          : "lg:grid-cols-2",
        className,
      )}
    >
      {children}
    </div>
  );
}
