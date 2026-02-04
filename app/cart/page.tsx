import { dehydrate, HydrationBoundary, QueryClient } from '@tanstack/react-query';
import { cartApi } from '@/lib/api';
import CartClient from './CartClient';

export default async function CartPage() {
  const queryClient = new QueryClient();

  await queryClient.prefetchQuery({
    queryKey: ['cart'],
    queryFn: cartApi.get,
  });

  const dehydratedState = dehydrate(queryClient);

  return (
    <HydrationBoundary state={dehydratedState}>
      <CartClient />
    </HydrationBoundary>
  );
}

export const dynamic = 'force-dynamic';
