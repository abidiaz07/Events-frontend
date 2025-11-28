import { useState, useEffect } from 'react';
import { Link } from 'react-router-dom';
import eventService from '../../services/eventService';
import categoryService from '../../services/categoryService';
import EventCard from '../../components/EventCard';
import Loading from '../../components/Loading';
import toast from 'react-hot-toast';
import { Plus, Search, Filter } from 'lucide-react';

const EventsList = () => {
  const [events, setEvents] = useState([]);
  const [categories, setCategories] = useState([]);
  const [loading, setLoading] = useState(true);
  const [filters, setFilters] = useState({
    search: '',
    category: '',
    status: 'published',
    upcoming: true,
  });

  useEffect(() => {
    loadCategories();
    loadEvents();
  }, [filters]);

  const loadCategories = async () => {
    try {
      const response = await categoryService.getActive();
      if (response.success) {
        setCategories(response.data);
      }
    } catch (error) {
      console.error('Error loading categories:', error);
    }
  };

  const loadEvents = async () => {
    setLoading(true);
    try {
      const params = {};
      if (filters.search) params.search = filters.search;
      if (filters.category) params.category = filters.category;
      if (filters.status) params.status = filters.status;
      if (filters.upcoming) params.upcoming = 'true';

      const response = await eventService.getAll(params);
      if (response.success) {
        setEvents(response.data.events || []);
      }
    } catch (error) {
      toast.error('Error al cargar eventos');
    } finally {
      setLoading(false);
    }
  };

  const handleFilterChange = (key, value) => {
    setFilters({ ...filters, [key]: value });
  };

  return (
    <div className="space-y-6">
      {/* Header */}
      <div className="flex justify-between items-center">
        <div>
          <h1 className="text-3xl font-bold text-gray-900">Eventos</h1>
          <p className="text-gray-600 mt-1">Descubre y participa en eventos increíbles</p>
        </div>
        <Link to="/events/create" className="btn btn-primary flex items-center">
          <Plus className="h-5 w-5 mr-2" />
          Crear Evento
        </Link>
      </div>

      {/* Filters */}
      <div className="card">
        <div className="grid md:grid-cols-4 gap-4">
          {/* Search */}
          <div className="md:col-span-2">
            <div className="relative">
              <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 h-5 w-5 text-gray-400" />
              <input
                type="text"
                placeholder="Buscar eventos..."
                className="input pl-10"
                value={filters.search}
                onChange={(e) => handleFilterChange('search', e.target.value)}
              />
            </div>
          </div>

          {/* Category Filter */}
          <div>
            <select
              className="input"
              value={filters.category}
              onChange={(e) => handleFilterChange('category', e.target.value)}
            >
              <option value="">Todas las categorías</option>
              {categories.map((cat) => (
                <option key={cat._id} value={cat._id}>
                  {cat.icon} {cat.name}
                </option>
              ))}
            </select>
          </div>

          {/* Status Filter */}
          <div>
            <select
              className="input"
              value={filters.status}
              onChange={(e) => handleFilterChange('status', e.target.value)}
            >
              <option value="">Todos los estados</option>
              <option value="published">Publicados</option>
              <option value="draft">Borradores</option>
              <option value="completed">Completados</option>
            </select>
          </div>
        </div>

        {/* Toggle Upcoming */}
        <div className="mt-4 flex items-center">
          <input
            type="checkbox"
            id="upcoming"
            checked={filters.upcoming}
            onChange={(e) => handleFilterChange('upcoming', e.target.checked)}
            className="h-4 w-4 text-primary-600 rounded"
          />
          <label htmlFor="upcoming" className="ml-2 text-sm text-gray-700">
            Solo eventos próximos
          </label>
        </div>
      </div>

      {/* Events Grid */}
      {loading ? (
        <Loading />
      ) : events.length === 0 ? (
        <div className="card text-center py-12">
          <Filter className="h-16 w-16 text-gray-400 mx-auto mb-4" />
          <h3 className="text-xl font-semibold text-gray-900 mb-2">No se encontraron eventos</h3>
          <p className="text-gray-600 mb-6">Intenta ajustar los filtros o crea un nuevo evento</p>
          <Link to="/events/create" className="btn btn-primary inline-flex items-center">
            <Plus className="h-5 w-5 mr-2" />
            Crear Evento
          </Link>
        </div>
      ) : (
        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
          {events.map((event) => (
            <EventCard key={event._id} event={event} />
          ))}
        </div>
      )}
    </div>
  );
};

export default EventsList;
