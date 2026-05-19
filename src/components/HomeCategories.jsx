import { Link } from 'react-router-dom';
import { useMemo } from 'react';
import { useProducts } from '../context/ProductContext';
import '../styles/home-categories.css';

const CATEGORY_BLURBS = {
  Textiles: 'Throws, cushions & fabrics',
  'Home Décor': 'Planters, accents & style',
  Wellness: 'Candles & calm rituals',
  Apparel: 'Kikoy & everyday wear',
  Kitchen: 'Serveware & dining',
};

export default function HomeCategories() {
  const { products } = useProducts();

  const categories = useMemo(() => {
    const unique = [...new Set(products.map((p) => p.category).filter(Boolean))];
    return unique.sort((a, b) => a.localeCompare(b));
  }, [products]);

  if (categories.length === 0) return null;

  return (
    <section className="home-categories" aria-labelledby="shop-categories-heading">
      <h2 id="shop-categories-heading">Shop by category</h2>
      <p className="home-categories__intro">
        Pick a collection and explore pieces curated for your space.
      </p>
      <ul className="home-categories__grid">
        {categories.map((category) => (
          <li key={category}>
            <Link
              to={`/products?category=${encodeURIComponent(category)}`}
              className="category-card"
            >
              <span className="category-card__name">{category}</span>
              <span className="category-card__blurb">
                {CATEGORY_BLURBS[category] || 'Explore the collection'}
              </span>
              <span className="category-card__cta">Shop now →</span>
            </Link>
          </li>
        ))}
      </ul>
    </section>
  );
}
