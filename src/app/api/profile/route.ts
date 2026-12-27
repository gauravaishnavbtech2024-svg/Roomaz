import { NextRequest, NextResponse } from "next/server";
import {
  createAdminClient,
  createClient,
  isSupabaseServerConfigured,
} from "@/lib/supabase/server";

export async function GET() {
  if (!isSupabaseServerConfigured()) {
    return NextResponse.json({ profile: null });
  }

  const supabase = await createClient();
  const {
    data: { user },
  } = await supabase.auth.getUser();

  if (!user) {
    return NextResponse.json({ error: "Unauthorized" }, { status: 401 });
  }

  const db = createAdminClient() ?? supabase;
  const { data } = await db
    .from("profiles")
    .select("*")
    .eq("id", user.id)
    .maybeSingle();

  return NextResponse.json({
    profile: data ?? {
      id: user.id,
      full_name:
        user.user_metadata?.full_name ?? user.user_metadata?.name ?? "",
      email: user.email ?? "",
      contact_no: "",
      address: "",
    },
  });
}

export async function PUT(req: NextRequest) {
  if (!isSupabaseServerConfigured()) {
    return NextResponse.json({ error: "Supabase not configured" }, { status: 503 });
  }

  const supabase = await createClient();
  const {
    data: { user },
  } = await supabase.auth.getUser();

  if (!user) {
    return NextResponse.json({ error: "Unauthorized" }, { status: 401 });
  }

  const body = await req.json().catch(() => ({}));
  const full_name = String(body.full_name ?? "").trim();
  const email = String(body.email ?? user.email ?? "").trim();
  const contact_no = String(body.contact_no ?? "").trim();
  const address = String(body.address ?? "").trim();

  const db = createAdminClient() ?? supabase;
  const { error } = await db.from("profiles").upsert({
    id: user.id,
    full_name,
    email,
    contact_no,
    address,
    updated_at: new Date().toISOString(),
  });

  if (error) {
    return NextResponse.json({ error: error.message }, { status: 500 });
  }

  return NextResponse.json({ ok: true });
}
