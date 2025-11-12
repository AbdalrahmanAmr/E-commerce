import { Product, ApiResponse, FilterState } from "../types/product.types";
import { mockProducts } from "./mockData";

// Simulate API delay
const delay = (ms: number) => new Promise((resolve) => setTimeout(resolve, ms));

export const fetchProducts = async (
  filters?: FilterState
): Promise<ApiResponse<Product[]>> => {
  await delay(800); // Simulate network delay

  let filteredProducts = [...mockProducts];

  if (filters) {
    // Filter by price range
    if (filters.priceRange[0] > 0 || filters.priceRange[1] < 1000) {
      filteredProducts = filteredProducts.filter((product) => {
        const price = product.salePrice ?? product.price;
        return price >= filters.priceRange[0] && price <= filters.priceRange[1];
      });
    }

    // Filter by categories (check both en and ar)
    if (filters.categories.length > 0) {
      filteredProducts = filteredProducts.filter((product) =>
        filters.categories.some(
          (cat) =>
            product.category.en === cat || product.category.ar === cat
        )
      );
    }

    // Filter by brands (check both en and ar)
    if (filters.brands.length > 0) {
      filteredProducts = filteredProducts.filter((product) =>
        filters.brands.some(
          (brand) => product.brand.en === brand || product.brand.ar === brand
        )
      );
    }

    // Filter by rating
    if (filters.minRating > 0) {
      filteredProducts = filteredProducts.filter(
        (product) => product.rating >= filters.minRating
      );
    }

    // Sort products
    filteredProducts.sort((a, b) => {
      switch (filters.sortBy) {
        case "price-asc": {
          const priceA = a.salePrice ?? a.price;
          const priceB = b.salePrice ?? b.price;
          return priceA - priceB;
        }
        case "price-desc": {
          const priceA = a.salePrice ?? a.price;
          const priceB = b.salePrice ?? b.price;
          return priceB - priceA;
        }
        case "rating":
          return b.rating - a.rating;
        case "newest":
          return b.id.localeCompare(a.id);
        default:
          return 0;
      }
    });
  }

  return {
    data: filteredProducts,
    success: true,
  };
};

export const fetchProductById = async (
  id: string
): Promise<ApiResponse<Product>> => {
  await delay(500);

  const product = mockProducts.find((p) => p.id === id);

  if (!product) {
    return {
      data: mockProducts[0],
      success: false,
      message: "Product not found",
    };
  }

  return {
    data: product,
    success: true,
  };
};
