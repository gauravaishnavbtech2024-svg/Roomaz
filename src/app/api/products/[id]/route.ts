import { NextResponse } from "next/server";
import { PLACEHOLDER_PRODUCTS } from "@/lib/catalog";
import {
  createAdminClient,
  createClient,
  isSupabaseServerConfigured,
} from "@/lib/supabase/server";

export async function GET(
  _req: Request,
  context: { params: Promise<{ id: string }> }
) {
  const { id } = await context.params;

  if (isSupabaseServerConfigured()) {
    try {
      const supabase = await createClient();
      const db = createAdminClient() ?? supabase;
      const { data, error } = await db
        .from("products")
        .select("*")
        .eq("id", id)
        .maybeSingle();

      if (!error && data) {
        return NextResponse.json({ product: data });
      }
    } catch {
      // Fallback below
    }
  }

  const fallback = PLACEHOLDER_PRODUCTS.find((p) => p.id === id) ?? null;
  if (!fallback) {
    return NextResponse.json({ error: "Product not found" }, { status: 404 });
  }

  return NextResponse.json({ product: fallback });
}
