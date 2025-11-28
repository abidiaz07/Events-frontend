import api from './api';

const authService = {
  // Registrar usuario
  register: async (userData) => {
    const response = await api.post('/auth/register', userData);
    return { success: response.data.ok, message: response.data.message };
  },

  // Login
  login: async (credentials) => {
    const response = await api.post('/auth/login', credentials);
    if (response.data.ok) {
      const { authorization_token, user } = response.data.data;
      localStorage.setItem('token', authorization_token);
      localStorage.setItem('user', JSON.stringify(user));
    }
    return { success: response.data.ok, data: response.data.data };
  },

  // Logout
  logout: () => {
    localStorage.removeItem('token');
    localStorage.removeItem('user');
  },

  // Verificar email (nota: el backend redirige, no devuelve JSON)
  verifyEmail: async (token) => {
    // El backend redirige a /login, así que esta función no se usa realmente
    // La verificación ocurre cuando el usuario hace clic en el link del email
    const response = await api.get(`/auth/verify-email/${token}`);
    return { success: response.data.ok };
  },

  // Obtener usuario actual del localStorage
  getCurrentUser: () => {
    const userStr = localStorage.getItem('user');
    return userStr ? JSON.parse(userStr) : null;
  },

  // Verificar si está autenticado
  isAuthenticated: () => {
    return !!localStorage.getItem('token');
  },
};

export default authService;
