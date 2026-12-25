"use client";

import Link from "next/link";
import { useRouter } from "next/navigation";
import { Heart, LogOut, Search, ShoppingBag, User } from "lucide-react";
import { useState, FormEvent } from "react";
import { useStore } from "@/components/StoreProvider";

export function Header() {
  const router = useRouter();
  const { user, cartCount, wishlistIds, signOut } = useStore();
  const [searchQuery, setSearchQuery] = useState("");

  function handleSearch(e: FormEvent) {
    e.preventDefault();
    const trimmed = searchQuery.trim();
    if (trimmed) {
      router.push(`/products?q=${encodeURIComponent(trimmed)}`);
    } else {
      router.push("/products");
    }
  }

  return (
    <header className="sticky top-0 z-40 border-b border-[var(--color-line)] bg-[var(--color-canvas)]/95 backdrop-blur-md">
      <div className="mx-auto flex max-w-7xl items-center justify-between gap-4 px-4 py-3.5 sm:px-6 lg:px-8">
        {/* Brand Logo -> Home */}
        <Link
          href="/"
          className="group flex items-baseline gap-2.5 shrink-0"
          aria-label="ROOMAZ Home"
        >
          <span className="inline-flex h-8 w-8 items-center justify-center border border-[var(--color-olive-700)] bg-[var(--color-olive-700)] text-xs font-bold tracking-widest text-white transition-colors group-hover:bg-[var(--color-olive-800)]">
            R
          </span>
          <span className="font-display text-lg font-bold tracking-[0.18em] text-[var(--color-ink)]">
            ROOMAZ
          </span>
          <span className="hidden text-[11px] uppercase tracking-[0.2em] text-[var(--color-muted)] md:inline">
            Room A to Z
          </span>
        </Link>

        {/* Search Bar */}
        <form
          onSubmit={handleSearch}
          className="relative hidden flex-1 max-w-md md:block"
        >
          <Search className="pointer-events-none absolute left-3.5 top-1/2 h-4 w-4 -translate-y-1/2 text-[var(--color-muted)]" />
          <input
            type="search"
            value={searchQuery}
            onChange={(e) => setSearchQuery(e.target.value)}
            placeholder="Search kitchen, bedroom, washroom..."
            className="w-full border border-[var(--color-line)] bg-white py-2 pl-10 pr-4 text-sm text-[var(--color-ink)] placeholder:text-[var(--color-muted)] focus:border-[var(--color-olive-700)] focus:outline-none"
          />
        </form>

        {/* Actions: Wishlist, Cart, Login */}
        <nav className="flex items-center gap-2 sm:gap-4">
          <Link
            href={user ? "/wishlist" : "/login?next=/wishlist"}
            className="relative inline-flex items-center gap-1.5 border border-transparent px-2.5 py-2 text-sm font-medium text-[var(--color-ink)] transition-colors hover:border-[var(--color-line)] hover:bg-white"
            aria-label="Wishlist"
          >
            <Heart className="h-4 w-4 text-[var(--color-olive-700)]" />
            <span className="hidden sm:inline">Wishlist</span>
            {wishlistIds.length > 0 && (
              <span className="inline-flex h-5 min-w-5 items-center justify-center bg-[var(--color-olive-100)] px-1.5 text-[11px] font-semibold text-[var(--color-olive-800)] tabular-nums">
                {wishlistIds.length}
              </span>
            )}
          </Link>

          <Link
            href={user ? "/cart" : "/login?next=/cart"}
            className="relative inline-flex items-center gap-1.5 border border-transparent px-2.5 py-2 text-sm font-medium text-[var(--color-ink)] transition-colors hover:border-[var(--color-line)] hover:bg-white"
            aria-label="Cart"
          >
            <ShoppingBag className="h-4 w-4 text-[var(--color-olive-700)]" />
            <span className="hidden sm:inline">Cart</span>
            <span className="inline-flex h-5 min-w-5 items-center justify-center bg-[var(--color-olive-700)] px-1.5 text-[11px] font-semibold text-white tabular-nums">
              {cartCount}
            </span>
          </Link>

          {user ? (
            <div className="flex items-center gap-2 border-l border-[var(--color-line)] pl-3">
              <Link
                href="/checkout"
                className="hidden items-center gap-1.5 text-xs font-medium text-[var(--color-muted)] hover:text-[var(--color-ink)] lg:inline-flex"
                title={user.email}
              >
                <User className="h-3.5 w-3.5 text-[var(--color-olive-700)]" />
                <span className="max-w-[110px] truncate">
                  {user.fullName || user.email}
                </span>
              </Link>
              <button
                type="button"
                onClick={signOut}
                className="inline-flex items-center gap-1 border border-[var(--color-line)] bg-white px-2.5 py-1.5 text-xs font-medium text-[var(--color-ink)] transition-colors hover:border-[var(--color-olive-700)] hover:text-[var(--color-olive-700)]"
                title="Sign out"
              >
                <LogOut className="h-3.5 w-3.5" />
                <span className="hidden sm:inline">Logout</span>
              </button>
            </div>
          ) : (
            <Link
              href="/login"
              className="inline-flex items-center gap-1.5 border border-[var(--color-olive-700)] bg-[var(--color-olive-700)] px-3.5 py-2 text-xs font-semibold uppercase tracking-[0.12em] text-white transition-colors hover:bg-[var(--color-olive-800)]"
            >
              <User className="h-3.5 w-3.5" />
              <span>Login</span>
            </Link>
          )}
        </nav>
      </div>

      {/* Mobile Search Bar */}
      <div className="border-t border-[var(--color-line)] px-4 py-2.5 md:hidden">
        <form onSubmit={handleSearch} className="relative">
          <Search className="pointer-events-none absolute left-3 top-1/2 h-4 w-4 -translate-y-1/2 text-[var(--color-muted)]" />
          <input
            type="search"
            value={searchQuery}
            onChange={(e) => setSearchQuery(e.target.value)}
            placeholder="Search kitchen, bedroom, washroom..."
            className="w-full border border-[var(--color-line)] bg-white py-2 pl-9 pr-3 text-sm text-[var(--color-ink)] placeholder:text-[var(--color-muted)] focus:border-[var(--color-olive-700)] focus:outline-none"
          />
        </form>
      </div>
    </header>
  );
}
