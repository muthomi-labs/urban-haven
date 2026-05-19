import { useEffect, useState } from 'react';
import { Navigate, Route, Routes } from 'react-router-dom';
import Layout from './components/Layout';
import { ProductProvider } from './context/ProductContext';
import { fetchStoreInfo } from './api/products';
import AdminFormPage from './pages/AdminFormPage';
import HomePage from './pages/HomePage';
import ProductDetailPage from './pages/ProductDetailPage';
import ProductsPage from './pages/ProductsPage';

export default function App() {
  const [store, setStore] = useState(null);

  useEffect(() => {
    fetchStoreInfo()
      .then(setStore)
      .catch(() => {
        setStore({
          name: 'Urban Haven',
          tagline: 'Curated lifestyle essentials for the modern home',
          description:
            'Urban Haven is your destination for thoughtfully curated home and lifestyle products.',
          phone_number: '+254 712 345 678',
        });
      });
  }, []);

  return (
    <ProductProvider>
      <Routes>
        <Route element={<Layout />}>
          <Route index element={<HomePage store={store} />} />
          <Route path="products" element={<ProductsPage />} />
          <Route path="products/:id" element={<ProductDetailPage />} />
          <Route path="admin" element={<AdminFormPage />} />
          <Route path="*" element={<Navigate to="/" replace />} />
        </Route>
      </Routes>
    </ProductProvider>
  );
}
