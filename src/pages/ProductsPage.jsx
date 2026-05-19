import { useEffect } from 'react';
import { useSearchParams } from 'react-router-dom';
import CategoryFilter from '../components/CategoryFilter';
import ProductList from '../components/ProductList';
import SearchBar from '../components/SearchBar';
import { useProducts } from '../context/ProductContext';
import { useProductSearch } from '../hooks/useProductSearch';
import '../styles/products.css';

export default function ProductsPage() {
  const { products, loading, error } = useProducts();
  const [searchParams, setSearchParams] = useSearchParams();
  const categoryFromUrl = searchParams.get('category') || 'all';

  const {
    searchTerm,
    setSearchTerm,
    selectedCategory,
    setSelectedCategory,
    categories,
    filteredProducts,
  } = useProductSearch(products, categoryFromUrl);

  // Keep hook in sync when user lands via a category link from the home page
  useEffect(() => {
    setSelectedCategory(categoryFromUrl);
  }, [categoryFromUrl, setSelectedCategory]);

  const handleCategorySelect = (category) => {
    setSelectedCategory(category);
    const next = new URLSearchParams(searchParams);
    if (category === 'all') {
      next.delete('category');
    } else {
      next.set('category', category);
    }
    setSearchParams(next, { replace: true });
  };

  return (
    <div className="products-page">
      <header className="page-header">
        <h1>Our collection</h1>
        <p>
          Choose a category below or search—tap any product for the full story.
        </p>
      </header>

      {!loading && !error && categories.length > 0 && (
        <CategoryFilter
          categories={categories}
          selectedCategory={selectedCategory}
          onSelect={handleCategorySelect}
        />
      )}

      <SearchBar
        value={searchTerm}
        onChange={setSearchTerm}
        resultCount={filteredProducts.length}
        categoryLabel={
          selectedCategory !== 'all' ? selectedCategory : null
        }
      />

      {loading && <p className="loading">Loading products…</p>}
      {error && (
        <p className="error-banner" role="alert">
          {error}. Make sure json-server is running on port 3001.
        </p>
      )}
      {!loading && !error && <ProductList products={filteredProducts} />}
    </div>
  );
}
