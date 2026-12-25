"use client";

import { useMemo, useState } from "react";
import Link from "next/link";
import {
  ArrowUpRight,
  CheckCircle2,
  Download,
  Gavel,
  Medal,
  Star,
  Verified,
} from "lucide-react";
import { DataTable } from "@/components/data";
import type { Column } from "@/components/data";
import { SearchField } from "@/components/forms";
import { Badge, Button, Card } from "@/components/ui";
import { hubRatings, hubReviewSummary } from "@/lib/mock/hub-reviews";
import type { HubRatingRecord } from "@/types/domain/marketplace";
import { downloadCsv } from "@/utils/export-csv";

export function ReviewsClient() {
  const [query, setQuery] = useState("");
  const [ratingFilter, setRatingFilter] = useState<number | null>(null);

  const visibleHubs = useMemo(() => {
    const searchTerm = query.trim().toLocaleLowerCase();
    return hubRatings.filter((hub) => {
      const matchesSearch =
        searchTerm.length === 0 ||
        [hub.name, hub.owner, hub.location, hub.hubId].some((value) =>
          value?.toLocaleLowerCase().includes(searchTerm),
        );
      const matchesRating =
        ratingFilter === null || Math.floor(hub.rating) === ratingFilter;
      return matchesSearch && matchesRating;
    });
  }, [query, ratingFilter]);

  const columns: Column<HubRatingRecord>[] = [
    {
      id: "hub",
      header: "Print Hub & ID",
      minWidth: "14.5rem",
      cell: (hub) => (
        <div className="text-left">
          <Link
            href={`/reviews/${encodeURIComponent(hub.hubId)}`}
            className="font-display text-sm font-bold text-primary hover:underline"
          >
            {hub.name}
          </Link>
          <p className="mt-1 font-mono text-xs text-ink-muted">{hub.hubId}</p>
        </div>
      ),
    },
    {
      id: "owner",
      header: "Owner & Location",
      minWidth: "15rem",
      cell: (hub) => (
        <div className="text-left">
          <p className="font-display text-sm font-bold text-ink">{hub.owner}</p>
          <p className="mt-1 text-xs text-ink-soft">{hub.location}</p>
        </div>
      ),
    },
    {
      id: "rating",
      header: "Rating Score",
      minWidth: "8rem",
      cell: (hub) => (
        <span
          className={`inline-flex items-center gap-1.5 rounded-pill px-3 py-1.5 font-display text-sm font-bold ${
            hub.rating >= 4.5
              ? "bg-success-soft text-success-strong"
              : hub.rating >= 4
                ? "bg-warning-soft text-warning-strong"
                : "bg-danger-soft text-danger-strong"
          }`}
        >
          <Star aria-hidden="true" className="size-3.5 fill-current" />
          {hub.rating.toFixed(1)}
        </span>
      ),
    },
    {
      id: "mix",
      header: "Star Mix (5★ / 4★ / ≤3★)",
      minWidth: "16rem",
      cell: (hub) => (
        <div className="text-left">
          <div className="mb-2 flex h-2.5 w-full overflow-hidden rounded-pill bg-line">
            <span className="h-full bg-primary" style={{ width: `${hub.ratingMix[0]}%` }} />
            <span className="h-full bg-[#22a7f0]" style={{ width: `${hub.ratingMix[1]}%` }} />
            <span className="h-full bg-[#b9363b]" style={{ width: `${hub.ratingMix[2]}%` }} />
          </div>
          <p className="text-xs text-ink-soft">
            {hub.ratingMix[0]}% 5★ · {hub.ratingMix[1]}% 4★ · {hub.ratingMix[2]}% ≤3★
          </p>
        </div>
      ),
    },
    {
      id: "reviews",
      header: "Reviews & Reply",
      minWidth: "10rem",
      cell: (hub) => (
        <div className="text-left">
          <p className="font-display text-sm font-bold text-brand">
            {hub.verifiedReviews} Reviews
          </p>
          <p
            className={`mt-1 text-xs font-semibold ${
              hub.replyRate >= 90
                ? "text-success-strong"
                : hub.replyRate >= 70
                  ? "text-warning-strong"
                  : "text-danger-strong"
            }`}
          >
            {hub.replyRate}% Reply Rate
          </p>
        </div>
      ),
    },
    {
      id: "action",
      header: "Action",
      align: "right",
      cell: (hub) => (
        <Link
          href={`/reviews/${encodeURIComponent(hub.hubId)}`}
          className="inline-flex items-center gap-1 rounded-nav border border-line px-3 py-2 font-display text-xs font-bold text-primary hover:bg-brand-soft"
        >
          View Hub
          <ArrowUpRight aria-hidden="true" className="size-3.5" />
        </Link>
      ),
    },
  ];

  function exportRatings() {
    downloadCsv(
      "xeroxmate-hub-ratings.csv",
      [
        { header: "Hub", value: (hub) => hub.name },
        { header: "Hub ID", value: (hub) => hub.hubId },
        { header: "Owner", value: (hub) => hub.owner },
        { header: "Location", value: (hub) => hub.location },
        { header: "Rating", value: (hub) => hub.rating.toFixed(1) },
        { header: "5 Star Mix %", value: (hub) => hub.ratingMix[0] },
        { header: "4 Star Mix %", value: (hub) => hub.ratingMix[1] },
        { header: "Up to 3 Star Mix %", value: (hub) => hub.ratingMix[2] },
        { header: "Verified Reviews", value: (hub) => hub.verifiedReviews },
        { header: "Reply Rate %", value: (hub) => hub.replyRate },
      ],
      visibleHubs,
    );
  }

  return (
    <div className="flex flex-col gap-5">
      <header className="flex flex-wrap items-end justify-between gap-4">
        <div>
          <div className="flex flex-wrap items-center gap-3">
            <h1 className="font-display text-[28px] font-bold leading-9 tracking-heading text-brand">
              Shops Reviews
            </h1>
            <Badge tone="brand">{hubReviewSummary.totalHubs} Active Hubs</Badge>
          </div>
          <p className="mt-1 text-sm text-ink-soft">
            Monitor shopkeeper quality scores, star breakdowns, response rates, and open rating disputes across the network.
          </p>
        </div>
        <Button
          variant="secondary"
          leftIcon={<Download aria-hidden="true" className="size-4" />}
          onClick={exportRatings}
        >
          Export Hub Ratings (CSV)
        </Button>
      </header>

      <div className="grid grid-cols-1 gap-4 sm:grid-cols-2 xl:grid-cols-4">
        <div className="flex min-h-[138px] flex-col justify-between rounded-card bg-brand p-4 text-white">
          <div className="flex items-center justify-between">
            <p className="font-display text-sm font-semibold text-brand-tint">Avg Hub Rating</p>
            <span className="flex size-12 items-center justify-center rounded-pill bg-white/10">
              <Star aria-hidden="true" className="size-6 fill-white" />
            </span>
          </div>
          <div>
            <p className="font-display text-3xl font-bold">{hubReviewSummary.averageRating.toFixed(1)} <span className="text-lg">★</span></p>
            <p className="mt-1 text-xs text-brand-tint">{hubReviewSummary.positivePickups}% positive pickups</p>
          </div>
        </div>
        <div className="flex min-h-[138px] flex-col justify-between rounded-card border border-line bg-surface p-4">
          <div className="flex items-center justify-between">
            <p className="font-display text-sm font-semibold text-ink-soft">Verified Reviews</p>
            <Verified aria-hidden="true" className="size-6 text-primary" />
          </div>
          <div>
            <p className="font-display text-3xl font-bold text-brand">{hubReviewSummary.verifiedReviews.toLocaleString("en-IN")}</p>
            <p className="mt-1 text-xs text-ink-muted">{hubReviewSummary.otpLinked}% OTP checkout linked</p>
          </div>
        </div>
        <div className="flex min-h-[138px] flex-col justify-between rounded-card border border-line bg-surface p-4">
          <div className="flex items-center justify-between">
            <p className="font-display text-sm font-semibold text-ink-soft">Top Tier Hubs (4.8+)</p>
            <Medal aria-hidden="true" className="size-6 text-success" />
          </div>
          <div>
            <p className="font-display text-3xl font-bold text-brand">{hubReviewSummary.topTierHubs} / {hubReviewSummary.totalHubs}</p>
            <p className="mt-1 text-xs text-ink-muted">{hubReviewSummary.topTierAverageReplyRate}% avg reply rate</p>
          </div>
        </div>
        <div className="flex min-h-[138px] flex-col justify-between rounded-card border border-line bg-surface p-4">
          <div className="flex items-center justify-between">
            <p className="font-display text-sm font-semibold text-ink-soft">Flagged / Disputed</p>
            <Gavel aria-hidden="true" className="size-6 text-danger" />
          </div>
          <div>
            <p className="font-display text-3xl font-bold text-danger">{hubReviewSummary.flaggedHubs} Hubs</p>
            <p className="mt-1 text-xs text-ink-muted">{hubReviewSummary.reviewWindowHours}h dispute review active</p>
          </div>
        </div>
      </div>

      <Card className="p-4">
        <div className="flex flex-wrap items-center gap-3">
          <SearchField
            value={query}
            onChange={(event) => setQuery(event.target.value)}
            onClear={() => setQuery("")}
            placeholder="Search by shop name, owner, hub ID, or campus location..."
            aria-label="Search hubs"
            wrapperClassName="w-full flex-1"
          />
          <div className="flex flex-wrap gap-1">
            {[null, 5, 4, 3, 2, 1].map((rating) => (
              <button
                key={rating ?? "all"}
                type="button"
                aria-pressed={ratingFilter === rating}
                onClick={() => setRatingFilter(rating)}
                className={`inline-flex items-center gap-1 rounded-nav px-3 py-2 font-display text-xs font-bold ${
                  ratingFilter === rating
                    ? "bg-brand text-white"
                    : "border border-line bg-surface text-brand"
                }`}
              >
                {rating === null ? `All Hubs (${hubReviewSummary.totalHubs})` : `${rating} ★`}
              </button>
            ))}
          </div>
        </div>
      </Card>

      <Card className="overflow-hidden">
        <div className="flex min-h-[58px] items-center justify-between border-b border-line px-5 py-3">
          <h2 className="flex items-center gap-2 font-display text-lg font-bold text-brand">
            <CheckCircle2 aria-hidden="true" className="size-5 text-primary" />
            Complete Hub Ratings Breakdown
          </h2>
          <p className="text-xs text-ink-muted">Showing 6 featured hubs · Sorted by standing</p>
        </div>
        <DataTable
          columns={columns}
          rows={visibleHubs}
          getRowKey={(hub) => hub.hubId}
          caption="Complete hub ratings breakdown"
          density="compact"
          emptyTitle="No hubs match these filters"
          emptyDescription="Clear the search or choose a different star rating."
          tableClassName="min-w-[1150px] [&_tbody_tr]:h-[82px]"
        />
      </Card>
    </div>
  );
}
