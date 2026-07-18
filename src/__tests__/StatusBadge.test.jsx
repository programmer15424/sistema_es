import React from 'react';
import { render, screen } from '@testing-library/react';
import StatusBadge from '../components/StatusBadge';

describe('StatusBadge', () => {
  test('renderiza estado Programado', () => {
    render(<StatusBadge status="Programado" />);
    expect(screen.getByText(/Programado/i)).toBeInTheDocument();
  });

  test('renderiza estado En curso', () => {
    render(<StatusBadge status="En curso" />);
    expect(screen.getByText(/En curso/i)).toBeInTheDocument();
  });

  test('renderiza estado Finalizado', () => {
    render(<StatusBadge status="Finalizado" />);
    expect(screen.getByText(/Finalizado/i)).toBeInTheDocument();
  });
});
