import { apiClient } from '../../../services/apiClient';
import type { Product } from '../types';

export const getProducts = async (category?: string): Promise<Product[]> => {
  const url = category && category !== 'all' 
    ? `/products/category/${encodeURIComponent(category)}`
    : '/products';
    
  const response = await apiClient.get<Product[]>(url);
  return response.data;
};

export const getProductById = async (id: number): Promise<Product> => {
  const response = await apiClient.get<Product>(`/products/${id}`);
  return response.data;
};