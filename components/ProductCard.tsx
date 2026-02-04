'use client';

import { useState } from 'react';
import { Product } from '@/lib/types';
import { formatPrice } from '@/lib/utils';
import { ShoppingCart, Package } from 'lucide-react';
import Image from 'next/image';
import Link from 'next/link';

interface ProductCardProps {
  product: Product;
  onAddToCart?: (product: Product) => void;
}

export default function ProductCard({ product, onAddToCart }: ProductCardProps) {
  const [isAdding, setIsAdding] = useState(false);

  const handleAddToCart = async (e: React.MouseEvent) => {
    e.preventDefault();
    e.stopPropagation();
    setIsAdding(true);
    try {
      await onAddToCart?.(product);
      setTimeout(() => setIsAdding(false), 600);
    } catch {
      setIsAdding(false);
    }
  };

  return (
    <Link href={`/products/${product.id}`} className="block h-full">
      <div className="group h-full bg-white dark:bg-gray-800 rounded-lg overflow-hidden border border-gray-200 dark:border-gray-700 hover:border-blue-400 dark:hover:border-blue-500 transition-all duration-200 hover:shadow-md flex flex-col">
        <div className="relative aspect-[4/3] overflow-hidden bg-gray-100 dark:bg-gray-700">
          {product.image ? (
            <Image
              src={product.image}
              alt={product.name}
              fill
              sizes="(max-width: 640px) 50vw, (max-width: 1024px) 33vw, 25vw"
              className="object-cover group-hover:scale-105 transition-transform duration-300"
            />
          ) : (
            <div className="absolute inset-0 flex items-center justify-center">
              <Package className="w-10 h-10 text-gray-300 dark:text-gray-600" />
            </div>
          )}
          <span className="absolute top-1.5 left-1.5 bg-white/90 dark:bg-gray-800/90 text-gray-700 dark:text-gray-300 text-[10px] font-medium px-1.5 py-0.5 rounded">
            {product.category}
          </span>
        </div>

        <div className="flex-1 p-2 flex flex-col">
          <h3 className="font-medium text-gray-900 dark:text-white text-xs leading-tight line-clamp-2 mb-1 group-hover:text-blue-600 dark:group-hover:text-blue-400 transition-colors">
            {product.name}
          </h3>

          <div className="mt-auto">
            <div className="text-sm font-bold text-gray-900 dark:text-white mb-1.5">
              {formatPrice(product.price)}
            </div>

            <button
              onClick={handleAddToCart}
              disabled={isAdding}
              className="w-full bg-blue-600 hover:bg-blue-700 text-white text-xs font-medium py-1.5 rounded transition-colors flex items-center justify-center gap-1 disabled:opacity-50"
            >
              <ShoppingCart className={`w-3 h-3 ${isAdding ? 'animate-bounce' : ''}`} />
              {isAdding ? 'Добавлено' : 'В корзину'}
            </button>
          </div>
        </div>
      </div>
    </Link>
  );
}
