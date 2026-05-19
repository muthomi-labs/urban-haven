import { render, screen } from '@testing-library/react';
import { MemoryRouter } from 'react-router-dom';
import { describe, expect, it, vi } from 'vitest';
import App from '../App';

vi.mock('../context/ProductContext', () => ({
  ProductProvider: ({ children }) => children,
  useProducts: () => ({
    products: [],
    loading: false,
    error: null,
    loadProducts: vi.fn(),
    addProduct: vi.fn(),
    editProduct: vi.fn(),
  }),
}));

vi.mock('../api/products', () => ({
  fetchStoreInfo: vi.fn().mockResolvedValue({
    name: 'Urban Haven',
    tagline: 'Test tagline',
    description: 'Test description',
    phone_number: '+254 700 000 000',
  }),
  fetchProduct: vi.fn(),
  fetchProducts: vi.fn(),
  createProduct: vi.fn(),
  updateProduct: vi.fn(),
  formatKes: (n) => `KSh ${n}`,
}));

describe('App routing', () => {
  it('shows the home page at /', async () => {
    render(
      <MemoryRouter initialEntries={['/']}>
        <App />
      </MemoryRouter>,
    );

    expect(await screen.findByText(/Welcome to/i)).toBeInTheDocument();
    expect(screen.getByRole('link', { name: /Products/i })).toBeInTheDocument();
  });

  it('shows the products page at /products', async () => {
    render(
      <MemoryRouter initialEntries={['/products']}>
        <App />
      </MemoryRouter>,
    );

    expect(await screen.findByRole('heading', { name: /Our collection/i })).toBeInTheDocument();
  });
});
