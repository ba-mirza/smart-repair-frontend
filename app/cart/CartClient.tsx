'use client';

import { useState, useEffect, useRef } from 'react';
import Image from 'next/image';
import Link from 'next/link';
import { Minus, Plus, Trash2, ShoppingBag, ArrowLeft, Package } from 'lucide-react';
import { useCart } from '@/hooks/useCart';
import { useDebounce } from '@/hooks/useDebounce';
import { CartItem } from '@/lib/types';

function CartItemCard({
  item,
  onUpdateQuantity,
  onRemove,
  isUpdating,
}: {
  item: CartItem;
  onUpdateQuantity: (quantity: number) => void;
  onRemove: () => void;
  isUpdating: boolean;
}) {
  const [localQuantity, setLocalQuantity] = useState(item.quantity);
  const debouncedQuantity = useDebounce(localQuantity, 500);
  const isFirstRender = useRef(true);

  useEffect(() => {
    setLocalQuantity(item.quantity);
  }, [item.quantity]);

  useEffect(() => {
    if (isFirstRender.current) {
      isFirstRender.current = false;
      return;
    }

    if (debouncedQuantity !== item.quantity && debouncedQuantity > 0) {
      onUpdateQuantity(debouncedQuantity);
    }
  }, [debouncedQuantity]);

  const handleIncrement = () => {
    setLocalQuantity((prev) => prev + 1);
  };

  const handleDecrement = () => {
    if (localQuantity > 1) {
      setLocalQuantity((prev) => prev - 1);
    }
  };

  const price = parseFloat(item.product.price);
  const totalPrice = price * localQuantity;

  return (
    <div className="flex gap-4 p-4 bg-white dark:bg-gray-800 rounded-xl shadow-sm">
      <Link
        href={`/products/${item.product.id}`}
        className="relative w-24 h-24 sm:w-32 sm:h-32 flex-shrink-0 rounded-lg overflow-hidden bg-gray-100 dark:bg-gray-700"
      >
        {item.product.image ? (
          <Image
            src={item.product.image}
            alt={item.product.name}
            fill
            className="object-cover"
            sizes="128px"
          />
        ) : (
          <div className="absolute inset-0 flex items-center justify-center">
            <Package className="w-8 h-8 text-gray-400" />
          </div>
        )}
      </Link>

      <div className="flex-1 min-w-0">
        <div className="flex justify-between gap-2">
          <div className="min-w-0">
            <Link
              href={`/products/${item.product.id}`}
              className="text-lg font-semibold text-gray-900 dark:text-white hover:text-blue-600 dark:hover:text-blue-400 transition-colors line-clamp-2"
            >
              {item.product.name}
            </Link>
            <p className="text-sm text-gray-500 dark:text-gray-400 mt-1">
              {item.product.category}
            </p>
            <p className="text-sm text-gray-600 dark:text-gray-400 mt-1">
              {price.toLocaleString('ru-RU')} ₸ / шт.
            </p>
          </div>
          <button
            onClick={onRemove}
            disabled={isUpdating}
            className="flex-shrink-0 p-2 h-fit text-gray-400 hover:text-red-500 dark:hover:text-red-400 transition-colors disabled:opacity-50"
            aria-label="Удалить товар"
          >
            <Trash2 className="w-5 h-5" />
          </button>
        </div>

        <div className="flex items-center justify-between mt-4">
          <div className="flex items-center gap-2">
            <button
              onClick={handleDecrement}
              disabled={localQuantity <= 1}
              className="w-8 h-8 flex items-center justify-center rounded-lg border border-gray-300 dark:border-gray-600 hover:bg-gray-100 dark:hover:bg-gray-700 disabled:opacity-50 transition-colors"
            >
              <Minus className="w-4 h-4" />
            </button>
            <span className="w-10 text-center font-semibold text-gray-900 dark:text-white">
              {localQuantity}
            </span>
            <button
              onClick={handleIncrement}
              className="w-8 h-8 flex items-center justify-center rounded-lg border border-gray-300 dark:border-gray-600 hover:bg-gray-100 dark:hover:bg-gray-700 transition-colors"
            >
              <Plus className="w-4 h-4" />
            </button>
            {localQuantity !== item.quantity && (
              <div className="animate-spin rounded-full h-4 w-4 border-2 border-gray-300 border-t-blue-600 ml-2" />
            )}
          </div>
          <span className="text-lg font-bold text-gray-900 dark:text-white">
            {totalPrice.toLocaleString('ru-RU')} ₸
          </span>
        </div>
      </div>
    </div>
  );
}

