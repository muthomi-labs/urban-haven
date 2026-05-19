import { renderHook, act } from '@testing-library/react';
import { describe, expect, it } from 'vitest';
import { useProductSearch } from '../hooks/useProductSearch';

const products = [
  {
    id: 1,
    name: 'Maasai Throw',
    description: 'Handwoven cotton',
    category: 'Textiles',
    origin: 'Kenya',
    price: 8500,
  },
  {
    id: 2,
    name: 'Ceramic Planter',
    description: 'Terracotta pot',
    category: 'Home Décor',
    origin: 'Kenya',
    price: 3200,
  },
];

describe('useProductSearch', () => {
  it('returns all products when search is empty', () => {
    const { result } = renderHook(() => useProductSearch(products));
    expect(result.current.filteredProducts).toHaveLength(2);
  });

  it('filters products by search term', () => {
    const { result } = renderHook(() => useProductSearch(products));

    act(() => {
      result.current.setSearchTerm('ceramic');
    });

    expect(result.current.filteredProducts).toHaveLength(1);
    expect(result.current.filteredProducts[0].name).toBe('Ceramic Planter');
  });

  it('filters products by category', () => {
    const { result } = renderHook(() => useProductSearch(products));

    act(() => {
      result.current.setSelectedCategory('Textiles');
    });

    expect(result.current.filteredProducts).toHaveLength(1);
    expect(result.current.filteredProducts[0].category).toBe('Textiles');
  });

  it('derives unique sorted categories from products', () => {
    const { result } = renderHook(() => useProductSearch(products));
    expect(result.current.categories).toEqual(['Home Décor', 'Textiles']);
  });
});
