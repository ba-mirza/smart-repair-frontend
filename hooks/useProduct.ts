'use client';

import { useQuery } from '@tanstack/react-query';
import { productsApi } from '@/lib/api';
import { ProductDetail } from '@/lib/types';

export function useProduct(id: string) {
  return useQuery<ProductDetail>({
    queryKey: ['product', id],
    queryFn: () => productsApi.getById(id),
    staleTime: 60 * 1000,
  });
}
