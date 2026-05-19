import { useId, useRef, useEffect } from 'react';
import '../styles/search.css';

export default function SearchBar({
  value,
  onChange,
  resultCount,
  categoryLabel = null,
}) {
  const inputId = useId();
  const inputRef = useRef(null);

  useEffect(() => {
    const onKeyDown = (event) => {
      if (event.key === '/' && document.activeElement !== inputRef.current) {
        event.preventDefault();
        inputRef.current?.focus();
      }
    };
    window.addEventListener('keydown', onKeyDown);
    return () => window.removeEventListener('keydown', onKeyDown);
  }, []);

  return (
    <div className="search-bar">
      <label htmlFor={inputId} className="search-bar__label">
        Search products
      </label>
      <div className="search-bar__field">
        <svg
          className="search-bar__icon"
          width="20"
          height="20"
          viewBox="0 0 24 24"
          fill="none"
          stroke="currentColor"
          strokeWidth="2"
          aria-hidden="true"
        >
          <circle cx="11" cy="11" r="7" />
          <path d="M20 20l-3-3" />
        </svg>
        <input
          ref={inputRef}
          id={inputId}
          type="search"
          placeholder="Search by name, category, or origin… (press /)"
          value={value}
          onChange={(e) => onChange(e.target.value)}
          autoComplete="off"
        />
      </div>
      <p className="search-bar__meta" aria-live="polite">
        {resultCount} product{resultCount === 1 ? '' : 's'} found
        {categoryLabel && (
          <span className="search-bar__category-tag"> in {categoryLabel}</span>
        )}
      </p>
    </div>
  );
}
