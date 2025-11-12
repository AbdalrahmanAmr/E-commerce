import { FC, ChangeEvent, JSX, ReactNode } from "react";
import { ChevronDownIcon } from "@heroicons/react/24/outline";
import { FilterState } from "../types/product.types";
import { PriceSlider } from "./ui/PriceSlider";
import { Button } from "./ui/Button";
import { categories, brands } from "../services/mockData";
import { useTranslation } from "../hooks/useTranslation";
import { useLanguageStore } from "../store/languageStore";

export interface FilterSidebarProps {
  filters: FilterState;
  onFiltersChange: (filters: FilterState) => void;
  isOpen: boolean;
  onClose: () => void;
}

interface FilterSectionProps {
  title: string;
  children: ReactNode;
  activeCount?: number;
  isRTL: boolean;
}

const FilterSection: FC<FilterSectionProps> = ({
  title,
  children,
  activeCount = 0,
  isRTL,
}): JSX.Element => {
  return (
    <div className="border-b border-gray-200 dark:border-gray-700 last:border-b-0 pb-4">
      <div
        className={`py-4 flex items-center gap-2 ${
          isRTL ? "flex-row-reverse" : ""
        }`}
      >
        <span className="font-semibold text-gray-900 dark:text-white">
          {title}
        </span>
        {activeCount > 0 && (
          <span className="px-2 py-0.5 text-xs font-medium bg-blue-100 dark:bg-blue-900 text-blue-800 dark:text-blue-200 rounded-full">
            {activeCount}
          </span>
        )}
      </div>
      <div>{children}</div>
    </div>
  );
};

