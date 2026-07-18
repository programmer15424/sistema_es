import { createContext, useContext, useState, useCallback } from 'react';
import {
  getParticipantes,
  createParticipante,
  updateParticipante,
  deleteParticipante,
} from '../api/participanteService';

const ParticipantContext = createContext();

export function ParticipantProvider({ children }) {
  const [participantes, setParticipantes] = useState([]);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState(null);

  const fetchParticipantes = useCallback(async () => {
    setLoading(true);
    setError(null);
    try {
      const { data } = await getParticipantes();
      setParticipantes(data);
    } catch {
      setError('Error al cargar los participantes');
    } finally {
      setLoading(false);
    }
  }, []);

  const addParticipante = async (data) => {
    const res = await createParticipante(data);
    setParticipantes((prev) => [...prev, res.data]);
    return res.data;
  };

  const editParticipante = async (id, data) => {
    const res = await updateParticipante(id, data);
    setParticipantes((prev) => prev.map((p) => (p.id === id ? res.data : p)));
    return res.data;
  };

  const removeParticipante = async (id) => {
    await deleteParticipante(id);
    setParticipantes((prev) => prev.filter((p) => p.id !== id));
  };

  return (
    <ParticipantContext.Provider
      value={{
        participantes,
        loading,
        error,
        fetchParticipantes,
        addParticipante,
        editParticipante,
        removeParticipante,
      }}
    >
      {children}
    </ParticipantContext.Provider>
  );
}

export function useParticipantes() {
  return useContext(ParticipantContext);
}
