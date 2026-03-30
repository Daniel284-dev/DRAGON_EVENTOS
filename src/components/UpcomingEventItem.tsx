import { Link } from 'react-router-dom';
import { ChevronRight, Calendar } from 'lucide-react';
import { Event } from '../types';

export default function UpcomingEventItem({ event, key }: { event: Event; key?: string | number }) {
  return (
    <Link 
      to={`/event/${event.id}`}
      className="flex gap-4 items-center bg-surface-container-low rounded-lg p-4 group transition-all hover:translate-x-1"
    >
      <div className="w-16 h-16 rounded-md overflow-hidden flex-shrink-0">
        <img 
          src={event.image} 
          alt={event.title}
          className="w-full h-full object-cover"
          referrerPolicy="no-referrer"
        />
      </div>
      <div className="flex-grow min-w-0">
        <h5 className="font-headline font-bold text-on-surface truncate">{event.title}</h5>
        <p className="text-on-surface-variant text-sm flex items-center gap-1">
          <Calendar className="w-3 h-3" />
          {event.date}, {event.time} • {event.location}
        </p>
      </div>
      <div className="flex-shrink-0">
        <div className="w-10 h-10 rounded-full border border-outline-variant flex items-center justify-center text-primary group-hover:bg-primary group-hover:text-on-primary transition-colors">
          <ChevronRight className="w-5 h-5" />
        </div>
      </div>
    </Link>
  );
}
