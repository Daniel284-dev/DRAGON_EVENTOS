import { useParams, useNavigate } from 'react-router-dom';
import { motion } from 'motion/react';
import { ArrowLeft, Heart, Share2, Calendar, MapPin, Verified, Zap, Info, Mail, Ticket, Train } from 'lucide-react';
import { MOCK_EVENTS } from '../constants';

export default function EventDetailScreen() {
  const { id } = useParams();
  const navigate = useNavigate();
  const event = MOCK_EVENTS.find(e => e.id === id);

  if (!event) return <div>Event not found</div>;

  return (
    <motion.div 
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      className="bg-background font-body text-on-background pb-32"
    >
      {/* Top Nav */}
      <nav className="fixed top-0 left-0 right-0 z-50 px-6 py-4 flex justify-between items-center bg-transparent">
        <button 
          onClick={() => navigate(-1)}
          className="w-12 h-12 flex items-center justify-center rounded-full bg-surface-container-lowest/80 glass-nav text-on-surface shadow-sm hover:scale-95 transition-transform"
        >
          <ArrowLeft className="w-6 h-6" />
        </button>
        <div className="flex gap-3">
          <button className="w-12 h-12 flex items-center justify-center rounded-full bg-surface-container-lowest/80 glass-nav text-on-surface shadow-sm hover:scale-95 transition-transform">
            <Heart className="w-6 h-6" />
          </button>
          <button className="w-12 h-12 flex items-center justify-center rounded-full bg-surface-container-lowest/80 glass-nav text-on-surface shadow-sm hover:scale-95 transition-transform">
            <Share2 className="w-6 h-6" />
          </button>
        </div>
      </nav>

      {/* Hero */}
      <section className="relative h-[530px] w-full overflow-hidden">
        <img 
          src={event.image} 
          alt={event.title}
          className="w-full h-full object-cover"
          referrerPolicy="no-referrer"
        />
        <div className="absolute inset-0 bg-gradient-to-t from-background via-transparent to-transparent" />
      </section>

      {/* Content */}
      <div className="px-6 -mt-32 relative z-10">
        <header className="bg-surface-container-lowest p-8 rounded-xl shadow-xl shadow-primary/5">
          <div className="flex flex-wrap gap-2 mb-4">
            <span className="px-4 py-1.5 rounded-md bg-secondary-container text-on-secondary-container text-[10px] font-bold uppercase tracking-widest">
              {event.category}
            </span>
            {event.isTrending && (
              <span className="px-4 py-1.5 rounded-md bg-tertiary-container/20 text-tertiary text-[10px] font-bold uppercase tracking-widest">
                Trending
              </span>
            )}
          </div>
          <h1 className="font-headline text-4xl md:text-5xl font-extrabold tracking-tight text-on-background mb-6 leading-none">
            {event.title}
          </h1>
          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            <div className="flex items-start gap-4">
              <div className="w-12 h-12 rounded-lg bg-surface-container-high flex items-center justify-center text-primary">
                <Calendar className="w-6 h-6" />
              </div>
              <div>
                <p className="text-on-surface font-semibold">{event.date}</p>
                <p className="text-on-surface-variant text-sm">{event.time} GMT</p>
              </div>
            </div>
            <div className="flex items-start gap-4">
              <div className="w-12 h-12 rounded-lg bg-surface-container-high flex items-center justify-center text-primary">
                <MapPin className="w-6 h-6" />
              </div>
              <div>
                <p className="text-on-surface font-semibold">{event.location}</p>
                <p className="text-on-surface-variant text-sm">{event.address}</p>
              </div>
            </div>
          </div>
        </header>

        <section className="mt-12 grid grid-cols-1 lg:grid-cols-3 gap-8">
          <div className="lg:col-span-2 space-y-12">
            <div className="space-y-6">
              <h2 className="font-headline text-2xl font-bold text-on-background">About this experience</h2>
              <div className="prose text-on-surface-variant leading-relaxed max-w-none">
                <p>{event.description}</p>
              </div>
              
              <div className="flex flex-wrap gap-3 mt-6">
                <div className="flex items-center gap-2 bg-surface-container-low px-4 py-2 rounded-lg border border-outline-variant/10">
                  <Verified className="w-4 h-4 text-primary" />
                  <span className="text-sm font-medium">Official Event</span>
                </div>
                <div className="flex items-center gap-2 bg-surface-container-low px-4 py-2 rounded-lg border border-outline-variant/10">
                  <Zap className="w-4 h-4 text-primary" />
                  <span className="text-sm font-medium">Fast Entry</span>
                </div>
                <div className="flex items-center gap-2 bg-surface-container-low px-4 py-2 rounded-lg border border-outline-variant/10">
                  <Info className="w-4 h-4 text-primary" />
                  <span className="text-sm font-medium">Age 18+</span>
                </div>
              </div>
            </div>

            {event.lineup && (
              <div className="space-y-6">
                <h2 className="font-headline text-2xl font-bold text-on-background">Curated Lineup</h2>
                <div className="grid grid-cols-2 sm:grid-cols-3 gap-4">
                  {event.lineup.map(artist => (
                    <div key={artist.name} className="group relative aspect-square overflow-hidden rounded-lg bg-surface-container-high">
                      <img 
                        src={artist.image} 
                        alt={artist.name}
                        className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-500"
                        referrerPolicy="no-referrer"
                      />
                      <div className="absolute bottom-0 left-0 right-0 p-4 bg-gradient-to-t from-on-background/80 to-transparent">
                        <p className="text-on-primary font-bold text-sm">{artist.name}</p>
                      </div>
                    </div>
                  ))}
                </div>
              </div>
            )}
          </div>

          <div className="space-y-8">
            <div className="bg-surface-container-low p-6 rounded-xl space-y-6">
              <div className="flex items-center justify-between">
                <h3 className="font-headline font-bold text-lg">Location</h3>
                <button className="text-primary text-sm font-bold flex items-center gap-1">
                  Get Directions <Share2 className="w-4 h-4" />
                </button>
              </div>
              <div className="h-48 rounded-lg overflow-hidden relative bg-surface-container-high">
                <div className="absolute inset-0 flex items-center justify-center">
                  <div className="w-12 h-12 bg-primary/20 rounded-full animate-pulse flex items-center justify-center">
                    <MapPin className="w-8 h-8 text-primary fill-current" />
                  </div>
                </div>
              </div>
              <div className="space-y-4">
                <div className="flex gap-4">
                  <Train className="w-5 h-5 text-on-surface-variant" />
                  <p className="text-sm text-on-surface-variant">Cannon Street Station (2 min walk)</p>
                </div>
                <div className="flex gap-4">
                  <Info className="w-5 h-5 text-on-surface-variant" />
                  <p className="text-sm text-on-surface-variant">Parking is limited, public transport is recommended.</p>
                </div>
              </div>
            </div>

            <div className="bg-surface-container-high/50 p-6 rounded-xl flex items-center gap-4">
              <div className="w-14 h-14 rounded-full overflow-hidden border-2 border-primary-container">
                <img 
                  src="https://lh3.googleusercontent.com/aida-public/AB6AXuAw9Co5ldVsrMfc-rrljm-dvI3naVMztA0E8CuSVxR8f_dx7S6yxhr7ZWIXkAtLzauc9szWLcuCs-l6X4Fl9frn9W6d7x4Fss0D-_b7CX1wp0yijGN8F6Hkw_iw4kWJaLcWTVbxjhwt25MnAOl0WiuyWhSwLgmGMIX68oze0yb2CXqtnjS7HogAaI_ukhVc_UebDL0tjJM2eHHmgWkQX5GxSHh2CdWxZ4kdlinQlN--sQzdp_-Hj49q_JT7yLiNWCPbBTfG_2U04qAc" 
                  alt="Organizer"
                  className="w-full h-full object-cover"
                  referrerPolicy="no-referrer"
                />
              </div>
              <div className="flex-1">
                <p className="text-[10px] font-bold uppercase tracking-widest text-on-surface-variant">Organized by</p>
                <p className="text-on-surface font-bold">Electric Dreams Collective</p>
              </div>
              <button className="w-10 h-10 flex items-center justify-center rounded-full bg-surface-container-lowest text-primary hover:bg-primary hover:text-on-primary transition-colors">
                <Mail className="w-5 h-5" />
              </button>
            </div>
          </div>
        </section>
      </div>

      {/* Bottom Bar */}
      <footer className="fixed bottom-0 left-0 right-0 z-50 px-6 pb-10 pt-4 bg-surface-container-lowest/80 glass-nav border-t border-outline-variant/5">
        <div className="max-w-screen-lg mx-auto flex items-center justify-between gap-6">
          <div className="flex flex-col">
            <p className="text-xs text-on-surface-variant font-medium">Tickets from</p>
            <p className="text-2xl font-extrabold text-on-background">{event.price}</p>
          </div>
          <button className="flex-1 h-14 bg-gradient-to-r from-primary to-primary-container text-on-primary font-headline font-bold text-lg rounded-full shadow-lg shadow-primary/20 active:scale-95 transition-transform flex items-center justify-center gap-2">
            Buy Tickets
            <Ticket className="w-6 h-6" />
          </button>
        </div>
      </footer>
    </motion.div>
  );
}
