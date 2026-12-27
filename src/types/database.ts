export type ProductCategory = "kitchen" | "bedroom" | "washroom";

export interface Product {
  id: string;
  slug: string;
  title: string;
  category: ProductCategory;
  price_paise: number;
  description: string;
  dimensions: string | null;
  material: string | null;
  image_url: string;
  images?: string[];
  in_stock: boolean;
  featured: boolean;
}

export interface Profile {
  id: string;
  full_name: string;
  email: string;
  contact_no: string;
  address: string;
}

export interface CartItemWithProduct {
  id: string;
  product_id: string;
  quantity: number;
  product: Product;
}

export interface WishlistItemWithProduct {
  id: string;
  product_id: string;
  product: Product;
}
