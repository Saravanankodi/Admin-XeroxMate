import type { ReactNode } from "react";
import { cn } from "@/lib/cn";

export interface PageContainerProps {
  children: ReactNode;
  className?: string;
}

export function PageContainer({ children, className }: PageContainerProps) {
  return (
    <div
      className={cn(
        "mx-auto w-full max-w-var(--layout-content-max) px-4 py-6 sm:px-6",
        className,
      )}
    >
      {children}
    </div>
  );
}
