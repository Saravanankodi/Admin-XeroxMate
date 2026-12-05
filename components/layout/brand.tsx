import { Printer } from "lucide-react";
import { cn } from "@/lib/cn";

export interface BrandProps {
  compact?: boolean;
  inverse?: boolean;
  className?: string;
}

export function Brand({ compact = false, inverse = false, className }: BrandProps) {
  return (
    <span className={cn("inline-flex min-w-0 items-center gap-2", className)}>
      <span
        className={cn(
          "inline-flex size-9 shrink-0 items-center justify-center rounded-[10px]",
          inverse ? "bg-white/10 text-white" : "bg-brand text-white",
        )}
      >
        <Printer aria-hidden="true" className="size-4" strokeWidth={1.8} />
      </span>
      <span className="flex min-w-0 flex-col">
        <span
          className={cn(
            "truncate font-display text-base font-semibold leading-6 tracking-[-0.4px]",
            inverse ? "text-white" : "text-brand",
          )}
        >
          XeroxMate
        </span>
        {compact ? null : (
          <span
            className={cn(
              "truncate font-body text-xs leading-4 tracking-[0.1px]",
              inverse ? "text-white/70" : "text-ink-soft",
            )}
          >
            Admin Operations
          </span>
        )}
      </span>
    </span>
  );
}
