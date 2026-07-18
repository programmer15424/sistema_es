import React from 'react';
import { render, screen } from '@testing-library/react';
import EmptyState from '../components/EmptyState';

describe('EmptyState', () => {
  test('renderiza título correctamente', () => {
    render(<EmptyState title="No hay eventos" />);
    expect(screen.getByText('No hay eventos')).toBeInTheDocument();
  });

  test('renderiza subtítulo cuando se provee', () => {
    render(<EmptyState title="Sin datos" subtitle="Intenta más tarde" />);
    expect(screen.getByText('Intenta más tarde')).toBeInTheDocument();
  });

  test('renderiza ícono por defecto', () => {
    render(<EmptyState title="Vacío" />);
    expect(screen.getByText('📭')).toBeInTheDocument();
  });

  test('renderiza ícono personalizado', () => {
    render(<EmptyState icon="🎤" title="Sin conferencias" />);
    expect(screen.getByText('🎤')).toBeInTheDocument();
  });
});
