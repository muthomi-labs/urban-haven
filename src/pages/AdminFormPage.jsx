import ProductForm from '../components/ProductForm';
import { useProducts } from '../context/ProductContext';
import '../styles/form.css';

export default function AdminFormPage() {
  const { products, loading, error, addProduct, editProduct } = useProducts();

  return (
    <div className="admin-page">
      <header className="page-header">
        <h1>Administrator portal</h1>
        <p>Add new products or update existing details such as price.</p>
      </header>

      {loading && <p className="loading">Loading catalog…</p>}
      {error && (
        <p className="error-banner" role="alert">
          {error}. Start the API with <code>npm run server</code>.
        </p>
      )}

      {!loading && !error && (
        <ProductForm
          products={products}
          onCreate={addProduct}
          onUpdate={editProduct}
        />
      )}
    </div>
  );
}
