import { useState, useEffect } from 'react';
import { useParams, useNavigate, Link } from 'react-router-dom';
import { useAuth } from '../../context/AuthContext';
import eventService from '../../services/eventService';
import toast from 'react-hot-toast';
import { format } from 'date-fns';
import { es } from 'date-fns/locale';
import {
  Calendar,
  MapPin,
  Users,
  Clock,
  DollarSign,
  Edit,
  Trash2,
  UserPlus,
  UserMinus,
  ArrowLeft,
  ExternalLink,
} from 'lucide-react';
import Loading from '../../components/Loading';

const EventDetail = () => {
  const { id } = useParams();
  const navigate = useNavigate();
  const { user } = useAuth();
  const [event, setEvent] = useState(null);
  const [loading, setLoading] = useState(true);
  const [actionLoading, setActionLoading] = useState(false);

  useEffect(() => {
    loadEvent();
  }, [id]);

  const loadEvent = async () => {
    try {
      const response = await eventService.getById(id);
      if (response.success) {
        setEvent(response.data.event);
      }
    } catch (error) {
      toast.error('Error al cargar evento');
      navigate('/events');
    } finally {
      setLoading(false);
    }
  };

  const handleRegister = async () => {
    setActionLoading(true);
    try {
      const response = await eventService.register(id);
      if (response.success) {
        toast.success('¡Registrado exitosamente!');
        loadEvent();
      }
    } catch (error) {
      toast.error(error.response?.data?.message || 'Error al registrarse');
    } finally {
      setActionLoading(false);
    }
  };

  const handleUnregister = async () => {
    setActionLoading(true);
    try {
      const response = await eventService.unregister(id);
      if (response.success) {
        toast.success('Registro cancelado');
        loadEvent();
      }
    } catch (error) {
      toast.error('Error al cancelar registro');
    } finally {
      setActionLoading(false);
    }
  };

  const handleDelete = async () => {
    if (!window.confirm('¿Estás seguro de eliminar este evento?')) return;

    try {
      await eventService.delete(id);
      toast.success('Evento eliminado');
      navigate('/events');
    } catch (error) {
      toast.error('Error al eliminar evento');
    }
  };

  if (loading) return <Loading />;
  if (!event) return null;

  const isOrganizer = user && event.organizer._id === user.id;
  const isRegistered = event.attendees?.some((a) => a.user._id === user?.id);
  const startDate = new Date(event.startDate);
  const endDate = new Date(event.endDate);

  return (
    <div className="max-w-4xl mx-auto">
      <button onClick={() => navigate('/events')} className="btn btn-secondary mb-6 flex items-center">
        <ArrowLeft className="h-4 w-4 mr-2" />
        Volver
      </button>

      <div className="card">
        {/* Header */}
        <div className="flex justify-between items-start mb-6">
          <div className="flex-1">
            {event.category && (
              <span
                className="inline-block px-3 py-1 rounded-full text-sm font-medium mb-3"
                style={{ backgroundColor: event.category.color + '20', color: event.category.color }}
              >
                {event.category.icon} {event.category.name}
              </span>
            )}
            <h1 className="text-4xl font-bold text-gray-900 mb-2">{event.title}</h1>
            <p className="text-gray-600">Organizado por {event.organizer.name}</p>
          </div>

          {isOrganizer && (
            <div className="flex space-x-2">
              <Link to={`/events/${id}/edit`} className="btn btn-secondary">
                <Edit className="h-4 w-4" />
              </Link>
              <button onClick={handleDelete} className="btn btn-danger">
                <Trash2 className="h-4 w-4" />
              </button>
            </div>
          )}
        </div>

        {/* Description */}
        <div className="mb-8">
          <h2 className="text-xl font-semibold mb-3">Descripción</h2>
          <p className="text-gray-700 whitespace-pre-wrap">{event.description}</p>
        </div>

        {/* Details Grid */}
        <div className="grid md:grid-cols-2 gap-6 mb-8">
          <div className="space-y-4">
            <div className="flex items-start">
              <Calendar className="h-5 w-5 text-primary-600 mr-3 mt-1" />
              <div>
                <p className="font-medium">Fecha de Inicio</p>
                <p className="text-gray-600">
                  {format(startDate, "EEEE d 'de' MMMM, yyyy", { locale: es })}
                </p>
                <p className="text-gray-600">{format(startDate, 'HH:mm')} hs</p>
              </div>
            </div>

            <div className="flex items-start">
              <Clock className="h-5 w-5 text-primary-600 mr-3 mt-1" />
              <div>
                <p className="font-medium">Fecha de Fin</p>
                <p className="text-gray-600">
                  {format(endDate, "EEEE d 'de' MMMM, yyyy", { locale: es })}
                </p>
                <p className="text-gray-600">{format(endDate, 'HH:mm')} hs</p>
              </div>
            </div>

            {event.isOnline ? (
              <div className="flex items-start">
                <ExternalLink className="h-5 w-5 text-primary-600 mr-3 mt-1" />
                <div>
                  <p className="font-medium">Evento Online</p>
                  {event.meetingUrl && (
                    <a
                      href={event.meetingUrl}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="text-primary-600 hover:underline"
                    >
                      Unirse a la reunión
                    </a>
                  )}
                </div>
              </div>
            ) : event.location && (
              <div className="flex items-start">
                <MapPin className="h-5 w-5 text-primary-600 mr-3 mt-1" />
                <div>
                  <p className="font-medium">Ubicación</p>
                  <p className="text-gray-600">{event.location}</p>
                </div>
              </div>
            )}
          </div>

          <div className="space-y-4">
            {event.maxAttendees && (
              <div className="flex items-start">
                <Users className="h-5 w-5 text-primary-600 mr-3 mt-1" />
                <div>
                  <p className="font-medium">Asistentes</p>
                  <p className="text-gray-600">
                    {event.currentAttendees || 0} / {event.maxAttendees}
                  </p>
                  {event.isFull && <span className="text-red-600 text-sm">Evento lleno</span>}
                </div>
              </div>
            )}

            {event.price > 0 && (
              <div className="flex items-start">
                <DollarSign className="h-5 w-5 text-primary-600 mr-3 mt-1" />
                <div>
                  <p className="font-medium">Precio</p>
                  <p className="text-2xl font-bold text-primary-600">
                    ${event.price} {event.currency}
                  </p>
                </div>
              </div>
            )}

            {event.tags && event.tags.length > 0 && (
              <div>
                <p className="font-medium mb-2">Tags</p>
                <div className="flex flex-wrap gap-2">
                  {event.tags.map((tag, index) => (
                    <span
                      key={index}
                      className="px-3 py-1 bg-gray-100 text-gray-700 rounded-full text-sm"
                    >
                      #{tag}
                    </span>
                  ))}
                </div>
              </div>
            )}
          </div>
        </div>

        {/* Actions */}
        {!isOrganizer && event.status === 'published' && (
          <div className="border-t pt-6">
            {isRegistered ? (
              <button
                onClick={handleUnregister}
                disabled={actionLoading}
                className="btn btn-danger w-full md:w-auto flex items-center justify-center"
              >
                <UserMinus className="h-5 w-5 mr-2" />
                {actionLoading ? 'Procesando...' : 'Cancelar Registro'}
              </button>
            ) : (
              <button
                onClick={handleRegister}
                disabled={actionLoading || event.isFull}
                className="btn btn-primary w-full md:w-auto flex items-center justify-center disabled:opacity-50"
              >
                <UserPlus className="h-5 w-5 mr-2" />
                {actionLoading ? 'Procesando...' : event.isFull ? 'Evento Lleno' : 'Registrarse'}
              </button>
            )}
          </div>
        )}
      </div>
    </div>
  );
};

export default EventDetail;
