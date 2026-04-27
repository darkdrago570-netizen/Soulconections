import { Link, useLocation } from 'react-router-dom';
import { Radar, MessageSquare, User, Calendar } from 'lucide-react';
import { cn } from '../lib/utils';
import { useLanguage } from '../context/LanguageContext';

export function Navigation() {
  const location = useLocation();
  const { t } = useLanguage();

  const navItems = [
    { path: '/', icon: Radar, label: t('nav.discovery') },
    { path: '/meetups', icon: Calendar, label: t('nav.meetups') },
    { path: '/chats', icon: MessageSquare, label: t('nav.chats') },
    { path: '/profile', icon: User, label: t('nav.profile') },
  ];

  return (
    <nav className="fixed bottom-6 left-1/2 -translate-x-1/2 w-[90%] max-w-sm aura-glass rounded-[40px] px-6 py-4 z-50 shadow-2xl">
      <div className="flex justify-between items-center text-slate-900 dark:text-slate-100">
        {navItems.map((item) => {
          const isActive = location.pathname === item.path;
          return (
            <Link
              key={item.path}
              to={item.path}
              className={cn(
                "flex flex-col items-center gap-1 transition-all relative py-1",
                isActive ? "text-rose-500 scale-110" : "text-slate-400 dark:text-slate-500 hover:text-slate-600 dark:hover:text-slate-300"
              )}
            >
              <item.icon size={isActive ? 28 : 24} strokeWidth={isActive ? 2.5 : 2} />
              <span className="text-[8px] font-black uppercase tracking-[0.2em]">{item.label}</span>
              {isActive && (
                <div className="absolute -bottom-1 w-1 h-1 bg-rose-500 rounded-full" />
              )}
            </Link>
          );
        })}
      </div>
    </nav>
  );
}
