import { describe, expect, it } from 'vitest';
import {
  detectProductType,
  PRODUCT_TYPES,
  buildProductPayload,
} from '../utils/productTypeDetection';

describe('detectProductType', () => {
  it('detects mattress as sized-home', () => {
    expect(
      detectProductType('Nairobi Memory Foam Mattress', 'Bedroom', ''),
    ).toBe(PRODUCT_TYPES.SIZED_HOME);
  });

  it('detects candle as consumable without measurements', () => {
    expect(
      detectProductType('Savanna Candle', 'Wellness', 'soy wax scent'),
    ).toBe(PRODUCT_TYPES.CONSUMABLE);
  });

  it('detects kitchen board as simple', () => {
    expect(
      detectProductType('Serving Board', 'Kitchen', 'acacia wood'),
    ).toBe(PRODUCT_TYPES.SIMPLE);
  });
});

describe('buildProductPayload', () => {
  it('includes measurements for sized-home only', () => {
    const payload = buildProductPayload(
      {
        name: 'King Mattress',
        description: 'Comfort',
        category: 'Bedroom',
        origin: 'Kenya',
        price: '45000',
        image: '',
        material: 'Memory foam',
        stock: '5',
        lengthCm: '200',
        widthCm: '180',
        heightCm: '25',
        volumeOrWeight: '',
        sizeNote: '',
      },
      PRODUCT_TYPES.SIZED_HOME,
    );

    expect(payload.lengthCm).toBe(200);
    expect(payload.material).toBe('Memory foam');
    expect(payload.volumeOrWeight).toBeUndefined();
  });

  it('omits measurements for simple products', () => {
    const payload = buildProductPayload(
      {
        name: 'Serving Board',
        description: 'Wood',
        category: 'Kitchen',
        origin: 'Kenya',
        price: '4500',
        image: '',
        material: '',
        stock: '10',
        lengthCm: '',
        widthCm: '',
        heightCm: '',
        volumeOrWeight: '',
        sizeNote: '',
      },
      PRODUCT_TYPES.SIMPLE,
    );

    expect(payload.lengthCm).toBeUndefined();
    expect(payload.material).toBeUndefined();
    expect(payload.stock).toBe(10);
  });
});
