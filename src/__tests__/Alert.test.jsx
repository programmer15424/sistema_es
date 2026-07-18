import React from 'react';
import { render, screen } from '@testing-library/react';
import Alert from '../components/Alert';

describe('Alert', () => {
  test('no renderiza cuando no hay mensaje', () => {
    const { container } = render(<Alert message="" type="danger" />);
    expect(container.firstChild).toBeNull();
  });

  test('renderiza mensaje de error', () => {
    render(<Alert type="danger" message="Ocurrió un error" />);
    expect(screen.getByText(/Ocurrió un error/i)).toBeInTheDocument();
  });

  test('renderiza mensaje de éxito', () => {
    render(<Alert type="success" message="Operación exitosa" />);
    expect(screen.getByText(/Operación exitosa/i)).toBeInTheDocument();
  });

  test('renderiza botón de cierre cuando se provee onClose', () => {
    const mockClose = jest.fn();
    render(<Alert type="info" message="Info" onClose={mockClose} />);
    const closeBtn = screen.getByLabelText('Cerrar');
    expect(closeBtn).toBeInTheDocument();
  });
});
