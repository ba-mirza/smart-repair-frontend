'use client';

import { useQuery, useMutation, useQueryClient } from '@tanstack/react-query';
import { cartApi, handleApiError } from '@/lib/api';
import { toast } from 'react-toastify';

export function useCart() {
  const queryClient = useQueryClient();

  const { data: cart, isLoading, error } = useQuery({
    queryKey: ['cart'],
    queryFn: cartApi.get,
    staleTime: 30 * 1000,
  });

  const addItemMutation = useMutation({
    mutationFn: cartApi.addItem,
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ['cart'] });
      toast.success('Товар добавлен в корзину');
    },
    onError: (error) => {
      toast.error(handleApiError(error));
    },
  });

  const updateItemMutation = useMutation({
    mutationFn: ({ itemId, quantity }: { itemId: number; quantity: number }) =>
      cartApi.updateItem(itemId, { quantity }),
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ['cart'] });
    },
    onError: (error) => {
      toast.error(handleApiError(error));
    },
  });

  const removeItemMutation = useMutation({
    mutationFn: cartApi.removeItem,
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ['cart'] });
      toast.success('Товар удален из корзины');
    },
    onError: (error) => {
      toast.error(handleApiError(error));
    },
  });

  const addItem = (productId: string, quantity: number = 1) => {
    addItemMutation.mutate({ product_id: productId, quantity });
  };

  const updateQuantity = (itemId: number, quantity: number) => {
    if (quantity <= 0) {
      removeItemMutation.mutate(itemId);
    } else {
      updateItemMutation.mutate({ itemId, quantity });
    }
  };

  const removeItem = (itemId: number) => {
    removeItemMutation.mutate(itemId);
  };

  const itemsCount = cart?.items.reduce((sum, item) => sum + item.quantity, 0) ?? 0;

  return {
    cart,
    isLoading,
    error,
    addItem,
    updateQuantity,
    removeItem,
    itemsCount,
    isUpdating: addItemMutation.isPending || updateItemMutation.isPending || removeItemMutation.isPending,
  };
}
