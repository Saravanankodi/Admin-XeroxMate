"use client";

import type { ReactNode } from "react";
import { useMemo, useState } from "react";
import {
  AlertTriangle,
  CheckCircle2,
  Download,
  Inbox,
  Mail,
  Phone,
  Search,
  Store,
  UserRound,
  X,
} from "lucide-react";
import { SearchField } from "@/components/forms";
import { Badge, Button, Card } from "@/components/ui";
import { supportSummary, supportTickets } from "@/lib/mock/support-tickets";
import type {
  SupportQueue,
  SupportStatus,
  SupportTicket,
} from "@/types/domain/support";
import { downloadCsv } from "@/utils/export-csv";

const queueTabs: Array<{ label: SupportQueue; count: number }> = [
  { label: "All", count: 24 },
  { label: "Customer", count: 16 },
  { label: "Shopkeeper", count: 8 },
];

export function SupportTicketsClient() {
  const [queue, setQueue] = useState<SupportQueue>("All");
  const [status, setStatus] = useState<"All" | SupportStatus>("All");
  const [category, setCategory] = useState("All Categories");
  const [priority, setPriority] = useState("All Priorities");
  const [query, setQuery] = useState("");
  const [selected, setSelected] = useState<SupportTicket | null>(null);

  const categories = useMemo(
    () => ["All Categories", ...Array.from(new Set(supportTickets.map((ticket) => ticket.category)))],
    [],
  );

  const visibleTickets = useMemo(() => {
    const term = query.trim().toLowerCase();
    return supportTickets.filter((ticket) => {
      if (queue !== "All" && ticket.raisedByType !== queue) return false;
      if (status !== "All" && ticket.status !== status) return false;
      if (category !== "All Categories" && ticket.category !== category) return false;
      if (priority !== "All Priorities" && ticket.priority !== priority) return false;
      if (
        term &&
        ![
          ticket.id,
          ticket.raisedBy,
          ticket.raisedMeta,
          ticket.subject,
          ticket.category,
        ].some((value) => value.toLowerCase().includes(term))
      ) {
        return false;
      }
      return true;
    });
  }, [category, priority, query, queue, status]);

  function exportTickets() {
    downloadCsv(
      "xeroxmate-support-tickets.csv",
      [
        { header: "Ticket ID", value: (ticket) => ticket.id },
        { header: "Raised By", value: (ticket) => ticket.raisedByType },
        { header: "Name", value: (ticket) => ticket.raisedBy },
        { header: "Order / Hub", value: (ticket) => ticket.raisedMeta },
        { header: "Subject", value: (ticket) => ticket.subject },
        { header: "Category", value: (ticket) => ticket.category },
        { header: "Priority", value: (ticket) => ticket.priority },
        { header: "Status", value: (ticket) => ticket.status },
        { header: "Age", value: (ticket) => ticket.age },
        { header: "SLA", value: (ticket) => ticket.sla },
      ],
      visibleTickets,
    );
  }

  return (
    <div className="flex flex-col gap-5">
      <header className="flex  items-start justify-between gap-4">
        <div>
          <div className="flex flex-wrap items-center gap-3">
            <h1 className="font-display text-[32px] font-bold leading-10 tracking-heading text-brand">
              Support Tickets
            </h1>
            <Badge tone="danger" dot className="px-3 py-1.5">
              2 Urgent Exam SLA
            </Badge>
          </div>
          <p className="mt-1 max-w-4xl text-sm text-ink-soft">
            Track customer-raised print quality defects, pickup OTP issues, refund queries, and shop closure reports within the 12-minute SLA.
          </p>
        </div>
        <div className="flex flex-wrap gap-2 items-center justify-end">
          <a
            href={`tel:${supportSummary.helpline.replace(/\s/g, "")}`}
            className="inline-flex h-10 items-center gap-2 rounded-nav border border-line bg-surface px-3 font-display text-sm font-semibold text-primary"
          >
            <Phone aria-hidden="true" className="size-4" />
            Helpline: {supportSummary.helpline}
          </a>
          <Button
            variant="secondary"
            leftIcon={<Download aria-hidden="true" className="size-4" />}
            onClick={exportTickets}
          >
            Export Tickets
          </Button>
        </div>
      </header>

      <div className="grid grid-cols-1 gap-4 sm:grid-cols-2 xl:grid-cols-4">
        <MetricCard
          label="Total Reports"
          value={String(supportSummary.totalReports)}
          sub="Last 30 days volume"
          icon={<Inbox aria-hidden="true" className="size-5" />}
          inverse
        />
        <MetricCard
          label="New Tickets"
          value={String(supportSummary.newTickets)}
          sub="Awaiting first response"
          icon={<Mail aria-hidden="true" className="size-5" />}
        />
        <MetricCard
          label="Pending / In Progress"
          value={String(supportSummary.pendingTickets)}
          sub="2 urgent exam/viva (<2h)"
          icon={<AlertTriangle aria-hidden="true" className="size-5" />}
        />
        <MetricCard
          label="Solved Tickets"
          value={String(supportSummary.solvedTickets)}
          sub={`Avg resolution ${supportSummary.averageResolution}`}
          icon={<CheckCircle2 aria-hidden="true" className="size-5" />}
        />
      </div>

      <Card className="overflow-hidden">
        <div className="flex flex-wrap items-center justify-between gap-3 border-b border-line px-5 py-4">
          <div className="flex flex-wrap gap-2">
            {queueTabs.map((tab) => (
              <button
                key={tab.label}
                type="button"
                aria-pressed={queue === tab.label}
                onClick={() => setQueue(tab.label)}
                className={`inline-flex h-10 items-center gap-2 rounded-nav px-4 font-display text-sm font-semibold ${
                  queue === tab.label
                    ? "bg-brand text-white"
                    : "border border-line bg-surface text-ink-soft"
                }`}
              >
                {tab.label === "All" ? (
                  <Inbox aria-hidden="true" className="size-4" />
                ) : tab.label === "Customer" ? (
                  <UserRound aria-hidden="true" className="size-4" />
                ) : (
                  <Store aria-hidden="true" className="size-4" />
                )}
                {tab.label === "All" ? `All Tickets (${tab.count})` : `${tab.label} Tickets (${tab.count})`}
              </button>
            ))}
          </div>
          <p className="text-sm text-ink-muted">
            Separate queues for student orders &amp; merchant hub operations
          </p>
        </div>

        <div className="flex flex-wrap items-center gap-3 px-5 py-4">
          <SearchField
            value={query}
            onChange={(event) => setQuery(event.target.value)}
            onClear={() => setQuery("")}
            placeholder="Search ticket #TK-8124, customer, shopkeeper, or order ID..."
            aria-label="Search support tickets"
            wrapperClassName="w-full lg:max-w-[420px]"
          />
          <div className="flex flex-wrap gap-2 lg:ml-auto">
            {(["All", "New", "Pending", "Solved"] as const).map((item) => (
              <button
                key={item}
                type="button"
                aria-pressed={status === item}
                onClick={() => setStatus(item)}
                className={`rounded-nav px-3 py-2 font-display text-xs font-semibold ${
                  status === item
                    ? "border-brand bg-brand text-white"
                    : "border border-line bg-surface text-ink-soft"
                }`}
              >
                {item} ({item === "All" ? 24 : item === "New" ? 4 : item === "Pending" ? 6 : 14})
              </button>
            ))}
            <select
              value={category}
              onChange={(event) => setCategory(event.target.value)}
              aria-label="Filter support tickets by category"
              className="h-9 rounded-nav border border-line bg-surface px-3 text-xs font-semibold text-ink-soft"
            >
              {categories.map((item) => (
                <option key={item}>{item}</option>
              ))}
            </select>
            <select
              value={priority}
              onChange={(event) => setPriority(event.target.value)}
              aria-label="Filter support tickets by priority"
              className="h-9 rounded-nav border border-line bg-surface px-3 text-xs font-semibold text-ink-soft"
            >
              {["All Priorities", "Urgent (< 2h)", "Standard"].map((item) => (
                <option key={item}>{item}</option>
              ))}
            </select>
          </div>
        </div>
      </Card>

      <Card className="overflow-hidden">
        <div className="flex min-h-[58px] items-center justify-between border-b border-line px-5 py-3">
          <h2 className="flex items-center gap-2 font-display text-lg font-bold text-brand">
            <Inbox aria-hidden="true" className="size-5 text-primary" />
            All Support Tickets (Customer &amp; Shopkeeper)
          </h2>
          <p className="text-xs text-ink-muted">
            Showing {visibleTickets.length} recent tickets · Sorted by SLA urgency
          </p>
        </div>
        <div className="overflow-x-auto">
          <table className="w-full min-w-[1180px] border-collapse text-left">
            <thead className="bg-surface-soft">
              <tr className="text-[11px] font-bold uppercase tracking-label text-ink">
                <th className="px-5 py-3">Ticket ID</th>
                <th className="px-4 py-3">Raised By</th>
                <th className="px-4 py-3">Subject &amp; Category</th>
                <th className="px-4 py-3">Priority</th>
                <th className="px-4 py-3">Status</th>
                <th className="px-5 py-3 text-right">Action</th>
              </tr>
            </thead>
            <tbody>
              {visibleTickets.map((ticket) => (
                <SupportTicketRow
                  key={ticket.id}
                  ticket={ticket}
                  onOpen={() => setSelected(ticket)}
                />
              ))}
            </tbody>
          </table>
        </div>
      </Card>

      {selected ? (
        <TicketModal ticket={selected} onClose={() => setSelected(null)} />
      ) : null}
    </div>
  );
}

