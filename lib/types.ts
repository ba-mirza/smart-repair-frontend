export interface Product {
  id: string;
  name: string;
  price: string;
  image: string | null;
  category: string;
}

export interface ProductDetail extends Product {
  description: string | null;
}

export interface PaginatedResponse<T> {
  count: number;
  next: string | null;
  previous: string | null;
  results: T[];
}

export interface ProductsParams {
  page: number;
  limit: number;
  category: string;
  sort_by: 'name' | 'price' | '';
  sort_order: 'asc' | 'desc';
  search: string;
  min_price: string;
  max_price: string;
}

export interface CartItem {
  id: number;
  product: Product;
  quantity: number;
}

export interface Cart {
  id: string;
  items: CartItem[];
  total_price: string;
}

export interface AddToCartRequest {
  product_id: string;
  quantity: number;
}

export interface UpdateCartItemRequest {
  quantity: number;
}
