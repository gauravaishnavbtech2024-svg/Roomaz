import { NextRequest, NextResponse } from "next/server";
import Razorpay from "razorpay";
import {
  createAdminClient,
  createClient,
  isSupabaseServerConfigured,
} from "@/lib/supabase/server";

export async function POST(req: NextRequest) {
  if (!isSupabaseServerConfigured()) {
    return NextResponse.json(
      { error: "Supabase is not configured yet. Add keys in .env.local." },
      { status: 503 }
    );
  }

  const keyId = process.env.NEXT_PUBLIC_RAZORPAY_KEY_ID;
  const keySecret = process.env.RAZORPAY_KEY_SECRET;
  if (
    !keyId ||
    !keySecret ||
    keyId.includes("your_key_id") ||
    keySecret.includes("your_razorpay")
  ) {
    return NextResponse.json(
      {
        error:
          "Razorpay keys are not configured yet. Add NEXT_PUBLIC_RAZORPAY_KEY_ID and RAZORPAY_KEY_SECRET in .env.local.",
      },
      { status: 503 }
    );
  }

  const supabase = await createClient();
  const {
    data: { user },
  } = await supabase.auth.getUser();

  if (!user) {
    return NextResponse.json({ error: "Unauthorized" }, { status: 401 });
  }

  const body = await req.json().catch(() => ({}));
  const buyNowProductId = body.buyNowProductId
    ? String(body.buyNowProductId)
    : null;
  const shippingName = String(body.full_name ?? "").trim();
  const shippingContact = String(body.contact_no ?? "").trim();
  const shippingEmail = String(body.email ?? "").trim();
  const shippingAddress = String(body.address ?? "").trim();

  if (!shippingName || !shippingContact || !shippingEmail || !shippingAddress) {
    return NextResponse.json(
      { error: "All shipping fields (name, contact no., email, address) are required." },
      { status: 400 }
    );
  }

  const db = createAdminClient() ?? supabase;

  // Persist user's address details
  await db.from("profiles").upsert({
    id: user.id,
    full_name: shippingName,
    email: shippingEmail,
    contact_no: shippingContact,
    address: shippingAddress,
    updated_at: new Date().toISOString(),
  });

  // Compute order items & total server-side from Supabase products
  let lineItems: { product_id: string; quantity: number; price_paise: number }[] = [];

  if (buyNowProductId) {
    const { data: product, error } = await db
      .from("products")
      .select("id, price_paise")
      .eq("id", buyNowProductId)
      .single();

    if (error || !product) {
      return NextResponse.json({ error: "Product not found" }, { status: 404 });
    }
    lineItems = [{ product_id: product.id, quantity: 1, price_paise: product.price_paise }];
  } else {
    const { data: cartItems, error } = await db
      .from("cart_items")
      .select("product_id, quantity, product:products(price_paise)")
      .eq("user_id", user.id);

    if (error || !cartItems || cartItems.length === 0) {
      return NextResponse.json({ error: "Your cart is empty" }, { status: 400 });
    }

    lineItems = cartItems.map((item) => {
      const prod = Array.isArray(item.product) ? item.product[0] : item.product;
      return {
        product_id: item.product_id,
        quantity: item.quantity,
        price_paise: Number(prod?.price_paise ?? 0),
      };
    });
  }

  const amountPaise = lineItems.reduce(
    (sum, item) => sum + item.price_paise * item.quantity,
    0
  );

  if (amountPaise <= 0) {
    return NextResponse.json({ error: "Invalid order total" }, { status: 400 });
  }

  const razorpay = new Razorpay({ key_id: keyId, key_secret: keySecret });
  const rzpOrder = await razorpay.orders.create({
    amount: amountPaise,
    currency: "INR",
    receipt: `roomaz_${Date.now()}`,
  });

  const { data: orderRow, error: orderErr } = await db
    .from("orders")
    .insert({
      user_id: user.id,
      razorpay_order_id: rzpOrder.id,
      amount_paise: amountPaise,
      status: "pending",
      shipping_name: shippingName,
      shipping_contact: shippingContact,
      shipping_email: shippingEmail,
      shipping_address: shippingAddress,
    })
    .select("id")
    .single();

  if (orderErr || !orderRow) {
    return NextResponse.json(
      { error: orderErr?.message ?? "Failed to create order" },
      { status: 500 }
    );
  }

  await db.from("order_items").insert(
    lineItems.map((item) => ({
      order_id: orderRow.id,
      product_id: item.product_id,
      quantity: item.quantity,
      price_paise: item.price_paise,
    }))
  );

  return NextResponse.json({
    orderId: rzpOrder.id,
    amount: amountPaise,
    currency: "INR",
    keyId,
  });
}
