import { FC, useState, useMemo, JSX } from "react";
import { FunnelIcon, XMarkIcon, PhotoIcon } from "@heroicons/react/24/outline";
import { useProducts } from "../hooks/useProducts";
import { FilterState, Product } from "../types/product.types";
import { ProductGrid } from "../components/ProductGrid";
import { FilterSidebar } from "../components/FilterSidebar";
import { ShoppingCart } from "../components/ShoppingCart";
import { Navbar } from "../components/Navbar";
import { Button } from "../components/ui/Button";
import { useTranslation } from "../hooks/useTranslation";
import { useLanguageStore } from "../store/languageStore";
import { useCart } from "../hooks/useCart";

export const ProductsPage: FC = (): JSX.Element => {
  // 1. Hooks first
  const [filters, setFilters] = useState<FilterState>({
    priceRange: [0, 1000],
    categories: [],
    brands: [],
    minRating: 0,
    sortBy: "newest",
  });

  const [isFilterOpen, setIsFilterOpen] = useState(false);
  const [quickViewProduct, setQuickViewProduct] = useState<Product | null>(
    null
  );
  const [imageError, setImageError] = useState(false);
  const [imageLoaded, setImageLoaded] = useState(false);
  const { t } = useTranslation();
  const { isRTL, language } = useLanguageStore();
  const { addToCart, openCart } = useCart();

  const { data, isLoading, error } = useProducts(filters);

  const products = useMemo(() => {
    return data?.data ?? [];
  }, [data]);

  // 2. Event handlers
  const handleQuickView = (product: Product): void => {
    setQuickViewProduct(product);
    setImageError(false);
    setImageLoaded(false);
  };

  const handleSearch = (_query: string): void => {
    // TODO: Implement search functionality
  };

  const handleCloseQuickView = (): void => {
    setQuickViewProduct(null);
  };

  const handleAddToCartFromQuickView = (): void => {
    if (quickViewProduct) {
      addToCart(quickViewProduct);
      openCart();
      handleCloseQuickView();
    }
  };

  // 3. Conditional renders
  if (error) {
    return (
      <div className="min-h-screen bg-gray-50 dark:bg-gray-900 flex items-center justify-center">
        <div className="bg-red-50 dark:bg-red-900/20 border border-red-200 dark:border-red-800 text-red-800 dark:text-red-200 px-6 py-4 rounded-lg max-w-md">
          <p className="font-medium">Error loading products</p>
          <p className="text-sm mt-1">
            {error instanceof Error
              ? error.message
              : "An unknown error occurred"}
          </p>
        </div>
      </div>
    );
  }

  // 4. Main render
  return (
    <div className="min-h-screen bg-gray-50 dark:bg-gray-900">
      <Navbar onSearch={handleSearch} />
      <ShoppingCart />

      <div className="max-w-[1280px] mx-auto px-4 sm:px-6 lg:px-8 py-6">
        <div className={`flex gap-6 ${isRTL ? "flex-row-reverse" : ""}`}>
          {/* Filter Sidebar */}
          <FilterSidebar
            filters={filters}
            onFiltersChange={setFilters}
            isOpen={isFilterOpen}
            onClose={() => setIsFilterOpen(false)}
          />

          {/* Main Content */}
          <main className="flex-1">
            {/* Filter Toggle Button */}
            <div className="mb-4">
              <Button
                variant="outline"
                size="md"
                onClick={() => setIsFilterOpen(!isFilterOpen)}
                className="w-full lg:w-auto"
              >
                <FunnelIcon
                  className={`w-5 h-5 ${isRTL ? "ml-2" : "mr-2"} inline`}
                />
                {t.filters}
              </Button>
            </div>

            {/* Results Header */}
            <div
              className={`mb-6 flex items-center justify-between ${
                isRTL ? "flex-row-reverse" : ""
              }`}
            >
              <div>
                <h2 className="text-2xl font-bold text-gray-900 dark:text-white">
                  {t.products}
                </h2>
                <p className="text-gray-600 dark:text-gray-400 mt-1">
                  {isLoading
                    ? "Loading..."
                    : `${products.length} ${
                        products.length === 1 ? t.productFound : t.productsFound
                      }`}
                </p>
              </div>
            </div>

            {/* Product Grid */}
            <ProductGrid
              products={products}
              onQuickView={handleQuickView}
              isLoading={isLoading}
            />
          </main>
        </div>
      </div>

      {/* Quick View Modal */}
      {quickViewProduct && (
        <div
          className="fixed inset-0 bg-black bg-opacity-50 z-50 flex items-center justify-center p-4"
          onClick={handleCloseQuickView}
        >
          <div
            className="bg-white dark:bg-gray-800 rounded-lg max-w-2xl w-full p-6 max-h-[90vh] overflow-y-auto"
            onClick={(e) => e.stopPropagation()}
          >
            <div
              className={`flex justify-between items-start mb-4 ${
                isRTL ? "flex-row-reverse" : ""
              }`}
            >
              <h3 className="text-2xl font-bold text-gray-900 dark:text-white">
                {quickViewProduct.name[language]}
              </h3>
              <button
                onClick={handleCloseQuickView}
                className="text-gray-500 dark:text-gray-400 hover:text-gray-700 dark:hover:text-gray-200 transition-colors rounded-lg hover:bg-gray-100 dark:hover:bg-gray-700 p-1"
                aria-label="Close quick view"
              >
                <XMarkIcon className="w-6 h-6" />
              </button>
            </div>
            <div className="relative w-full max-w-md mx-auto bg-gray-200 dark:bg-gray-700 rounded-lg mb-4 overflow-hidden flex items-center justify-center min-h-[200px] max-h-[300px]">
              {!imageLoaded && !imageError && (
                <div className="absolute inset-0 flex items-center justify-center bg-gray-200 dark:bg-gray-700 z-20">
                  <div className="w-16 h-16 border-4 border-gray-300 dark:border-gray-600 border-t-blue-600 rounded-full animate-spin" />
                </div>
              )}
              {imageError ? (
                <div className="w-full h-full flex items-center justify-center bg-gray-200 dark:bg-gray-700 py-8">
                  <div className="text-center p-4">
                    <PhotoIcon className="w-20 h-20 mx-auto text-gray-400 dark:text-gray-500 mb-2" />
                    <p className="text-sm text-gray-500 dark:text-gray-400 line-clamp-2">
                      {quickViewProduct.name[language]}
                    </p>
                  </div>
                </div>
              ) : (
                <img
                  src={quickViewProduct.image}
                  alt={quickViewProduct.name[language]}
                  className={`max-w-full max-h-full w-auto h-auto object-contain rounded-lg transition-opacity duration-300 ${
                    imageLoaded ? "opacity-100" : "opacity-0"
                  }`}
                  onLoad={() => setImageLoaded(true)}
                  onError={() => {
                    setImageError(true);
                    setImageLoaded(true);
                  }}
                  loading="eager"
                />
              )}
            </div>
            <p className="text-gray-600 dark:text-gray-400 mb-4">
              {quickViewProduct.brand[language]}
            </p>
            <div
              className={`flex items-center gap-2 mb-4 ${
                isRTL ? "flex-row-reverse" : ""
              }`}
            >
              <span className="text-3xl font-bold text-gray-900 dark:text-white">
                $
                {(quickViewProduct.salePrice ?? quickViewProduct.price).toFixed(
                  2
                )}
              </span>
              {quickViewProduct.salePrice && (
                <span className="text-xl text-gray-400 dark:text-gray-500 line-through">
                  ${quickViewProduct.price.toFixed(2)}
                </span>
              )}
            </div>
            <p className="text-gray-700 dark:text-gray-300 mb-4">
              {t.ratingLabel}: {quickViewProduct.rating} / 5 (
              {quickViewProduct.reviewCount} {t.reviews})
            </p>
            <Button
              variant="primary"
              size="lg"
              onClick={handleAddToCartFromQuickView}
              className="w-full"
            >
              {t.addToCartLabel}
            </Button>
          </div>
        </div>
      )}
    </div>
  );
};
