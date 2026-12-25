"use client";

import { useCallback, useEffect, useState } from "react";
import Link from "next/link";
import { useRouter } from "next/navigation";
import { Minus, Plus, Trash2, ArrowRight } from "lucide-react";
import { formatINR } from "@/lib/catalog";
import { useStore } from "@/components/StoreProvider";
import type { CartItemWithProduct } from "@/types/database";

export default function CartPage() {
  const router = useRouter();
  const { user, loadingAuth, refreshCounts } = useStore();
  const [items, setItems] = useState<CartItemWithProduct[]>([]);
  const [loading, setLoading] = useState(true);

  const loadCart = useCallback(async () => {
    setLoading(true);
    const res = await fetch("/api/cart", { cache: "no-store" });
    if (res.status === 401) {
      router.replace("/login?next=/cart");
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
      router.replace("/login?next=/cart");
      return;
    }
    loadCart();
  }, [loadingAuth, user, router, loadCart]);

  async function updateQty(productId: string, quantity: number) {
    await fetch("/api/cart", {
      method: "PATCH",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ productId, quantity }),
    });
    await refreshCounts();
    await loadCart();
  }

  async function removeItem(productId: string) {
    await fetch("/api/cart", {
      method: "DELETE",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ productId }),
    });
    await refreshCounts();
    await loadCart();
  }

  const subtotal = items.reduce(
    (sum, item) => sum + item.product.price_paise * item.quantity,
    0
  );

  if (loadingAuth || loading) {
    return (
      <div className="mx-auto max-w-5xl px-4 py-14 sm:px-6 lg:px-8">
        <p className="text-sm text-[var(--color-muted)]">Loading cart...</p>
      </div>
    );
  }

  return (
    <div className="mx-auto max-w-5xl px-4 py-10 sm:px-6 lg:px-8">
      <p className="text-xs font-semibold uppercase tracking-[0.2em] text-[var(--color-olive-700)]">
        Shopping Bag
      </p>
      <h1 className="mt-2 font-display text-3xl font-bold tracking-tight text-[var(--color-ink)]">
        Your Cart
      </h1>

      {items.length === 0 ? (
        <div className="mt-8 border border-[var(--color-line)] bg-white p-12 text-center">
          <p className="text-sm text-[var(--color-muted)]">
            Your cart is currently empty.
          </p>
          <Link
            href="/products"
            className="mt-4 inline-block border border-[var(--color-olive-700)] bg-[var(--color-olive-700)] px-5 py-2.5 text-xs font-semibold uppercase tracking-[0.14em] text-white"
          >
            Explore Products
          </Link>
        </div>
      ) : (
        <div className="mt-8 grid gap-8 lg:grid-cols-12">
          <div className="space-y-4 lg:col-span-8">
            {items.map((item) => (
              <div
                key={item.id}
                className="flex flex-col gap-4 border border-[var(--color-line)] bg-white p-4 sm:flex-row sm:items-center"
              >
                <Link
                  href={`/products/${item.product.slug}`}
                  className="h-24 w-24 shrink-0 bg-[var(--color-olive-50)]"
                >
                  <img
                    src={item.product.image_url}
                    alt={item.product.title}
                    className="h-full w-full object-cover"
                  />
                </Link>

                <div className="flex-1">
                  <Link
                    href={`/products/${item.product.slug}`}
                    className="font-display text-base font-semibold text-[var(--color-ink)] hover:text-[var(--color-olive-700)]"
                  >
                    {item.product.title}
                  </Link>
                  <p className="mt-1 text-sm font-bold text-[var(--color-ink)] tabular-nums">
                    {formatINR(item.product.price_paise)}
                  </p>
                </div>

                <div className="flex items-center gap-3">
                  <div className="flex items-center border border-[var(--color-line)]">
                    <button
                      type="button"
                      onClick={() => updateQty(item.product_id, item.quantity - 1)}
                      className="p-2 text-[var(--color-ink)] hover:bg-[var(--color-olive-50)]"
                      aria-label="Decrease quantity"
                    >
                      <Minus className="h-3.5 w-3.5" />
                    </button>
                    <span className="px-3 text-xs font-semibold tabular-nums">
                      {item.quantity}
                    </span>
                    <button
                      type="button"
                      onClick={() => updateQty(item.product_id, item.quantity + 1)}
                      className="p-2 text-[var(--color-ink)] hover:bg-[var(--color-olive-50)]"
                      aria-label="Increase quantity"
                    >
                      <Plus className="h-3.5 w-3.5" />
                    </button>
                  </div>

                  <button
                    type="button"
                    onClick={() => removeItem(item.product_id)}
                    className="p-2 text-[var(--color-muted)] hover:text-red-600"
                    aria-label="Remove item"
                  >
                    <Trash2 className="h-4 w-4" />
                  </button>
                </div>
              </div>
            ))}
          </div>

          <div className="lg:col-span-4">
            <div className="border border-[var(--color-line)] bg-white p-6">
              <h2 className="font-display text-lg font-bold text-[var(--color-ink)]">
                Summary
              </h2>
              <div className="mt-4 flex items-center justify-between border-t border-[var(--color-line)] pt-4 text-sm">
                <span className="text-[var(--color-muted)]">Subtotal</span>
                <span className="text-lg font-bold text-[var(--color-ink)] tabular-nums">
                  {formatINR(subtotal)}
                </span>
              </div>
              <Link
                href="/checkout"
                className="mt-6 flex w-full items-center justify-center gap-2 border border-[var(--color-olive-700)] bg-[var(--color-olive-700)] px-5 py-3.5 text-xs font-semibold uppercase tracking-[0.14em] text-white transition-colors hover:bg-[var(--color-olive-800)]"
              >
                <span>Proceed to Checkout</span>
                <ArrowRight className="h-4 w-4" />
              </Link>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}
