
export const PRODUCT_TYPES = {
  SIZED_HOME: 'sized-home',
  TEXTILE: 'textile',
  CONSUMABLE: 'consumable',
  DECOR: 'decor',
  SIMPLE: 'simple',
};

const TYPE_RULES = [
  {
    type: PRODUCT_TYPES.SIZED_HOME,
    keywords: [
      'mattress',
      'bed',
      'sofa',
      'couch',
      'table',
      'desk',
      'chair',
      'wardrobe',
      'cabinet',
      'furniture',
      'shelf',
      'headboard',
    ],
  },
  {
    type: PRODUCT_TYPES.TEXTILE,
    keywords: [
      'throw',
      'blanket',
      'cushion',
      'kikoy',
      'shirt',
      'dress',
      'fabric',
      'textile',
      'apparel',
      'curtain',
      'linen',
      'towel',
    ],
  },
  {
    type: PRODUCT_TYPES.CONSUMABLE,
    keywords: [
      'candle',
      'soap',
      'lotion',
      'oil',
      'incense',
      'balm',
      'serum',
      'wellness',
      'scent',
      'diffuser',
    ],
  },
  {
    type: PRODUCT_TYPES.DECOR,
    keywords: [
      'planter',
      'pot',
      'vase',
      'lamp',
      'frame',
      'décor',
      'decor',
      'ornament',
      'mirror',
    ],
  },
];

export const PRODUCT_TYPE_CONFIG = {
  [PRODUCT_TYPES.SIZED_HOME]: {
    label: 'Large homeware',
    hint: 'Measurements, material, and stock — ideal for mattresses, beds, and furniture.',
    showMaterial: true,
    showStock: true,
    showMeasurements: true,
    measurementFields: ['lengthCm', 'widthCm', 'heightCm'],
    showVolume: false,
    showSizeNote: false,
  },
  [PRODUCT_TYPES.TEXTILE]: {
    label: 'Textile & apparel',
    hint: 'Material, stock, and optional size — no furniture dimensions needed.',
    showMaterial: true,
    showStock: true,
    showMeasurements: false,
    showVolume: false,
    showSizeNote: true,
  },
  [PRODUCT_TYPES.CONSUMABLE]: {
    label: 'Consumable',
    hint: 'Stock and volume/weight — no length or width measurements.',
    showMaterial: false,
    showStock: true,
    showMeasurements: false,
    showVolume: true,
    showSizeNote: false,
  },
  [PRODUCT_TYPES.DECOR]: {
    label: 'Home décor',
    hint: 'Material, stock, and compact dimensions (height & width).',
    showMaterial: true,
    showStock: true,
    showMeasurements: true,
    measurementFields: ['heightCm', 'widthCm'],
    showVolume: false,
    showSizeNote: false,
  },
  [PRODUCT_TYPES.SIMPLE]: {
    label: 'General product',
    hint: 'Stock only — measurements and material are not required for this item.',
    showMaterial: false,
    showStock: true,
    showMeasurements: false,
    showVolume: false,
    showSizeNote: false,
  },
};

export function detectProductType(name = '', category = '', description = '') {
  const text = `${name} ${category} ${description}`.toLowerCase();

  for (const rule of TYPE_RULES) {
    if (rule.keywords.some((kw) => text.includes(kw))) {
      return rule.type;
    }
  }

  return PRODUCT_TYPES.SIMPLE;
}

export function getProductTypeConfig(type) {
  return PRODUCT_TYPE_CONFIG[type] || PRODUCT_TYPE_CONFIG[PRODUCT_TYPES.SIMPLE];
}

export function buildProductPayload(form, productType) {
  const base = {
    name: form.name.trim(),
    description: form.description.trim(),
    category: form.category.trim(),
    origin: form.origin.trim(),
    price: Number(form.price),
    image: form.image.trim(),
    productType,
  };

  const config = getProductTypeConfig(productType);

  if (config.showStock && form.stock !== '') {
    base.stock = Number(form.stock);
  }

  if (config.showMaterial && form.material?.trim()) {
    base.material = form.material.trim();
  }

  if (config.showMeasurements) {
    const fields = config.measurementFields || [];
    fields.forEach((field) => {
      if (form[field] !== '' && form[field] != null) {
        base[field] = Number(form[field]);
      }
    });
  }

  if (config.showVolume && form.volumeOrWeight?.trim()) {
    base.volumeOrWeight = form.volumeOrWeight.trim();
  }

  if (config.showSizeNote && form.sizeNote?.trim()) {
    base.sizeNote = form.sizeNote.trim();
  }

  return base;
}

export function productToForm(product) {
  return {
    name: product.name || '',
    description: product.description || '',
    category: product.category || '',
    origin: product.origin || 'Kenya',
    price: product.price != null ? String(product.price) : '',
    image: product.image || '',
    material: product.material || '',
    stock: product.stock != null ? String(product.stock) : '',
    lengthCm: product.lengthCm != null ? String(product.lengthCm) : '',
    widthCm: product.widthCm != null ? String(product.widthCm) : '',
    heightCm: product.heightCm != null ? String(product.heightCm) : '',
    volumeOrWeight: product.volumeOrWeight || '',
    sizeNote: product.sizeNote || '',
  };
}

export function formatProductSpecs(product) {
  const specs = [];
  const config = getProductTypeConfig(
    product.productType ||
      detectProductType(product.name, product.category, product.description),
  );

  if (product.material) specs.push({ label: 'Material', value: product.material });
  if (product.stock != null) specs.push({ label: 'In stock', value: String(product.stock) });

  if (config.showMeasurements) {
    const dims = [product.lengthCm, product.widthCm, product.heightCm].filter(
      (n) => n != null && n !== '',
    );
    if (dims.length) {
      specs.push({
        label: 'Dimensions',
        value: `${dims.join(' × ')} cm`,
      });
    }
  }

  if (product.volumeOrWeight) {
    specs.push({ label: 'Volume / weight', value: product.volumeOrWeight });
  }
  if (product.sizeNote) specs.push({ label: 'Size', value: product.sizeNote });

  return specs;
}
