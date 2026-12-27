"use client";

import { useState } from "react";
import { useRouter } from "next/navigation";
import { Check, Heart, ShoppingBag, Zap } from "lucide-react";
import { useStore } from "@/components/StoreProvider";

export function ProductActions({
  productId,
  slug,
}: {
  productId: string;
  slug: string;
}) {
  const router = useRouter();
  const { user, wishlistIds, refreshCounts } = useStore();
  const [adding, setAdding] = useState(false);
  const [addedFeedback, setAddedFeedback] = useState(false);
  const [wishBusy, setWishBusy] = useState(false);
  const [errorMsg, setErrorMsg] = useState<string | null>(null);

  const isWishlisted = wishlistIds.includes(productId);

  function redirectToLogin() {
    router.push(`/login?next=${encodeURIComponent(`/products/${slug}`)}`);
  }

  async function handleAddToCart() {
    if (!user) {
      redirectToLogin();
      return;
    }

    setAdding(true);
    setErrorMsg(null);
    try {
      const res = await fetch("/api/cart", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ productId, quantity: 1 }),
      });

      if (res.status === 401) {
        redirectToLogin();
        return;
      }

      if (!res.ok) {
        const data = await res.json().catch(() => ({}));
        setErrorMsg(data.error ?? "Could not add item to cart.");
        return;
      }

      await refreshCounts();
      setAddedFeedback(true);
      setTimeout(() => setAddedFeedback(false), 2200);
    } finally {
      setAdding(false);
    }
  }

  async function handleBuyNow() {
    if (!user) {
      redirectToLogin();
      return;
    }

    router.push(`/checkout?buyNow=${encodeURIComponent(productId)}`);
  }

  async function handleToggleWishlist() {
    if (!user) {
      redirectToLogin();
      return;
    }

    setWishBusy(true);
    setErrorMsg(null);
    try {
      const res = await fetch("/api/wishlist", {
        method: isWishlisted ? "DELETE" : "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ productId }),
      });

      if (res.status === 401) {
        redirectToLogin();
        return;
      }

      if (res.ok) {
        await refreshCounts();
      }
    } finally {
      setWishBusy(false);
    }
  }

  return (
    <div className="space-y-4">
      <div className="flex flex-col gap-3 sm:flex-row">
        <button
          type="button"
          onClick={handleAddToCart}
          disabled={adding}
          className="inline-flex flex-1 items-center justify-center gap-2 rounded-lg border border-[var(--color-forest)] bg-white px-6 py-3.5 text-xs font-semibold uppercase tracking-[0.12em] text-[var(--color-forest)] transition-colors hover:bg-[var(--color-ivory)] disabled:opacity-60"
        >
          {addedFeedback ? (
            <>
              <Check className="h-4 w-4 text-[var(--color-copper)]" />
              <span>Added to Cart</span>
            </>
          ) : (
            <>
              <ShoppingBag className="h-4 w-4" />
              <span>{adding ? "Adding..." : "Add to Cart"}</span>
            </>
          )}
        </button>

        <button
          type="button"
          onClick={handleBuyNow}
          className="inline-flex flex-1 items-center justify-center gap-2 rounded-lg border border-[var(--color-forest)] bg-[var(--color-forest)] px-6 py-3.5 text-xs font-semibold uppercase tracking-[0.12em] text-white transition-colors hover:bg-[var(--color-forest-dark)]"
        >
          <Zap className="h-4 w-4" />
          <span>Buy Now</span>
        </button>
      </div>

      <button
        type="button"
        onClick={handleToggleWishlist}
        disabled={wishBusy}
        className="inline-flex w-full items-center justify-center gap-2 rounded-lg border border-[var(--color-line)] bg-[var(--color-ivory-soft)] px-4 py-2.5 text-xs font-medium uppercase tracking-[0.12em] text-[var(--color-forest)] transition-colors hover:border-[var(--color-copper)]"
      >
        <Heart
          className={`h-4 w-4 ${
            isWishlisted
              ? "fill-[var(--color-copper)] text-[var(--color-copper)]"
              : "text-[var(--color-muted)]"
          }`}
        />
        <span>{isWishlisted ? "Saved in Wishlist" : "Save to Wishlist"}</span>
      </button>

      {errorMsg && (
        <p className="text-xs font-medium text-red-700">{errorMsg}</p>
      )}
    </div>
  );
}
