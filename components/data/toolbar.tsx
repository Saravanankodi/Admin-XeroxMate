"use client";

import { useState } from "react";
import type { ReactNode } from "react";
import type { LucideIcon } from "lucide-react";
import { ArrowDown, ArrowUp } from "lucide-react";
import { cn } from "@/lib/cn";
import { SearchField, SelectField } from "@/components/forms";
import type { SelectOption } from "@/components/forms";
import { Button } from "@/components/ui";

export type SortDirection = "asc" | "desc";

export interface ToolbarFilter {
  name: string;
  label: string;
  options: readonly SelectOption[];
  defaultValue?: string;
  icon?: LucideIcon;
}

export interface ToolbarSort {
  label: string;
  options: readonly SelectOption[];
  defaultValue?: string;
}

export interface SortToggleButtonProps {
  direction: SortDirection;
  onChange: (direction: SortDirection) => void;
  label?: string;
  className?: string;
}

export function SortToggleButton({
  direction,
  onChange,
  label = "Toggle sort direction",
  className,
}: SortToggleButtonProps) {
  const next: SortDirection = direction === "asc" ? "desc" : "asc";

  return (
    <Button
      variant="secondary"
      iconOnly
      onClick={() => onChange(next)}
      aria-label={`${label}: currently ${direction}`}
      leftIcon={
        direction === "asc" ? (
          <ArrowUp aria-hidden="true" className="size-4" />
        ) : (
          <ArrowDown aria-hidden="true" className="size-4" />
        )
      }
      className={className}
    />
  );
}

export interface DataToolbarProps {
  searchPlaceholder?: string;
  searchLabel?: string;
  initialSearch?: string;
  filters?: readonly ToolbarFilter[];
  sort?: ToolbarSort;
  actions?: ReactNode;
  className?: string;
}

export function DataToolbar({
  searchPlaceholder = "Search records...",
  searchLabel = "Search records",
  initialSearch = "",
  filters = [],
  sort,
  actions,
  className,
}: DataToolbarProps) {
  const [search, setSearch] = useState(initialSearch);
  const [filterValues, setFilterValues] = useState<Record<string, string>>(
    () =>
      Object.fromEntries(
        filters.map((filter) => [
          filter.name,
          filter.defaultValue ?? filter.options[0]?.value ?? "",
        ]),
      ),
  );
  const [sortValue, setSortValue] = useState(
    sort?.defaultValue ?? sort?.options[0]?.value ?? "",
  );
  const [direction, setDirection] = useState<SortDirection>("desc");

  return (
    <div className={cn("flex flex-wrap items-center gap-3", className)}>
      <SearchField
        value={search}
        onChange={(event) => setSearch(event.target.value)}
        onClear={() => setSearch("")}
        placeholder={searchPlaceholder}
        aria-label={searchLabel}
        wrapperClassName="w-full sm:w-64 lg:w-80"
      />

      {filters.map((filter) => (
        <SelectField
          key={filter.name}
          label={filter.label}
          icon={filter.icon}
          options={filter.options}
          value={filterValues[filter.name] ?? ""}
          onChange={(event) =>
            setFilterValues((current) => ({
              ...current,
              [filter.name]: event.target.value,
            }))
          }
          wrapperClassName="w-full sm:w-44"
        />
      ))}

      {sort ? (
        <>
          <SelectField
            label={sort.label}
            options={sort.options}
            value={sortValue}
            onChange={(event) => setSortValue(event.target.value)}
            wrapperClassName="w-full sm:w-44"
          />
          <SortToggleButton direction={direction} onChange={setDirection} />
        </>
      ) : null}

      {actions ? (
        <div className="ml-auto flex items-center gap-2">{actions}</div>
      ) : null}
    </div>
  );
}
