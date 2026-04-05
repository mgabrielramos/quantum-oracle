import React from 'react';
import { render, screen } from '@testing-library/react';
import { describe, expect, it, vi } from 'vitest';
import HomePage from '@/app/page';

describe('Home page', () => {
  it('renders title and draw button', async () => {
    vi.stubGlobal('fetch', vi.fn().mockResolvedValue({
      json: async () => ({ success: true, history: [] })
    }));

    render(<HomePage />);
    expect(screen.getByText(/Quantum Oracle/i)).toBeInTheDocument();
    expect(screen.getByRole('button', { name: /Sortear Arcano/i })).toBeInTheDocument();
  });
});
