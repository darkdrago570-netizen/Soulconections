import { useState } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { Calendar, MapPin, Clock, Users, Plus, X, Coffee, PartyPopper, MessageSquare, Heart } from 'lucide-react';
import { Meetup } from '../types';
import { cn } from '../lib/utils';
import { useLanguage } from '../context/LanguageContext';

const MOCK_MEETUPS: Meetup[] = [
  {
    id: 'm1',
    title: 'Café Tech e Networking',
    location: 'Café Majestic, Porto',
    dateTime: '2024-05-01T10:00:00',
    description: 'Vamos falar sobre vibes tech e o futuro da Aura enquanto bebemos um café clássico.',
    creatorId: 'user-1',
    attendeesCount: 5,
    category: 'coffee'
  },
  {
    id: 'm2',
    title: 'Pôr do Sol no Jardim',
    location: 'Jardim do Morro, Gaia',
    dateTime: '2024-05-01T18:30:00',
    description: 'Encontro informal para conhecer novas pessoas e ver o pôr do sol mais bonito do Porto.',
    creatorId: 'user-2',
    attendeesCount: 12,
    category: 'social'
  }
];

export function Meetups() {
  const { language, t } = useLanguage();
  const [meetups, setMeetups] = useState<Meetup[]>(MOCK_MEETUPS);
  const [showCreate, setShowCreate] = useState(false);
  const [newMeetup, setNewMeetup] = useState<Partial<Meetup>>({
    category: 'social',
    title: '',
    location: '',
    dateTime: '',
    description: ''
  });

  const handleCreate = () => {
    if (!newMeetup.title || !newMeetup.dateTime) return;
    
    const meetup: Meetup = {
      id: Math.random().toString(36).substr(2, 9),
      title: newMeetup.title || '',
      location: newMeetup.location || 'Local a definir',
      dateTime: newMeetup.dateTime || '',
      description: newMeetup.description || '',
      creatorId: 'current-user',
      attendeesCount: 1,
      category: newMeetup.category as any || 'social'
    };
    
    setMeetups([meetup, ...meetups]);
    setShowCreate(false);
    setNewMeetup({ category: 'social', title: '', location: '', dateTime: '', description: '' });
  };

  const getCategoryIcon = (cat: string) => {
    switch(cat) {
      case 'coffee': return <Coffee size={18} />;
      case 'party': return <PartyPopper size={18} />;
      case 'tech': return <MessageSquare size={18} />;
      default: return <Heart size={18} />;
    }
  };

  return (
    <div className="space-y-10 pb-24">
      <div className="flex justify-between items-end px-2">
        <motion.div
          initial={{ opacity: 0, x: -20 }}
          animate={{ opacity: 1, x: 0 }}
        >
          <h1 className="text-5xl font-black text-teal-500 dark:text-teal-400 tracking-tighter italic">{t('meetups.title')}</h1>
          <p className="text-slate-500 dark:text-slate-400 font-bold text-xs mt-2 tracking-wide uppercase opacity-70">{t('meetups.subtitle')}</p>
        </motion.div>
        <button 
          onClick={() => setShowCreate(true)}
          className="p-4 bg-teal-500 text-white rounded-3xl shadow-xl hover:bg-teal-600 transition-all active:scale-90 ring-4 ring-teal-500/20"
        >
          <Plus size={26} strokeWidth={3} />
        </button>
      </div>

      <div className="space-y-6">
        <div className="flex items-center gap-2 text-slate-400 dark:text-slate-500 font-black text-[10px] tracking-[0.25em] uppercase px-2">
          <Calendar size={14} className="text-teal-400" /> 
          {t('meetups.upcoming')} ({meetups.length})
        </div>

        <div className="grid gap-6">
          {meetups.map((m, i) => (
            <motion.div
              key={m.id}
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: i * 0.1 }}
              className="aura-card !p-0 relative overflow-hidden group border border-white/20 dark:border-white/5 shadow-2xl"
            >
              <div className="absolute top-0 right-0 p-6 z-10">
                <div className="p-3 bg-white/80 dark:bg-black/40 backdrop-blur-md rounded-2xl text-teal-500 dark:text-teal-400 shadow-lg ring-1 ring-black/5 dark:ring-white/5">
                  {getCategoryIcon(m.category)}
                </div>
              </div>
              
              <div className="p-8 space-y-6">
                <div>
                  <h3 className="text-3xl font-black text-slate-800 dark:text-slate-100 uppercase tracking-tighter italic leading-none">{m.title}</h3>
                  <div className="flex flex-wrap gap-5 mt-5">
                    <div className="flex items-center gap-2 text-xs font-black text-slate-500 dark:text-slate-400 uppercase tracking-widest">
                      <div className="p-1.5 bg-rose-500/10 rounded-lg">
                        <MapPin size={14} className="text-rose-500" />
                      </div>
                      {m.location}
                    </div>
                    <div className="flex items-center gap-2 text-xs font-black text-slate-500 dark:text-slate-400 uppercase tracking-widest">
                      <div className="p-1.5 bg-teal-500/10 rounded-lg">
                        <Clock size={14} className="text-teal-500" />
                      </div>
                      {new Date(m.dateTime).toLocaleDateString(language === 'pt' ? 'pt-PT' : 'en-US', { day: '2-digit', month: 'short', hour: '2-digit', minute: '2-digit' })}
                    </div>
                  </div>
                </div>

                <p className="text-sm text-slate-600 dark:text-slate-300 leading-relaxed font-medium line-clamp-3">
                  {m.description}
                </p>

                <div className="flex items-center justify-between pt-6 border-t border-slate-100 dark:border-white/5">
                  <div className="flex items-center -space-x-3">
                    {[1, 2, 3].map(i => (
                      <div key={i} className="w-10 h-10 rounded-2xl border-2 border-white dark:border-[#121418] overflow-hidden bg-slate-200 shadow-md">
                        <img src={`https://i.pravatar.cc/100?u=${m.id}-${i}`} alt="user" referrerPolicy="no-referrer" className="w-full h-full object-cover" />
                      </div>
                    ))}
                    <span className="ml-5 text-[9px] font-black text-slate-400 dark:text-slate-500 uppercase tracking-[0.2em]">{m.attendeesCount - 3} {t('meetups.attending_suffix')}</span>
                  </div>
                  <button className="bg-slate-900 dark:bg-teal-500 text-white text-[10px] font-black px-8 py-3 rounded-2xl uppercase tracking-widest shadow-xl hover:scale-105 active:scale-95 transition-all ring-4 ring-teal-500/10">
                    {t('meetups.join')}
                  </button>
                </div>
              </div>
            </motion.div>
          ))}
        </div>
      </div>

      {/* Create Meetup Modal */}
      <AnimatePresence>
        {showCreate && (
          <>
            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              onClick={() => setShowCreate(false)}
              className="fixed inset-0 bg-black/60 dark:bg-black/80 backdrop-blur-sm z-50 px-4"
            />
            <motion.div
              initial={{ scale: 0.9, opacity: 0, y: 50 }}
              animate={{ scale: 1, opacity: 1, y: 0 }}
              exit={{ scale: 0.9, opacity: 0, y: 50 }}
              className="fixed inset-x-4 top-20 aura-card dark:bg-slate-900 z-[60] space-y-6 shadow-2xl overflow-y-auto max-h-[80vh]"
            >
              <div className="flex justify-between items-center">
                <h2 className="text-3xl font-black text-slate-800 dark:text-slate-100 uppercase tracking-tighter italic">{t('meetups.new')}</h2>
                <button onClick={() => setShowCreate(false)} className="p-2 text-slate-400"><X size={24} /></button>
              </div>

              <div className="space-y-4">
                <div className="space-y-2">
                  <label className="text-[10px] uppercase font-black text-slate-400 tracking-widest">{t('meetups.field_title')}</label>
                  <input 
                    type="text" 
                    placeholder={t('meetups.placeholder_title')}
                    className="w-full bg-slate-50 dark:bg-slate-800 border-2 border-amber-100 dark:border-slate-800 p-4 rounded-2xl focus:outline-none focus:border-teal-400 text-slate-800 dark:text-slate-100 font-bold"
                    value={newMeetup.title}
                    onChange={e => setNewMeetup({...newMeetup, title: e.target.value})}
                  />
                </div>

                <div className="space-y-2">
                  <label className="text-[10px] uppercase font-black text-slate-400 tracking-widest">{t('meetups.field_location')}</label>
                  <input 
                    type="text" 
                    placeholder={t('meetups.placeholder_location')}
                    className="w-full bg-slate-50 dark:bg-slate-800 border-2 border-amber-100 dark:border-slate-800 p-4 rounded-2xl focus:outline-none focus:border-teal-400 text-slate-800 dark:text-slate-100 font-bold"
                    value={newMeetup.location}
                    onChange={e => setNewMeetup({...newMeetup, location: e.target.value})}
                  />
                </div>

                <div className="space-y-2">
                  <label className="text-[10px] uppercase font-black text-slate-400 tracking-widest">{t('meetups.field_datetime')}</label>
                  <input 
                    type="datetime-local" 
                    className="w-full bg-slate-50 dark:bg-slate-800 border-2 border-amber-100 dark:border-slate-800 p-4 rounded-2xl focus:outline-none focus:border-teal-400 text-slate-800 dark:text-slate-100 font-bold"
                    value={newMeetup.dateTime}
                    onChange={e => setNewMeetup({...newMeetup, dateTime: e.target.value})}
                  />
                </div>

                <div className="space-y-2">
                  <label className="text-[10px] uppercase font-black text-slate-400 tracking-widest">{t('meetups.field_description')}</label>
                  <textarea 
                    placeholder={t('meetups.placeholder_description')}
                    className="w-full bg-slate-50 dark:bg-slate-800 border-2 border-amber-100 dark:border-slate-800 p-4 rounded-2xl focus:outline-none focus:border-teal-400 text-slate-800 dark:text-slate-100 font-bold h-24 resize-none"
                    value={newMeetup.description}
                    onChange={e => setNewMeetup({...newMeetup, description: e.target.value})}
                  />
                </div>

                <div className="space-y-2">
                  <label className="text-[10px] uppercase font-black text-slate-400 tracking-widest">{t('meetups.field_category')}</label>
                  <div className="grid grid-cols-2 gap-2">
                    {(['social', 'coffee', 'tech', 'party'] as const).map(cat => (
                      <button
                        key={cat}
                        onClick={() => setNewMeetup({...newMeetup, category: cat})}
                        className={cn(
                          "py-3 rounded-xl text-[10px] font-black uppercase transition-all flex items-center justify-center gap-2",
                          newMeetup.category === cat 
                            ? "bg-teal-500 text-white shadow-lg" 
                            : "bg-slate-100 dark:bg-slate-800 text-slate-400 dark:text-slate-500"
                        )}
                      >
                        {getCategoryIcon(cat)} {cat}
                      </button>
                    ))}
                  </div>
                </div>

                <button 
                  onClick={handleCreate}
                  className="w-full bg-slate-900 dark:bg-teal-500 text-white font-black py-5 rounded-2xl mt-4 shadow-xl uppercase tracking-[0.2em] text-xs hover:bg-black transition-all"
                >
                  {t('meetups.create_btn')}
                </button>
              </div>
            </motion.div>
          </>
        )}
      </AnimatePresence>
    </div>
  );
}
