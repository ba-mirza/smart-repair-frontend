import { dehydrate, HydrationBoundary, QueryClient } from '@tanstack/react-query';
import { productsApi } from '@/lib/api';
import { notFound } from 'next/navigation';
import ProductDetailClient from './ProductDetailClient';

interface PageProps {
  params: Promise<{ id: string }>;
}

export default async function ProductDetailPage({ params }: PageProps) {
  const { id } = await params;
  const queryClient = new QueryClient();

  try {
    await queryClient.prefetchQuery({
      queryKey: ['product', id],
      queryFn: () => productsApi.getById(id),
    });
  } catch {
    notFound();
  }

  const product = queryClient.getQueryData(['product', id]);
  if (!product) {
    notFound();
  }

  const dehydratedState = dehydrate(queryClient);

  return (
    <HydrationBoundary state={dehydratedState}>
      <ProductDetailClient productId={id} />
    </HydrationBoundary>
  );
}

export const dynamic = 'force-dynamic';
