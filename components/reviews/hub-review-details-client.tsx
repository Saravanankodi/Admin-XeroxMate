"use client";

import { useMemo, useState } from "react";
import Link from "next/link";
import {
  ArrowLeft,
  Download,
  MessageSquareText,
  ShieldCheck,
  Star,
  ThumbsUp,
} from "lucide-react";
import { SearchField } from "@/components/forms";
import { Avatar, Badge, Button, Card, EmptyState } from "@/components/ui";
import type { HubReviewDetails, StudentReview } from "@/types/domain/marketplace";
import { downloadCsv } from "@/utils/export-csv";

export function HubReviewDetailsClient({ hub }: { hub: HubReviewDetails }) {
  const [query, setQuery] = useState("");
  const [ratingFilter, setRatingFilter] = useState<number | null>(null);

  const visibleReviews = useMemo(() => {
    const term = query.trim().toLocaleLowerCase();
    return hub.reviews.filter((review) => {
      const matchesSearch =
        term.length === 0 ||
        [
          review.student,
          review.orderId,
          review.institution,
          review.location,
          review.text,
        ].some((value) => value.toLocaleLowerCase().includes(term));
      return (
        matchesSearch &&
        (ratingFilter === null || Math.floor(review.rating) === ratingFilter)
      );
    });
  }, [hub.reviews, query, ratingFilter]);

  function exportHubCsv() {
    downloadCsv(
      `${hub.hubId}-reviews.csv`,
      [
        { header: "Hub", value: () => hub.name },
        { header: "Hub ID", value: () => hub.hubId },
        { header: "Owner", value: () => hub.owner },
        { header: "Average Rating", value: () => hub.rating.toFixed(1) },
        { header: "Verified Reviews", value: () => hub.verifiedReviews },
        { header: "Student", value: (row: StudentReview) => row.student },
        { header: "Order ID", value: (row: StudentReview) => row.orderId },
        { header: "Institution", value: (row: StudentReview) => row.institution },
        { header: "Rating", value: (row: StudentReview) => row.rating },
        { header: "Date", value: (row: StudentReview) => row.placedAt },
        { header: "Review", value: (row: StudentReview) => row.text },
      ],
      hub.reviews,
    );
  }

  const starDistribution =
    hub.hubId === "XMX-SHOP-51204"
      ? [
          { star: 5, count: 300, percent: 96 },
          { star: 4, count: 12, percent: 4 },
          { star: 3, count: 0, percent: 0 },
          { star: 2, count: 0, percent: 0 },
          { star: 1, count: 0, percent: 0 },
        ]
      : [
          { star: 5, count: null, percent: hub.ratingMix[0] },
          { star: 4, count: null, percent: hub.ratingMix[1] },
          { star: 3, count: null, percent: hub.ratingMix[2] / 3 },
          { star: 2, count: null, percent: hub.ratingMix[2] / 3 },
          { star: 1, count: null, percent: hub.ratingMix[2] / 3 },
        ];

  return (
    <div className="flex flex-col gap-5">
      <header className="flex flex-wrap items-start justify-between gap-4">
        <div>
          <div className="flex flex-wrap items-center gap-3">
            <h1 className="font-display text-3xl font-bold tracking-heading text-brand">
              {hub.name} — Reviews
            </h1>
            <Badge tone="brand">{hub.hubId}</Badge>
            {hub.tier ? <Badge tone="success">{hub.tier}</Badge> : null}
          </div>
          <p className="mt-2 text-sm text-ink-soft">
            Owner: {hub.owner}
            {hub.ownerAddress ? ` • ${hub.ownerAddress}` : ` • ${hub.location}`}
            {hub.phone ? ` • ${hub.phone}` : null}
          </p>
        </div>
        <div className="flex flex-wrap gap-2">
          <Link
            href="/reviews"
            className="inline-flex items-center gap-2 rounded-nav border border-line bg-surface px-3 py-2 font-display text-xs font-bold text-primary hover:bg-brand-soft"
          >
            <ArrowLeft aria-hidden="true" className="size-4" />
            Back to Hub Ratings
          </Link>
          <Button
            variant="secondary"
            leftIcon={<Download aria-hidden="true" className="size-4" />}
            onClick={exportHubCsv}
          >
            Export Hub CSV
          </Button>
        </div>
      </header>

      <div className="grid gap-4 xl:grid-cols-[0.8fr_1.2fr]">
        <Card className="flex h-[257px] flex-col justify-between rounded-card  bg-violet-950 p-6 text-white">
          <div className="flex items-start justify-between">
            <p className="font-display text-sm font-bold text-white">Store Rating Score</p>
            {hub.tier ? (
              <Badge tone="brand" className="bg-primary text-white">{hub.tier}</Badge>
            ) : null}
          </div>
          <div className="flex items-center gap-4">
            <span className="font-display text-5xl font-bold text-white">{hub.rating.toFixed(1)}</span>
            <div>
              <div className="flex gap-1 text-primary">
                {Array.from({ length: 5 }, (_, index) => (
                  <Star
                    key={index}
                    aria-hidden="true"
                    className={`size-5 ${index < Math.round(hub.rating) ? "fill-current" : "text-white/30"}`}
                  />
                ))}
              </div>
              <p className="mt-2 text-xs text-brand-tint">
                Based on {hub.verifiedReviews} verified student reviews
              </p>
            </div>
          </div>
          <div className="flex items-center justify-between border-t border-white/15 pt-4 text-sm">
            <span className="flex items-center gap-2">
              <ThumbsUp aria-hidden="true" className="size-4" />
              {hub.recommendationPercent !== null ? `${hub.recommendationPercent}% Recommended` : "Recommendation not provided"}
            </span>
            <span>{hub.openDisputes !== null ? `${hub.openDisputes} open disputes` : "Open disputes not provided"}</span>
          </div>
        </Card>

        <Card className="h-[257px] p-5">
          <div className="flex items-start justify-between">
            <h2 className="font-display text-xl font-bold text-brand">Star Distribution</h2>
            {hub.hubId === "XMX-SHOP-51204" ? (
              <Badge tone="brand">Active Term 2026</Badge>
            ) : null}
          </div>
          <div className="mt-5 flex flex-col gap-3">
            {starDistribution.map((item) => {
              const maxPercent = Math.max(...starDistribution.map((row) => row.percent), 1);
              return (
                <div key={item.star} className="grid grid-cols-[44px_1fr_92px] items-center gap-3">
                  <span className="font-display text-sm font-bold text-ink">{item.star} ★</span>
                  <div className="h-3 overflow-hidden rounded-pill bg-line">
                    {item.percent > 0 ? (
                      <div
                        className="h-full rounded-pill bg-primary"
                        style={{ width: `${Math.max(2, (item.percent / maxPercent) * 100)}%` }}
                      />
                    ) : null}
                  </div>
                  <span className="text-right text-sm text-ink-soft">
                    {item.count !== null ? `${item.count} ` : ""}({item.percent}%)
                  </span>
                </div>
              );
            })}
          </div>
          <p className="mt-4 flex items-center gap-2 border-t border-line pt-4 text-xs text-ink-soft">
            <ShieldCheck aria-hidden="true" className="size-4 text-primary" />
            {hub.replyRate}% Shopkeeper Reply Rate
            {hub.averageResponseTime ? ` • Avg response time ${hub.averageResponseTime}` : ""}
          </p>
        </Card>
      </div>

      <Card className="p-4">
        <div className="flex flex-wrap items-center gap-3">
          <SearchField
            value={query}
            onChange={(event) => setQuery(event.target.value)}
            onClear={() => setQuery("")}
            placeholder="Search by student name, order ID, or keywords (e.g. spiral, OMX-10022)..."
            aria-label="Search hub reviews"
            wrapperClassName="w-full flex-1"
          />
          <div className="flex flex-wrap gap-1">
            {[null, 5, 4, 3, 2, 1].map((rating) => (
              <button
                key={rating ?? "all"}
                type="button"
                aria-pressed={ratingFilter === rating}
                onClick={() => setRatingFilter(rating)}
                className={`rounded-nav px-3 py-2 font-display text-xs font-bold ${
                  ratingFilter === rating
                    ? "bg-brand text-white"
                    : "border border-line bg-surface text-brand"
                }`}
              >
                {rating === null ? "All Hubs (54)" : `${rating} ★`}
              </button>
            ))}
          </div>
        </div>
      </Card>

      <div className="flex flex-col gap-4">
        {visibleReviews.map((review) => (
          <ReviewCard key={review.id} review={review} />
        ))}
        {visibleReviews.length === 0 ? (
          <EmptyState
            icon={MessageSquareText}
            title={hub.reviews.length === 0 ? "Individual review content not provided" : "No reviews match these filters"}
            description={
              hub.reviews.length === 0
                ? "The supplied PDF contains hub-level totals but no individual student review cards for this hub."
                : "Clear the search or choose another star rating."
            }
          />
        ) : null}
      </div>
    </div>
  );
}

