'use client';

import { useRouter, useSearchParams, usePathname } from 'next/navigation';
import { ProductsParams } from '@/lib/types';
import { formUrlQuery, removeKeysFromUrlQuery } from '@jsmastery/utils';

const DEFAULT_LIMIT = 12;

export function useFilters() {
  const router = useRouter();
  const searchParams = useSearchParams();
  const pathname = usePathname();

  const params: ProductsParams = {
    search: searchParams.get('search') || '',
    category: searchParams.get('category') || '',
    sort_by: (searchParams.get('sort_by') as 'name' | 'price' | '') || '',
    sort_order: (searchParams.get('sort_order') as 'asc' | 'desc') || 'asc',
    limit: parseInt(searchParams.get('limit') as string) || DEFAULT_LIMIT,
    page: parseInt(searchParams.get('page') as string) || 1,
    min_price: searchParams.get('min_price') || '',
    max_price: searchParams.get('max_price') || '',
  };

  const setCategory = (category: string) => {
    let newUrl: string;

    if (category === 'all' || category === '') {
      newUrl = removeKeysFromUrlQuery({
        params: searchParams.toString(),
        keysToRemove: ['category', 'page'],
      });
    } else {
      newUrl = formUrlQuery({
        params: searchParams.toString(),
        key: 'category',
        value: category,
      });
      newUrl = removeKeysFromUrlQuery({
        params: new URL(newUrl, 'http://localhost').search.slice(1),
        keysToRemove: ['page'],
      });
    }

    router.push(newUrl, { scroll: false });
  };

  const setSearch = (search: string) => {
    let newUrl: string;

    if (search) {
      newUrl = formUrlQuery({
        params: searchParams.toString(),
        key: 'search',
        value: search,
      });
      newUrl = removeKeysFromUrlQuery({
        params: new URL(newUrl, 'http://localhost').search.slice(1),
        keysToRemove: ['page'],
      });
    } else {
      newUrl = removeKeysFromUrlQuery({
        params: searchParams.toString(),
        keysToRemove: ['search', 'page'],
      });
    }

    router.push(newUrl, { scroll: false });
  };

  const setSort = (sort_by: 'name' | 'price' | '', sort_order: 'asc' | 'desc') => {
    let currentParams = searchParams.toString();

    currentParams = removeKeysFromUrlQuery({
      params: currentParams,
      keysToRemove: ['page'],
    });
    currentParams = new URL(currentParams, 'http://localhost').search.slice(1);

    if (sort_by) {
      currentParams = formUrlQuery({
        params: currentParams,
        key: 'sort_by',
        value: sort_by,
      });
      currentParams = new URL(currentParams, 'http://localhost').search.slice(1);

      currentParams = formUrlQuery({
        params: currentParams,
        key: 'sort_order',
        value: sort_order,
      });
    } else {
      currentParams = removeKeysFromUrlQuery({
        params: currentParams,
        keysToRemove: ['sort_by', 'sort_order'],
      });
    }

    router.push(currentParams, { scroll: false });
  };

  const setPriceRange = (min_price: string, max_price: string) => {
    let currentParams = searchParams.toString();

    currentParams = removeKeysFromUrlQuery({
      params: currentParams,
      keysToRemove: ['page'],
    });
    currentParams = new URL(currentParams, 'http://localhost').search.slice(1);

    if (min_price) {
      currentParams = formUrlQuery({
        params: currentParams,
        key: 'min_price',
        value: min_price,
      });
      currentParams = new URL(currentParams, 'http://localhost').search.slice(1);
    } else {
      currentParams = removeKeysFromUrlQuery({
        params: currentParams,
        keysToRemove: ['min_price'],
      });
      currentParams = new URL(currentParams, 'http://localhost').search.slice(1);
    }

    if (max_price) {
      currentParams = formUrlQuery({
        params: currentParams,
        key: 'max_price',
        value: max_price,
      });
    } else {
      currentParams = removeKeysFromUrlQuery({
        params: currentParams,
        keysToRemove: ['max_price'],
      });
    }

    router.push(currentParams, { scroll: false });
  };

  const setPage = (page: number) => {
    let newUrl: string;

    if (page === 1) {
      newUrl = removeKeysFromUrlQuery({
        params: searchParams.toString(),
        keysToRemove: ['page'],
      });
    } else {
      newUrl = formUrlQuery({
        params: searchParams.toString(),
        key: 'page',
        value: String(page),
      });
    }

    router.push(newUrl, { scroll: false });
  };

  const resetFilters = () => {
    router.push(pathname, { scroll: false });
  };

  const hasActiveFilters = Boolean(
    params.category ||
    params.search ||
    params.sort_by ||
    params.min_price ||
    params.max_price
  );

  return {
    params,
    setSearch,
    setCategory,
    setSort,
    setPriceRange,
    setPage,
    resetFilters,
    hasActiveFilters,
  };
}
