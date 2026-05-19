import { useEffect, useState } from 'react';
import { Link, useParams } from 'react-router-dom';
import { fetchProduct, formatKes } from '../api/products';
import ProductImage from '../components/ProductImage';
import { formatProductSpecs } from '../utils/productTypeDetection';
import '../styles/product-detail.css';

export default function ProductDetailPage() {
  const { id } = useParams();
  const [product, setProduct] = useState(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);

  useEffect(() => {
    let cancelled = false;

    async function load() {
      setLoading(true);
      setError(null);
      try {
        const data = await fetchProduct(id);
        if (!cancelled) setProduct(data);
      } catch (err) {
        if (!cancelled) setError(err.message || 'Product not found');
      } finally {
        if (!cancelled) setLoading(false);
      }
    }

    load();
    return () => {
      cancelled = true;
    };
  }, [id]);

  if (loading) return <p className="loading">Loading product…</p>;
  if (error || !product) {
    return (
      <div className="detail-error">
        <p role="alert">{error || 'Product not found'}</p>
        <Link to="/products" className="btn btn--ghost">
          Back to products
        </Link>
      </div>
    );
  }

  const specs = formatProductSpecs(product);

  return (
    <article className="product-detail">
      <Link to="/products" className="back-link">
        ← All products
      </Link>
      <div className="product-detail__grid">
        <div className="product-detail__media">
          <ProductImage product={product} />
        </div>
        <div className="product-detail__info">
          <p className="product-detail__category">{product.category}</p>
          <h1>{product.name}</h1>
          <p className="product-detail__origin">Made in {product.origin}</p>
          <p className="product-detail__price">{formatKes(product.price)}</p>

          {specs.length > 0 && (
            <dl className="product-specs">
              {specs.map(({ label, value }) => (
                <div key={label} className="product-specs__row">
                  <dt>{label}</dt>
                  <dd>{value}</dd>
                </div>
              ))}
            </dl>
          )}

          <p className="product-detail__description">{product.description}</p>
          <Link to="/admin" className="btn btn--primary">
            Admin: edit this product
          </Link>
        </div>
      </div>
    </article>
  );
}
