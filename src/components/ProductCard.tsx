import { FC, useState, JSX } from "react";
import { StarIcon } from "@heroicons/react/24/solid";
import { PhotoIcon } from "@heroicons/react/24/outline";
import { Product } from "../types/product.types";
import { Button } from "./ui/Button";
import { Badge } from "./ui/Badge";
import { useCart } from "../hooks/useCart";
import { useTranslation } from "../hooks/useTranslation";
import { useLanguageStore } from "../store/languageStore";

export interface ProductCardProps {
  product: Product;
  onQuickView?: (product: Product) => void;
}

export const ProductCard: FC<ProductCardProps> = ({
  product,
  onQuickView,
}): JSX.Element => {
  // 1. Hooks first
  const [isAdding, setIsAdding] = useState(false);
  const [imageError, setImageError] = useState(false);
  const [imageLoaded, setImageLoaded] = useState(false);
  const { addToCart, openCart } = useCart();
  const { t } = useTranslation();
  const { isRTL, language } = useLanguageStore();

  // 2. Event handlers
  const handleAddToCart = async (): Promise<void> => {
    setIsAdding(true);
    await new Promise((resolve) => setTimeout(resolve, 500));
    addToCart(product);
    openCart();
    setIsAdding(false);
  };

  const handleQuickView = (): void => {
    if (onQuickView) {
      onQuickView(product);
    }
  };

  // Helper functions
  const getStockBadgeVariant = ():
    | "success"
    | "warning"
    | "danger"
    | "default" => {
    switch (product.stock) {
      case "in-stock":
        return "success";
      case "low-stock":
        return "warning";
      case "out-of-stock":
        return "danger";
      default:
        return "default";
    }
  };

  const getStockLabel = (): string => {
    switch (product.stock) {
      case "in-stock":
        return t.inStock;
      case "low-stock":
        return t.lowStock;
      case "out-of-stock":
        return t.outOfStock;
      default:
        return "Unknown";
    }
  };

  const displayPrice = product.salePrice ?? product.price;
  const originalPrice = product.salePrice ? product.price : null;

  // 3. Main render
  return (
    <div className="group bg-white dark:bg-gray-800 rounded-lg shadow-md hover:shadow-xl transition-all duration-300 overflow-hidden flex flex-col">
      {/* Image Container */}
      <div className="relative overflow-hidden bg-gray-100 dark:bg-gray-700 aspect-square">
        {!imageError && product.image ? (
          <>
            {!imageLoaded && (
              <div className="absolute inset-0 flex items-center justify-center bg-gray-200 dark:bg-gray-700 z-10">
                <div className="w-16 h-16 border-4 border-gray-300 dark:border-gray-600 border-t-blue-600 rounded-full animate-spin" />
              </div>
            )}
            <img
              src={product.image}
              alt=""
              className={`w-full h-full object-cover group-hover:scale-110 transition-all duration-500 ${
                imageLoaded ? "opacity-100" : "opacity-0 absolute"
              }`}
              onLoad={() => setImageLoaded(true)}
              onError={() => {
                setImageError(true);
                setImageLoaded(true);
              }}
              loading="lazy"
              decoding="async"
            />
          </>
        ) : (
          <div className="w-full h-full flex items-center justify-center bg-gray-200 dark:bg-gray-700">
            <div className="text-center p-4">
              <PhotoIcon className="w-16 h-16 mx-auto text-gray-400 dark:text-gray-500 mb-2" />
              <p className="text-xs text-gray-500 dark:text-gray-400 line-clamp-2">
                {product.name[language]}
              </p>
            </div>
          </div>
        )}
        <div className={`absolute top-2 ${isRTL ? "right-2" : "left-2"}`}>
          <Badge variant="info">{product.category[language]}</Badge>
        </div>
        <div className={`absolute top-2 ${isRTL ? "left-2" : "right-2"}`}>
          <Badge variant={getStockBadgeVariant()}>{getStockLabel()}</Badge>
        </div>
        {/* Quick View Overlay */}
        <button
          onClick={handleQuickView}
          className="absolute inset-0 bg-black bg-opacity-0 group-hover:bg-opacity-20 transition-all duration-300 flex items-center justify-center opacity-0 group-hover:opacity-100 cursor-pointer pointer-events-none group-hover:pointer-events-auto"
          aria-label={t.quickView}
        >
          <span className="text-white font-semibold text-lg">
            {t.quickView}
          </span>
        </button>
      </div>

      {/* Content */}
      <div className="p-4 flex-1 flex flex-col">
        <div className="mb-2">
          <h3 className="text-lg font-semibold text-gray-900 dark:text-white line-clamp-2 mb-1">
            {product.name[language]}
          </h3>
          <p className="text-sm text-gray-500 dark:text-gray-400">
            {product.brand[language]}
          </p>
        </div>

        {/* Rating */}
        <div className="flex items-center gap-1 mb-3">
          {[...Array(5)].map((_, i) => (
            <StarIcon
              key={i}
              className={`w-4 h-4 ${
                i < Math.floor(product.rating)
                  ? "text-yellow-400"
                  : "text-gray-300 dark:text-gray-600"
              }`}
            />
          ))}
          <span
            className={`text-sm text-gray-600 dark:text-gray-400 ${
              isRTL ? "mr-1" : "ml-1"
            }`}
          >
            ({product.reviewCount} {t.reviews})
          </span>
        </div>

        {/* Price */}
        <div className="mb-4">
          <div
            className={`flex items-center ${
              isRTL ? "flex-row-reverse" : ""
            } gap-2`}
          >
            <span className="text-2xl font-bold text-gray-900 dark:text-white">
              ${displayPrice.toFixed(2)}
            </span>
            {originalPrice && (
              <span className="text-lg text-gray-400 dark:text-gray-500 line-through">
                ${originalPrice.toFixed(2)}
              </span>
            )}
          </div>
        </div>

        {/* Actions */}
        <div className="mt-auto space-y-2">
          <Button
            variant="primary"
            size="md"
            className="w-full"
            onClick={handleAddToCart}
            isLoading={isAdding}
            disabled={product.stock === "out-of-stock"}
          >
            {product.stock === "out-of-stock" ? t.outOfStock : t.addToCart}
          </Button>
        </div>
      </div>
    </div>
  );
};
