import { FC, useState, useEffect, JSX, FormEvent } from "react";
import {
  MagnifyingGlassIcon,
  LanguageIcon,
  SunIcon,
  MoonIcon,
  UserIcon,
  ShoppingCartIcon,
} from "@heroicons/react/24/outline";
import { useCart } from "../hooks/useCart";
import { useLanguageStore } from "../store/languageStore";
import { useTranslation } from "../hooks/useTranslation";

export interface NavbarProps {
  onSearch?: (query: string) => void;
}

export const Navbar: FC<NavbarProps> = ({ onSearch }): JSX.Element => {
  // 1. Hooks first
  const [searchQuery, setSearchQuery] = useState("");
  const [isDark, setIsDark] = useState(false);
  const { openCart, getTotalItems } = useCart();
  const { language, setLanguage, isRTL } = useLanguageStore();
  const { t } = useTranslation();

  useEffect(() => {
    const isDarkMode = document.documentElement.classList.contains("dark");
    setIsDark(isDarkMode);
  }, []);

  useEffect(() => {
    const theme = localStorage.getItem("theme");
    if (theme === "dark") {
      document.documentElement.classList.add("dark");
      setIsDark(true);
    }
  }, []);

  // 2. Event handlers
  const toggleTheme = (): void => {
    const newTheme = !isDark;
    setIsDark(newTheme);
    if (newTheme) {
      document.documentElement.classList.add("dark");
      localStorage.setItem("theme", "dark");
    } else {
      document.documentElement.classList.remove("dark");
      localStorage.setItem("theme", "light");
    }
  };

  const handleSearch = (e: FormEvent<HTMLFormElement>): void => {
    e.preventDefault();
    if (onSearch) {
      onSearch(searchQuery);
    }
  };

  const toggleLanguage = (): void => {
    setLanguage(language === "en" ? "ar" : "en");
  };

  const cartItemCount = getTotalItems();

  // 3. Main render
  return (
    <nav className="sticky top-0 z-40 bg-white dark:bg-gray-900 shadow-md border-b border-gray-200 dark:border-gray-800">
      <div className="max-w-[1280px] mx-auto px-4 sm:px-6 lg:px-8">
        <div
          className={`flex items-center justify-between h-16 ${
            isRTL ? "flex-row-reverse" : ""
          }`}
        >
          {/* Logo */}
          <div className="flex-shrink-0">
            <h1 className="text-2xl font-bold text-blue-600 dark:text-blue-400">
              E-Store
            </h1>
          </div>

          {/* Search Bar */}
          <form
            onSubmit={handleSearch}
            className="flex-1 max-w-lg mx-4 hidden md:block"
          >
            <div className="relative">
              <input
                type="text"
                value={searchQuery}
                onChange={(e) => setSearchQuery(e.target.value)}
                placeholder={t.searchPlaceholder}
                dir={isRTL ? "rtl" : "ltr"}
                className={`w-full px-4 py-2 border border-gray-300 dark:border-gray-700 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-blue-500 dark:bg-gray-800 dark:text-white ${
                  isRTL ? "pr-10" : "pl-10"
                }`}
              />
              <MagnifyingGlassIcon
                className={`absolute top-1/2 transform -translate-y-1/2 w-5 h-5 text-gray-400 ${
                  isRTL ? "right-3" : "left-3"
                }`}
              />
            </div>
          </form>

          {/* Actions */}
          <div
            className={`flex items-center gap-3 ${
              isRTL ? "flex-row-reverse" : ""
            }`}
          >
            {/* Language Toggle */}
            <button
              onClick={toggleLanguage}
              className="p-2 text-gray-600 dark:text-gray-300 hover:text-gray-900 dark:hover:text-white transition-colors rounded-lg hover:bg-gray-100 dark:hover:bg-gray-800"
              aria-label="Toggle language"
              title={language === "en" ? "Switch to Arabic" : "Switch to English"}
            >
              <LanguageIcon className="w-6 h-6" />
            </button>

            {/* Theme Toggle */}
            <button
              onClick={toggleTheme}
              className="p-2 text-gray-600 dark:text-gray-300 hover:text-gray-900 dark:hover:text-white transition-colors rounded-lg hover:bg-gray-100 dark:hover:bg-gray-800"
              aria-label="Toggle theme"
            >
              {isDark ? (
                <SunIcon className="w-6 h-6" />
              ) : (
                <MoonIcon className="w-6 h-6" />
              )}
            </button>

            {/* User Account */}
            <button
              className="p-2 text-gray-600 dark:text-gray-300 hover:text-gray-900 dark:hover:text-white transition-colors rounded-lg hover:bg-gray-100 dark:hover:bg-gray-800"
              aria-label="User account"
            >
              <UserIcon className="w-6 h-6" />
            </button>

            {/* Cart Icon */}
            <button
              onClick={openCart}
              className="relative p-2 text-gray-600 dark:text-gray-300 hover:text-gray-900 dark:hover:text-white transition-colors rounded-lg hover:bg-gray-100 dark:hover:bg-gray-800"
              aria-label={t.cart}
            >
              <ShoppingCartIcon className="w-6 h-6" />
              {cartItemCount > 0 && (
                <span
                  className={`absolute top-0 inline-flex items-center justify-center px-2 py-1 text-xs font-bold leading-none text-white transform -translate-y-1/2 bg-red-500 rounded-full ${
                    isRTL
                      ? "left-0 translate-x-1/2"
                      : "right-0 -translate-x-1/2"
                  }`}
                >
                  {cartItemCount}
                </span>
              )}
            </button>
          </div>
        </div>
      </div>
    </nav>
  );
};
