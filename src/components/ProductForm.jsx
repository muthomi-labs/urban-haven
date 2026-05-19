import { useId, useState } from 'react';
import { formatKes } from '../api/products';
import { useProductTypeForm } from '../hooks/useProductTypeForm';
import {
  buildProductPayload,
  productToForm,
} from '../utils/productTypeDetection';
import ProductTypeBanner from './ProductTypeBanner';
import '../styles/form.css';

const emptyForm = {
  name: '',
  description: '',
  category: '',
  origin: 'Kenya',
  price: '',
  image: '',
  material: '',
  stock: '',
  lengthCm: '',
  widthCm: '',
  heightCm: '',
  volumeOrWeight: '',
  sizeNote: '',
};

export default function ProductForm({
  products,
  onCreate,
  onUpdate,
  initialEditId = '',
}) {
  const formId = useId();
  const [mode, setMode] = useState(initialEditId ? 'edit' : 'add');
  const [selectedId, setSelectedId] = useState(initialEditId || '');
  const [form, setForm] = useState(emptyForm);
  const [savedType, setSavedType] = useState(null);
  const [status, setStatus] = useState({ type: '', message: '' });
  const [submitting, setSubmitting] = useState(false);

  const { productType, detectedType, isAutoDetected, label, hint, config } =
    useProductTypeForm(form.name, form.category, form.description, savedType);

  const handleChange = (event) => {
    const { name, value } = event.target;
    setForm((prev) => ({ ...prev, [name]: value }));
    if (mode === 'add') setSavedType(null);
  };

  const loadProductForEdit = (id) => {
    const product = products.find((p) => String(p.id) === String(id));
    if (!product) return;
    setSelectedId(String(product.id));
    setForm(productToForm(product));
    setSavedType(product.productType || null);
    setMode('edit');
    setStatus({ type: '', message: '' });
  };

  const resetForm = () => {
    setForm(emptyForm);
    setSelectedId('');
    setSavedType(null);
    setMode('add');
    setStatus({ type: '', message: '' });
  };

  const handleSubmit = async (event) => {
    event.preventDefault();
    setSubmitting(true);
    setStatus({ type: '', message: '' });

    const payload = buildProductPayload(form, productType);

    if (!payload.name || !payload.description || !payload.price) {
      setStatus({
        type: 'error',
        message: 'Name, description, and price are required.',
      });
      setSubmitting(false);
      return;
    }

    if (config.showStock && (form.stock === '' || Number(form.stock) < 0)) {
      setStatus({ type: 'error', message: 'Stock quantity is required.' });
      setSubmitting(false);
      return;
    }

    if (config.showMaterial && !form.material?.trim()) {
      setStatus({
        type: 'error',
        message: 'Material is required for this product type.',
      });
      setSubmitting(false);
      return;
    }

    if (config.showMeasurements) {
      const fields = config.measurementFields || [];
      const missing = fields.some((f) => form[f] === '' || form[f] == null);
      if (missing) {
        setStatus({
          type: 'error',
          message: 'Please fill in all measurement fields for this product.',
        });
        setSubmitting(false);
        return;
      }
    }

    try {
      if (mode === 'add') {
        await onCreate(payload);
        setStatus({ type: 'success', message: 'Product added successfully.' });
        resetForm();
      } else {
        await onUpdate(Number(selectedId), payload);
        setStatus({
          type: 'success',
          message: `Updated ${payload.name} — now ${formatKes(payload.price)}`,
        });
        setSavedType(productType);
      }
    } catch (err) {
      setStatus({ type: 'error', message: err.message || 'Something went wrong.' });
    } finally {
      setSubmitting(false);
    }
  };

  const measurementLabels = {
    lengthCm: 'Length (cm)',
    widthCm: 'Width (cm)',
    heightCm: 'Height (cm)',
  };

  return (
    <section className="admin-form">
      <div className="admin-form__tabs" role="tablist" aria-label="Form mode">
        <button
          type="button"
          role="tab"
          aria-selected={mode === 'add'}
          className={mode === 'add' ? 'tab tab--active' : 'tab'}
          onClick={() => {
            setMode('add');
            resetForm();
          }}
        >
          Add product
        </button>
        <button
          type="button"
          role="tab"
          aria-selected={mode === 'edit'}
          className={mode === 'edit' ? 'tab tab--active' : 'tab'}
          onClick={() => setMode('edit')}
        >
          Edit product
        </button>
      </div>

      {mode === 'edit' && (
        <div className="admin-form__picker">
          <label htmlFor={`${formId}-select`}>Select product to edit</label>
          <select
            id={`${formId}-select`}
            value={selectedId}
            onChange={(e) => loadProductForEdit(e.target.value)}
          >
            <option value="">— Choose a product —</option>
            {products.map((p) => (
              <option key={p.id} value={p.id}>
                {p.name} ({formatKes(p.price)})
              </option>
            ))}
          </select>
        </div>
      )}

      <form className="form-grid" onSubmit={handleSubmit} noValidate>
        <div className="form-field form-field--full">
          <label htmlFor={`${formId}-name`}>Name</label>
          <input
            id={`${formId}-name`}
            name="name"
            value={form.name}
            onChange={handleChange}
            placeholder="e.g. Nairobi Memory Foam Mattress"
            required
          />
        </div>

        <div className="form-field">
          <label htmlFor={`${formId}-category`}>Category</label>
          <input
            id={`${formId}-category`}
            name="category"
            value={form.category}
            onChange={handleChange}
            placeholder="e.g. Bedroom, Textiles, Wellness"
            required
          />
        </div>

        <div className="form-field">
          <label htmlFor={`${formId}-origin`}>Origin</label>
          <input
            id={`${formId}-origin`}
            name="origin"
            value={form.origin}
            onChange={handleChange}
          />
        </div>

        {(form.name || form.category) && (
          <div className="form-field form-field--full">
            <ProductTypeBanner
              label={label}
              hint={hint}
              detectedType={detectedType}
              isAutoDetected={isAutoDetected}
            />
          </div>
        )}

        <div className="form-field">
          <label htmlFor={`${formId}-price`}>Price (KSh)</label>
          <input
            id={`${formId}-price`}
            name="price"
            type="number"
            min="0"
            step="1"
            value={form.price}
            onChange={handleChange}
            required
          />
        </div>

        {config.showStock && (
          <div className="form-field">
            <label htmlFor={`${formId}-stock`}>Stock (units)</label>
            <input
              id={`${formId}-stock`}
              name="stock"
              type="number"
              min="0"
              step="1"
              value={form.stock}
              onChange={handleChange}
              required
            />
          </div>
        )}

        {config.showMaterial && (
          <div className="form-field form-field--full">
            <label htmlFor={`${formId}-material`}>Material</label>
            <input
              id={`${formId}-material`}
              name="material"
              value={form.material}
              onChange={handleChange}
              placeholder="e.g. Memory foam, cotton, acacia wood"
            />
          </div>
        )}

        {config.showMeasurements &&
          (config.measurementFields || []).map((field) => (
            <div key={field} className="form-field">
              <label htmlFor={`${formId}-${field}`}>
                {measurementLabels[field]}
              </label>
              <input
                id={`${formId}-${field}`}
                name={field}
                type="number"
                min="0"
                step="0.1"
                value={form[field]}
                onChange={handleChange}
              />
            </div>
          ))}

        {config.showVolume && (
          <div className="form-field form-field--full">
            <label htmlFor={`${formId}-volume`}>Volume or weight</label>
            <input
              id={`${formId}-volume`}
              name="volumeOrWeight"
              value={form.volumeOrWeight}
              onChange={handleChange}
              placeholder="e.g. 250 ml, 45-hour burn, 200 g"
            />
          </div>
        )}

        {config.showSizeNote && (
          <div className="form-field form-field--full">
            <label htmlFor={`${formId}-sizeNote`}>Size (optional)</label>
            <input
              id={`${formId}-sizeNote`}
              name="sizeNote"
              value={form.sizeNote}
              onChange={handleChange}
              placeholder="e.g. 200 × 230 cm, Large, One size"
            />
          </div>
        )}

        <div className="form-field form-field--full">
          <label htmlFor={`${formId}-image`}>Image URL</label>
          <input
            id={`${formId}-image`}
            name="image"
            type="url"
            value={form.image}
            onChange={handleChange}
            placeholder="https://..."
          />
        </div>

        <div className="form-field form-field--full">
          <label htmlFor={`${formId}-description`}>Description</label>
          <textarea
            id={`${formId}-description`}
            name="description"
            rows={4}
            value={form.description}
            onChange={handleChange}
            required
          />
        </div>

        <div className="form-actions form-field--full">
          <button type="submit" className="btn btn--primary" disabled={submitting}>
            {submitting
              ? 'Saving…'
              : mode === 'add'
                ? 'Add product'
                : 'Save changes'}
          </button>
          <button type="button" className="btn btn--ghost" onClick={resetForm}>
            Reset
          </button>
        </div>

        {status.message && (
          <p
            className={
              status.type === 'error'
                ? 'form-status form-status--error'
                : 'form-status form-status--success'
            }
            role="alert"
          >
            {status.message}
          </p>
        )}
      </form>
    </section>
  );
}
