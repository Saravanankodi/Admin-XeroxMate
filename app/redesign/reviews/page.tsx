"use client";

import { useState } from "react";
import { Search, Star } from "lucide-react";
import Link from "next/link";
import { PageContainer } from "@/components/layout";
import {
  MetricCard,
  PageHeading,
  RatingStars,
  SectionCard,
  StatusPill,
} from "../_components/primitives";

const hubs = [
  {
    name: "Tamil Printers",
    owner: "Muruganandam S",
    location: "Madurai West Campus",
    rating: "5.0",
    mix: "96% / 4% / 0%",
    reviews: "312",
    replies: "98%",
  },
  {
    name: "Madurai Print Hub",
    owner: "Vignesh S",
    location: "Madurai West Campus",
    rating: "4.9",
    mix: "90% / 9% / 1%",
    reviews: "428",
    replies: "95%",
  },
  {
    name: "Sri Murugan Xerox",
    owner: "Karthikeyan R",
    location: "Vallam Gate Thanjavur",
    rating: "4.8",
    mix: "84% / 13% / 3%",
    reviews: "276",
    replies: "91%",
  },
  {
    name: "Surya Digital Xerox",
    owner: "Prakash R",
    location: "Ariyalur Main Road",
    rating: "4.6",
    mix: "76% / 18% / 6%",
    reviews: "184",
    replies: "79%",
  },
  {
    name: "Metro Copy Center",
    owner: "Selva Kumar",
    location: "Trichy Engineering Gate",
    rating: "4.1",
    mix: "58% / 26% / 16%",
    reviews: "118",
    replies: "64%",
  },
  {
    name: "AK Printer",
    owner: "Arun Kumar",
    location: "Baburajapuram Kumbakonam",
    rating: "3.8",
    mix: "48% / 27% / 25%",
    reviews: "94",
    replies: "52%",
  },
];

const ratingFilters = ["5", "4", "3", "2", "1"];

export default function ShopReviewsPage() {
  const [query, setQuery] = useState("");
  const [ratingFilter, setRatingFilter] = useState<string | null>(null);
  const normalizedQuery = query.trim().toLocaleLowerCase();
  const visibleHubs = hubs.filter((hub) => {
    const matchesQuery =
      normalizedQuery.length === 0 ||
      [hub.name, hub.owner, hub.location].some((value) =>
        value.toLocaleLowerCase().includes(normalizedQuery),
      );
    const matchesRating =
      ratingFilter === null ||
      Math.floor(Number(hub.rating)) === Number(ratingFilter);

    return matchesQuery && matchesRating;
  });

  return (
    <PageContainer className="flex flex-col gap-6">
      <PageHeading eyebrow="Marketplace feedback" title="Shops Reviews" />

      <div className="grid gap-4 sm:grid-cols-2 xl:grid-cols-4">
        <MetricCard
          label="Avg. hub rating"
          value="4.8"
          note="98.4% positive pickups"
        />
        <MetricCard
          label="Verified reviews"
          value="1,842"
          note="100% OTP checkout linked"
        />
        <MetricCard
          label="Top tier hubs"
          value="48 / 54"
          note="94% avg reply"
        />
        <MetricCard
          label="Flagged / disputed"
          value="2 hubs"
          note="48h review active"
        />
      </div>

      <SectionCard title="Shop reviews">
        <div className="mb-5 flex flex-wrap items-center justify-between gap-3">
          <div className="flex flex-wrap items-center gap-3">
            <label className="flex h-10 min-w-48 items-center gap-2 rounded-nav border border-line bg-white px-3 text-sm text-ink-muted focus-within:ring-2 focus-within:ring-primary/30">
              <Search aria-hidden="true" className="size-4 shrink-0" />
              <span className="sr-only">Search hubs</span>
              <input
                value={query}
                onChange={(event) => setQuery(event.target.value)}
                placeholder="Search hubs"
                className="min-w-0 flex-1 bg-transparent outline-none placeholder:text-ink-muted"
              />
            </label>
            <div
              aria-label="Rating filters"
              className="flex flex-wrap items-center gap-2"
            >
              <button
                type="button"
                aria-pressed={ratingFilter === null}
                onClick={() => setRatingFilter(null)}
                className={`rounded-pill border px-3 py-2 font-display text-xs font-semibold ${
                  ratingFilter === null
                    ? "border-brand bg-brand text-white"
                    : "border-line bg-white text-ink-soft"
                }`}
              >
                All Hubs (54)
              </button>
              {ratingFilters.map((rating) => (
                <button
                  key={rating}
                  type="button"
                  aria-pressed={ratingFilter === rating}
                  onClick={() =>
                    setRatingFilter((current) =>
                      current === rating ? null : rating,
                    )
                  }
                  className={`inline-flex items-center gap-1 rounded-pill border px-3 py-2 font-display text-xs font-semibold transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-primary/40 ${
                    ratingFilter === rating
                      ? "border-brand bg-brand-soft text-brand"
                      : "border-line bg-white text-ink-soft"
                  }`}
                >
                  <Star
                    aria-hidden="true"
                    className="size-3.5 fill-warning text-warning"
                  />
                  {rating}
                </button>
              ))}
            </div>
          </div>
        </div>

        <div className="overflow-x-auto">
          <table className="w-full min-w-[1060px] border-collapse text-left">
            <thead>
              <tr className="border-b border-line text-[11px] font-semibold uppercase tracking-label text-ink-muted">
                <th scope="col" className="pb-3 pr-4">Hub</th>
                <th scope="col" className="pb-3 pr-4">Owner</th>
                <th scope="col" className="pb-3 pr-4">Location</th>
                <th scope="col" className="pb-3 pr-4">Rating</th>
                <th scope="col" className="pb-3 pr-4">Mix</th>
                <th scope="col" className="pb-3 pr-4 text-right">Reviews</th>
                <th scope="col" className="pb-3 text-right">Avg. reply</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-line">
              {visibleHubs.map((hub) => (
                <tr key={hub.name}>
                  <td className="py-4 pr-4 font-display text-sm font-bold text-brand">
                    {hub.name === "AK Printer" ? (
                      <Link
                        href="/redesign/shopkeepers/ak-printer"
                        className="hover:underline"
                      >
                        {hub.name}
                      </Link>
                    ) : (
                      hub.name
                    )}
                  </td>
                  <td className="py-4 pr-4 text-sm text-ink-soft">
                    {hub.owner}
                  </td>
                  <td className="py-4 pr-4 text-sm text-ink-soft">
                    {hub.location}
                  </td>
                  <td className="py-4 pr-4">
                    <div className="flex items-center gap-2">
                      <RatingStars rating={Number(hub.rating)} />
                      <span className="font-display text-sm font-bold text-ink">
                        {hub.rating}
                      </span>
                    </div>
                  </td>
                  <td className="py-4 pr-4 text-sm tabular-nums text-ink-soft">
                    {hub.mix}
                  </td>
                  <td className="py-4 pr-4 text-right text-sm text-ink">
                    {hub.reviews}
                  </td>
                  <td className="py-4 text-right">
                    <StatusPill
                      tone={Number(hub.replies.replace("%", "")) >= 90 ? "success" : "neutral"}
                    >
                      {hub.replies}
                    </StatusPill>
                  </td>
                </tr>
              ))}
              {visibleHubs.length === 0 ? (
                <tr>
                  <td
                    colSpan={7}
                    className="py-10 text-center text-sm text-ink-muted"
                  >
                    No hubs match this search and rating.
                  </td>
                </tr>
              ) : null}
            </tbody>
          </table>
        </div>
      </SectionCard>
    </PageContainer>
  );
}
