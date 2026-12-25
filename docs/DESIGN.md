# ROOMAZ (Room A to Z) — Architecture & Design Document

## 1. Overview
**ROOMAZ** is a full-stack e-commerce web application for home & room essentials across **Kitchen**, **Bedroom**, and **Washroom** categories, built with **Next.js (App Router)**, **Supabase** (Postgres + Google OAuth), and **Razorpay** payments.

## 2. Visual & Typographic Direction
- **Theme:** Crisp, modern, architectural — Olive Green & White.
  - Primary Canvas: `#FAF9F6` / `#FFFFFF`
  - Olive Accent (Primary): `#4A5D3F` (Deep Olive) & `#6B7F5E` (Sage Olive hover/muted)
  - Ink / Text: `#1A1D18` (Charcoal-Olive) & `#5A6055` (Muted Slate)
  - Hairline Borders: `#E4E6E0`
- **Typography:** Architectural pairing via `next/font/google` (no default Inter/system fallback):
  - Display / Headings: **Space Grotesk** (crisp geometric character, tight tracking)
  - Body / UI / Prices: **DM Sans** (clean, legible, tabular numerals for INR prices)

## 3. Tech Stack & Integrations
- **Framework:** Next.js (App Router, TypeScript, Tailwind CSS)
- **Database & Auth:** Supabase (`@supabase/supabase-js`, `@supabase/ssr`)
  - Google OAuth via Supabase Auth (`/login` -> `/auth/callback`)
  - Postgres tables with Row-Level Security (RLS):
    - `products` (`id`, `slug`, `title`, `category` (`kitchen` | `bedroom` | `washroom`), `price_paise`, `description`, `image_url`, `in_stock`, `created_at`)
    - `profiles` (`id`, `full_name`, `email`, `contact_no`, `address`, `updated_at`)
    - `cart_items` (`id`, `user_id`, `product_id`, `quantity`, `created_at`)
    - `wishlist_items` (`id`, `user_id`, `product_id`, `created_at`)
    - `orders` (`id`, `user_id`, `razorpay_order_id`, `razorpay_payment_id`, `amount_paise`, `status`, `shipping_name`, `shipping_contact`, `shipping_email`, `shipping_address`, `created_at`)
    - `order_items` (`id`, `order_id`, `product_id`, `quantity`, `price_paise`)
- **Payments:** Razorpay (`razorpay` Node SDK + Razorpay Checkout script)
  - `POST /api/razorpay/order` — creates a verified Razorpay order server-side from cart/buy-now item(s)
  - `POST /api/razorpay/verify` — verifies HMAC SHA-256 signature and marks order as `paid`

## 4. Pages & User Flows
1. **Shared Header (all pages):**
   - ROOMAZ logo/wordmark (links to `/`)
   - Search bar (submits to `/products?q=...`)
   - Wishlist link/icon with count (auth-gated)
   - Cart link/icon with live item count (auth-gated)
   - Login / User Account menu
2. **Shared Footer (all pages):**
   - Brand summary, category links, Instagram, email (`hello@roomaz.in` placeholder), copyright.
3. **Home Page (`/`):**
   - Architectural hero banner + **Category Filter** (`All`, `Kitchen`, `Bedroom`, `Washroom`) directly above the product grid.
4. **All Products Page (`/products`):**
   - Full catalog with the same category filter + search query support.
5. **Product Detail Page (`/products/[slug]`):**
   - Product Title → Product Image → **Bold Price (₹)** → Description → `Add to Cart` & `Buy Now` buttons (plus Wishlist toggle).
   - **Auth gate:** Clicking `Add to Cart`, `Buy Now`, or `Wishlist` while logged out redirects to `/login?next=/products/[slug]`.
   - **When logged in:**
     - `Add to Cart` adds the item via `POST /api/cart`, keeps the user on the product page, and updates the header cart badge.
     - `Buy Now` goes straight to `/checkout?buyNow=<productId>`.
   - **Suggested Products:** Related products grid below with a `Show All` button linking to `/products`. Clicking any suggested product opens its `/products/[slug]` page.
6. **Login Page (`/login`):**
   - Clean architectural card with `Sign in with Google` (Supabase Google OAuth).
7. **Wishlist Page (`/wishlist`):**
   - Saved products with quick `Move to Cart` and `Remove` actions.
8. **Cart Page (`/cart`):**
   - Line items, quantity controls, subtotal, and `Proceed to Checkout` button.
9. **Checkout — Address & Payment (`/checkout`):**
   - Form/summary for `Name`, `Contact No.`, `Email`, and `Address` (pre-filled from `profiles` if saved, and saved on submit).
   - Order summary + `Pay with Razorpay` button → triggers Razorpay modal → verifies payment → order confirmation view.

## 5. Configuration & Placeholders
- `.env.example` & `.env.local` placeholders for:
  - `NEXT_PUBLIC_SUPABASE_URL`
  - `NEXT_PUBLIC_SUPABASE_ANON_KEY`
  - `SUPABASE_SERVICE_ROLE_KEY`
  - `NEXT_PUBLIC_RAZORPAY_KEY_ID`
  - `RAZORPAY_KEY_SECRET`
- Seeded placeholder catalog (Kitchen, Bedroom, Washroom items with clean placeholder imagery) ready to swap with your real product data and photos.
