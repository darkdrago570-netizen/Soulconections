import { useState } from 'react';
import { Link } from 'react-router-dom';
import { motion } from 'motion/react';
import { Search, MessageSquare, ChevronRight, User, Shield } from 'lucide-react';
import { ChatRoom } from '../types';
import { cn } from '../lib/utils';
import { useLanguage } from '../context/LanguageContext';

const MOCK_CHATS: ChatRoom[] = [
  {
    id: 'chat-1',
    participants: ['user-1', 'current-user-id'],
    lastMessage: 'Ei! Estás por aqui também?',
    updatedAt: Date.now() - 1000 * 60 * 5,
  },
  {
    id: 'chat-2',
    participants: ['user-2', 'current-user-id'],
    lastMessage: 'Vi que gostas de Tech, estavas na conferência?',
    updatedAt: Date.now() - 1000 * 60 * 60,
  }
];

const MOCK_USER_DETAILS: Record<string, { name: string, avatar: string, status: 'available' | 'busy' | 'invisible' }> = {
  'user-1': { 
    name: 'Ana Silva', 
    avatar: 'https://images.unsplash.com/photo-1494790108377-be9c29b29330?w=100&h=100&fit=crop',
    status: 'available'
  },
  'user-2': { 
    name: 'Carlos Rocha', 
    avatar: 'https://images.unsplash.com/photo-1500648767791-00dcc994a43e?w=100&h=100&fit=crop',
    status: 'busy'
  },
};

export function ChatList() {
  const { t } = useLanguage();
  const [searchTerm, setSearchTerm] = useState('');
  const [statusFilter, setStatusFilter] = useState<'all' | 'available' | 'busy' | 'invisible'>('all');

  const filteredChats = MOCK_CHATS.filter(chat => {
    const otherId = chat.participants.find(p => p !== 'current-user-id') || '';
    const otherUser = MOCK_USER_DETAILS[otherId];
    
    const matchesSearch = otherUser.name.toLowerCase().includes(searchTerm.toLowerCase());
    const matchesStatus = statusFilter === 'all' || otherUser.status === statusFilter;
    
    return matchesSearch && matchesStatus;
  });

  return (
    <div className="space-y-6">
      <div>
        <h1 className="text-4xl font-black text-rose-500 dark:text-rose-400 tracking-tight">{t('chats.title')}</h1>
        <p className="text-slate-500 dark:text-slate-400 font-medium text-sm">{t('chats.subtitle')}</p>
      </div>

      <div className="space-y-4">
        <div className="relative">
          <Search className="absolute left-5 top-1/2 -translate-y-1/2 text-slate-300 dark:text-slate-600" size={18} />
          <input 
            type="text" 
            placeholder={t('chats.search')}
            value={searchTerm}
            onChange={(e) => setSearchTerm(e.target.value)}
            className="w-full bg-white dark:bg-slate-800 border-4 border-amber-100 dark:border-slate-800 py-4 pl-14 pr-6 rounded-[24px] focus:outline-none focus:border-rose-200 dark:focus:border-rose-900 text-slate-700 dark:text-slate-200 shadow-sm transition-all"
          />
        </div>

        <div className="flex gap-2 overflow-x-auto pb-2 mask-edge-fade scrollbar-hide">
          {(['all', 'available', 'busy', 'invisible'] as const).map((status) => (
            <button
              key={status}
              onClick={() => setStatusFilter(status)}
              className={cn(
                "px-5 py-2 rounded-2xl text-[10px] font-black uppercase tracking-widest whitespace-nowrap transition-all border-2",
                statusFilter === status 
                  ? "bg-rose-500 border-rose-500 text-white shadow-lg shadow-rose-500/20" 
                  : "bg-white dark:bg-slate-800 border-slate-100 dark:border-slate-700 text-slate-400"
              )}
            >
              {status === 'all' ? (t('profile.status_available') ? 'Todos' : 'All') : 
               status === 'available' ? 'Ativo' : 
               status === 'busy' ? 'Ocupado' : 'Invisível'}
            </button>
          ))}
        </div>
      </div>

      <div className="space-y-3 px-2">
        {filteredChats.map((chat) => {
          const otherId = chat.participants.find(p => p !== 'current-user-id') || '';
          const otherUser = MOCK_USER_DETAILS[otherId];
          
          return (
            <Link key={chat.id} to={`/chat/${chat.id}`}>
              <motion.div
                whileHover={{ scale: 1.02 }}
                whileTap={{ scale: 0.98 }}
                className="aura-card flex items-center gap-4 hover:border-rose-200 dark:hover:border-rose-900 transition-all"
              >
                  <div className="relative">
                    <div className="w-16 h-16 rounded-[20px] overflow-hidden border-2 border-amber-50 dark:border-slate-700">
                      <img 
                        src={otherUser.avatar} 
                        alt={otherUser.name} 
                        className="w-full h-full object-cover blur-md saturate-0 brightness-50" 
                        referrerPolicy="no-referrer"
                      />
                      <div className="absolute inset-0 flex items-center justify-center text-white/40">
                        <Shield size={16} />
                      </div>
                    </div>
                    <div className={cn(
                      "absolute -top-1 -right-1 w-5 h-5 rounded-full border-4 border-white dark:border-slate-800 shadow-md",
                      otherUser.status === 'available' ? 'bg-emerald-500 animate-pulse' : 
                      otherUser.status === 'busy' ? 'bg-amber-400' : 'bg-slate-300'
                    )} />
                  </div>
                <div className="flex-1 min-w-0">
                  <div className="flex justify-between items-baseline">
                    <h3 className="font-black text-slate-800 dark:text-slate-100 text-lg">{otherUser.name}</h3>
                    <span className={cn(
                      "text-[9px] uppercase font-black tracking-widest",
                      otherUser.status === 'available' ? 'text-emerald-500' : 
                      otherUser.status === 'busy' ? 'text-amber-500' : 'text-slate-400'
                    )}>
                      {otherUser.status === 'available' ? 'Ativo' : otherUser.status === 'busy' ? 'Ocupado' : 'Invisível'}
                    </span>
                  </div>
                  <p className="text-sm text-slate-400 dark:text-slate-500 font-medium truncate mt-1">{chat.lastMessage}</p>
                </div>
                <ChevronRight size={20} className="text-slate-200 dark:text-slate-700" />
              </motion.div>
            </Link>
          );
        })}

        {filteredChats.length === 0 && (
          <div className="text-center py-24 text-slate-200">
            <MessageSquare size={64} strokeWidth={1} className="mx-auto mb-6 text-rose-200 animate-float" />
            <p className="font-black text-xl text-slate-300">Nenhuma conversa encontrada.</p>
            <p className="text-[10px] font-black uppercase tracking-[0.2em] mt-4 text-rose-400">Tenta ajustar os filtros!</p>
          </div>
        )}
      </div>
    </div>
  );
}
