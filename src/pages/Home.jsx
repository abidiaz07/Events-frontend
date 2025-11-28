import { Link } from 'react-router-dom';
import { useAuth } from '../context/AuthContext';
import { Calendar, FolderOpen, Plus, TrendingUp } from 'lucide-react';

const Home = () => {
  const { isAuthenticated, user } = useAuth();

  return (
    <div className="space-y-8">
      {/* Hero Section */}
      <div className="text-center py-12">
        <h1 className="text-5xl font-bold text-gray-900 mb-4">
          Bienvenido a Events Manager
        </h1>
        <p className="text-xl text-gray-600 max-w-2xl mx-auto">
          {isAuthenticated
            ? `¡Hola ${user?.name}! Gestiona tus eventos y categorías de forma sencilla.`
            : 'La plataforma completa para gestionar y organizar tus eventos.'}
        </p>
      </div>

      {/* Features Grid */}
      <div className="grid md:grid-cols-3 gap-6">
        <div className="card text-center hover:shadow-lg transition-shadow">
          <Calendar className="h-12 w-12 text-primary-600 mx-auto mb-4" />
          <h3 className="text-xl font-semibold mb-2">Gestión de Eventos</h3>
          <p className="text-gray-600 mb-4">
            Crea, edita y administra eventos con facilidad
          </p>
          {isAuthenticated && (
            <Link to="/events" className="btn btn-primary">
              Ver Eventos
            </Link>
          )}
        </div>

        <div className="card text-center hover:shadow-lg transition-shadow">
          <FolderOpen className="h-12 w-12 text-primary-600 mx-auto mb-4" />
          <h3 className="text-xl font-semibold mb-2">Categorías</h3>
          <p className="text-gray-600 mb-4">
            Organiza tus eventos por categorías personalizadas
          </p>
          {isAuthenticated && (
            <Link to="/categories" className="btn btn-primary">
              Ver Categorías
            </Link>
          )}
        </div>

        <div className="card text-center hover:shadow-lg transition-shadow">
          <TrendingUp className="h-12 w-12 text-primary-600 mx-auto mb-4" />
          <h3 className="text-xl font-semibold mb-2">Estadísticas</h3>
          <p className="text-gray-600 mb-4">
            Visualiza métricas y estadísticas de tus eventos
          </p>
          {isAuthenticated && (
            <Link to="/profile" className="btn btn-primary">
              Ver Perfil
            </Link>
          )}
        </div>
      </div>

      {/* CTA Section */}
      {!isAuthenticated && (
        <div className="card bg-gradient-to-r from-primary-600 to-primary-700 text-white text-center">
          <h2 className="text-3xl font-bold mb-4">¿Listo para comenzar?</h2>
          <p className="text-lg mb-6">
            Regístrate ahora y comienza a gestionar tus eventos
          </p>
          <div className="flex justify-center space-x-4">
            <Link to="/register" className="btn bg-white text-primary-600 hover:bg-gray-100">
              Registrarse
            </Link>
            <Link to="/login" className="btn bg-primary-800 text-white hover:bg-primary-900">
              Iniciar Sesión
            </Link>
          </div>
        </div>
      )}

      {isAuthenticated && (
        <div className="card bg-primary-50 border-primary-200 text-center">
          <Plus className="h-12 w-12 text-primary-600 mx-auto mb-4" />
          <h2 className="text-2xl font-bold text-gray-900 mb-4">
            Crea tu primer evento
          </h2>
          <Link to="/events/create" className="btn btn-primary">
            Crear Evento
          </Link>
        </div>
      )}
    </div>
  );
};

export default Home;
