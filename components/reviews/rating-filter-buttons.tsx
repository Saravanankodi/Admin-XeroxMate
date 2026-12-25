"use client";

import { Star } from "lucide-react";
import { Button } from "@/components/ui";

export type RatingFilter = number | null;

export function RatingFilterButtons({
  value,
  onChange,
  label,
}: {
  value: RatingFilter;
  onChange: (value: RatingFilter) => void;
  label: string;
}) {
  return (
    <div role="group" aria-label={label} className="flex flex-wrap gap-2">
      <Button
        variant={value === null ? "primary" : "secondary"}
        size="sm"
        aria-pressed={value === null}
        onClick={() => onChange(null)}
      >
        All ratings
      </Button>
      {[5, 4, 3, 2, 1].map((rating) => (
        <Button
          key={rating}
          variant={value === rating ? "primary" : "secondary"}
          size="sm"
          aria-pressed={value === rating}
          aria-label={`${rating} star reviews`}
          onClick={() => onChange(rating)}
          leftIcon={<Star aria-hidden="true" className="size-3.5 fill-warning text-warning" />}
        >
          {rating}
        </Button>
      ))}
    </div>
  );
}
