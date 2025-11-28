import api from './api';

const categoryService = {
  // Obtener todas las categorías
  getAll: async (params = {}) => {
    const response = await api.get('/categories', { params });
    return { success: response.data.ok, data: response.data.data };
  },

  // Obtener categorías activas (usa getAll que ya filtra por isActive: true)
  getActive: async () => {
    const response = await api.get('/categories');
    return { success: response.data.ok, data: response.data.data.categories };
  },

  // Obtener categoría por ID
  getById: async (id) => {
    const response = await api.get(`/categories/${id}`);
    return { success: response.data.ok, data: response.data.data };
  },

  // Crear categoría
  create: async (categoryData) => {
    const response = await api.post('/categories', categoryData);
    return { success: response.data.ok, data: response.data.data, message: response.data.message };
  },

  // Actualizar categoría
  update: async (id, categoryData) => {
    const response = await api.put(`/categories/${id}`, categoryData);
    return { success: response.data.ok, data: response.data.data, message: response.data.message };
  },

  // Eliminar categoría
  delete: async (id) => {
    const response = await api.delete(`/categories/${id}`);
    return { success: response.data.ok, message: response.data.message };
  },
};

export default categoryService;
