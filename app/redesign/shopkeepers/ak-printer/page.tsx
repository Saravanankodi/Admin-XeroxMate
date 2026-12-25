import {
  Banknote,
  Clock3,
  CreditCard,
  MapPin,
  Phone,
  ShieldCheck,
  Store,
  UserRound,
} from "lucide-react";
import { PageContainer } from "@/components/layout";
import {
  MetricCard,
  PageHeading,
  SectionCard,
  StatusPill,
} from "../../_components/primitives";

const metrics = [
  { label: "Revenue", value: "₹0" },
  { label: "Completed orders", value: "0" },
  { label: "Active orders", value: "0" },
  { label: "Total orders", value: "0" },
  { label: "Cancelled orders", value: "0" },
  { label: "Rating", value: "0" },
  { label: "Avg. order", value: "₹0.00" },
];

const paymentOptions = [
  "Full online",
  "Advance online 50%",
  "Pickup",
  "COD",
];

const verificationImages = [
  { name: "ak_printer_front.jpg", size: "1.4 MB" },
  { name: "ak_printer_interior.jpg", size: "2.1 MB" },
];

export default function AkPrinterProfilePage() {
  return (
    <PageContainer className="flex flex-col gap-6">
      <PageHeading
        eyebrow="Shopkeeper profile"
        title="AK Printer"
        description="XMX-SHOP-51209 · Arun Kumar"
        actions={
          <div className="flex flex-wrap gap-2">
            <StatusPill tone="warning">Pending</StatusPill>
            <StatusPill tone="warning">Unverified</StatusPill>
          </div>
        }
      />

      <div className="grid gap-3 sm:grid-cols-2 xl:grid-cols-4">
        {metrics.map((metric) => (
          <MetricCard
            key={metric.label}
            label={metric.label}
            value={metric.value}
          />
        ))}
      </div>

      <SectionCard title="Admin controls">
        <div className="flex flex-wrap gap-3">
          <button
            type="button"
            disabled
            className="cursor-not-allowed rounded-nav bg-brand px-4 py-2.5 font-display text-sm font-semibold text-white opacity-60"
          >
            Mark Docs Verified
          </button>
          <button
            type="button"
            disabled
            className="cursor-not-allowed rounded-nav bg-success px-4 py-2.5 font-display text-sm font-semibold text-white opacity-60"
          >
            Approve &amp; Activate
          </button>
          <button
            type="button"
            disabled
            className="cursor-not-allowed rounded-nav border border-danger/30 bg-danger-soft px-4 py-2.5 font-display text-sm font-semibold text-danger opacity-60"
          >
            Suspend Shop
          </button>
        </div>
      </SectionCard>

      <div className="grid gap-5 xl:grid-cols-2">
        <SectionCard title="Contact and location">
          <dl className="grid gap-x-6 gap-y-4 sm:grid-cols-2">
            <div>
              <dt className="flex items-center gap-2 text-xs font-semibold uppercase tracking-label text-ink-muted">
                <UserRound aria-hidden="true" className="size-4 text-primary" />
                Owner
              </dt>
              <dd className="mt-1 font-display text-sm font-semibold text-ink">
                Arun Kumar
              </dd>
            </div>
            <div>
              <dt className="flex items-center gap-2 text-xs font-semibold uppercase tracking-label text-ink-muted">
                <Phone aria-hidden="true" className="size-4 text-primary" />
                Phone
              </dt>
              <dd className="mt-1 font-display text-sm font-semibold text-ink">
                +91 9629941440
              </dd>
            </div>
            <div className="sm:col-span-2">
              <dt className="text-xs font-semibold uppercase tracking-label text-ink-muted">
                Email
              </dt>
              <dd className="mt-1 break-all font-display text-sm font-semibold text-ink">
                akprinter.kumbakonam@gmail.com
              </dd>
            </div>
            <div className="sm:col-span-2">
              <dt className="flex items-center gap-2 text-xs font-semibold uppercase tracking-label text-ink-muted">
                <MapPin aria-hidden="true" className="size-4 text-primary" />
                Address
              </dt>
              <dd className="mt-1 font-display text-sm font-semibold text-ink">
                Baburajapuram, Kumbakonam, TN 612302
              </dd>
            </div>
            <div>
              <dt className="text-xs font-semibold uppercase tracking-label text-ink-muted">
                GPS
              </dt>
              <dd className="mt-1 font-display text-sm font-semibold text-ink">
                10.9602 N, 79.3845 E
              </dd>
              <p className="mt-1 text-xs text-ink-muted">99.8% precision</p>
            </div>
            <div>
              <dt className="text-xs font-semibold uppercase tracking-label text-ink-muted">
                Landline
              </dt>
              <dd className="mt-1 font-display text-sm font-semibold text-ink">
                0435 242 1108
              </dd>
            </div>
          </dl>
        </SectionCard>

        <SectionCard title="Shop hours">
          <div className="flex items-center gap-3">
            <span className="flex size-10 items-center justify-center rounded-panel bg-brand-soft text-brand">
              <Clock3 aria-hidden="true" className="size-5" />
            </span>
            <div>
              <p className="font-display font-bold text-ink">Monday–Sunday</p>
              <p className="mt-1 text-sm text-ink-soft">
                09:00 AM–10:00 PM
              </p>
            </div>
          </div>
        </SectionCard>
      </div>

      <div className="grid gap-5 xl:grid-cols-2">
        <SectionCard title="Payment options">
          <div className="grid gap-3 sm:grid-cols-2">
            {paymentOptions.map((option) => (
              <div
                key={option}
                className="flex items-center justify-between gap-3 rounded-panel border border-line p-3"
              >
                <span className="flex items-center gap-2 text-sm text-ink">
                  <CreditCard
                    aria-hidden="true"
                    className="size-4 text-primary"
                  />
                  {option}
                </span>
                <StatusPill tone="success">Enabled</StatusPill>
              </div>
            ))}
          </div>
          <div className="mt-5 rounded-panel bg-surface-soft p-4">
            <div className="flex items-center gap-2 font-display text-sm font-bold text-brand">
              <Store aria-hidden="true" className="size-4" />
              Pickup &amp; delivery
            </div>
            <div className="mt-3 grid gap-3 text-sm sm:grid-cols-3">
              <p><span className="block text-xs text-ink-muted">Fee</span>₹50</p>
              <p><span className="block text-xs text-ink-muted">Free over</span>₹500</p>
              <p><span className="block text-xs text-ink-muted">Time</span>2–4 hours</p>
            </div>
          </div>
        </SectionCard>

        <SectionCard title="Bank account">
          <dl className="grid gap-x-6 gap-y-4 sm:grid-cols-2">
            <div>
              <dt className="text-xs font-semibold uppercase tracking-label text-ink-muted">
                Account
              </dt>
              <dd className="mt-1 break-all font-mono text-sm font-semibold text-ink">
                500101013593009
              </dd>
            </div>
            <div>
              <dt className="text-xs font-semibold uppercase tracking-label text-ink-muted">
                IFSC
              </dt>
              <dd className="mt-1 font-mono text-sm font-semibold text-ink">
                CIUB0000473
              </dd>
            </div>
            <div>
              <dt className="text-xs font-semibold uppercase tracking-label text-ink-muted">
                Branch
              </dt>
              <dd className="mt-1 font-display text-sm font-semibold text-ink">
                Kabisthalam
              </dd>
            </div>
            <div>
              <dt className="text-xs font-semibold uppercase tracking-label text-ink-muted">
                Bank
              </dt>
              <dd className="mt-1 font-display text-sm font-semibold text-ink">
                City Union Bank (CIUB)
              </dd>
            </div>
          </dl>
          <div className="mt-5 flex items-center gap-2 border-t border-line pt-4 text-sm font-semibold text-success-strong">
            <Banknote aria-hidden="true" className="size-4" />
            RazorpayX Penny Drop verified
          </div>
        </SectionCard>
      </div>

      <SectionCard
        title="KYC images"
        description="2/2 images uploaded"
        action={<StatusPill tone="success"><ShieldCheck aria-hidden="true" className="mr-1 size-3.5" />2/2 uploaded</StatusPill>}
      >
        <div className="grid gap-3 sm:grid-cols-2">
          {verificationImages.map((image) => (
            <div
              key={image.name}
              className="flex items-center justify-between gap-3 rounded-panel border border-line bg-surface-soft p-4"
            >
              <div className="min-w-0">
                <p className="truncate font-display text-sm font-semibold text-ink">
                  {image.name}
                </p>
                <p className="mt-1 text-xs text-ink-muted">{image.size}</p>
              </div>
              <StatusPill tone="success">Uploaded</StatusPill>
            </div>
          ))}
        </div>
      </SectionCard>
    </PageContainer>
  );
}
