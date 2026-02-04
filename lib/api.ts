import axios from 'axios';
import type {
  Product,
  ProductDetail,
  PaginatedResponse,
  ProductsParams,
  Cart,
  CartItem,
  AddToCartRequest,
  UpdateCartItemRequest,
} from './types';

const API_BASE_URL = process.env.NEXT_PUBLIC_API_URL || 'http://localhost:8000';

export const api = axios.create({
  baseURL: API_BASE_URL,
  headers: {
    'Content-Type': 'application/json',
  },
});

export const productsApi = {
  getAll: async (params?: ProductsParams): Promise<PaginatedResponse<Product>> => {
    const cleanParams: Record<string, string | number> = {};

    if (params) {
      if (params.search) cleanParams.search = params.search;
      if (params.category) cleanParams.category = params.category;
      if (params.sort_by) {
        cleanParams.sort_by = params.sort_by;
        cleanParams.sort_order = params.sort_order;
      }
      if (params.min_price) cleanParams.min_price = params.min_price;
      if (params.max_price) cleanParams.max_price = params.max_price;
      if (params.limit) cleanParams.limit = params.limit;
      if (params.page && params.page > 1) {
        cleanParams.offset = (params.page - 1) * params.limit;
      }
    }

    const response = await api.get<PaginatedResponse<Product>>('/api/products/', {
      params: cleanParams,
    });
    return response.data;
  },

  getById: async (id: string): Promise<ProductDetail> => {
    const response = await api.get<ProductDetail>(`/api/products/${id}/`);
    return response.data;
  },
};

export const cartApi = {
  get: async (): Promise<Cart> => {
    const response = await api.get<Cart>('/api/cart/');
    return response.data;
  },

  addItem: async (data: AddToCartRequest): Promise<CartItem> => {
    const response = await api.post<CartItem>('/api/cart/', data);
    return response.data;
  },

  updateItem: async (itemId: number, data: UpdateCartItemRequest): Promise<CartItem> => {
    const response = await api.put<CartItem>(`/api/cart/${itemId}/`, data);
    return response.data;
  },

  removeItem: async (itemId: number): Promise<void> => {
    await api.delete(`/api/cart/${itemId}/`);
  },
};

export const handleApiError = (error: unknown): string => {
  if (axios.isAxiosError(error)) {
    if (error.response) {
      const status = error.response.status;
      const data = error.response.data;

      if (status === 404) {
        return 'Ресурс не найден';
      }
      if (status === 422) {
        if (data.detail && Array.isArray(data.detail)) {
          return data.detail.map((err) => err.msg).join(', ');
        }
        return 'Ошибка валидации данных';
      }
      if (status >= 500) {
        return 'Ошибка сервера. Попробуйте позже';
      }

      return data.detail || data.message || 'Произошла ошибка';
    }

    if (error.request) {
      return 'Не удалось связаться с сервером';
    }
  }

  return 'Неизвестная ошибка';
};

export default api;