function MetricCard({
  label,
  value,
  sub,
  icon,
  inverse = false,
}: {
  label: string;
  value: string;
  sub: string;
  icon: ReactNode;
  inverse?: boolean;
}) {
  return (
    <div
      className={`flex h-[128px] flex-col justify-between rounded-card border p-4 ${
        inverse ? "border-brand bg-brand text-white" : "border-line bg-surface"
      }`}
    >
      <div className="flex items-center justify-between">
        <p className={`font-display text-sm font-bold ${inverse ? "text-brand-tint" : "text-ink-soft"}`}>
          {label}
        </p>
        <span
          className={`flex size-10 items-center justify-center rounded-panel ${
            inverse ? "bg-white/10" : "bg-brand-soft text-primary"
          }`}
        >
          {icon}
        </span>
      </div>
      <div>
        <p className={`font-display text-3xl font-bold ${inverse ? "text-white" : label === "Pending / In Progress" ? "text-warning-strong" : "text-brand"}`}>
          {value}
        </p>
        <p className={`mt-1 text-xs ${inverse ? "text-brand-tint" : "text-ink-muted"}`}>
          {sub}
        </p>
      </div>
    </div>
  );
}

function SupportTicketRow({
  ticket,
  onOpen,
}: {
  ticket: SupportTicket;
  onOpen: () => void;
}) {
  return (
    <tr className="h-[82px] border-b border-line last:border-0 hover:bg-surface-soft">
      <td className="px-5 py-3 align-middle">
        <p className="font-display text-sm font-bold text-brand">#{ticket.id}</p>
        <p className="mt-1 text-xs text-ink-muted">
          {ticket.age}
          {ticket.sla ? ` · ${ticket.sla}` : ""}
        </p>
      </td>
      <td className="px-4 py-3 align-middle">
       <div className="flex  gap-0.5">
         <Badge tone={ticket.raisedByType === "Customer" ? "brand" : "warning"} className="mb-1">
          {ticket.raisedByType}
        </Badge>
        <p className="font-display text-sm font-bold text-ink">{ticket.raisedBy}</p>
        </div>
        <p className="mt-1 text-xs text-ink-soft">{ticket.raisedMeta}</p>
      </td>
      <td className="px-4 py-3 align-middle">
        <p className="max-w-[360px] font-display text-sm font-bold leading-5 text-brand">
          {ticket.subject}
        </p>
        <p className="mt-1 flex flex-wrap items-center gap-2 text-xs text-ink-soft">
          {ticket.category}
          {ticket.attachmentLabel ? (
            <span className="inline-flex items-center gap-1 text-primary">
              <Mail aria-hidden="true" className="size-3.5" />
              {ticket.attachmentLabel}
            </span>
          ) : null}
          {ticket.resolution ? (
            <span className="text-success-strong">• {ticket.resolution}</span>
          ) : null}
        </p>
      </td>
      <td className="px-4 py-3 align-middle">
        <Badge tone={ticket.priority === "Urgent (< 2h)" ? "danger" : "neutral"}>
          {ticket.priority}
        </Badge>
      </td>
      <td className="px-4 py-3 align-middle">
        <Badge
          tone={ticket.status === "Solved" ? "success" : ticket.status === "Pending" ? "warning" : "brand"}
        >
          {ticket.status}
        </Badge>
      </td>
      <td className="px-5 py-3 text-right align-middle">
        <Button
          variant="secondary"
          size="sm"
          onClick={onOpen}
          leftIcon={<Search aria-hidden="true" className="size-4" />}
        >
          {ticket.status === "Solved" ? "View Log" : "View Ticket"}
        </Button>
      </td>
    </tr>
  );
}

