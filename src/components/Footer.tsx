import Link from "next/link";
import { Instagram, Mail, ArrowUpRight } from "lucide-react";

export function Footer() {
  return (
    <footer className="mt-20 border-t border-[var(--color-line)] bg-white">
      <div className="mx-auto max-w-7xl px-4 py-14 sm:px-6 lg:px-8">
        <div className="grid gap-10 md:grid-cols-4">
          <div className="md:col-span-2">
            <Link href="/" className="inline-flex items-baseline gap-2.5">
              <span className="font-display text-lg font-bold tracking-[0.18em] text-[var(--color-ink)]">
                ROOMAZ
              </span>
              <span className="text-xs uppercase tracking-[0.2em] text-[var(--color-muted)]">
                Room A to Z
              </span>
            </Link>
            <p className="mt-3 max-w-md text-sm leading-relaxed text-[var(--color-muted)]">
              Architectural everyday objects for the Kitchen, Bedroom, and
              Washroom. Designed in calm olive and chalk white tones for spaces
              that feel intentional.
            </p>
          </div>

          <div>
            <h3 className="font-display text-xs font-semibold uppercase tracking-[0.16em] text-[var(--color-ink)]">
              Spaces
            </h3>
            <ul className="mt-4 space-y-2.5 text-sm text-[var(--color-muted)]">
              <li>
                <Link
                  href="/products?category=kitchen"
                  className="hover:text-[var(--color-olive-700)]"
                >
                  Kitchen
                </Link>
              </li>
              <li>
                <Link
                  href="/products?category=bedroom"
                  className="hover:text-[var(--color-olive-700)]"
                >
                  Bedroom
                </Link>
              </li>
              <li>
                <Link
                  href="/products?category=washroom"
                  className="hover:text-[var(--color-olive-700)]"
                >
                  Washroom
                </Link>
              </li>
              <li>
                <Link
                  href="/products"
                  className="hover:text-[var(--color-olive-700)]"
                >
                  All Products
                </Link>
              </li>
            </ul>
          </div>

          <div>
            <h3 className="font-display text-xs font-semibold uppercase tracking-[0.16em] text-[var(--color-ink)]">
              Connect
            </h3>
            <ul className="mt-4 space-y-2.5 text-sm text-[var(--color-muted)]">
              <li>
                <a
                  href="https://instagram.com"
                  target="_blank"
                  rel="noreferrer"
                  className="inline-flex items-center gap-2 hover:text-[var(--color-olive-700)]"
                >
                  <Instagram className="h-4 w-4 text-[var(--color-olive-700)]" />
                  <span>@roomaz.home</span>
                  <ArrowUpRight className="h-3 w-3" />
                </a>
              </li>
              <li>
                <a
                  href="mailto:hello@roomaz.in"
                  className="inline-flex items-center gap-2 hover:text-[var(--color-olive-700)]"
                >
                  <Mail className="h-4 w-4 text-[var(--color-olive-700)]" />
                  <span>hello@roomaz.in</span>
                </a>
              </li>
            </ul>
          </div>
        </div>

        <div className="mt-12 flex flex-col items-start justify-between gap-4 border-t border-[var(--color-line)] pt-6 text-xs text-[var(--color-muted)] sm:flex-row sm:items-center">
          <p>© {new Date().getFullYear()} ROOMAZ (Room A to Z). All rights reserved.</p>
          <p className="uppercase tracking-[0.15em]">
            Kitchen · Bedroom · Washroom
          </p>
        </div>
      </div>
    </footer>
  );
}
