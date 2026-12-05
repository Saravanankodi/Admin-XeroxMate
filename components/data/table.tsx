import type { CSSProperties, ReactNode } from "react";
import { Inbox } from "lucide-react";
import { cn } from "@/lib/cn";
import { EmptyState, Skeleton } from "@/components/ui";

export type ColumnAlign = "left" | "center" | "right";

export interface Column<T> {
  id: string;
  header: ReactNode;
  cell: (row: T, index: number) => ReactNode;
  align?: ColumnAlign;
  className?: string;
  headerClassName?: string;
  minWidth?: string;
}

export interface DataTableProps<T> {
  columns: readonly Column<T>[];
  rows: readonly T[];
  getRowKey: (row: T, index: number) => string;
  caption?: string;
  selectedRowKey?: string;
  empty?: ReactNode;
  emptyTitle?: string;
  emptyDescription?: string;
  loading?: boolean;
  skeletonRows?: number;
  density?: "default" | "compact";
  className?: string;
  tableClassName?: string;
}

const alignClasses: Record<ColumnAlign, string> = {
  left: "text-left",
  center: "text-center",
  right: "text-right",
};

export function DataTable<T>({
  columns,
  rows,
  getRowKey,
  caption = "Data table",
  selectedRowKey,
  empty,
  emptyTitle = "No records found",
  emptyDescription,
  loading = false,
  skeletonRows = 5,
  density = "default",
  className,
  tableClassName,
}: DataTableProps<T>) {
  const compact = density === "compact";
  return (
    <div className={cn("w-full overflow-x-auto", className)}>
      <table
        className={cn("w-full min-w-4xl border-collapse", tableClassName)}
      >
        <caption className="sr-only">{caption}</caption>
        <thead className="bg-surface-soft">
          <tr>
            {columns.map((column, columnIndex) => (
              <th
                key={column.id}
                scope="col"
                style={
                  column.minWidth ? { minWidth: column.minWidth } : undefined
                }
                className={cn(
                  "whitespace-nowrap border-b border-line font-display font-semibold text-black",
                  compact
                    ? "px-2.5 py-3 text-xs leading-[14px] tracking-label uppercase"
                    : "px-4 py-3 text-[13px] leading-4 tracking-[0.2px]",
                  alignClasses[
                    column.align ?? (columnIndex === 0 ? "left" : "center")
                  ],
                  column.headerClassName,
                )}
              >
                {column.header}
              </th>
            ))}
          </tr>
        </thead>
        <tbody>
          {loading ? (
            Array.from({ length: skeletonRows }, (_, rowIndex) => (
              <tr key={`skeleton-${rowIndex}`}>
                {columns.map((column, columnIndex) => (
                  <td
                    key={column.id}
                    className={cn(
                      "border-b border-line",
                      compact ? "px-2.5 py-3.5" : "px-4 py-3.5",
                    )}
                  >
                    <Skeleton
                      className={cn(
                        "h-4",
                        columnIndex === 0 ? "w-3/4" : "w-1/2",
                      )}
                    />
                  </td>
                ))}
              </tr>
            ))
          ) : rows.length === 0 ? (
            <tr>
              <td colSpan={columns.length}>
                {empty ?? (
                  <EmptyState
                    icon={Inbox}
                    title={emptyTitle}
                    description={emptyDescription}
                  />
                )}
              </td>
            </tr>
          ) : (
            rows.map((row, index) => {
              const rowKey = getRowKey(row, index);
              const selected = rowKey === selectedRowKey;

              return (
                <tr
                  key={rowKey}
                  className={cn(
                    "transition-colors hover:bg-surface-soft",
                    selected && "bg-brand-soft",
                  )}
                >
                   {columns.map((column, columnIndex) => (
                     <td
                       key={column.id}
                       style={
                         column.minWidth
                           ? ({ minWidth: column.minWidth } as CSSProperties)
                           : undefined
                       }
                      className={cn(
                        "border-b border-line align-middle font-body text-sm text-ink-soft",
                        compact ? "px-2.5 py-3.5" : "px-4 py-3.5",
                        alignClasses[
                          column.align ?? (columnIndex === 0 ? "left" : "center")
                        ],
                        column.className,
                      )}
                     >
                      {column.cell(row, index)}
                    </td>
                  ))}
                </tr>
              );
            })
          )}
        </tbody>
      </table>
    </div>
  );
}
