import api from './api';

const eventService = {
  // Obtener todos los eventos
  getAll: async (params = {}) => {
    const response = await api.get('/events', { params });
    return { success: response.data.ok, data: response.data.data };
  },

  // Obtener eventos próximos (filtra en el frontend)
  getUpcoming: async (params = {}) => {
    const response = await api.get('/events', { params });
    return { success: response.data.ok, data: response.data.data };
  },

  // Obtener evento por ID
  getById: async (id) => {
    const response = await api.get(`/events/${id}`);
    return { success: response.data.ok, data: response.data.data };
  },

  // Crear evento
  create: async (eventData) => {
    const response = await api.post('/events', eventData);
    return { success: response.data.ok, data: response.data.data, message: response.data.message };
  },

  // Actualizar evento
  update: async (id, eventData) => {
    const response = await api.put(`/events/${id}`, eventData);
    return { success: response.data.ok, data: response.data.data, message: response.data.message };
  },

  // Eliminar evento
  delete: async (id) => {
    const response = await api.delete(`/events/${id}`);
    return { success: response.data.ok, message: response.data.message };
  },

  // Registrarse en evento
  register: async (id) => {
    const response = await api.post(`/events/${id}/register`);
    return { success: response.data.ok, data: response.data.data, message: response.data.message };
  },

  // Cancelar registro
  unregister: async (id) => {
    const response = await api.delete(`/events/${id}/register`);
    return { success: response.data.ok, data: response.data.data, message: response.data.message };
  },

  // Obtener mis eventos organizados
  getMyEvents: async (params = {}) => {
    const response = await api.get('/events/my-events', { params });
    return { success: response.data.ok, data: response.data.data };
  },
};

export default eventService;
