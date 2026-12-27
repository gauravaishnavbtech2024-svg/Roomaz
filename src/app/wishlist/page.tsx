"use client";

import { useCallback, useEffect, useState } from "react";
import Link from "next/link";
import { useRouter } from "next/navigation";
import { ShoppingBag, Trash2 } from "lucide-react";
import { formatINR } from "@/lib/catalog";
import { useStore } from "@/components/StoreProvider";
import type { WishlistItemWithProduct } from "@/types/database";

export default function WishlistPage() {
  const router = useRouter();
  const { user, loadingAuth, refreshCounts } = useStore();
  const [items, setItems] = useState<WishlistItemWithProduct[]>([]);
  const [loading, setLoading] = useState(true);

  const loadWishlist = useCallback(async () => {
    setLoading(true);
    const res = await fetch("/api/wishlist", { cache: "no-store" });
    if (res.status === 401) {
      router.replace("/login?next=/wishlist");
      return;
    }
    if (res.ok) {
      const data = await res.json();
      setItems(data.items ?? []);
    }
    setLoading(false);
  }, [router]);

  useEffect(() => {
    if (loadingAuth) return;
    if (!user) {
      router.replace("/login?next=/wishlist");
      return;
    }
    loadWishlist();
  }, [loadingAuth, user, router, loadWishlist]);

  async function removeItem(productId: string) {
    await fetch("/api/wishlist", {
      method: "DELETE",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ productId }),
    });
    await refreshCounts();
    await loadWishlist();
  }

  async function moveToCart(productId: string) {
    await fetch("/api/cart", {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ productId, quantity: 1 }),
    });
    await removeItem(productId);
  }

  if (loadingAuth || loading) {
    return (
      <div className="mx-auto max-w-5xl px-4 py-14 sm:px-6 lg:px-8">
        <p className="text-sm text-[var(--color-muted)]">Loading wishlist...</p>
      </div>
    );
  }

  return (
    <div className="mx-auto max-w-5xl px-4 py-10 sm:px-6 lg:px-8">
      <p className="text-xs font-semibold uppercase tracking-[0.16em] text-[var(--color-copper)]">
        Saved Objects
      </p>
      <h1 className="mt-2 font-display text-3xl font-bold text-[var(--color-forest)]">
        Your Wishlist
      </h1>

      {items.length === 0 ? (
        <div className="mt-8 rounded-xl border border-[var(--color-line)] bg-white p-12 text-center">
          <p className="text-sm text-[var(--color-muted)]">
            Your wishlist is empty.
          </p>
          <Link
            href="/products"
            className="mt-4 inline-block rounded-lg border border-[var(--color-forest)] bg-[var(--color-forest)] px-5 py-2.5 text-xs font-semibold uppercase tracking-[0.12em] text-white"
          >
            Browse Products
          </Link>
        </div>
      ) : (
        <div className="mt-8 grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-3">
          {items.map((item) => (
            <div
              key={item.id}
              className="flex flex-col overflow-hidden rounded-xl border border-[var(--color-line)] bg-white"
            >
              <Link href={`/products/${item.product.slug}`} className="block bg-[var(--color-ivory)]">
                <img
                  src={item.product.image_url}
                  alt={item.product.title}
                  className="aspect-square w-full object-cover"
                />
              </Link>
              <div className="flex flex-1 flex-col justify-between p-4">
                <div>
                  <Link
                    href={`/products/${item.product.slug}`}
                    className="font-display text-base font-bold text-[var(--color-forest)] hover:text-[var(--color-copper)]"
                  >
                    {item.product.title}
                  </Link>
                  <p className="mt-1 text-base font-bold text-[var(--color-forest)] tabular-nums">
                    {formatINR(item.product.price_paise)}
                  </p>
                </div>

                <div className="mt-4 flex gap-2">
                  <button
                    type="button"
                    onClick={() => moveToCart(item.product_id)}
                    className="inline-flex flex-1 items-center justify-center gap-1.5 rounded-lg border border-[var(--color-forest)] bg-[var(--color-forest)] px-3 py-2 text-xs font-semibold uppercase tracking-[0.12em] text-white hover:bg-[var(--color-forest-dark)]"
                  >
                    <ShoppingBag className="h-3.5 w-3.5" />
                    <span>Move to Cart</span>
                  </button>
                  <button
                    type="button"
                    onClick={() => removeItem(item.product_id)}
                    className="inline-flex items-center justify-center rounded-lg border border-[var(--color-line)] px-3 py-2 text-[var(--color-muted)] hover:border-red-600 hover:text-red-600"
                    aria-label="Remove from wishlist"
                  >
                    <Trash2 className="h-4 w-4" />
                  </button>
                </div>
              </div>
            </div>
          ))}
        </div>
      )}
    </div>
  );
}
