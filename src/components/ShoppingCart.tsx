import { FC, JSX } from "react";
import {
  XMarkIcon,
  ShoppingBagIcon,
  MinusIcon,
  PlusIcon,
  TrashIcon,
} from "@heroicons/react/24/outline";
import { useCart } from "../hooks/useCart";
import { Button } from "./ui/Button";
import { useTranslation } from "../hooks/useTranslation";
import { useLanguageStore } from "../store/languageStore";

export const ShoppingCart: FC = (): JSX.Element | null => {
  // 1. Hooks first
  const {
    items,
    removeItem,
    updateQuantity,
    closeCart,
    getSubtotal,
    getTax,
    getShipping,
    getTotal,
    isOpen,
  } = useCart();
  const { t } = useTranslation();
  const { isRTL, language } = useLanguageStore();

  // Helper function
  const formatPrice = (price: number): string => {
    return price.toFixed(2);
  };

  // 2. Conditional renders
  if (!isOpen) return null;

  // 3. Main render
  return (
    <>
      {/* Overlay */}
      <div
        className="fixed inset-0 bg-black bg-opacity-50 z-50 transition-opacity duration-300"
        onClick={closeCart}
      />

      {/* Cart Panel */}
      <div
        className={`fixed top-0 h-full w-full max-w-sm bg-white dark:bg-gray-800 shadow-2xl z-50 transform transition-transform duration-300 ease-in-out overflow-hidden flex flex-col backdrop-blur-sm bg-white/95 dark:bg-gray-800/95 ${
          isRTL ? "left-0" : "right-0"
        }`}
      >
        {/* Header */}
        <div
          className={`flex items-center justify-between p-4 border-b border-gray-200 dark:border-gray-700 bg-gradient-to-r from-blue-50 to-indigo-50 dark:from-gray-700 dark:to-gray-800 ${
            isRTL ? "flex-row-reverse" : ""
          }`}
        >
          <h2 className="text-xl font-bold text-gray-900 dark:text-white">
            {t.cart}
          </h2>
          <button
            onClick={closeCart}
            className="text-gray-500 hover:text-gray-700 dark:hover:text-gray-300 transition-colors rounded-lg hover:bg-white dark:hover:bg-gray-700 p-1"
            aria-label="Close cart"
          >
            <XMarkIcon className="w-6 h-6" />
          </button>
        </div>

        {/* Cart Items */}
        <div className="flex-1 overflow-y-auto p-4">
          {items.length === 0 ? (
            <div className="text-center py-12">
              <ShoppingBagIcon className="mx-auto h-24 w-24 text-gray-400 dark:text-gray-500" />
              <p className="mt-4 text-gray-500 dark:text-gray-400 text-lg">
                {t.yourCartEmpty}
              </p>
              <Button
                variant="primary"
                size="md"
                onClick={closeCart}
                className="mt-4"
              >
                {t.continueShopping}
              </Button>
            </div>
          ) : (
            <div className="space-y-3">
              {items.map((item) => {
                const itemPrice = item.salePrice ?? item.price;
                const itemTotal = itemPrice * item.quantity;

                return (
                  <div
                    key={item.id}
                    className={`flex gap-3 p-3 bg-gray-50 dark:bg-gray-700 rounded-lg hover:bg-gray-100 dark:hover:bg-gray-600 transition-colors ${
                      isRTL ? "flex-row-reverse" : ""
                    }`}
                  >
                    {/* Thumbnail */}
                    <div className="w-20 h-20 flex-shrink-0 bg-white dark:bg-gray-600 rounded-lg overflow-hidden flex items-center justify-center p-1">
                      <img
                        src={item.image}
                        alt={item.name[language]}
                        className="w-full h-full object-contain"
                        onError={(e) => {
                          const target = e.target as HTMLImageElement;
                          target.src =
                            "https://via.placeholder.com/80x80?text=No+Image";
                          target.onerror = null;
                        }}
                        loading="lazy"
                      />
                    </div>

                    {/* Details */}
                    <div className="flex-1 min-w-0">
                      <h3 className="font-semibold text-sm text-gray-900 dark:text-white line-clamp-2">
                        {item.name[language]}
                      </h3>
                      <p className="text-xs text-gray-600 dark:text-gray-400 mt-0.5">
                        ${formatPrice(itemPrice)} each
                      </p>

                      {/* Quantity Controls */}
                      <div
                        className={`flex items-center gap-2 mt-2 ${
                          isRTL ? "flex-row-reverse" : ""
                        }`}
                      >
                        <button
                          onClick={() =>
                            updateQuantity(item.id, item.quantity - 1)
                          }
                          className="w-7 h-7 flex items-center justify-center border border-gray-300 dark:border-gray-600 rounded hover:bg-gray-200 dark:hover:bg-gray-500 transition-colors"
                          aria-label="Decrease quantity"
                        >
                          <MinusIcon className="w-3.5 h-3.5" />
                        </button>
                        <span className="text-gray-900 dark:text-white font-medium w-6 text-center text-sm">
                          {item.quantity}
                        </span>
                        <button
                          onClick={() =>
                            updateQuantity(item.id, item.quantity + 1)
                          }
                          className="w-7 h-7 flex items-center justify-center border border-gray-300 dark:border-gray-600 rounded hover:bg-gray-200 dark:hover:bg-gray-500 transition-colors"
                          aria-label="Increase quantity"
                        >
                          <PlusIcon className="w-3.5 h-3.5" />
                        </button>
                      </div>
                    </div>

                    {/* Price and Remove */}
                    <div
                      className={`flex flex-col justify-between gap-1 ${
                        isRTL ? "items-start" : "items-end"
                      }`}
                    >
                      <p className="text-base font-bold text-gray-900 dark:text-white">
                        ${formatPrice(itemTotal)}
                      </p>
                      <button
                        onClick={() => removeItem(item.id)}
                        className="text-red-500 hover:text-red-700 dark:hover:text-red-400 transition-colors p-1"
                        aria-label={t.remove}
                      >
                        <TrashIcon className="w-5 h-5" />
                      </button>
                    </div>
                  </div>
                );
              })}
            </div>
          )}
        </div>

        {/* Summary */}
        {items.length > 0 && (
          <div className="border-t border-gray-200 dark:border-gray-700 p-4 space-y-3 bg-gray-50 dark:bg-gray-900">
            <div className="space-y-2">
              <div
                className={`flex justify-between text-sm ${
                  isRTL ? "flex-row-reverse" : ""
                }`}
              >
                <span className="text-gray-600 dark:text-gray-400">
                  {t.subtotal}
                </span>
                <span className="text-gray-900 dark:text-white">
                  ${formatPrice(getSubtotal())}
                </span>
              </div>
              <div
                className={`flex justify-between text-sm ${
                  isRTL ? "flex-row-reverse" : ""
                }`}
              >
                <span className="text-gray-600 dark:text-gray-400">
                  {t.tax}
                </span>
                <span className="text-gray-900 dark:text-white">
                  ${formatPrice(getTax())}
                </span>
              </div>
              <div
                className={`flex justify-between text-sm ${
                  isRTL ? "flex-row-reverse" : ""
                }`}
              >
                <span className="text-gray-600 dark:text-gray-400">
                  {t.shipping}
                </span>
                <span className="text-gray-900 dark:text-white">
                  {getShipping() === 0
                    ? t.free
                    : `$${formatPrice(getShipping())}`}
                </span>
              </div>
              <div
                className={`flex justify-between text-lg font-bold pt-2 border-t border-gray-300 dark:border-gray-600 ${
                  isRTL ? "flex-row-reverse" : ""
                }`}
              >
                <span className="text-gray-900 dark:text-white">{t.total}</span>
                <span className="text-gray-900 dark:text-white">
                  ${formatPrice(getTotal())}
                </span>
              </div>
            </div>

            <Button variant="primary" size="lg" className="w-full">
              {t.proceedCheckout}
            </Button>
            <Button
              variant="outline"
              size="md"
              onClick={closeCart}
              className="w-full"
            >
              {t.continueShopping}
            </Button>
          </div>
        )}
      </div>
    </>
  );
};
