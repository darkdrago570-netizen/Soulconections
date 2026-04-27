import React, { createContext, useContext, useState, useCallback } from 'react';
import { DiscoveryNotification } from '../types';
import { motion, AnimatePresence } from 'motion/react';
import { Bell, Info, MessageCircle, UserCheck, Shield } from 'lucide-react';
import { cn } from '../lib/utils';

interface NotificationContextType {
  notifications: DiscoveryNotification[];
  addNotification: (notification: Omit<DiscoveryNotification, 'id' | 'timestamp'>) => void;
  removeNotification: (id: string) => void;
}

const NotificationContext = createContext<NotificationContextType | undefined>(undefined);

export function NotificationProvider({ children }: { children: React.ReactNode }) {
  const [notifications, setNotifications] = useState<DiscoveryNotification[]>([]);

  const addNotification = useCallback((n: Omit<DiscoveryNotification, 'id' | 'timestamp'>) => {
    const id = Math.random().toString(36).substr(2, 9);
    const newNotification = { ...n, id, timestamp: Date.now() };
    setNotifications(prev => [newNotification, ...prev]);

    // Auto-remove after 5 seconds
    setTimeout(() => {
      setNotifications(prev => prev.filter(item => item.id !== id));
    }, 5000);
  }, []);

  const removeNotification = useCallback((id: string) => {
    setNotifications(prev => prev.filter(item => item.id !== id));
  }, []);

  return (
    <NotificationContext.Provider value={{ notifications, addNotification, removeNotification }}>
      {children}
      <div className="fixed top-4 right-4 z-50 flex flex-col gap-2 w-80">
        <AnimatePresence>
          {notifications.map((n) => (
            <motion.div
              key={n.id}
              initial={{ opacity: 0, x: 50, scale: 0.9 }}
              animate={{ opacity: 1, x: 0, scale: 1 }}
              exit={{ opacity: 0, scale: 0.9, transition: { duration: 0.2 } }}
              className="bg-white p-4 rounded-3xl shadow-2xl flex items-start gap-3 border-2 border-amber-100"
            >
              <div className="flex-shrink-0">
                {n.avatarUrl ? (
                  <img src={n.avatarUrl} alt={n.title} className="w-12 h-12 rounded-2xl object-cover border-2 border-amber-50" />
                ) : (
                  <div className="p-2 bg-rose-100 rounded-2xl text-rose-500">
                    {n.type === 'nearby' && <Bell size={18} />}
                    {n.type === 'request' && <MessageCircle size={18} />}
                    {n.type === 'availability' && <UserCheck size={18} />}
                    {n.type === 'permission' && <Shield size={18} />}
                  </div>
                )}
              </div>
              <div className="flex-1">
                <h4 className="font-black text-sm text-slate-800">{n.title}</h4>
                <p className="text-xs text-slate-500 font-medium mb-3">{n.message}</p>
                {(n.onAccept || n.onDecline || n.onShareSocials) && (
                  <div className="flex flex-wrap gap-2">
                    {n.onAccept && (
                      <button 
                        onClick={() => { n.onAccept?.(); removeNotification(n.id); }}
                        className="bg-rose-500 text-white text-[10px] font-black px-4 py-1.5 rounded-xl shadow-sm hover:bg-rose-600"
                      >
                        Aceitar
                      </button>
                    )}
                    {n.onDecline && (
                      <button 
                        onClick={() => { n.onDecline?.(); removeNotification(n.id); }}
                        className={cn(
                          "bg-slate-100 text-slate-500 text-[10px] font-black px-4 py-1.5 rounded-xl hover:bg-slate-200",
                          n.onShareSocials && "bg-amber-50 text-amber-700"
                        )}
                      >
                        Recusar
                      </button>
                    )}
                    {n.onShareSocials && (
                      <button 
                        onClick={() => { n.onShareSocials?.(); removeNotification(n.id); }}
                        className="bg-teal-50 text-teal-700 text-[10px] font-black px-4 py-1.5 rounded-xl shadow-sm hover:bg-teal-100"
                      >
                        Partilhar Redes
                      </button>
                    )}
                  </div>
                )}
              </div>
              <button 
                onClick={() => removeNotification(n.id)}
                className="text-slate-300 hover:text-slate-500"
              >
                <Info size={14} />
              </button>
            </motion.div>
          ))}
        </AnimatePresence>
      </div>
    </NotificationContext.Provider>
  );
}

export function useNotifications() {
  const context = useContext(NotificationContext);
  if (context === undefined) {
    throw new Error('useNotifications must be used within a NotificationProvider');
  }
  return context;
}
