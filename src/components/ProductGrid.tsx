import { FC, JSX } from 'react';
import { Product } from '../types/product.types';
import { ProductCard } from './ProductCard';
import { useTranslation } from '../hooks/useTranslation';

export interface ProductGridProps {
  products: Product[];
  onQuickView?: (product: Product) => void;
  isLoading?: boolean;
}

const SkeletonCard = (): JSX.Element => (
  <div className="bg-white dark:bg-gray-800 rounded-lg shadow-md overflow-hidden animate-pulse">
    <div className="aspect-square bg-gray-200 dark:bg-gray-700" />
    <div className="p-4 space-y-3">
      <div className="h-4 bg-gray-200 dark:bg-gray-700 rounded w-3/4" />
      <div className="h-4 bg-gray-200 dark:bg-gray-700 rounded w-1/2" />
      <div className="h-6 bg-gray-200 dark:bg-gray-700 rounded w-1/3" />
      <div className="h-10 bg-gray-200 dark:bg-gray-700 rounded" />
    </div>
  </div>
);

export const ProductGrid: FC<ProductGridProps> = ({
  products,
  onQuickView,
  isLoading = false,
}): JSX.Element => {
  const { t } = useTranslation();

  if (isLoading) {
    return (
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-6">
        {[...Array(12)].map((_, i) => (
          <SkeletonCard key={i} />
        ))}
      </div>
    );
  }

  if (products.length === 0) {
    return (
      <div className="text-center py-12">
        <p className="text-gray-500 dark:text-gray-400 text-lg">{t.noProducts}</p>
        <p className="text-gray-400 dark:text-gray-500 text-sm mt-2">
          {t.tryFilters}
        </p>
      </div>
    );
  }

  return (
    <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-6">
      {products.map((product) => (
        <ProductCard
          key={product.id}
          product={product}
          onQuickView={onQuickView}
        />
      ))}
    </div>
  );
};

