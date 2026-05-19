import { render, screen } from '@testing-library/react';
import userEvent from '@testing-library/user-event';
import { describe, expect, it, vi } from 'vitest';
import CategoryFilter from '../components/CategoryFilter';

describe('CategoryFilter', () => {
  it('calls onSelect when a category pill is clicked', async () => {
    const user = userEvent.setup();
    const onSelect = vi.fn();

    render(
      <CategoryFilter
        categories={['Textiles', 'Kitchen']}
        selectedCategory="all"
        onSelect={onSelect}
      />,
    );

    await user.click(screen.getByRole('button', { name: 'Textiles' }));
    expect(onSelect).toHaveBeenCalledWith('Textiles');
  });
});
