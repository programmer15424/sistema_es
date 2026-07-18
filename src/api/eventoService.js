import api from './axiosInstance';

export const getEventos = () => api.get('/eventos');
export const getEventoById = (id) => api.get(`/eventos/${id}`);
export const createEvento = (data) => api.post('/eventos', data);
export const updateEvento = (id, data) => api.put(`/eventos/${id}`, data);
export const deleteEvento = (id) => api.delete(`/eventos/${id}`);
export const getParticipantesByEvento = (id) => api.get(`/inscripciones?eventoId=${id}`);
