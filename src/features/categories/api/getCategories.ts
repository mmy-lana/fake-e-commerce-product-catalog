import { apiClient } from '../../../services/apiClient';

export const getCategories = async (): Promise<string[]> => {
  const response = await apiClient.get<string[]>('/products/categories');
  return response.data;
};