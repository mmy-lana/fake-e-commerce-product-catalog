import { describe, it, expect, vi, beforeEach } from 'vitest';
import { renderHook, act, waitFor } from '@testing-library/react';
import { useProducts } from '../src/features/products/hooks/useProducts';
import { getProducts } from '../src/features/products/api/getProducts';
import { getCategories } from '../src/features/categories/api/getCategories';
import type { Product } from '../src/features/products/types';

vi.mock('../src/features/products/api/getProducts', () => ({
  getProducts: vi.fn(),
}));

vi.mock('../src/features/categories/api/getCategories', () => ({
  getCategories: vi.fn(),
}));

const mockProducts: Product[] = [
  {
    id: 1,
    title: 'Leather Backpack',
    price: 109.95,
    description: 'Durable leather pack for everyday use',
    category: "men's clothing",
    image: 'https://example.com/1.jpg',
    rating: { rate: 3.9, count: 120 },
  },
  {
    id: 2,
    title: 'Casual Slim Shirt',
    price: 22.3,
    description: 'Comfortable slim-fitting cotton shirt',
    category: "men's clothing",
    image: 'https://example.com/2.jpg',
    rating: { rate: 4.1, count: 259 },
  },
  {
    id: 3,
    title: 'Gold Ring',
    price: 168,
    description: 'Elegant gold ring for special occasions',
    category: 'jewelery',
    image: 'https://example.com/3.jpg',
    rating: { rate: 4.7, count: 400 },
  },
  {
    id: 4,
    title: 'Rain Jacket',
    price: 22.3,
    description: 'Portable lightweight waterproof jacket',
    category: "men's clothing",
    image: 'https://example.com/4.jpg',
    rating: { rate: 2.9, count: 55 },
  },
];

const mockCategories = ["men's clothing", 'jewelery'];

const setup = async () => {
  const rendered = renderHook(() => useProducts());
  await waitFor(() => expect(rendered.result.current.loading).toBe(false));
  return rendered;
};

beforeEach(() => {
  vi.clearAllMocks();
  vi.mocked(getProducts).mockResolvedValue(mockProducts);
  vi.mocked(getCategories).mockResolvedValue(mockCategories);
});

describe('useProducts — loading', () => {
  it('loads products and categories and reports totals', async () => {
    const { result } = await setup();
    expect(result.current.error).toBeNull();
    expect(result.current.products).toHaveLength(4);
    expect(result.current.totalProductsCount).toBe(4);
    expect(result.current.categories).toEqual(mockCategories);
    expect(getProducts).toHaveBeenCalledWith('all');
    expect(getCategories).toHaveBeenCalledTimes(1);
  });
});

describe('useProducts — search', () => {
  it('filters by title, case-insensitively', async () => {
    const { result } = await setup();
    act(() => result.current.setSearchQuery('SHIRT'));
    expect(result.current.products.map((p) => p.id)).toEqual([2]);
    expect(result.current.totalProductsCount).toBe(4);
  });

  it('filters by description', async () => {
    const { result } = await setup();
    act(() => result.current.setSearchQuery('everyday'));
    expect(result.current.products.map((p) => p.id)).toEqual([1]);
  });

  it('trims surrounding whitespace before matching', async () => {
    const { result } = await setup();
    act(() => result.current.setSearchQuery('   elegant   '));
    expect(result.current.products.map((p) => p.id)).toEqual([3]);
  });

  it('treats a whitespace-only query as no filter', async () => {
    const { result } = await setup();
    act(() => result.current.setSearchQuery('   '));
    expect(result.current.products).toHaveLength(4);
  });
});

describe('useProducts — sort', () => {
  it('sorts by price ascending (stable on ties)', async () => {
    const { result } = await setup();
    act(() => result.current.setSortBy('price-asc'));
    expect(result.current.products.map((p) => p.id)).toEqual([2, 4, 1, 3]);
  });

  it('sorts by price descending (stable on ties)', async () => {
    const { result } = await setup();
    act(() => result.current.setSortBy('price-desc'));
    expect(result.current.products.map((p) => p.id)).toEqual([3, 1, 2, 4]);
  });

  it('sorts by rating descending', async () => {
    const { result } = await setup();
    act(() => result.current.setSortBy('rating-desc'));
    expect(result.current.products.map((p) => p.id)).toEqual([3, 2, 1, 4]);
  });

  it('keeps source order for the default sort', async () => {
    const { result } = await setup();
    expect(result.current.products.map((p) => p.id)).toEqual([1, 2, 3, 4]);
    act(() => result.current.setSortBy('price-asc'));
    act(() => result.current.setSortBy('default'));
    expect(result.current.products.map((p) => p.id)).toEqual([1, 2, 3, 4]);
  });
});

describe('useProducts — combined filters', () => {
  it('applies search first, then sort', async () => {
    const { result } = await setup();
    act(() => result.current.setSearchQuery('a'));
    act(() => result.current.setSortBy('price-desc'));
    expect(result.current.products.map((p) => p.id)).toEqual([3, 1, 2, 4]);
    expect(result.current.totalProductsCount).toBe(4);
  });

  it('returns an empty list when nothing matches', async () => {
    const { result } = await setup();
    act(() => result.current.setSearchQuery('no such product anywhere'));
    expect(result.current.products).toEqual([]);
    expect(result.current.totalProductsCount).toBe(4);
  });
});
