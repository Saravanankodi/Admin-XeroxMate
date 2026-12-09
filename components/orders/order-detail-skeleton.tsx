import { Card, Skeleton } from "@/components/ui";

export function OrderDetailSkeleton() {
  return (
    <div aria-hidden="true" className="flex flex-col gap-3">
      <div className="flex flex-wrap items-center justify-between gap-4 border-b border-line pb-4">
        <div className="flex flex-col gap-2">
          <Skeleton className="h-9 w-40" />
          <Skeleton className="h-4 w-56" />
        </div>
        <Skeleton className="h-9 w-36" />
      </div>

      <Card className="p-4">
        <Skeleton className="h-28 w-full" />
      </Card>

      <Card className="p-4">
        <Skeleton className="h-8 w-full" />
      </Card>

      <div className="grid gap-4 lg:grid-cols-2">
        <Card className="p-4">
          <Skeleton className="h-56 w-full" />
        </Card>
        <Card className="p-4">
          <Skeleton className="h-56 w-full" />
        </Card>
      </div>

      <Card className="p-4">
        <Skeleton className="h-24 w-full" />
      </Card>

      <Card className="p-4">
        <Skeleton className="h-48 w-full" />
      </Card>

      <Card className="p-4">
        <Skeleton className="h-32 w-full" />
      </Card>

      <Card className="p-4">
        <Skeleton className="h-24 w-full" />
      </Card>
    </div>
  );
}
