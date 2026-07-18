import React from 'react';
import { render, screen, fireEvent } from '@testing-library/react';
import { MemoryRouter } from 'react-router-dom';

jest.mock('../context/ParticipantContext', () => ({
  useParticipantes: () => ({
    addParticipante: jest.fn(),
    editParticipante: jest.fn(),
  }),
}));

jest.mock('../api/participanteService', () => ({
  getParticipanteById: jest.fn(),
}));

import ParticipantForm from '../pages/ParticipantForm';

describe('ParticipantForm', () => {
  const renderForm = () =>
    render(
      <MemoryRouter>
        <ParticipantForm />
      </MemoryRouter>
    );

  test('renderiza el formulario de nuevo participante', () => {
    renderForm();
    expect(screen.getByText(/Nuevo Participante/i)).toBeInTheDocument();
  });

  test('muestra error de validación en nombre vacío', async () => {
    renderForm();
    fireEvent.click(screen.getByRole('button', { name: /Registrar Participante/i }));
    expect(await screen.findByText(/El nombre es requerido/i)).toBeInTheDocument();
  });

  test('valida formato de correo electrónico', async () => {
    renderForm();
    const emailInput = screen.getByPlaceholderText(/correo@universidad/i);
    fireEvent.change(emailInput, { target: { value: 'invalido' } });
    fireEvent.click(screen.getByRole('button', { name: /Registrar Participante/i }));
    expect(await screen.findByText(/El correo no es válido/i)).toBeInTheDocument();
  });

  test('el campo código acepta entrada del usuario', () => {
    renderForm();
    const input = screen.getByPlaceholderText(/IS-2023-001/i);
    fireEvent.change(input, { target: { value: 'CC-2024-010' } });
    expect(input.value).toBe('CC-2024-010');
  });

  test('botón cancelar está presente y es clickeable', () => {
    renderForm();
    const cancelBtn = screen.getByRole('button', { name: /Cancelar/i });
    expect(cancelBtn).toBeInTheDocument();
    fireEvent.click(cancelBtn);
  });
});
