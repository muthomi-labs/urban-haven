import { useState } from 'react';

export function productImageFallback(productId) {
  return `https://picsum.photos/seed/urban-haven-${productId}/600/600`;
}

export default function ProductImage({ product, className, ...props }) {
  const fallback = productImageFallback(product.id);
  const [src, setSrc] = useState(product.image || fallback);

  return (
    <img
      {...props}
      src={src}
      alt={product.name}
      className={className}
      loading="lazy"
      onError={() => {
        if (src !== fallback) setSrc(fallback);
      }}
    />
  );
}
