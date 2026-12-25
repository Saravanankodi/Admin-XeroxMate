"use client";

import { Suspense, useState } from "react";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { LogOut, Menu, X } from "lucide-react";
import { adminNavigation, adminWorkspace } from "@/config/navigation";
import { cn } from "@/lib/cn";
import { Brand } from "./brand";

function isActive(pathname: string, href: string): boolean {
  return pathname === href || pathname.startsWith(`${href}/`);
}

function SidebarFallback() {
  return (
    <div className="flex flex-1 flex-col gap-2">
      {adminNavigation.map((item) => (
        <div
          key={item.href}
          className="h-10 animate-pulse rounded-nav bg-brand-soft/60"
        />
      ))}
    </div>
  );
}

function SidebarContent({ onNavigate }: { onNavigate?: () => void }) {
  const pathname = usePathname();
  const [signedOut, setSignedOut] = useState(false);

  return (
    <>
      <div className="px-2 pb-6 pt-1">
        <Brand />
      </div>

      <nav aria-label="Admin navigation" className="flex flex-1 flex-col gap-1">
        {adminNavigation.map((item) => {
          const active = isActive(pathname, item.href);
          const Icon = item.icon;

          return (
            <Link
              key={item.href}
              href={item.href}
              onClick={onNavigate}
              aria-current={active ? "page" : undefined}
              className={cn(
                "flex items-center gap-2 rounded-nav px-3 py-2.5 font-display text-sm font-bold leading-[18px] tracking-[0.1px] transition-colors",
                "focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-primary/40",
                active
                  ? "bg-brand text-white"
                  : "text-ink-soft hover:bg-brand-soft hover:text-brand",
              )}
            >
              <Icon aria-hidden="true" className="size-4 shrink-0" strokeWidth={1.8} />
              <span className="truncate">{item.label}</span>
              {item.badge ? (
                <span
                  className={cn(
                    "ml-auto inline-flex min-w-[23px] items-center justify-center rounded-pill px-2 py-0.5 font-sans text-[11px] font-semibold leading-[14px] tracking-[0.3px]",
                    active
                      ? "bg-white/15 text-white"
                      : item.badgeTone === "warning"
                        ? "bg-warning-soft text-warning-strong"
                        : "bg-primary text-white",
                  )}
                >
                  {item.badge}
                </span>
              ) : null}
            </Link>
          );
        })}
      </nav>

      <div className="mt-6 flex flex-col gap-2 border-t border-line pt-4">
        <div className="flex items-center gap-2 rounded-panel bg-success-soft px-3 py-2 font-display text-[11px] font-semibold leading-[14px] tracking-[0.3px] text-success-strong">
          <span aria-hidden="true" className="size-2 rounded-full bg-success" />
          <span>{adminWorkspace.hubsOnline} Hubs Online</span>
        </div>
        <button
          type="button"
          onClick={() => setSignedOut(true)}
          className="flex items-center gap-2 rounded-nav px-3 py-2 text-left font-display text-[13px] font-semibold leading-[18px] text-danger transition-colors hover:bg-danger-soft focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-danger/30"
        >
          <LogOut aria-hidden="true" className="size-4 shrink-0" strokeWidth={1.8} />
          Sign Out
        </button>
        {signedOut ? (
          <p role="status" className="rounded-panel bg-warning-soft px-3 py-2 text-xs text-warning-strong">
            Signed out in this local demo. No server session was changed.
          </p>
        ) : null}
      </div>
    </>
  );
}

export function Sidebar() {
  const [open, setOpen] = useState(false);

  return (
    <>
      <div className="sticky top-0 z-30 flex h-14 items-center gap-3 border-b border-line bg-surface px-4 lg:hidden">
        <button
          type="button"
          onClick={() => setOpen(true)}
          aria-label="Open navigation"
          className="inline-flex size-9 items-center justify-center rounded-nav text-ink-soft hover:bg-brand-soft hover:text-brand focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-primary/40"
        >
          <Menu aria-hidden="true" className="size-5" />
        </button>
        <Brand compact />
      </div>

      <aside className="fixed inset-y-0 left-0 z-40 hidden w-[var(--layout-sidebar-width)] flex-col border-r border-line bg-surface p-4 lg:flex">
        <Suspense fallback={<SidebarFallback />}>
          <SidebarContent />
        </Suspense>
      </aside>

      {open ? (
        <div className="fixed inset-0 z-50 lg:hidden">
          <button
            type="button"
            aria-label="Close navigation"
            onClick={() => setOpen(false)}
            className="absolute inset-0 bg-ink/40"
          />
          <aside className="relative flex h-full w-[min(20rem,85vw)] flex-col border-r border-line bg-surface p-4 shadow-xl">
            <button
              type="button"
              onClick={() => setOpen(false)}
              aria-label="Close navigation"
              className="absolute right-3 top-3 inline-flex size-9 items-center justify-center rounded-nav text-ink-muted hover:bg-brand-soft hover:text-brand focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-primary/40"
            >
              <X aria-hidden="true" className="size-5" />
            </button>
            <Suspense fallback={<SidebarFallback />}>
              <SidebarContent onNavigate={() => setOpen(false)} />
            </Suspense>
          </aside>
        </div>
      ) : null}
    </>
  );
}
