import '../styles/category-filter.css';

export default function CategoryFilter({
  categories,
  selectedCategory,
  onSelect,
}) {
  return (
    <div className="category-filter" role="group" aria-label="Shop by category">
      <p className="category-filter__label">Shop by category</p>
      <div className="category-filter__pills">
        <button
          type="button"
          className={
            selectedCategory === 'all'
              ? 'category-pill category-pill--active'
              : 'category-pill'
          }
          aria-pressed={selectedCategory === 'all'}
          onClick={() => onSelect('all')}
        >
          All
        </button>
        {categories.map((category) => (
          <button
            key={category}
            type="button"
            className={
              selectedCategory === category
                ? 'category-pill category-pill--active'
                : 'category-pill'
            }
            aria-pressed={selectedCategory === category}
            onClick={() => onSelect(category)}
          >
            {category}
          </button>
        ))}
      </div>
    </div>
  );
}
