import { Link } from 'react-router-dom';
import { formatKes } from '../api/products';
import ProductImage from './ProductImage';
import '../styles/products.css';

export default function ProductCard({ product }) {
  return (
    <article className="product-card">
      <Link to={`/products/${product.id}`} className="product-card__link">
        <div className="product-card__image-wrap">
          <ProductImage product={product} />
          <span className="product-card__category">{product.category}</span>
        </div>
        <div className="product-card__body">
          <h3>{product.name}</h3>
          <p className="product-card__origin">{product.origin}</p>
          <p className="product-card__price">{formatKes(product.price)}</p>
        </div>
      </Link>
    </article>
  );
}