function ReviewCard({ review }: { review: StudentReview }) {
  return (
    <Card className="min-h-[150px] px-5 py-5">
      <div className="flex flex-wrap items-start justify-between gap-4">
        <div className="flex items-start gap-3">
          <Avatar name={review.student} size="sm" tone="brand" />
          <div>
            <div className="flex flex-wrap items-center gap-2">
              <h3 className="font-display text-lg font-bold text-brand">{review.student}</h3>
              <Badge tone="success">Verified Pickup</Badge>
            </div>
            <p className="mt-1 text-sm text-ink-soft">
              {[review.institution, review.location, review.placedAt].filter(Boolean).join(" • ")}
            </p>
          </div>
        </div>
        <div className="flex items-center gap-2">
          <span className="rounded-panel border border-line px-3 py-2 text-xs text-ink-soft">
            Order: <span className="ml-1 font-bold text-primary">{review.orderId}</span>
          </span>
          <div className="flex items-center gap-0.5 text-primary">
            {Array.from({ length: 5 }, (_, index) => (
              <Star
                key={index}
                aria-hidden="true"
                className={`size-4 ${index < review.rating ? "fill-current" : "text-line-strong"}`}
              />
            ))}
          </div>
          <span className="font-display text-sm font-bold text-ink">{review.rating.toFixed(1)}</span>
        </div>
      </div>
      <p className="mt-5 text-[15px] leading-6 text-ink">{review.text}</p>
      {review.reply ? (
        <div className="mt-4 rounded-panel bg-brand-soft p-3 text-sm text-ink-soft">
          <span className="font-bold text-brand">Shopkeeper reply:</span> {review.reply}
        </div>
      ) : null}
    </Card>
  );
}
