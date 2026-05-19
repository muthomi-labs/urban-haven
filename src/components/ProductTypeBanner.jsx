import '../styles/form.css';

export default function ProductTypeBanner({
  label,
  hint,
  detectedType,
  isAutoDetected,
}) {
  return (
    <div className="product-type-banner" role="status" aria-live="polite">
      <p className="product-type-banner__title">
        {isAutoDetected ? 'Detected' : 'Product type'}: <strong>{label}</strong>
      </p>
      <p className="product-type-banner__hint">{hint}</p>
      {isAutoDetected && detectedType !== 'simple' && (
        <p className="product-type-banner__meta">
          Form adjusted automatically — change the name or category to update.
        </p>
      )}
    </div>
  );
}
