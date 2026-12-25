import Link from "next/link";
import { Instagram, Mail, ArrowUpRight } from "lucide-react";
import { RoomazLogo } from "@/components/RoomazLogo";

export function Footer() {
  return (
    <footer className="mt-20 border-t-2 border-[var(--color-copper)] bg-[var(--color-forest)] text-white">
      <div className="mx-auto max-w-7xl px-4 py-14 sm:px-6 lg:px-8">
        <div className="grid gap-10 md:grid-cols-4">
          <div className="md:col-span-2">
            <Link href="/" className="inline-block" aria-label="ROOMAZ Home">
              <RoomazLogo variant="white" size="md" />
            </Link>
            <p className="mt-4 max-w-md text-sm leading-relaxed text-[var(--color-ivory)]/80">
              Architectural everyday objects for the Kitchen, Bedroom, and
              Washroom. Grounded in deep forest green, warm copper, and warm
              ivory for spaces built to endure.
            </p>
          </div>

          <div>
            <h3 className="text-xs font-semibold uppercase tracking-[0.16em] text-[var(--color-sage)]">
              Spaces
            </h3>
            <ul className="mt-4 space-y-2.5 text-sm text-[var(--color-ivory)]/85">
              <li>
                <Link
                  href="/products?category=kitchen"
                  className="hover:text-white"
                >
                  Kitchen
                </Link>
              </li>
              <li>
                <Link
                  href="/products?category=bedroom"
                  className="hover:text-white"
                >
                  Bedroom
                </Link>
              </li>
              <li>
                <Link
                  href="/products?category=washroom"
                  className="hover:text-white"
                >
                  Washroom
                </Link>
              </li>
              <li>
                <Link href="/products" className="hover:text-white">
                  All Products
                </Link>
              </li>
            </ul>
          </div>

          <div>
            <h3 className="text-xs font-semibold uppercase tracking-[0.16em] text-[var(--color-sage)]">
              Connect
            </h3>
            <ul className="mt-4 space-y-2.5 text-sm text-[var(--color-ivory)]/85">
              <li>
                <a
                  href="https://instagram.com"
                  target="_blank"
                  rel="noreferrer"
                  className="inline-flex items-center gap-2 hover:text-white"
                >
                  <Instagram className="h-4 w-4 text-[var(--color-sage)]" />
                  <span>@roomaz.home</span>
                  <ArrowUpRight className="h-3 w-3" />
                </a>
              </li>
              <li>
                <a
                  href="mailto:hello@roomaz.in"
                  className="inline-flex items-center gap-2 hover:text-white"
                >
                  <Mail className="h-4 w-4 text-[var(--color-sage)]" />
                  <span>hello@roomaz.in</span>
                </a>
              </li>
            </ul>
          </div>
        </div>

        <div className="mt-12 flex flex-col items-start justify-between gap-4 border-t border-white/15 pt-6 text-xs text-[var(--color-sage)] sm:flex-row sm:items-center">
          <p>© {new Date().getFullYear()} ROOMAZ (Room A to Z). All rights reserved.</p>
          <p className="uppercase tracking-[0.15em]">
            Kitchen · Bedroom · Washroom
          </p>
        </div>
      </div>
    </footer>
  );
}
