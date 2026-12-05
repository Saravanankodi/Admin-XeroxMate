import Link from "next/link";
import { footerLinks } from "./footer-links";

export function Footer() {
  return (
    <footer className="mt-auto border-t border-footer bg-footer px-6 py-4 text-footer-muted">
      <div className="mx-auto flex w-full max-w-[var(--layout-content-max)] flex-wrap items-center justify-between gap-4">
        <div className="flex items-center gap-4">
          <span className="font-display text-sm font-semibold leading-5 tracking-[-0.35px] text-white">
            XeroxMate
          </span>
          <span aria-hidden="true" className="font-body text-base text-ink-muted">
            |
          </span>
          <p className="font-body text-xs leading-4 tracking-[0.1px] text-footer-muted">
            © 2026 XeroxMate Admin. Built for institutional print operations.
          </p>
        </div>
        <nav aria-label="Footer" className="flex flex-wrap items-center gap-6">
          {footerLinks.map((link) => (
            <Link
              key={link.href}
              href={link.href}
              className="font-body text-xs leading-4 tracking-[0.1px] text-footer-muted transition-colors hover:text-white focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-white/50"
            >
              {link.label}
            </Link>
          ))}
        </nav>
      </div>
    </footer>
  );
}
