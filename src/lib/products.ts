import fs from "fs";
import path from "path";
import { PLACEHOLDER_PRODUCTS } from "@/lib/catalog";
import { createClient, isSupabaseServerConfigured } from "@/lib/supabase/server";
import type { Product, ProductCategory } from "@/types/database";

function resolveProductGallery(product: Product): Product {
  if (product.images && product.images.length > 0) {
    return product;
  }

  if (product.image_url.startsWith("/product_images/")) {
    const parts = product.image_url.split("/").filter(Boolean);
    const skuFolder = parts[1];
    if (skuFolder) {
      const dirPath = path.join(process.cwd(), "public", "product_images", skuFolder);
      try {
        const files = fs
          .readdirSync(dirPath)
          .filter((file) => /\.(jpg|jpeg|png|webp)$/i.test(file))
          .sort((a, b) => a.localeCompare(b, undefined, { numeric: true }));

        if (files.length > 0) {
          return {
            ...product,
            images: files.map((file) => `/product_images/${skuFolder}/${file}`),
          };
        }
      } catch {
        // Fallback to single image_url if directory read fails
      }
    }
  }

  return {
    ...product,
    images: [product.image_url],
  };
}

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
        return resolveProductGallery(data as Product);
      }
    } catch {
      // Fallback below
    }
  }

  const found = PLACEHOLDER_PRODUCTS.find((p) => p.slug === slug) ?? null;
  return found ? resolveProductGallery(found) : null;
}

export async function getSuggestedProducts(
  excludeSlug: string,
  limit = 4
): Promise<Product[]> {
  const all = await getProducts();
  return all.filter((p) => p.slug !== excludeSlug).slice(0, limit);
}
