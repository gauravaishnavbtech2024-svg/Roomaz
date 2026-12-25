import { PLACEHOLDER_PRODUCTS } from "@/lib/catalog";
import { createClient, isSupabaseServerConfigured } from "@/lib/supabase/server";
import type { Product, ProductCategory } from "@/types/database";

export async function getProducts(options?: {
  category?: ProductCategory | "all";
  query?: string;
}): Promise<Product[]> {
  let products: Product[] = PLACEHOLDER_PRODUCTS;

  if (isSupabaseServerConfigured()) {
    try {
      const supabase = await createClient();
      const { data, error } = await supabase
        .from("products")
        .select("*")
        .order("featured", { ascending: false })
        .order("created_at", { ascending: true });

      if (!error && data && data.length > 0) {
        products = data as Product[];
      }
    } catch {
      // Fallback to starter catalog if Supabase is unreachable
    }
  }

  let filtered = products;

  if (options?.category && options.category !== "all") {
    filtered = filtered.filter((p) => p.category === options.category);
  }

  if (options?.query && options.query.trim().length > 0) {
    const q = options.query.trim().toLowerCase();
    filtered = filtered.filter(
      (p) =>
        p.title.toLowerCase().includes(q) ||
        p.description.toLowerCase().includes(q) ||
        p.category.toLowerCase().includes(q)
    );
  }

  return filtered;
}

export async function getProductBySlug(slug: string): Promise<Product | null> {
  if (isSupabaseServerConfigured()) {
    try {
      const supabase = await createClient();
      const { data, error } = await supabase
        .from("products")
        .select("*")
        .eq("slug", slug)
        .single();

      if (!error && data) {
        return data as Product;
      }
    } catch {
      // Fallback below
    }
  }

  return PLACEHOLDER_PRODUCTS.find((p) => p.slug === slug) ?? null;
}

export async function getSuggestedProducts(
  excludeSlug: string,
  limit = 4
): Promise<Product[]> {
  const all = await getProducts();
  return all.filter((p) => p.slug !== excludeSlug).slice(0, limit);
}
