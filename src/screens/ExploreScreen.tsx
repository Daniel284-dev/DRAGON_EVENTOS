import { useState } from 'react';
import { motion } from 'motion/react';
import { Search, MapPin, Zap, Music, Utensils, Palette, Terminal, SlidersHorizontal } from 'lucide-react';
import { MOCK_EVENTS } from '../constants';
import { Category } from '../types';
import EventCard from '../components/EventCard';
import UpcomingEventItem from '../components/UpcomingEventItem';
import { cn } from '../lib/utils';

const CATEGORIES: { label: Category; icon: any }[] = [
  { label: 'All Events', icon: Zap },
  { label: 'Music', icon: Music },
  { label: 'Food', icon: Utensils },
  { label: 'Art', icon: Palette },
  { label: 'Tech', icon: Terminal },
];

export default function ExploreScreen() {
  const [activeCategory, setActiveCategory] = useState<Category>('All Events');

  const filteredEvents = MOCK_EVENTS.filter(e => 
    activeCategory === 'All Events' || e.category === activeCategory
  );

  const featuredEvent = MOCK_EVENTS.find(e => e.isLive) || MOCK_EVENTS[0];
  const otherFeatured = MOCK_EVENTS.filter(e => !e.isLive).slice(0, 2);
  const upcomingEvents = MOCK_EVENTS.slice(3);

  return (
    <motion.main 
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      className="pt-24 pb-32 px-6 max-w-2xl mx-auto"
    >
      {/* Top Header */}
      <header className="fixed top-0 left-0 right-0 z-50 bg-background/80 backdrop-blur-xl flex justify-between items-center px-6 py-4">
        <div className="flex items-center gap-2">
          <MapPin className="w-5 h-5 text-primary" />
          <h1 className="font-headline font-bold tracking-tight text-on-background text-lg">London, UK</h1>
        </div>
        <button className="w-10 h-10 rounded-full flex items-center justify-center hover:bg-surface-container-high transition-colors">
          <Search className="w-5 h-5 text-primary" />
        </button>
      </header>

      {/* Welcome Section */}
      <section className="mb-12">
        <h2 className="font-headline text-4xl font-extrabold tracking-tight mb-6 leading-tight">
          Find your <span className="text-primary italic">next spark.</span>
        </h2>
        <div className="relative group">
          <div className="absolute inset-y-0 left-4 flex items-center pointer-events-none">
            <Search className="w-5 h-5 text-outline" />
          </div>
          <input 
            className="w-full bg-surface-container-low border-none rounded-xl py-4 pl-12 pr-4 focus:ring-2 focus:ring-primary text-on-surface placeholder:text-on-surface-variant transition-all" 
            placeholder="Search events, vibes, artists..." 
            type="text"
          />
        </div>
      </section>

      {/* Categories */}
      <section className="mb-12">
        <div className="flex items-center justify-between mb-4">
          <h3 className="font-headline text-xl font-bold">Categories</h3>
          <button className="text-primary font-semibold text-sm">View All</button>
        </div>
        <div className="flex gap-3 overflow-x-auto hide-scrollbar -mx-6 px-6">
          {CATEGORIES.map((cat) => (
            <button 
              key={cat.label}
              onClick={() => setActiveCategory(cat.label)}
              className={cn(
                "flex items-center gap-2 px-6 py-3 rounded-md whitespace-nowrap transition-all",
                activeCategory === cat.label 
                  ? "bg-primary text-on-primary" 
                  : "bg-surface-variant text-on-surface-variant hover:bg-surface-container-high"
              )}
            >
              <cat.icon className="w-5 h-5" />
              <span className="font-body font-semibold text-sm">{cat.label}</span>
            </button>
          ))}
        </div>
      </section>

      {/* Featured Tonight */}
      <section className="mb-12">
        <h3 className="font-headline text-xl font-bold mb-6">Featured Tonight</h3>
        <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
          <EventCard event={featuredEvent} variant="large" />
          {otherFeatured.map(event => (
            <EventCard key={event.id} event={event} variant="small" />
          ))}
        </div>
      </section>

      {/* Upcoming */}
      <section className="mb-8">
        <h3 className="font-headline text-xl font-bold mb-6">Upcoming this week</h3>
        <div className="space-y-4">
          {upcomingEvents.map(event => (
            <UpcomingEventItem key={event.id} event={event} />
          ))}
        </div>
      </section>

      {/* FAB */}
      <div className="fixed bottom-32 right-6 z-40">
        <button className="w-14 h-14 bg-gradient-to-br from-primary to-primary-container text-on-primary rounded-full shadow-lg shadow-primary/30 flex items-center justify-center scale-100 active:scale-90 transition-transform">
          <SlidersHorizontal className="w-6 h-6" />
        </button>
      </div>
    </motion.main>
  );
}
