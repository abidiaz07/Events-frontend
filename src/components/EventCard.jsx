import { Link } from 'react-router-dom';
import { Calendar, MapPin, Users, Clock } from 'lucide-react';
import { format } from 'date-fns';
import { es } from 'date-fns/locale';

const EventCard = ({ event }) => {
  const startDate = new Date(event.startDate);
  const statusColors = {
    draft: 'bg-gray-100 text-gray-800',
    published: 'bg-green-100 text-green-800',
    cancelled: 'bg-red-100 text-red-800',
    completed: 'bg-blue-100 text-blue-800',
  };

  const statusLabels = {
    draft: 'Borrador',
    published: 'Publicado',
    cancelled: 'Cancelado',
    completed: 'Completado',
  };

  return (
    <Link to={`/events/${event._id}`} className="card hover:shadow-lg transition-shadow block">
      <div className="flex justify-between items-start mb-3">
        <div className="flex items-center space-x-2">
          {event.category && (
            <span
              className="px-3 py-1 rounded-full text-xs font-medium"
              style={{ backgroundColor: event.category.color + '20', color: event.category.color }}
            >
              {event.category.icon} {event.category.name}
            </span>
          )}
        </div>
        <span className={`px-2 py-1 rounded-full text-xs font-medium ${statusColors[event.status]}`}>
          {statusLabels[event.status]}
        </span>
      </div>

      <h3 className="text-xl font-bold text-gray-900 mb-2">{event.title}</h3>
      <p className="text-gray-600 text-sm mb-4 line-clamp-2">{event.description}</p>

      <div className="space-y-2 text-sm text-gray-600">
        <div className="flex items-center">
          <Calendar className="h-4 w-4 mr-2 text-primary-600" />
          <span>{format(startDate, "d 'de' MMMM, yyyy", { locale: es })}</span>
        </div>
        <div className="flex items-center">
          <Clock className="h-4 w-4 mr-2 text-primary-600" />
          <span>{format(startDate, 'HH:mm')} hs</span>
        </div>
        {event.location && (
          <div className="flex items-center">
            <MapPin className="h-4 w-4 mr-2 text-primary-600" />
            <span className="truncate">{event.location}</span>
          </div>
        )}
        {event.maxAttendees && (
          <div className="flex items-center">
            <Users className="h-4 w-4 mr-2 text-primary-600" />
            <span>
              {event.currentAttendees || 0} / {event.maxAttendees} asistentes
            </span>
          </div>
        )}
      </div>

      {event.price > 0 && (
        <div className="mt-4 pt-4 border-t border-gray-200">
          <span className="text-lg font-bold text-primary-600">
            ${event.price} {event.currency}
          </span>
        </div>
      )}
    </Link>
  );
};

export default EventCard;
