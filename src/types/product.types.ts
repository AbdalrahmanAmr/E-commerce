export interface Product {
  id: string;
  name: { en: string; ar: string };
  price: number;
  salePrice?: number;
  image: string;
  category: { en: string; ar: string };
  brand: { en: string; ar: string };
  rating: number;
  reviewCount: number;
  stock: "in-stock" | "low-stock" | "out-of-stock";
  stockCount: number;
}

export interface CartItem {
  id: string;
  productId: string;
  name: { en: string; ar: string };
  price: number;
  salePrice?: number;
  image: string;
  quantity: number;
}

export interface FilterState {
  priceRange: [number, number];
  categories: string[];
  brands: string[];
  minRating: number;
  sortBy: "price-asc" | "price-desc" | "rating" | "newest";
}

export interface ApiResponse<T> {
  data: T;
  success: boolean;
  message?: string;
}

export type SortOption = "price-asc" | "price-desc" | "rating" | "newest";