export const FilterSidebar: FC<FilterSidebarProps> = ({
  filters,
  onFiltersChange,
  isOpen,
  onClose,
}): JSX.Element => {
  // 1. Hooks first
  const { t } = useTranslation();
  const { isRTL, language } = useLanguageStore();

  // 2. Event handlers

  const handleCategoryToggle = (category: string): void => {
    const newCategories = filters.categories.includes(category)
      ? filters.categories.filter((c) => c !== category)
      : [...filters.categories, category];
    onFiltersChange({ ...filters, categories: newCategories });
  };

  const handleBrandToggle = (brand: string): void => {
    const newBrands = filters.brands.includes(brand)
      ? filters.brands.filter((b) => b !== brand)
      : [...filters.brands, brand];
    onFiltersChange({ ...filters, brands: newBrands });
  };

  const handleRatingChange = (rating: number): void => {
    onFiltersChange({
      ...filters,
      minRating: filters.minRating === rating ? 0 : rating,
    });
  };

  const handleSortChange = (e: ChangeEvent<HTMLSelectElement>): void => {
    onFiltersChange({
      ...filters,
      sortBy: e.target.value as FilterState["sortBy"],
    });
  };

  const handlePriceRangeChange = (range: [number, number]): void => {
    onFiltersChange({ ...filters, priceRange: range });
  };

  const clearAllFilters = (): void => {
    onFiltersChange({
      priceRange: [0, 1000],
      categories: [],
      brands: [],
      minRating: 0,
      sortBy: "newest",
    });
  };

  const hasActiveFilters =
    filters.categories.length > 0 ||
    filters.brands.length > 0 ||
    filters.minRating > 0 ||
    filters.priceRange[0] > 0 ||
    filters.priceRange[1] < 1000;

  const activeFiltersCount =
    filters.categories.length +
    filters.brands.length +
    (filters.minRating > 0 ? 1 : 0) +
    (filters.priceRange[0] > 0 || filters.priceRange[1] < 1000 ? 1 : 0);

  // 3. Main render
  return (
    <>
      {/* Overlay */}
      {isOpen && (
        <div
          className="fixed inset-0 bg-black bg-opacity-50 z-40"
          onClick={onClose}
        />
      )}

      {/* Sidebar */}
      <aside
        className={`fixed lg:fixed top-24 h-[calc(100vh-6rem)] w-72 bg-white dark:bg-gray-800 shadow-xl rounded-xl border border-gray-200 dark:border-gray-700 z-50 transform transition-transform duration-300 ease-in-out ${
          isRTL
            ? isOpen
              ? "right-0 translate-x-0"
              : "right-0 translate-x-full"
            : isOpen
            ? "left-0 translate-x-0"
            : "left-0 -translate-x-full"
        } overflow-hidden flex flex-col`}
      >
        {/* Header */}
        <div className="p-4 border-b border-gray-200 dark:border-gray-700 bg-gradient-to-r from-blue-50 to-indigo-50 dark:from-gray-700 dark:to-gray-800">
          <div
            className={`flex items-center justify-between ${
              isRTL ? "flex-row-reverse" : ""
            }`}
          >
            <div className="flex items-center gap-2">
              <h2 className="text-lg font-bold text-gray-900 dark:text-white">
                {t.filters}
              </h2>
              {activeFiltersCount > 0 && (
                <span className="px-2 py-0.5 text-xs font-bold bg-blue-600 text-white rounded-full">
                  {activeFiltersCount}
                </span>
              )}
            </div>
            <button
              onClick={onClose}
              className="lg:hidden p-1.5 text-gray-500 dark:text-gray-400 hover:text-gray-700 dark:hover:text-gray-200 hover:bg-white dark:hover:bg-gray-700 rounded-lg transition-colors"
              aria-label="Close filters"
            >
              <ChevronDownIcon className="w-5 h-5 rotate-45" />
            </button>
          </div>
          {hasActiveFilters && (
            <Button
              variant="outline"
              size="sm"
              onClick={clearAllFilters}
              className="w-full mt-3"
            >
              {t.clearFilters}
            </Button>
          )}
        </div>

        {/* Filter Content */}
        <div className="flex-1 overflow-y-auto p-4 space-y-4">
          {/* Sort Section */}
          <FilterSection title={t.sortBy} isRTL={isRTL}>
            <select
              value={filters.sortBy}
              onChange={handleSortChange}
              dir={isRTL ? "rtl" : "ltr"}
              className="w-full px-3 py-2.5 text-sm border border-gray-300 dark:border-gray-600 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-blue-500 dark:bg-gray-700 dark:text-white transition-all"
            >
              <option value="newest">{t.newest}</option>
              <option value="price-asc">{t.priceLowHigh}</option>
              <option value="price-desc">{t.priceHighLow}</option>
              <option value="rating">{t.rating}</option>
            </select>
          </FilterSection>

          {/* Price Range Section */}
          <FilterSection
            title={t.priceRange}
            activeCount={
              filters.priceRange[0] > 0 || filters.priceRange[1] < 1000 ? 1 : 0
            }
            isRTL={isRTL}
          >
            <PriceSlider
              min={0}
              max={1000}
              value={filters.priceRange}
              onChange={handlePriceRangeChange}
            />
          </FilterSection>

          {/* Categories Section */}
          <FilterSection
            title={t.categories}
            activeCount={filters.categories.length}
            isRTL={isRTL}
          >
            <div className="space-y-2">
              {categories.map((category) => {
                const categoryKey = category.en;
                return (
                  <label
                    key={categoryKey}
                    className={`flex items-center cursor-pointer group p-2 rounded-lg hover:bg-gray-50 dark:hover:bg-gray-700/50 transition-colors ${
                      isRTL ? "flex-row-reverse" : ""
                    }`}
                  >
                    <input
                      type="checkbox"
                      checked={filters.categories.includes(categoryKey)}
                      onChange={() => handleCategoryToggle(categoryKey)}
                      className="w-4 h-4 text-blue-600 border-gray-300 dark:border-gray-600 rounded focus:ring-blue-500 dark:bg-gray-700 transition-all"
                    />
                    <span
                      className={`text-sm text-gray-700 dark:text-gray-300 ${
                        isRTL ? "mr-2" : "ml-2"
                      } group-hover:text-blue-600 dark:group-hover:text-blue-400 transition-colors`}
                    >
                      {category[language]}
                    </span>
                  </label>
                );
              })}
            </div>
          </FilterSection>

          {/* Brands Section */}
          <FilterSection
            title={t.brands}
            activeCount={filters.brands.length}
            isRTL={isRTL}
          >
            <div className="space-y-2 max-h-64 overflow-y-auto">
              {brands.map((brand) => {
                const brandKey = brand.en;
                return (
                  <label
                    key={brandKey}
                    className={`flex items-center cursor-pointer group p-2 rounded-lg hover:bg-gray-50 dark:hover:bg-gray-700/50 transition-colors ${
                      isRTL ? "flex-row-reverse" : ""
                    }`}
                  >
                    <input
                      type="checkbox"
                      checked={filters.brands.includes(brandKey)}
                      onChange={() => handleBrandToggle(brandKey)}
                      className="w-4 h-4 text-blue-600 border-gray-300 dark:border-gray-600 rounded focus:ring-blue-500 dark:bg-gray-700 transition-all"
                    />
                    <span
                      className={`text-sm text-gray-700 dark:text-gray-300 ${
                        isRTL ? "mr-2" : "ml-2"
                      } group-hover:text-blue-600 dark:group-hover:text-blue-400 transition-colors`}
                    >
                      {brand[language]}
                    </span>
                  </label>
                );
              })}
            </div>
          </FilterSection>

          {/* Rating Section */}
          <FilterSection
            title={t.minRating}
            activeCount={filters.minRating > 0 ? 1 : 0}
            isRTL={isRTL}
          >
            <div className="space-y-2">
              {[4, 3, 2, 1].map((rating) => (
                <label
                  key={rating}
                  className={`flex items-center cursor-pointer group p-2 rounded-lg hover:bg-gray-50 dark:hover:bg-gray-700/50 transition-colors ${
                    isRTL ? "flex-row-reverse" : ""
                  }`}
                >
                  <input
                    type="radio"
                    name="rating"
                    checked={filters.minRating === rating}
                    onChange={() => handleRatingChange(rating)}
                    className="w-4 h-4 text-blue-600 border-gray-300 dark:border-gray-600 focus:ring-blue-500 dark:bg-gray-700 transition-all"
                  />
                  <span
                    className={`text-sm text-gray-700 dark:text-gray-300 ${
                      isRTL ? "mr-2" : "ml-2"
                    } group-hover:text-blue-600 dark:group-hover:text-blue-400 transition-colors`}
                  >
                    {rating}+ {t.stars}
                  </span>
                </label>
              ))}
              <label
                className={`flex items-center cursor-pointer group p-2 rounded-lg hover:bg-gray-50 dark:hover:bg-gray-700/50 transition-colors ${
                  isRTL ? "flex-row-reverse" : ""
                }`}
              >
                <input
                  type="radio"
                  name="rating"
                  checked={filters.minRating === 0}
                  onChange={() => handleRatingChange(0)}
                  className="w-4 h-4 text-blue-600 border-gray-300 dark:border-gray-600 focus:ring-blue-500 dark:bg-gray-700 transition-all"
                />
                <span
                  className={`text-sm text-gray-700 dark:text-gray-300 ${
                    isRTL ? "mr-2" : "ml-2"
                  } group-hover:text-blue-600 dark:group-hover:text-blue-400 transition-colors`}
                >
                  {t.allRatings}
                </span>
              </label>
            </div>
          </FilterSection>
        </div>
      </aside>
    </>
  );
};
