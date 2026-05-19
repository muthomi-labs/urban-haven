import { render, screen } from '@testing-library/react';
import { MemoryRouter } from 'react-router-dom';
import { describe, expect, it } from 'vitest';
import HomePage from '../pages/HomePage';
import { ProductProvider } from "../context/ProductContext";

const mockStore = {
  name: 'Urban Haven',
  tagline: 'Curated lifestyle essentials',
  description: 'A boutique for modern living.',
};

describe('HomePage', () => {
  it('renders the Urban Haven welcome message', () => {
  render(
  <ProductProvider>
    <MemoryRouter>
      <HomePage store={mockStore} />
    </MemoryRouter>
  </ProductProvider>
);
    expect(screen.getByRole('heading', { level: 1 })).toHaveTextContent(
      /Urban Haven/i,
    );
    expect(screen.getByText(/Curated lifestyle essentials/i)).toBeInTheDocument();
    expect(screen.getByRole('link', { name: /Browse collection/i })).toHaveAttribute(
      'href',
      '/products',
    );
  });
});
