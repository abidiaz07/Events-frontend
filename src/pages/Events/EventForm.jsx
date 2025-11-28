import { useState, useEffect } from 'react';
import { useNavigate, useParams } from 'react-router-dom';
import eventService from '../../services/eventService';
import categoryService from '../../services/categoryService';
import toast from 'react-hot-toast';
import { Save, ArrowLeft } from 'lucide-react';
import Loading from '../../components/Loading';

const EventForm = () => {
  const { id } = useParams();
  const navigate = useNavigate();
  const isEdit = !!id;

  const [loading, setLoading] = useState(isEdit);
  const [saving, setSaving] = useState(false);
  const [categories, setCategories] = useState([]);
  const [formData, setFormData] = useState({
    title: '',
    description: '',
    category: '',
    startDate: '',
    endDate: '',
    location: '',
    isOnline: false,
    meetingUrl: '',
    maxAttendees: '',
    price: 0,
    currency: 'USD',
    status: 'draft',
    tags: '',
  });

  useEffect(() => {
    loadCategories();
    if (isEdit) {
      loadEvent();
    }
  }, [id]);

  const loadCategories = async () => {
    try {
      const response = await categoryService.getActive();
      if (response.success) {
        setCategories(response.data);
      }
    } catch (error) {
      toast.error('Error al cargar categorías');
    }
  };

  const loadEvent = async () => {
    try {
      const response = await eventService.getById(id);
      if (response.success) {
        const event = response.data.event;
        setFormData({
          title: event.title,
          description: event.description,
          category: event.category._id,
          startDate: new Date(event.startDate).toISOString().slice(0, 16),
          endDate: new Date(event.endDate).toISOString().slice(0, 16),
          location: event.location || '',
          isOnline: event.isOnline,
          meetingUrl: event.meetingUrl || '',
          maxAttendees: event.maxAttendees || '',
          price: event.price,
          currency: event.currency,
          status: event.status,
          tags: event.tags?.join(', ') || '',
        });
      }
    } catch (error) {
      toast.error('Error al cargar evento');
      navigate('/events');
    } finally {
      setLoading(false);
    }
  };

  const handleChange = (e) => {
    const { name, value, type, checked } = e.target;
    setFormData({
      ...formData,
      [name]: type === 'checkbox' ? checked : value,
    });
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    setSaving(true);

    try {
      const data = {
        title: formData.title,
        description: formData.description,
        category: formData.category,
        startDate: new Date(formData.startDate).toISOString(),
        endDate: new Date(formData.endDate).toISOString(),
        isOnline: formData.isOnline,
        status: formData.status,
      };

      // Campos opcionales
      if (formData.location && !formData.isOnline) {
        data.location = formData.location;
      }
      if (formData.meetingUrl && formData.isOnline) {
        data.meetingUrl = formData.meetingUrl;
      }
      if (formData.maxAttendees) {
        data.maxAttendees = parseInt(formData.maxAttendees);
      }
      if (formData.price) {
        data.price = parseFloat(formData.price);
      }
      if (formData.currency) {
        data.currency = formData.currency;
      }
      if (formData.tags) {
        const tagsArray = formData.tags.split(',').map(t => t.trim()).filter(t => t);
        if (tagsArray.length > 0) {
          data.tags = tagsArray;
        }
      }

      const response = isEdit
        ? await eventService.update(id, data)
        : await eventService.create(data);

      if (response.success) {
        toast.success(isEdit ? 'Evento actualizado' : 'Evento creado');
        navigate('/events');
      }
    } catch (error) {
      const message = error.response?.data?.message || 'Error al guardar evento';
      const errors = error.response?.data?.errors;
      if (errors && errors.length > 0) {
        errors.forEach(err => toast.error(`${err.field}: ${err.message}`));
      } else {
        toast.error(message);
      }
    } finally {
      setSaving(false);
    }
  };

  if (loading) return <Loading />;

  return (
    <div className="max-w-3xl mx-auto">
      <button onClick={() => navigate('/events')} className="btn btn-secondary mb-6 flex items-center">
        <ArrowLeft className="h-4 w-4 mr-2" />
        Volver
      </button>

      <div className="card">
        <h1 className="text-3xl font-bold text-gray-900 mb-6">
          {isEdit ? 'Editar Evento' : 'Crear Nuevo Evento'}
        </h1>

        <form onSubmit={handleSubmit} className="space-y-6">
          <div>
            <label className="block text-sm font-medium text-gray-700 mb-2">
              Título *
            </label>
            <input
              type="text"
              name="title"
              required
              className="input"
              value={formData.title}
              onChange={handleChange}
            />
          </div>

          <div>
            <label className="block text-sm font-medium text-gray-700 mb-2">
              Descripción *
            </label>
            <textarea
              name="description"
              required
              rows={4}
              className="input"
              value={formData.description}
              onChange={handleChange}
            />
          </div>

          <div className="grid md:grid-cols-2 gap-4">
            <div>
              <label className="block text-sm font-medium text-gray-700 mb-2">
                Categoría *
              </label>
              <select
                name="category"
                required
                className="input"
                value={formData.category}
                onChange={handleChange}
              >
                <option value="">Seleccionar categoría</option>
                {categories.map((cat) => (
                  <option key={cat._id} value={cat._id}>
                    {cat.icon} {cat.name}
                  </option>
                ))}
              </select>
            </div>

            <div>
              <label className="block text-sm font-medium text-gray-700 mb-2">
                Estado
              </label>
              <select
                name="status"
                className="input"
                value={formData.status}
                onChange={handleChange}
              >
                <option value="draft">Borrador</option>
                <option value="published">Publicado</option>
              </select>
            </div>
          </div>

          <div className="grid md:grid-cols-2 gap-4">
            <div>
              <label className="block text-sm font-medium text-gray-700 mb-2">
                Fecha y Hora de Inicio *
              </label>
              <input
                type="datetime-local"
                name="startDate"
                required
                className="input"
                value={formData.startDate}
                onChange={handleChange}
              />
            </div>

            <div>
              <label className="block text-sm font-medium text-gray-700 mb-2">
                Fecha y Hora de Fin *
              </label>
              <input
                type="datetime-local"
                name="endDate"
                required
                className="input"
                value={formData.endDate}
                onChange={handleChange}
              />
            </div>
          </div>

          <div className="flex items-center">
            <input
              type="checkbox"
              name="isOnline"
              id="isOnline"
              checked={formData.isOnline}
              onChange={handleChange}
              className="h-4 w-4 text-primary-600 rounded"
            />
            <label htmlFor="isOnline" className="ml-2 text-sm text-gray-700">
              Evento online
            </label>
          </div>

          {formData.isOnline ? (
            <div>
              <label className="block text-sm font-medium text-gray-700 mb-2">
                URL de Reunión *
              </label>
              <input
                type="url"
                name="meetingUrl"
                required={formData.isOnline}
                className="input"
                placeholder="https://meet.google.com/..."
                value={formData.meetingUrl}
                onChange={handleChange}
              />
            </div>
          ) : (
            <div>
              <label className="block text-sm font-medium text-gray-700 mb-2">
                Ubicación
              </label>
              <input
                type="text"
                name="location"
                className="input"
                placeholder="Dirección del evento"
                value={formData.location}
                onChange={handleChange}
              />
            </div>
          )}

          <div className="grid md:grid-cols-3 gap-4">
            <div>
              <label className="block text-sm font-medium text-gray-700 mb-2">
                Máximo de Asistentes
              </label>
              <input
                type="number"
                name="maxAttendees"
                min="1"
                className="input"
                value={formData.maxAttendees}
                onChange={handleChange}
              />
            </div>

            <div>
              <label className="block text-sm font-medium text-gray-700 mb-2">
                Precio
              </label>
              <input
                type="number"
                name="price"
                min="0"
                step="0.01"
                className="input"
                value={formData.price}
                onChange={handleChange}
              />
            </div>

            <div>
              <label className="block text-sm font-medium text-gray-700 mb-2">
                Moneda
              </label>
              <select
                name="currency"
                className="input"
                value={formData.currency}
                onChange={handleChange}
              >
                <option value="USD">USD</option>
                <option value="EUR">EUR</option>
                <option value="ARS">ARS</option>
                <option value="MXN">MXN</option>
              </select>
            </div>
          </div>

          <div>
            <label className="block text-sm font-medium text-gray-700 mb-2">
              Tags (separados por coma)
            </label>
            <input
              type="text"
              name="tags"
              className="input"
              placeholder="react, javascript, workshop"
              value={formData.tags}
              onChange={handleChange}
            />
          </div>

          <div className="flex justify-end space-x-4">
            <button
              type="button"
              onClick={() => navigate('/events')}
              className="btn btn-secondary"
            >
              Cancelar
            </button>
            <button
              type="submit"
              disabled={saving}
              className="btn btn-primary flex items-center disabled:opacity-50"
            >
              <Save className="h-4 w-4 mr-2" />
              {saving ? 'Guardando...' : isEdit ? 'Actualizar' : 'Crear Evento'}
            </button>
          </div>
        </form>
      </div>
    </div>
  );
};

export default EventForm;
