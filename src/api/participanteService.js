import api from './axiosInstance';

export const getParticipantes = () => api.get('/participantes');
export const getParticipanteById = (id) => api.get(`/participantes/${id}`);
export const createParticipante = (data) => api.post('/participantes', data);
export const updateParticipante = (id, data) => api.put(`/participantes/${id}`, data);
export const deleteParticipante = (id) => api.delete(`/participantes/${id}`);
