import type { NextRequest } from "next/server";
import { updateSession } from "@/lib/supabase/middleware";

export async function middleware(request: NextRequest) {
  return await updateSession(request);
}

export const config = {
  matcher: [
    "/cart/:path*",
    "/checkout/:path*",
    "/login",
    "/auth/callback",
    "/api/cart/:path*",
    "/api/profile/:path*",
    "/api/razorpay/:path*",
  ],
};
