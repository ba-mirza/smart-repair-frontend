'use client';

import { useQuery } from '@tanstack/react-query';
import { productsApi } from '@/lib/api';
import { ProductsParams, PaginatedResponse, Product } from '@/lib/types';

export function useProducts(params: ProductsParams) {
  return useQuery<PaginatedResponse<Product>>({
    queryKey: ['products', params],
    queryFn: () => productsApi.getAll(params),
    staleTime: 60 * 1000,
  });
}