"use client";

import Link from "next/link";
import { useRouter } from "next/navigation";
import { Heart, LogOut, Search, ShoppingBag, User, X } from "lucide-react";
import { useEffect, useState, FormEvent } from "react";
import { useStore } from "@/components/StoreProvider";
import { RoomazLogo } from "@/components/RoomazLogo";

export function Header() {
  const router = useRouter();
  const { user, cartCount, wishlistIds, signOut } = useStore();
  const [searchQuery, setSearchQuery] = useState("");
  const [scrolled, setScrolled] = useState(false);
  const [mobileSearchOpen, setMobileSearchOpen] = useState(false);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 18);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  function handleSearch(e: FormEvent) {
    e.preventDefault();
    const trimmed = searchQuery.trim();
    if (trimmed) {
      router.push(`/products?q=${encodeURIComponent(trimmed)}`);
    } else {
      router.push("/products");
    }
    setMobileSearchOpen(false);
  }

  return (
    <header className="sticky top-3 z-40 px-3 sm:px-6 lg:px-8 pointer-events-none">
      <div
        className={`pointer-events-auto mx-auto transition-all duration-300 ease-out rounded-[24px] sm:rounded-[28px] border border-white/75 bg-[#F5F0E3]/65 backdrop-blur-2xl backdrop-saturate-150 shadow-[0_12px_36px_-10px_rgba(18,59,48,0.2),inset_0_1px_1px_rgba(255,255,255,0.85),inset_0_-1px_1px_rgba(18,59,48,0.06)] ${
          scrolled ? "max-w-6xl px-3 py-2 sm:px-6" : "max-w-7xl px-3.5 py-2 sm:px-7 sm:py-2.5"
        }`}
      >
        <div className="flex items-center justify-between gap-2 sm:gap-3">
          {/* Official ROOMAZ Signature Brand Mark -> Home */}
          <Link href="/" className="shrink-0 py-0.5" aria-label="ROOMAZ Home">
            <RoomazLogo variant="primary" size="sm" />
          </Link>

          {/* Desktop Waterglass Search Pill */}
          <form
            onSubmit={handleSearch}
            className="relative hidden flex-1 max-w-sm transition-all duration-300 focus-within:max-w-md md:block"
          >
            <Search className="pointer-events-none absolute left-3.5 top-1/2 h-4 w-4 -translate-y-1/2 text-[var(--color-muted)]" />
            <input
              type="search"
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              placeholder="Search kitchen, bedroom, washroom..."
              className="w-full rounded-full border border-white/80 bg-white/60 py-1.5 pl-10 pr-4 text-sm text-[var(--color-ink)] placeholder:text-[var(--color-muted)] backdrop-blur-md transition-all focus:border-[var(--color-copper)]/60 focus:bg-white/85 focus:outline-none"
            />
          </form>

          {/* Actions: Mobile Search Toggle, Wishlist, Cart, Login/Logout */}
          <nav className="flex items-center gap-1 sm:gap-2 shrink-0">
            <button
              type="button"
              onClick={() => setMobileSearchOpen((v) => !v)}
              aria-label="Toggle search"
              className="inline-flex h-8 w-8 items-center justify-center rounded-full border border-white/60 bg-white/45 text-[var(--color-forest)] transition-colors hover:bg-white/80 md:hidden"
            >
              {mobileSearchOpen ? (
                <X className="h-4 w-4" />
              ) : (
                <Search className="h-4 w-4" />
              )}
            </button>

            <Link
              href={user ? "/wishlist" : "/login?next=/wishlist"}
              className="relative inline-flex items-center gap-1.5 rounded-full border border-transparent px-2 py-1.5 text-sm font-medium text-[var(--color-forest)] transition-all hover:border-white/70 hover:bg-white/55 sm:px-3"
              aria-label="Wishlist"
            >
              <Heart className="h-4 w-4 text-[var(--color-copper)]" />
              <span className="hidden sm:inline">Wishlist</span>
              {wishlistIds.length > 0 && (
                <span className="inline-flex h-4 min-w-4 items-center justify-center rounded-full bg-[var(--color-sage)]/30 px-1 text-[10px] font-semibold text-[var(--color-forest)] tabular-nums sm:h-5 sm:min-w-5 sm:px-1.5 sm:text-[11px]">
                  {wishlistIds.length}
                </span>
              )}
            </Link>

            <Link
              href={user ? "/cart" : "/login?next=/cart"}
              className="relative inline-flex items-center gap-1.5 rounded-full border border-transparent px-2 py-1.5 text-sm font-medium text-[var(--color-forest)] transition-all hover:border-white/70 hover:bg-white/55 sm:px-3"
              aria-label="Cart"
            >
              <ShoppingBag className="h-4 w-4 text-[var(--color-forest)]" />
              <span className="hidden sm:inline">Cart</span>
              <span className="inline-flex h-4 min-w-4 items-center justify-center rounded-full bg-[var(--color-forest)] px-1 text-[10px] font-semibold text-white tabular-nums sm:h-5 sm:min-w-5 sm:px-1.5 sm:text-[11px]">
                {cartCount}
              </span>
            </Link>

            {user ? (
              <div className="flex items-center gap-1.5 border-l border-[var(--color-forest)]/15 pl-1.5 sm:pl-2">
                <Link
                  href="/checkout"
                  className="hidden items-center gap-1.5 rounded-full px-2.5 py-1 text-xs font-medium text-[var(--color-muted)] transition-colors hover:bg-white/55 hover:text-[var(--color-forest)] lg:inline-flex"
                  title={user.email}
                >
                  <User className="h-3.5 w-3.5 text-[var(--color-copper)]" />
                  <span className="max-w-[110px] truncate">
                    {user.fullName || user.email}
                  </span>
                </Link>
                <button
                  type="button"
                  onClick={signOut}
                  className="inline-flex h-8 w-8 items-center justify-center rounded-full border border-white/75 bg-white/60 text-xs font-medium text-[var(--color-forest)] transition-all hover:border-[var(--color-forest)]/30 hover:bg-white/90 sm:h-auto sm:w-auto sm:gap-1 sm:px-3 sm:py-1.5"
                  title="Sign out"
                  aria-label="Logout"
                >
                  <LogOut className="h-3.5 w-3.5" />
                  <span className="hidden sm:inline">Logout</span>
                </button>
              </div>
            ) : (
              <Link
                href="/login"
                className="inline-flex items-center gap-1 rounded-full border border-[var(--color-forest)] bg-[var(--color-forest)] px-3 py-1.5 text-[11px] font-semibold uppercase tracking-[0.1em] text-white shadow-sm transition-colors hover:bg-[var(--color-forest-dark)] sm:gap-1.5 sm:px-4 sm:text-xs sm:tracking-[0.12em]"
              >
                <User className="h-3.5 w-3.5" />
                <span>Login</span>
              </Link>
            )}
          </nav>
        </div>

        {/* Dynamic Expandable Mobile Search Tray inside the Floating Window */}
        {mobileSearchOpen && (
          <div className="mt-2.5 border-t border-[var(--color-forest)]/10 pt-2.5 md:hidden">
            <form onSubmit={handleSearch} className="relative">
              <Search className="pointer-events-none absolute left-3.5 top-1/2 h-4 w-4 -translate-y-1/2 text-[var(--color-muted)]" />
              <input
                type="search"
                autoFocus
                value={searchQuery}
                onChange={(e) => setSearchQuery(e.target.value)}
                placeholder="Search kitchen, bedroom, washroom..."
                className="w-full rounded-full border border-white/80 bg-white/70 py-2 pl-10 pr-4 text-sm text-[var(--color-ink)] placeholder:text-[var(--color-muted)] focus:border-[var(--color-copper)]/60 focus:bg-white focus:outline-none"
              />
            </form>
          </div>
        )}
      </div>
    </header>
  );
}
