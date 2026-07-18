import api from './axiosInstance';

export const createInscripcion = (data) => api.post('/inscripciones', data);
export const getInscripcionesByEvento = (eventoId) =>
  api.get(`/inscripciones?eventoId=${eventoId}`);
export const deleteInscripcion = (id) => api.delete(`/inscripciones/${id}`);
