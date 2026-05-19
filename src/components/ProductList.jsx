import ProductCard from './ProductCard';

export default function ProductList({ products, emptyMessage }) {
  if (products.length === 0) {
    return (
      <p className="empty-state" role="status">
        {emptyMessage ||
          'No products match your filters. Try another category or search term.'}
      </p>
    );
  }

  return (
    <div className="product-grid">
      {products.map((product) => (
        <ProductCard key={product.id} product={product} />
      ))}
    </div>
  );
}
