import { Star } from "lucide-react";
import type { HubRatingMix } from "@/types/domain/marketplace";

export function RatingStars({
  rating,
  className = "",
}: {
  rating: number;
  className?: string;
}) {
  return (
    <span
      role="img"
      aria-label={`${rating.toFixed(1)} out of 5 stars`}
      className={`inline-flex items-center gap-0.5 text-warning ${className}`}
    >
      {Array.from({ length: 5 }, (_, index) => (
        <Star
          key={index}
          aria-hidden="true"
          className={`size-3.5 ${
            rating >= index + 1
              ? "fill-warning"
              : rating > index
                ? "fill-warning/50"
                : ""
          }`}
        />
      ))}
    </span>
  );
}

const mixStyles = [
  { label: "5-star", bar: "bg-success", swatch: "bg-success" },
  { label: "4-star", bar: "bg-warning", swatch: "bg-warning" },
  { label: "1–3 star", bar: "bg-danger", swatch: "bg-danger" },
] as const;

export function RatingMixBar({
  mix,
  compact = false,
}: {
  mix: HubRatingMix;
  compact?: boolean;
}) {
  return (
    <div
      role="img"
      aria-label={`Rating mix: ${mix[0]} percent 5-star, ${mix[1]} percent 4-star, ${mix[2]} percent 1 to 3 star`}
      className={compact ? "min-w-32" : "flex flex-col gap-3"}
    >
      <div className="flex h-2.5 w-full overflow-hidden rounded-pill bg-line">
        {mix.map((value, index) => (
          <span
            key={mixStyles[index].label}
            className={`${mixStyles[index].bar} h-full`}
            style={{ width: `${value}%` }}
          />
        ))}
      </div>
      {compact ? (
        <p className="mt-1 whitespace-nowrap text-[11px] tabular-nums text-ink-muted">
          {mix.join(" / ")}%
        </p>
      ) : (
        <div className="grid gap-2 sm:grid-cols-3">
          {mix.map((value, index) => (
            <div
              key={mixStyles[index].label}
              className="flex items-center justify-between gap-2 rounded-panel bg-surface-soft px-3 py-2"
            >
              <span className="flex items-center gap-2 text-xs text-ink-soft">
                <span
                  aria-hidden="true"
                  className={`size-2 rounded-full ${mixStyles[index].swatch}`}
                />
                {mixStyles[index].label}
              </span>
              <span className="font-display text-sm font-bold text-ink">
                {value}%
              </span>
            </div>
          ))}
        </div>
      )}
    </div>
  );
}
