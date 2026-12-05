"use client";

import type { InputHTMLAttributes } from "react";
import { Search, X } from "lucide-react";
import { cn } from "@/lib/cn";

export interface SearchFieldProps
  extends Omit<InputHTMLAttributes<HTMLInputElement>, "size"> {
  wrapperClassName?: string;
  onClear?: () => void;
}

export function SearchField({
  className,
  wrapperClassName,
  value,
  onClear,
  ...props
}: SearchFieldProps) {
  const hasValue = typeof value === "string" && value.length > 0;

  return (
    <div
      className={cn("relative flex min-w-0 items-center", wrapperClassName)}
    >
      <Search
        aria-hidden="true"
        className="pointer-events-none absolute left-3 size-4 text-ink-muted"
      />
      <input
        type="search"
        value={value}
        className={cn(
          "h-10 w-full rounded-panel border border-line bg-surface pl-9 pr-9 font-body text-sm text-ink placeholder:text-ink-muted",
          "focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-primary/40",
          "[&::-webkit-search-cancel-button]:hidden",
          className,
        )}
        {...props}
      />
      {hasValue ? (
        <button
          type="button"
          onClick={onClear}
          aria-label="Clear search"
          className="absolute right-2 inline-flex size-6 items-center justify-center rounded-nav text-ink-muted hover:bg-brand-soft hover:text-ink focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-primary/40"
        >
          <X aria-hidden="true" className="size-3.5" />
        </button>
      ) : null}
    </div>
  );
}
