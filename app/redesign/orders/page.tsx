import {
  Check,
  CircleDollarSign,
  Clock3,
  FileImage,
  LockKeyhole,
  MapPin,
  Printer,
  UserRound,
} from "lucide-react";
import { PageContainer } from "@/components/layout";
import {
  MetricCard,
  PageHeading,
  SectionCard,
  StatusPill,
} from "../_components/primitives";

const spoolerStages = [
  { name: "New", time: "12:05 PM", active: true },
  { name: "Accepted", time: "Pending", active: false },
  { name: "Printing", time: "Pending", active: false },
  { name: "Finishing", time: "Pending", active: false },
  { name: "Ready", time: "Pending", active: false },
  { name: "Completed", time: "Pending", active: false },
];

const documentCopies = [1, 2, 3, 4];

export default function RedesignOrderPage() {
  return (
    <PageContainer className="flex flex-col gap-6">
      <PageHeading
        eyebrow="Order details"
        title="Order #OMX-3547"
        description="Placed 27/11/2026 12:05:39 pm"
        actions={<StatusPill tone="warning">New</StatusPill>}
      />

      <div className="grid gap-4 sm:grid-cols-2 xl:grid-cols-4">
        <MetricCard label="Order status" value="New" note="Awaiting acceptance" />
        <MetricCard label="Payment" value="Unpaid" note="At counter" />
        <MetricCard label="Balance" value="₹1.54" note="Due at counter" />
        <MetricCard label="Queue" value="#2" note="Express Counter" />
      </div>

      <SectionCard
        title="Live spooler"
        description="Waiting for Tamil Printers acceptance. Typical acceptance time: 2–3 min."
        action={<StatusPill tone="warning">Awaiting acceptance</StatusPill>}
      >
        <div className="overflow-x-auto">
          <ol className="flex min-w-[700px] items-start">
            {spoolerStages.map((stage, index) => (
              <li
                key={stage.name}
                className="relative flex flex-1 flex-col items-center text-center"
              >
                {index < spoolerStages.length - 1 ? (
                  <span
                    aria-hidden="true"
                    className="absolute left-1/2 top-4 h-0.5 w-full bg-line"
                  />
                ) : null}
                <span
                  className={`relative z-10 flex size-8 items-center justify-center rounded-full border-2 ${
                    stage.active
                      ? "border-primary bg-primary text-white"
                      : "border-line-strong bg-white text-ink-muted"
                  }`}
                >
                  {stage.active ? (
                    <Check aria-hidden="true" className="size-4" />
                  ) : (
                    <span className="size-2 rounded-full bg-current" />
                  )}
                </span>
                <span className="mt-2 font-display text-xs font-semibold text-ink">
                  {stage.name}
                </span>
                <span className="mt-1 text-[11px] text-ink-muted">
                  {stage.time}
                </span>
              </li>
            ))}
          </ol>
        </div>
      </SectionCard>

      <div className="grid gap-5 xl:grid-cols-2">
        <SectionCard title="Customer">
          <div className="flex items-start gap-3">
            <span className="flex size-11 shrink-0 items-center justify-center rounded-full bg-brand-tint text-brand">
              <UserRound aria-hidden="true" className="size-5" />
            </span>
            <div className="min-w-0">
              <p className="font-display font-bold text-ink">Kathiravan</p>
              <p className="mt-1 break-all font-mono text-xs text-ink-muted">
                lrCe2OAhoBWrTHLRrg2kCOuZcc62
              </p>
            </div>
          </div>
        </SectionCard>

        <SectionCard
          title="Assigned shop"
          action={<StatusPill tone="info">5.0 · 142 reviews</StatusPill>}
        >
          <div className="flex items-start gap-3">
            <span className="flex size-11 shrink-0 items-center justify-center rounded-panel bg-brand-soft text-brand">
              <Printer aria-hidden="true" className="size-5" />
            </span>
            <div className="min-w-0">
              <p className="font-display font-bold text-ink">Tamil Printers</p>
              <p className="mt-1 text-sm text-ink-soft">9092579460</p>
              <p className="mt-1 text-sm text-ink-soft">Hours: 09:00–23:00</p>
            </div>
          </div>
          <div className="mt-4 flex items-start gap-2 border-t border-line pt-4 text-sm leading-6 text-ink-soft">
            <MapPin aria-hidden="true" className="mt-1 size-4 shrink-0 text-primary" />
            <span>
              No.4 Bismi Nagar, Baburajapuram, Kumbakonam TN 612302
            </span>
          </div>
        </SectionCard>
      </div>

      <SectionCard
        title="Print documents"
        description="IMG-20261005-WA0038.jpg · 274.9 KB"
        action={<StatusPill tone="success">Payload verified / synced</StatusPill>}
      >
        <div className="grid gap-3 sm:grid-cols-2">
          {documentCopies.map((copy) => (
            <div
              key={copy}
              className="flex min-w-0 items-center gap-3 rounded-panel border border-line bg-surface-soft p-3"
            >
              <span className="flex size-10 shrink-0 items-center justify-center rounded-panel bg-info-soft text-primary">
                <FileImage aria-hidden="true" className="size-5" />
              </span>
              <div className="min-w-0">
                <p className="truncate font-display text-sm font-semibold text-ink">
                  IMG-20261005-WA0038.jpg
                </p>
                <p className="mt-1 text-xs text-ink-muted">274.9 KB</p>
              </div>
            </div>
          ))}
        </div>
        <dl className="mt-5 grid grid-cols-2 gap-x-5 gap-y-4 border-t border-line pt-4 sm:grid-cols-3 lg:grid-cols-6">
          {[
            ["Paper", "A4"],
            ["Color", "B&W"],
            ["Sides", "Single-side"],
            ["Copies", "3"],
            ["Pages", "All pages"],
            ["Binding / extras", "None / none"],
          ].map(([label, value]) => (
            <div key={label}>
              <dt className="text-[11px] font-semibold uppercase tracking-label text-ink-muted">
                {label}
              </dt>
              <dd className="mt-1 font-display text-sm font-semibold text-ink">
                {value}
              </dd>
            </div>
          ))}
        </dl>
      </SectionCard>

      <div className="grid gap-5 xl:grid-cols-2">
        <SectionCard title="Payment summary">
          <div className="flex items-center justify-between gap-3">
            <span className="flex items-center gap-2 font-display text-sm font-semibold text-ink">
              <CircleDollarSign
                aria-hidden="true"
                className="size-4 text-primary"
              />
              Counter payment
            </span>
            <StatusPill tone="warning">Unpaid</StatusPill>
          </div>
          <dl className="mt-4 flex flex-col gap-3 border-t border-line pt-4 text-sm">
            <div className="flex justify-between gap-4">
              <dt className="text-ink-soft">Balance due</dt>
              <dd className="font-display font-bold text-brand">₹1.54</dd>
            </div>
          </dl>
        </SectionCard>

        <SectionCard title="Pickup">
          <div className="flex flex-wrap items-center justify-between gap-3">
            <div className="flex items-center gap-3">
              <span className="flex size-10 items-center justify-center rounded-panel bg-brand-soft text-brand">
                <Clock3 aria-hidden="true" className="size-5" />
              </span>
              <p className="font-display font-semibold text-ink">
                Express Counter
              </p>
            </div>
            <div className="rounded-panel bg-brand-soft px-4 py-2 text-center">
              <p className="text-[11px] font-semibold uppercase tracking-label text-ink-muted">
                Pickup token
              </p>
              <p className="font-display text-xl font-bold tracking-[0.15em] text-brand">
                8492
              </p>
            </div>
          </div>
        </SectionCard>
      </div>

      <SectionCard title="Review">
        <div className="flex flex-wrap items-center justify-between gap-4">
          <p className="text-sm text-ink-soft">
            Review locked until order is Ready for Pickup.
          </p>
          <button
            type="button"
            disabled
            className="inline-flex cursor-not-allowed items-center gap-2 rounded-nav border border-line bg-surface-soft px-4 py-2 font-display text-sm font-semibold text-ink-muted"
          >
            <LockKeyhole aria-hidden="true" className="size-4" />
            Review locked
          </button>
        </div>
      </SectionCard>
    </PageContainer>
  );
}
