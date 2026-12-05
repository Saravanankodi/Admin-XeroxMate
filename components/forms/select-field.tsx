"use client";

import { useId } from "react";
import type { SelectHTMLAttributes } from "react";
import type { LucideIcon } from "lucide-react";
import { ChevronDown } from "lucide-react";
import { cn } from "@/lib/cn";

export interface SelectOption {
  value: string;
  label: string;
}

export interface SelectFieldProps
  extends Omit<SelectHTMLAttributes<HTMLSelectElement>, "size"> {
  label: string;
  options: readonly SelectOption[];
  icon?: LucideIcon;
  wrapperClassName?: string;
}

export function SelectField({
  label,
  options,
  icon: Icon,
  wrapperClassName,
  className,
  id,
  ...props
}: SelectFieldProps) {
  const generatedId = useId();
  const selectId = id ?? generatedId;

  return (
    <div
      className={cn("relative flex min-w-0 items-center", wrapperClassName)}
    >
      <label htmlFor={selectId} className="sr-only">
        {label}
      </label>
      {Icon ? (
        <Icon
          aria-hidden="true"
          className="pointer-events-none absolute left-3 size-4 text-ink-muted"
        />
      ) : null}
      <select
        id={selectId}
        aria-label={label}
        className={cn(
          "h-10 w-full appearance-none rounded-panel border border-line bg-surface pr-9 font-display text-sm font-medium text-ink-soft",
          "focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-primary/40",
          Icon ? "pl-9" : "pl-3",
          className,
        )}
        {...props}
      >
        {options.map((option) => (
          <option key={option.value} value={option.value}>
            {option.label}
          </option>
        ))}
      </select>
      <ChevronDown
        aria-hidden="true"
        className="pointer-events-none absolute right-3 size-4 text-ink-muted"
      />
    </div>
  );
}
