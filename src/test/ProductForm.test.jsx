import { render, screen, waitFor } from '@testing-library/react';
import userEvent from '@testing-library/user-event';
import { describe, expect, it, vi } from 'vitest';
import ProductForm from '../components/ProductForm';

const products = [
  {
    id: 1,
    name: 'Test Item',
    description: 'A test product',
    category: 'Kitchen',
    origin: 'Kenya',
    price: 1000,
    image: 'https://example.com/img.jpg',
    productType: 'simple',
    stock: 5,
  },
];

describe('ProductForm', () => {
  it('submits a new simple product with stock', async () => {
    const user = userEvent.setup();
    const onCreate = vi.fn().mockResolvedValue({ id: 2, name: 'New Mug' });

    render(
      <ProductForm products={products} onCreate={onCreate} onUpdate={vi.fn()} />,
    );

    await user.type(screen.getByLabelText(/^Name/i), 'New Mug');
    await user.type(screen.getByLabelText(/^Category/i), 'Kitchen');
    await user.type(screen.getByLabelText(/^Price/i), '1500');
    await user.type(screen.getByLabelText(/^Stock/i), '8');
    await user.type(screen.getByLabelText(/^Description/i), 'Handmade mug');

    await user.click(screen.getByRole('button', { name: /Add product/i }));

    await waitFor(() => {
      expect(onCreate).toHaveBeenCalledWith(
        expect.objectContaining({
          name: 'New Mug',
          price: 1500,
          stock: 8,
          productType: 'simple',
        }),
      );
    });
  });

  it('shows measurement fields when mattress is typed', async () => {
    const user = userEvent.setup();

    render(
      <ProductForm products={products} onCreate={vi.fn()} onUpdate={vi.fn()} />,
    );

    await user.type(
      screen.getByLabelText(/^Name/i),
      'Nairobi Memory Foam Mattress',
    );

    expect(screen.getByText(/Large homeware/i)).toBeInTheDocument();
    expect(screen.getByLabelText(/Length \(cm\)/i)).toBeInTheDocument();
    expect(screen.getByLabelText(/Material/i)).toBeInTheDocument();
    expect(screen.queryByLabelText(/Volume or weight/i)).not.toBeInTheDocument();
  });
});
