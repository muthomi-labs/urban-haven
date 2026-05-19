import { createContext, useCallback, useContext, useEffect, useState } from 'react';
import {
  createProduct,
  fetchProducts,
  updateProduct,
} from '../api/products';

const ProductContext = createContext(null);

export function ProductProvider({ children }) {
  const [products, setProducts] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);

  const loadProducts = useCallback(async () => {
    setLoading(true);
    setError(null);
    try {
      const data = await fetchProducts();
      setProducts(data);
    } catch (err) {
      setError(err.message || 'Failed to load products');
    } finally {
      setLoading(false);
    }
  }, []);

  useEffect(() => {
    loadProducts();
  }, [loadProducts]);

  const addProduct = async (product) => {
    const created = await createProduct(product);
    setProducts((prev) => [...prev, created]);
    return created;
  };

  const editProduct = async (id, updates) => {
    const updated = await updateProduct(id, updates);
    setProducts((prev) =>
      prev.map((item) => (item.id === updated.id ? updated : item)),
    );
    return updated;
  };

  const value = {
    products,
    loading,
    error,
    loadProducts,
    addProduct,
    editProduct,
  };

  return (
    <ProductContext.Provider value={value}>{children}</ProductContext.Provider>
  );
}

export function useProducts() {
  const context = useContext(ProductContext);
  if (!context) {
    throw new Error('useProducts must be used within ProductProvider');
  }
  return context;
}
