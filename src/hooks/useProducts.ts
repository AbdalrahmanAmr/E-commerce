import { useQuery, UseQueryResult } from '@tanstack/react-query';
import { fetchProducts } from '../services/api';
import { FilterState, ApiResponse, Product } from '../types/product.types';

export const useProducts = (filters?: FilterState): UseQueryResult<ApiResponse<Product[]>, Error> => {
  return useQuery({
    queryKey: ['products', filters],
    queryFn: () => fetchProducts(filters),
    staleTime: 5 * 60 * 1000, // 5 minutes
  });
};

