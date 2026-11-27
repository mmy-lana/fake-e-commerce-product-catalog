import { apiClient } from '../../../services/apiClient';
import type { Product } from '../types';

export const getProducts = async (category?: string): Promise<Product[]> => {
  const url = category && category !== 'all' 
    ? `/products/category/${encodeURIComponent(category)}`
    : '/products';
    
  const response = await apiClient.get<Product[]>(url);
  return response.data;
};