function CartSkeleton() {
  return (
    <div className="space-y-4">
      {[1, 2, 3].map((i) => (
        <div key={i} className="flex gap-4 p-4 bg-white dark:bg-gray-800 rounded-xl animate-pulse">
          <div className="w-24 h-24 sm:w-32 sm:h-32 bg-gray-200 dark:bg-gray-700 rounded-lg" />
          <div className="flex-1 space-y-3">
            <div className="h-5 bg-gray-200 dark:bg-gray-700 rounded w-3/4" />
            <div className="h-4 bg-gray-200 dark:bg-gray-700 rounded w-1/4" />
            <div className="h-4 bg-gray-200 dark:bg-gray-700 rounded w-1/3" />
            <div className="flex justify-between mt-4">
              <div className="h-8 bg-gray-200 dark:bg-gray-700 rounded w-28" />
              <div className="h-6 bg-gray-200 dark:bg-gray-700 rounded w-20" />
            </div>
          </div>
        </div>
      ))}
    </div>
  );
}

function EmptyCart() {
  return (
    <div className="flex flex-col items-center justify-center py-16">
      <ShoppingBag className="w-24 h-24 text-gray-300 dark:text-gray-600 mb-6" />
      <h2 className="text-2xl font-semibold text-gray-900 dark:text-white mb-2">
        Корзина пуста
      </h2>
      <p className="text-gray-500 dark:text-gray-400 mb-8 text-center">
        Добавьте товары, чтобы оформить заказ
      </p>
      <Link
        href="/products"
        className="inline-flex items-center gap-2 px-6 py-3 bg-blue-600 hover:bg-blue-700 text-white font-semibold rounded-xl transition-colors"
      >
        <ArrowLeft className="w-5 h-5" />
        Перейти к товарам
      </Link>
    </div>
  );
}

export default function CartClient() {
  const { cart, isLoading, updateQuantity, removeItem, isUpdating } = useCart();

  const totalPrice = cart ? parseFloat(cart.total_price) : 0;

  return (
    <div className="min-h-screen bg-gray-50 dark:bg-gray-900">
      <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
        <div className="flex items-center justify-between mb-8">
          <h1 className="text-2xl sm:text-3xl font-bold text-gray-900 dark:text-white">
            Корзина
          </h1>
          <Link
            href="/products"
            className="inline-flex items-center gap-2 text-gray-600 dark:text-gray-400 hover:text-gray-900 dark:hover:text-white transition-colors"
          >
            <ArrowLeft className="w-5 h-5" />
            <span className="hidden sm:inline">К товарам</span>
          </Link>
        </div>

        {isLoading ? (
          <CartSkeleton />
        ) : !cart || cart.items.length === 0 ? (
          <EmptyCart />
        ) : (
          <div className="space-y-6">
            <div className="space-y-4">
              {cart.items.map((item) => (
                <CartItemCard
                  key={item.id}
                  item={item}
                  onUpdateQuantity={(quantity) => updateQuantity(item.id, quantity)}
                  onRemove={() => removeItem(item.id)}
                  isUpdating={isUpdating}
                />
              ))}
            </div>

            <div className="bg-white dark:bg-gray-800 rounded-xl shadow-sm p-6">
              <div className="flex items-center justify-between mb-4">
                <span className="text-gray-600 dark:text-gray-400">
                  Товаров в корзине:
                </span>
                <span className="font-semibold text-gray-900 dark:text-white">
                  {cart.items.reduce((sum, item) => sum + item.quantity, 0)} шт.
                </span>
              </div>
              <div className="flex items-center justify-between mb-6">
                <span className="text-lg font-semibold text-gray-900 dark:text-white">
                  Итого:
                </span>
                <span className="text-2xl font-bold text-blue-600 dark:text-blue-400">
                  {totalPrice.toLocaleString('ru-RU')} ₸
                </span>
              </div>
              <button className="w-full py-4 bg-blue-600 hover:bg-blue-700 text-white font-semibold rounded-xl transition-colors">
                Оформить заказ
              </button>
            </div>
          </div>
        )}
      </div>
    </div>
  );
}
