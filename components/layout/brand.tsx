import Image from "next/image";
import { cn } from "@/lib/cn";

export interface BrandProps {
  compact?: boolean;
  inverse?: boolean;
  className?: string;
}

export function Brand({ compact = false, inverse = false, className }: BrandProps) {
  return (
    <span className={cn("inline-flex min-w-0 items-center", className)}>
      <Image
        src="/xeroxmate-brand.png"
        alt="XeroxMate Admin Operations"
        width={322}
        height={105}
        priority
        className={cn(
          "h-[52px] w-[160px] shrink-0 object-contain object-left",
          compact && "h-[46px] w-[142px]",
          inverse && "rounded bg-white",
        )}
      />
    </span>
  );
}
