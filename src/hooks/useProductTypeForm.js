import { useMemo } from 'react';
import {
  detectProductType,
  getProductTypeConfig,
} from '../utils/productTypeDetection';


export function useProductTypeForm(name, category, description, savedType = null) {
  const detectedType = useMemo(
    () => detectProductType(name, category, description),
    [name, category, description],
  );

  const productType = savedType || detectedType;
  const config = useMemo(() => getProductTypeConfig(productType), [productType]);
  const isAutoDetected = !savedType || savedType === detectedType;

  return {
    productType,
    detectedType,
    isAutoDetected,
    label: config.label,
    hint: config.hint,
    config,
  };
}
