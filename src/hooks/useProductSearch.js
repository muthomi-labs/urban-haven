import { useMemo, useState } from 'react';

export function useProductSearch(products, initialCategory = 'all') {
  const [searchTerm, setSearchTerm] = useState('');
  const [selectedCategory, setSelectedCategory] = useState(initialCategory);

  const categories = useMemo(() => {
    const unique = [...new Set(products.map((p) => p.category).filter(Boolean))];
    return unique.sort((a, b) => a.localeCompare(b));
  }, [products]);

  const filteredProducts = useMemo(() => {
    let result = products;

    if (selectedCategory && selectedCategory !== 'all') {
      result = result.filter((product) => product.category === selectedCategory);
    }

    const query = searchTerm.trim().toLowerCase();
    if (!query) return result;

    return result.filter((product) => {
      const haystack = [
        product.name,
        product.description,
        product.category,
        product.origin,
      ]
        .join(' ')
        .toLowerCase();

      return haystack.includes(query);
    });
  }, [products, searchTerm, selectedCategory]);

  return {
    searchTerm,
    setSearchTerm,
    selectedCategory,
    setSelectedCategory,
    categories,
    filteredProducts,
  };
}
