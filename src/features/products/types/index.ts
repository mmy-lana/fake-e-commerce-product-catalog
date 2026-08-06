export interface Rating {
  rate: number;
  count: number;
}

export interface Product {
  id: number;
  title: string;
  price: number;
  description: string;
  category: string;
  image: string;
  rating: Rating;
}

export type SortOption = 'price-asc' | 'price-desc' | 'rating-desc' | 'default';

export interface ProductFilterState {
  category: string;
  searchQuery: string;
  sortBy: SortOption;
}