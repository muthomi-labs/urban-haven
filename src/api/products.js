const API_BASE = import.meta.env.VITE_API_URL || 'http://localhost:3000';

async function handleResponse(response) {
  if (!response.ok) {
    const message = await response.text();
    throw new Error(message || `Request failed (${response.status})`);
  }
  return response.json();
}

export async function fetchStoreInfo() {
  const response = await fetch(`${API_BASE}/store_info/1`);
  return handleResponse(response);
}

export async function fetchProducts() {
  const response = await fetch(`${API_BASE}/products`);
  return handleResponse(response);
}

export async function fetchProduct(id) {
  const response = await fetch(`${API_BASE}/products/${id}`);
  return handleResponse(response);
}

export async function createProduct(product) {
  const response = await fetch(`${API_BASE}/products`, {
    method: 'POST',
    headers: { 'Content-Type': 'application/json' },
    body: JSON.stringify(product),
  });
  return handleResponse(response);
}

export async function updateProduct(id, updates) {
  const response = await fetch(`${API_BASE}/products/${id}`, {
    method: 'PATCH',
    headers: { 'Content-Type': 'application/json' },
    body: JSON.stringify(updates),
  });
  return handleResponse(response);
}

export function formatKes(amount) {
  return new Intl.NumberFormat('en-KE', {
    style: 'currency',
    currency: 'KES',
    minimumFractionDigits: 0,
    maximumFractionDigits: 0,
  }).format(amount);
}