function TicketModal({ ticket, onClose }: { ticket: SupportTicket; onClose: () => void }) {
  return (
    <div
      className="fixed inset-0 z-50 flex items-center justify-center bg-ink/40 p-4"
      role="dialog"
      aria-modal="true"
      aria-label={`${ticket.id} details`}
      onMouseDown={(event) => event.target === event.currentTarget && onClose()}
    >
      <Card className="w-full max-w-lg p-5">
        <div className="flex items-start justify-between gap-4">
          <div>
            <p className="font-mono text-xs text-primary">#{ticket.id}</p>
            <h2 className="mt-1 font-display text-xl font-bold text-brand">{ticket.subject}</h2>
          </div>
          <button
            type="button"
            aria-label="Close ticket details"
            onClick={onClose}
            className="inline-flex size-9 items-center justify-center rounded-nav text-ink-muted hover:bg-brand-soft"
          >
            <X aria-hidden="true" className="size-4" />
          </button>
        </div>
        <div className="mt-4 grid gap-3 sm:grid-cols-2">
          <div><p className="text-xs text-ink-muted">Raised by</p><p className="mt-1 text-sm font-semibold text-ink">{ticket.raisedBy}</p></div>
          <div><p className="text-xs text-ink-muted">Status</p><p className="mt-1"><Badge tone={ticket.status === "Solved" ? "success" : "warning"}>{ticket.status}</Badge></p></div>
          <div><p className="text-xs text-ink-muted">Category</p><p className="mt-1 text-sm text-ink-soft">{ticket.category}</p></div>
          <div><p className="text-xs text-ink-muted">Priority</p><p className="mt-1 text-sm text-ink-soft">{ticket.priority}</p></div>
        </div>
        {ticket.resolution ? (
          <p className="mt-4 rounded-panel bg-success-soft px-3 py-2 text-sm text-success-strong">
            Resolution: {ticket.resolution}
          </p>
        ) : null}
      </Card>
    </div>
  );
}
