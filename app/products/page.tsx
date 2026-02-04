import { dehydrate, HydrationBoundary, QueryClient } from '@tanstack/react-query';
import { productsApi } from '@/lib/api';
import { PaginatedResponse, Product, ProductsParams } from '@/lib/types';
import ProductsContainer from './ProductsContainer';

interface SearchParams {
  searchParams: Promise<{ [key: string]: string | string[] | undefined }>;
}

export default async function ProductsPage({ searchParams }: SearchParams) {
  const queryClient = new QueryClient();
  const params = await searchParams;

  const queryParams: ProductsParams = {
    search: typeof params.search === 'string' ? params.search : '',
    category: typeof params.category === 'string' ? params.category : '',
    sort_by: (params.sort_by as 'name' | 'price' | '') || '',
    sort_order: (params.sort_order as 'asc' | 'desc') || 'asc',
    min_price: typeof params.min_price === 'string' ? params.min_price : '',
    max_price: typeof params.max_price === 'string' ? params.max_price : '',
    limit: Number(params.limit) || 12,
    page: Number(params.page) || 1,
  };

  await queryClient.prefetchQuery({
    queryKey: ['products', queryParams],
    queryFn: () => productsApi.getAll(queryParams),
  });

  const dehydratedState = dehydrate(queryClient);
  const initialData = queryClient.getQueryData<PaginatedResponse<Product>>(['products', queryParams]) ?? {
    count: 0,
    next: null,
    previous: null,
    results: [],
  };

  return (
    <HydrationBoundary state={dehydratedState}>
      <ProductsContainer initialData={initialData} />
    </HydrationBoundary>
  );
}

export const dynamic = 'force-dynamic';
export const revalidate = 0;
