"use client";

import { Suspense, useEffect, useState, FormEvent } from "react";
import Link from "next/link";
import Script from "next/script";
import { useRouter, useSearchParams } from "next/navigation";
import { CheckCircle2, Lock } from "lucide-react";
import { formatINR } from "@/lib/catalog";
import { useStore } from "@/components/StoreProvider";
import type { CartItemWithProduct, Product } from "@/types/database";

declare global {
  interface Window {
    Razorpay?: new (options: Record<string, unknown>) => {
      open: () => void;
    };
  }
}

function CheckoutContent() {
  const router = useRouter();
  const searchParams = useSearchParams();
  const buyNowProductId = searchParams.get("buyNow");
  const { user, loadingAuth, refreshCounts } = useStore();

  const [fullName, setFullName] = useState("");
  const [contactNo, setContactNo] = useState("");
  const [email, setEmail] = useState("");
  const [address, setAddress] = useState("");

  const [cartItems, setCartItems] = useState<CartItemWithProduct[]>([]);
  const [buyNowProduct, setBuyNowProduct] = useState<Product | null>(null);
  const [loading, setLoading] = useState(true);
  const [paying, setPaying] = useState(false);
  const [errorMsg, setErrorMsg] = useState<string | null>(null);
  const [paidOrderId, setPaidOrderId] = useState<string | null>(null);

  useEffect(() => {
    if (loadingAuth) return;
    if (!user) {
      const next = buyNowProductId
        ? `/checkout?buyNow=${encodeURIComponent(buyNowProductId)}`
        : "/checkout";
      router.replace(`/login?next=${encodeURIComponent(next)}`);
      return;
    }

    async function load() {
      setLoading(true);
      const profileRes = await fetch("/api/profile", { cache: "no-store" });
      if (profileRes.ok) {
        const { profile } = await profileRes.json();
        if (profile) {
          setFullName(profile.full_name || user?.fullName || "");
          setEmail(profile.email || user?.email || "");
          setContactNo(profile.contact_no || "");
          setAddress(profile.address || "");
        }
      }

      if (buyNowProductId) {
        const prodRes = await fetch(
          `/api/products/${encodeURIComponent(buyNowProductId)}`,
          { cache: "no-store" }
        );
        if (prodRes.ok) {
          const { product } = await prodRes.json();
          setBuyNowProduct(product ?? null);
        } else {
          setBuyNowProduct(null);
        }
      } else {
        const cartRes = await fetch("/api/cart", { cache: "no-store" });
        if (cartRes.ok) {
          const data = await cartRes.json();
          setCartItems(data.items ?? []);
        }
      }
      setLoading(false);
    }

    load();
  }, [loadingAuth, user, buyNowProductId, router]);

  const totalPaise = buyNowProduct
    ? buyNowProduct.price_paise
    : cartItems.reduce((sum, i) => sum + i.product.price_paise * i.quantity, 0);

  async function handleCheckout(e: FormEvent) {
    e.preventDefault();
    setPaying(true);
    setErrorMsg(null);

    try {
      const res = await fetch("/api/razorpay/order", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          buyNowProductId: buyNowProduct?.id ?? null,
          full_name: fullName,
          contact_no: contactNo,
          email,
          address,
        }),
      });

      const data = await res.json();
      if (!res.ok) {
        setErrorMsg(data.error ?? "Unable to initialize Razorpay order.");
        setPaying(false);
        return;
      }

      if (!window.Razorpay) {
        setErrorMsg("Razorpay checkout script failed to load. Please retry.");
        setPaying(false);
        return;
      }

      const rzp = new window.Razorpay({
        key: data.keyId,
        amount: data.amount,
        currency: data.currency,
        name: "ROOMAZ",
        description: "Room A to Z Order",
        order_id: data.orderId,
        prefill: {
          name: fullName,
          email,
          contact: contactNo,
        },
        theme: {
          color: "#123B30",
        },
        handler: async (response: {
          razorpay_order_id: string;
          razorpay_payment_id: string;
          razorpay_signature: string;
        }) => {
          const verifyRes = await fetch("/api/razorpay/verify", {
            method: "POST",
            headers: { "Content-Type": "application/json" },
            body: JSON.stringify({
              ...response,
              clearCart: !buyNowProduct,
            }),
          });
          if (verifyRes.ok) {
            await refreshCounts();
            setPaidOrderId(response.razorpay_payment_id);
          } else {
            const vData = await verifyRes.json().catch(() => ({}));
            setErrorMsg(vData.error ?? "Payment verification failed.");
          }
          setPaying(false);
        },
        modal: {
          ondismiss: () => setPaying(false),
        },
      });

      rzp.open();
    } catch {
      setErrorMsg("Unexpected error during checkout.");
      setPaying(false);
    }
  }

  if (loadingAuth || loading) {
    return (
      <div className="mx-auto max-w-5xl px-4 py-14 sm:px-6 lg:px-8">
        <p className="text-sm text-[var(--color-muted)]">Loading checkout...</p>
      </div>
    );
  }

  if (paidOrderId) {
    return (
      <div className="mx-auto max-w-xl px-4 py-20 sm:px-6">
        <div className="rounded-xl border border-[var(--color-forest)] bg-white p-10 text-center">
          <CheckCircle2 className="mx-auto h-10 w-10 text-[var(--color-forest)]" />
          <h1 className="mt-4 font-display text-2xl font-bold text-[var(--color-forest)]">
            Order Confirmed
          </h1>
          <p className="mt-2 text-sm text-[var(--color-muted)]">
            Thank you for shopping with ROOMAZ. Payment ID:{" "}
            <span className="font-mono text-[var(--color-forest)]">{paidOrderId}</span>
          </p>
          <Link
            href="/"
            className="mt-6 inline-block rounded-lg border border-[var(--color-forest)] bg-[var(--color-forest)] px-6 py-3 text-xs font-semibold uppercase tracking-[0.12em] text-white"
          >
            Continue Shopping
          </Link>
        </div>
      </div>
    );
  }

  return (
    <>
      <Script src="https://checkout.razorpay.com/v1/checkout.js" strategy="lazyOnload" />

      <div className="mx-auto max-w-5xl px-4 py-10 sm:px-6 lg:px-8">
        <p className="text-xs font-semibold uppercase tracking-[0.16em] text-[var(--color-copper)]">
          Checkout
        </p>
        <h1 className="mt-2 font-display text-3xl font-bold text-[var(--color-forest)]">
          Address & Details
        </h1>

        <div className="mt-6 grid gap-6 sm:mt-8 sm:gap-8 lg:grid-cols-12">
          <form
            onSubmit={handleCheckout}
            className="space-y-5 rounded-xl border border-[var(--color-line)] bg-white p-5 sm:p-8 lg:col-span-7"
          >
            <div>
              <label className="block text-xs font-semibold uppercase tracking-[0.12em] text-[var(--color-forest)]">
                Name
              </label>
              <input
                type="text"
                required
                value={fullName}
                onChange={(e) => setFullName(e.target.value)}
                placeholder="Full Name"
                className="mt-2 w-full rounded-lg border border-[var(--color-line)] bg-[var(--color-ivory-soft)] px-3.5 py-2.5 text-sm focus:border-[var(--color-forest)] focus:outline-none"
              />
            </div>

            <div className="grid gap-4 sm:grid-cols-2">
              <div>
                <label className="block text-xs font-semibold uppercase tracking-[0.12em] text-[var(--color-forest)]">
                  Contact No.
                </label>
                <input
                  type="tel"
                  required
                  value={contactNo}
                  onChange={(e) => setContactNo(e.target.value)}
                  placeholder="+91 98765 43210"
                  className="mt-2 w-full rounded-lg border border-[var(--color-line)] bg-[var(--color-ivory-soft)] px-3.5 py-2.5 text-sm focus:border-[var(--color-forest)] focus:outline-none"
                />
              </div>

              <div>
                <label className="block text-xs font-semibold uppercase tracking-[0.12em] text-[var(--color-forest)]">
                  Email
                </label>
                <input
                  type="email"
                  required
                  value={email}
                  onChange={(e) => setEmail(e.target.value)}
                  placeholder="you@example.com"
                  className="mt-2 w-full rounded-lg border border-[var(--color-line)] bg-[var(--color-ivory-soft)] px-3.5 py-2.5 text-sm focus:border-[var(--color-forest)] focus:outline-none"
                />
              </div>
            </div>

            <div>
              <label className="block text-xs font-semibold uppercase tracking-[0.12em] text-[var(--color-forest)]">
                Address
              </label>
              <textarea
                required
                rows={3}
                value={address}
                onChange={(e) => setAddress(e.target.value)}
                placeholder="House/Flat no., Street, City, State, PIN Code"
                className="mt-2 w-full rounded-lg border border-[var(--color-line)] bg-[var(--color-ivory-soft)] px-3.5 py-2.5 text-sm focus:border-[var(--color-forest)] focus:outline-none"
              />
            </div>

            {errorMsg && (
              <p className="rounded-lg border border-red-200 bg-red-50 p-3 text-xs text-red-800">
                {errorMsg}
              </p>
            )}

            <button
              type="submit"
              disabled={paying || totalPaise <= 0}
              className="flex w-full items-center justify-center gap-2 rounded-lg border border-[var(--color-forest)] bg-[var(--color-forest)] px-6 py-3.5 text-xs font-semibold uppercase tracking-[0.12em] text-white transition-colors hover:bg-[var(--color-forest-dark)] disabled:opacity-60"
            >
              <Lock className="h-4 w-4" />
              <span>
                {paying
                  ? "Opening Razorpay..."
                  : `Pay ${formatINR(totalPaise)} with Razorpay`}
              </span>
            </button>
          </form>

          <aside className="lg:col-span-5">
            <div className="rounded-xl border border-[var(--color-line)] bg-white p-6">
              <h2 className="font-display text-lg font-bold text-[var(--color-forest)]">
                Order Summary
              </h2>

              <div className="mt-4 divide-y divide-[var(--color-line)]">
                {buyNowProduct ? (
                  <div className="flex items-center justify-between py-3 text-sm">
                    <span>{buyNowProduct.title} × 1</span>
                    <span className="font-bold tabular-nums">
                      {formatINR(buyNowProduct.price_paise)}
                    </span>
                  </div>
                ) : (
                  cartItems.map((item) => (
                    <div
                      key={item.id}
                      className="flex items-center justify-between py-3 text-sm"
                    >
                      <span>
                        {item.product.title} × {item.quantity}
                      </span>
                      <span className="font-bold tabular-nums">
                        {formatINR(item.product.price_paise * item.quantity)}
                      </span>
                    </div>
                  ))
                )}
              </div>

              <div className="mt-4 flex items-center justify-between border-t border-[var(--color-line)] pt-4">
                <span className="text-sm font-medium text-[var(--color-muted)]">
                  Total
                </span>
                <span className="text-xl font-bold text-[var(--color-forest)] tabular-nums">
                  {formatINR(totalPaise)}
                </span>
              </div>
            </div>
          </aside>
        </div>
      </div>
    </>
  );
}

export default function CheckoutPage() {
  return (
    <Suspense fallback={<div className="mx-auto max-w-5xl px-4 py-14" />}>
      <CheckoutContent />
    </Suspense>
  );
}
