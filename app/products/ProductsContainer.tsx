'use client';

import { PaginatedResponse, Product } from '@/lib/types';
import { useProducts } from '@/hooks/useProducts';
import { useFilters } from '@/hooks/useFilters';
import SearchBar from '@/components/SearchBar';
import FilterPanel from '@/components/FilterPanel';
import ProductList from '@/components/ProductList';
import Pagination from '@/components/Pagination';

interface ProductsContainerProps {
  initialData: PaginatedResponse<Product>;
}

export default function ProductsContainer({ initialData }: ProductsContainerProps) {
  const { params } = useFilters();
  const { data, isLoading, isFetching, error } = useProducts(params);

  const products = data || initialData;
  const showSkeleton = isLoading || isFetching;

  const currentPage = params.page;
  const totalPages = Math.ceil(products.count / params.limit);

  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-6">
      <div className="flex flex-col lg:flex-row gap-6">
        <FilterPanel />

        <div className="flex-1 min-w-0">
          <div className="bg-white dark:bg-gray-800 rounded-2xl border border-gray-200 dark:border-gray-700 p-5 mb-6">
            <div className="flex flex-col sm:flex-row sm:items-center gap-4">
              <div className="flex-1">
                <SearchBar />
              </div>
              <div className="flex items-center gap-3 text-sm text-gray-500 dark:text-gray-400">
                <span>
                  Найдено: <span className="font-semibold text-gray-900 dark:text-white">{products.count}</span>
                </span>
                {showSkeleton && (
                  <div className="flex items-center gap-2">
                    <div className="animate-spin rounded-full h-4 w-4 border-2 border-gray-300 border-t-blue-600" />
                  </div>
                )}
              </div>
            </div>
          </div>

          {error ? (
            <div className="bg-white dark:bg-gray-800 rounded-2xl border border-gray-200 dark:border-gray-700 p-12 text-center">
              <p className="text-red-500 dark:text-red-400">
                Произошла ошибка при загрузке товаров
              </p>
            </div>
          ) : (
            <>
              <ProductList products={products.results} isLoading={showSkeleton} />

              {products.count > params.limit && (
                <div className="mt-8">
                  <Pagination currentPage={currentPage} totalPages={totalPages} />
                </div>
              )}
            </>
          )}
        </div>
      </div>
    </div>
  );
}
