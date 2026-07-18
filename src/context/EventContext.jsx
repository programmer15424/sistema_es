import { createContext, useContext, useState, useCallback } from 'react';
import {
  getEventos,
  createEvento,
  updateEvento,
  deleteEvento,
} from '../api/eventoService';

const EventContext = createContext();

export function EventProvider({ children }) {
  const [eventos, setEventos] = useState([]);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState(null);

  const fetchEventos = useCallback(async () => {
    setLoading(true);
    setError(null);
    try {
      const { data } = await getEventos();
      setEventos(data);
    } catch {
      setError('Error al cargar los eventos');
    } finally {
      setLoading(false);
    }
  }, []);

  const addEvento = async (data) => {
    const res = await createEvento(data);
    setEventos((prev) => [...prev, res.data]);
    return res.data;
  };

  const editEvento = async (id, data) => {
    const res = await updateEvento(id, data);
    setEventos((prev) => prev.map((e) => (e.id === id ? res.data : e)));
    return res.data;
  };

  const removeEvento = async (id) => {
    await deleteEvento(id);
    setEventos((prev) => prev.filter((e) => e.id !== id));
  };

  return (
    <EventContext.Provider
      value={{ eventos, loading, error, fetchEventos, addEvento, editEvento, removeEvento }}
    >
      {children}
    </EventContext.Provider>
  );
}

export function useEventos() {
  return useContext(EventContext);
}
