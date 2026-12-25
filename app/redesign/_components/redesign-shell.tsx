"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import {
  ClipboardList,
  MessageSquareText,
  Store,
  UserRound,
} from "lucide-react";
import type { LucideIcon } from "lucide-react";
import type { ReactNode } from "react";

const navigation: Array<{
  label: string;
  href: string;
  icon: LucideIcon;
}> = [
  {
    label: "Order Details",
    href: "/redesign/orders",
    icon: ClipboardList,
  },
  {
    label: "Shopkeepers",
    href: "/redesign/shopkeepers",
    icon: Store,
  },
  {
    label: "AK Printer",
    href: "/redesign/shopkeepers/ak-printer",
    icon: UserRound,
  },
  {
    label: "Shops Reviews",
    href: "/redesign/reviews",
    icon: MessageSquareText,
  },
];

function NavigationLinks({ pathname }: { pathname: string }) {
  return (
    <nav aria-label="Redesign pages" className="flex flex-col gap-1">
      {navigation.map(({ label, href, icon: Icon }) => {
        const active = pathname === href;

        return (
          <Link
            key={href}
            href={href}
            aria-current={active ? "page" : undefined}
            className={`flex items-center gap-3 rounded-nav px-3 py-2.5 font-display text-sm font-semibold transition-colors ${
              active
                ? "bg-brand text-white"
                : "text-ink-soft hover:bg-brand-soft hover:text-brand"
            }`}
          >
            <Icon aria-hidden="true" className="size-4 shrink-0" />
            <span>{label}</span>
          </Link>
        );
      })}
    </nav>
  );
}

export function RedesignShell({ children }: { children: ReactNode }) {
  const pathname = usePathname();

  return (
    <div className="min-h-screen bg-page">
      <a
        href="#redesign-content"
        className="sr-only focus:not-sr-only focus:absolute focus:left-4 focus:top-4 focus:z-50 focus:rounded-panel focus:bg-brand focus:px-4 focus:py-2 focus:font-display focus:text-sm focus:text-white"
      >
        Skip to content
      </a>

      <header className="border-b border-line bg-surface px-4 py-3 lg:hidden">
        <Link
          href="/redesign/orders"
          className="font-display text-lg font-bold tracking-tight text-brand"
        >
          XeroxMate <span className="text-xs font-medium text-ink-muted">ADMIN</span>
        </Link>
        <div className="mt-3 overflow-x-auto">
          <nav aria-label="Redesign pages" className="flex min-w-max gap-2">
            {navigation.map(({ label, href }) => {
              const active = pathname === href;
              return (
                <Link
                  key={href}
                  href={href}
                  aria-current={active ? "page" : undefined}
                  className={`rounded-pill px-3 py-1.5 font-display text-xs font-semibold ${
                    active
                      ? "bg-brand text-white"
                      : "bg-brand-soft text-ink-soft"
                  }`}
                >
                  {label}
                </Link>
              );
            })}
          </nav>
        </div>
      </header>

      <aside className="fixed inset-y-0 left-0 hidden w-64 flex-col border-r border-line bg-surface p-4 lg:flex">
        <Link
          href="/redesign/orders"
          className="mb-8 px-3 pt-1 font-display text-xl font-bold tracking-tight text-brand"
        >
          XeroxMate
          <span className="ml-2 align-middle text-[10px] font-semibold tracking-[0.12em] text-ink-muted">
            ADMIN
          </span>
        </Link>
        <NavigationLinks pathname={pathname} />
        <div className="mt-auto rounded-panel bg-success-soft px-3 py-3 text-xs font-semibold text-success-strong">
          <span className="mr-2 inline-block size-2 rounded-full bg-success" />
          54 Hubs Online
        </div>
      </aside>

      <main
        id="redesign-content"
        className="min-w-0 lg:pl-64"
      >
        {children}
      </main>
    </div>
  );
}
