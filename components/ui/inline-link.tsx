import Link from "next/link";
import type { ReactNode } from "react";
import { cn } from "@/lib/cn";

export interface InlineLinkProps {
  href: string;
  children: ReactNode;
  className?: string;
}

export function InlineLink({ href, children, className }: InlineLinkProps) {
  return (
    <Link
      href={href}
      className={cn(
        "inline-flex items-center gap-1 whitespace-nowrap font-display text-[13px] font-semibold leading-4 text-primary hover:underline",
        className,
      )}
    >
      {children}
      <span aria-hidden="true">→</span>
    </Link>
  );
}
