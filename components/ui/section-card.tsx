import type { ReactNode } from "react";
import { cn } from "@/lib/cn";
import { Card, CardBody, CardHeader } from "./card";

export interface SectionCardProps {
  title: ReactNode;
  description?: ReactNode;
  badge?: ReactNode;
  action?: ReactNode;
  children: ReactNode;
  className?: string;
  bodyClassName?: string;
}

export function SectionCard({
  title,
  description,
  badge,
  action,
  children,
  className,
  bodyClassName,
}: SectionCardProps) {
  return (
    <Card className={className}>
      <CardHeader className="flex-nowrap px-4 py-4">
        <div className="flex min-w-0 flex-col gap-1">
          <div className="flex flex-wrap items-center gap-2">
            <h2 className="font-display text-lg font-bold leading-6 tracking-heading text-brand">
              {title}
            </h2>
            {badge}
          </div>
          {description ? (
            <p className="font-body text-sm text-ink-muted">{description}</p>
          ) : null}
        </div>
        {action}
      </CardHeader>
      <CardBody className={cn("p-0", bodyClassName)}>{children}</CardBody>
    </Card>
  );
}
