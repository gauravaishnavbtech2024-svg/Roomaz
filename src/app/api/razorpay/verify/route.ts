import crypto from "crypto";
import { NextRequest, NextResponse } from "next/server";
import {
  createAdminClient,
  createClient,
  isSupabaseServerConfigured,
} from "@/lib/supabase/server";

export async function POST(req: NextRequest) {
  if (!isSupabaseServerConfigured()) {
    return NextResponse.json({ error: "Supabase not configured" }, { status: 503 });
  }

  const keySecret = process.env.RAZORPAY_KEY_SECRET;
  if (!keySecret) {
    return NextResponse.json(
      { error: "Razorpay secret not configured" },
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
  const razorpayOrderId = String(body.razorpay_order_id ?? "");
  const razorpayPaymentId = String(body.razorpay_payment_id ?? "");
  const razorpaySignature = String(body.razorpay_signature ?? "");
  const clearCart = Boolean(body.clearCart);

  if (!razorpayOrderId || !razorpayPaymentId || !razorpaySignature) {
    return NextResponse.json(
      { error: "Missing Razorpay verification parameters" },
      { status: 400 }
    );
  }

  const expectedSignature = crypto
    .createHmac("sha256", keySecret)
    .update(`${razorpayOrderId}|${razorpayPaymentId}`)
    .digest("hex");

  if (expectedSignature !== razorpaySignature) {
    return NextResponse.json(
      { error: "Invalid payment signature" },
      { status: 400 }
    );
  }

  const db = createAdminClient() ?? supabase;
  const { error } = await db
    .from("orders")
    .update({
      status: "paid",
      razorpay_payment_id: razorpayPaymentId,
    })
    .eq("razorpay_order_id", razorpayOrderId)
    .eq("user_id", user.id);

  if (error) {
    return NextResponse.json({ error: error.message }, { status: 500 });
  }

  if (clearCart) {
    await db.from("cart_items").delete().eq("user_id", user.id);
  }

  return NextResponse.json({ ok: true, paymentId: razorpayPaymentId });
}
