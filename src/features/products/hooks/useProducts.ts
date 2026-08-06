import { useState, useEffect, useMemo, useCallback } from 'react';
import type { Product, SortOption } from '../types';
import { getProducts } from '../api/getProducts';
import { getCategories } from '../../categories/api/getCategories';

export const useProducts = () => {
  const [products, setProducts] = useState<Product[]>([]);
  const [categories, setCategories] = useState<string[]>([]);
  const [loading, setLoading] = useState<boolean>(true);
  const [categoriesLoading, setCategoriesLoading] = useState<boolean>(true);
  const [error, setError] = useState<string | null>(null);

  const [selectedCategory, setSelectedCategory] = useState<string>('all');
  const [searchQuery, setSearchQuery] = useState<string>('');
  const [sortBy, setSortBy] = useState<SortOption>('default');

  const fetchProducts = useCallback(async () => {
    try {
      setLoading(true);
      setError(null);
      const data = await getProducts(selectedCategory);
      setProducts(data);
    } catch (err) {
      const msg = err instanceof Error ? err.message : 'Failed to fetch products';
      setError(msg);
    } finally {
      setLoading(false);
    }
  }, [selectedCategory]);

  useEffect(() => {
    let isSubscribed = true;

    const loadCategories = async () => {
      try {
        const data = await getCategories();
        if (isSubscribed) setCategories(data);
      } catch (err) {
        console.error('Failed to load categories:', err);
      } finally {
        if (isSubscribed) setCategoriesLoading(false);
      }
    };

    loadCategories();

    return () => {
      isSubscribed = false;
    };
  }, []);

  useEffect(() => {
    let isSubscribed = true;

    const loadProducts = async () => {
      try {
        const data = await getProducts(selectedCategory);
        if (isSubscribed) {
          setProducts(data);
          setError(null);
        }
      } catch (err) {
        if (isSubscribed) {
          const msg = err instanceof Error ? err.message : 'Failed to fetch products';
          setError(msg);
        }
      } finally {
        if (isSubscribed) setLoading(false);
      }
    };

    loadProducts();

    return () => {
      isSubscribed = false;
    };
  }, [selectedCategory]);

  const filteredProducts = useMemo(() => {
    let result = [...products];

    if (searchQuery.trim() !== '') {
      const query = searchQuery.toLowerCase().trim();
      result = result.filter(
        (product) =>
          product.title.toLowerCase().includes(query) ||
          product.description.toLowerCase().includes(query)
      );
    }

    switch (sortBy) {
      case 'price-asc':
        result.sort((a, b) => a.price - b.price);
        break;
      case 'price-desc':
        result.sort((a, b) => b.price - a.price);
        break;
      case 'rating-desc':
        result.sort((a, b) => b.rating.rate - a.rating.rate);
        break;
      default:
        break;
    }

    return result;
  }, [products, searchQuery, sortBy]);

  return {
    products: filteredProducts,
    totalProductsCount: products.length,
    categories,
    loading,
    categoriesLoading,
    error,
    selectedCategory,
    searchQuery,
    sortBy,
    setSelectedCategory,
    setSearchQuery,
    setSortBy,
    refetch: fetchProducts,
  };
};