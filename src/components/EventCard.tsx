import { Link } from 'react-router-dom';
import { Clock, MapPin } from 'lucide-react';
import { Event } from '../types';
import { cn } from '../lib/utils';

interface EventCardProps {
  key?: string | number;
  event: Event;
  variant?: 'large' | 'small';
}

export default function EventCard({ event, variant = 'small' }: EventCardProps) {
  if (variant === 'large') {
    return (
      <Link 
        to={`/event/${event.id}`}
        className="relative group aspect-[4/5] rounded-lg overflow-hidden md:col-span-2 block"
      >
        <img 
          src={event.image} 
          alt={event.title}
          className="absolute inset-0 w-full h-full object-cover transition-transform duration-700 group-hover:scale-110"
          referrerPolicy="no-referrer"
        />
        <div className="absolute inset-0 bg-gradient-to-t from-inverse-surface via-transparent to-transparent opacity-90" />
        
        {event.isLive && (
          <div className="absolute top-4 right-4 bg-white/20 backdrop-blur-md rounded-full px-4 py-1 flex items-center gap-1 border border-white/20">
            <span className="w-2 h-2 rounded-full bg-error animate-pulse" />
            <span className="text-white text-xs font-bold uppercase tracking-wider">Live Now</span>
          </div>
        )}

        <div className="absolute bottom-0 left-0 p-8 w-full">
          <div className="flex gap-2 mb-3">
            {event.tags.map(tag => (
              <span key={tag} className="bg-primary/90 text-on-primary text-[10px] font-bold px-3 py-1 rounded-full uppercase tracking-tighter">
                {tag}
              </span>
            ))}
          </div>
          <h4 className="font-headline text-3xl font-extrabold text-white mb-2 leading-none">
            {event.title}
          </h4>
          <div className="flex items-center gap-4 text-white/80 text-sm">
            <div className="flex items-center gap-1">
              <Clock className="w-4 h-4" />
              <span>{event.time}</span>
            </div>
            <div className="flex items-center gap-1">
              <MapPin className="w-4 h-4" />
              <span>{event.location}</span>
            </div>
          </div>
        </div>
      </Link>
    );
  }

  return (
    <Link 
      to={`/event/${event.id}`}
      className="bg-surface-container-high rounded-lg p-4 flex flex-col justify-between aspect-square group hover:bg-surface-container-highest transition-colors"
    >
      <div className="relative h-2/3 rounded-md overflow-hidden mb-4">
        <img 
          src={event.image} 
          alt={event.title}
          className="w-full h-full object-cover group-hover:scale-105 transition-transform"
          referrerPolicy="no-referrer"
        />
        <div className="absolute top-2 left-2 bg-secondary-container text-on-secondary-container text-[10px] font-bold px-2 py-1 rounded uppercase">
          {event.tags[0]}
        </div>
      </div>
      <div>
        <h5 className="font-headline font-bold text-on-surface truncate">{event.title}</h5>
        <p className="text-on-surface-variant text-xs mt-1">{event.location}, {event.time}</p>
      </div>
    </Link>
  );
}
