import React from 'react';
import { render, screen, fireEvent } from '@testing-library/react';
import { MemoryRouter } from 'react-router-dom';

jest.mock('../context/EventContext', () => ({
  useEventos: () => ({
    addEvento: jest.fn(),
    editEvento: jest.fn(),
  }),
}));

jest.mock('../api/eventoService', () => ({
  getEventoById: jest.fn(),
}));

import EventForm from '../pages/EventForm';

describe('EventForm', () => {
  const renderForm = () =>
    render(
      <MemoryRouter>
        <EventForm />
      </MemoryRouter>
    );

  test('renderiza el formulario de nuevo evento', () => {
    renderForm();
    expect(screen.getByText(/Nuevo Evento/i)).toBeInTheDocument();
  });

  test('muestra errores de validación cuando el formulario está vacío', async () => {
    renderForm();
    const submitBtn = screen.getByRole('button', { name: /Crear Evento/i });
    fireEvent.click(submitBtn);
    expect(await screen.findByText(/El nombre es requerido/i)).toBeInTheDocument();
  });

  test('el campo nombre acepta input del usuario', () => {
    renderForm();
    const input = screen.getByPlaceholderText(/Conferencia de Inteligencia/i);
    fireEvent.change(input, { target: { value: 'Nuevo taller' } });
    expect(input.value).toBe('Nuevo taller');
  });

  test('botón cancelar está presente', () => {
    renderForm();
    expect(screen.getByRole('button', { name: /Cancelar/i })).toBeInTheDocument();
  });

  test('selector de categoría tiene opciones', () => {
    const { container } = renderForm();
    const select = container.querySelector('#input-categoria');
    expect(select).toBeInTheDocument();
    expect(select.options.length).toBeGreaterThan(0);
  });
});
