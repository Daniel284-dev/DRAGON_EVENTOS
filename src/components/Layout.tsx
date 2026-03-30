import React from 'react';
import { Link, useLocation } from 'react-router-dom';
import { Home, Compass, Ticket, User } from 'lucide-react';
import { cn } from '@/src/lib/utils';

export default function Layout({ children }: { children: React.ReactNode }) {
  const location = useLocation();

  const navItems = [
    { icon: Home, label: 'Home', path: '/' },
    { icon: Compass, label: 'Explore', path: '/explore' },
    { icon: Ticket, label: 'Tickets', path: '/tickets' },
    { icon: User, label: 'Profile', path: '/profile' },
  ];

  return (
    <div className="min-h-screen bg-background pb-32">
      {children}
      
      <nav className="fixed bottom-0 left-0 w-full flex justify-around items-center px-4 pb-8 pt-4 bg-white/80 dark:bg-slate-900/80 backdrop-blur-2xl rounded-t-[3rem] z-50 shadow-[0_-8px_32px_rgba(93,63,211,0.1)]">
        {navItems.map((item) => {
          const isActive = location.pathname === item.path;
          return (
            <Link
              key={item.label}
              to={item.path}
              className={cn(
                "flex flex-col items-center justify-center px-6 py-2 transition-all duration-300 ease-out",
                isActive 
                  ? "bg-surface-container-high text-secondary rounded-full scale-110" 
                  : "text-on-surface-variant hover:text-primary"
              )}
            >
              <item.icon className={cn("w-6 h-6 mb-1", isActive && "fill-current")} />
              <span className="font-body text-[10px] font-semibold uppercase tracking-widest">
                {item.label}
              </span>
            </Link>
          );
        })}
      </nav>
    </div>
  );
}
