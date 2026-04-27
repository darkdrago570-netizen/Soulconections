import { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { Radar, Users, Filter, MapPin, Shield } from 'lucide-react';
import { UserProfile } from '../types';
import { useAuth } from '../context/AuthContext';
import { useNotifications } from '../context/NotificationContext';
import { cn } from '../lib/utils';
import { useLanguage } from '../context/LanguageContext';

const MOCK_NEARBY_USERS: UserProfile[] = [
  {
    id: 'user-1',
    name: 'Ana Silva',
    age: 24,
    bio: 'Amo café e discussões sobre design.',
    interests: ['Design', 'Coffee', 'Art'],
    avatarUrl: 'https://images.unsplash.com/photo-1494790108377-be9c29b29330?w=150&h=150&fit=crop',
    status: 'available',
    gender: 'Feminino',
    sexualOrientation: 'Heterossexual',
    preferences: { ageRange: [20, 30], interests: [] }
  },
  {
    id: 'user-2',
    name: 'Carlos Rocha',
    age: 28,
    bio: 'Desenvolvedor buscando novas amizades.',
    interests: ['Tech', 'Gaming', 'Music'],
    avatarUrl: 'https://images.unsplash.com/photo-1500648767791-00dcc994a43e?w=150&h=150&fit=crop',
    status: 'available',
    gender: 'Masculino',
    sexualOrientation: 'Heterossexual',
    preferences: { ageRange: [20, 35], interests: [] }
  },
  {
    id: 'user-3',
    name: 'Mariana Costa',
    age: 22,
    bio: 'Estudante de psicologia, adoro música ao vivo.',
    interests: ['Music', 'Psychology', 'Dancing'],
    avatarUrl: 'https://images.unsplash.com/photo-1534528741775-53994a69daeb?w=150&h=150&fit=crop',
    status: 'busy',
    gender: 'Feminino',
    sexualOrientation: 'Bissexual',
    preferences: { ageRange: [20, 30], interests: [] }
  }
];

export function Discovery() {
  const { user, updateProfile } = useAuth();
  const { t } = useLanguage();
  const { addNotification } = useNotifications();
  const [nearbyUsers, setNearbyUsers] = useState<UserProfile[]>([]);
  const [isScanning, setIsScanning] = useState(true);
  const [selectedUser, setSelectedUser] = useState<UserProfile | null>(null);
  const [showFilters, setShowFilters] = useState(false);
  const [authorizedUsers, setAuthorizedUsers] = useState<Set<string>>(new Set());

  const isInvisible = user?.status === 'invisible';

  useEffect(() => {
    if (isScanning && !isInvisible) {
      const timer = setTimeout(() => {
        const filtered = MOCK_NEARBY_USERS.filter(u => {
          if (!user) return true;
          const { ageRange, interests, preferredGenders, preferredOrientations } = user.preferences;
          const [min, max] = ageRange;
          
          const ageMatch = u.age >= min && u.age <= max;
          const interestMatch = interests.length === 0 || 
            u.interests.some(i => interests.includes(i));
          
          const genderMatch = !preferredGenders || preferredGenders.length === 0 || 
            (u.gender && preferredGenders.includes(u.gender));
          
          const orientationMatch = !preferredOrientations || preferredOrientations.length === 0 || 
            (u.sexualOrientation && preferredOrientations.includes(u.sexualOrientation));

          return ageMatch && interestMatch && genderMatch && orientationMatch;
        }).sort((a, b) => {
          // Prioritize by number of matching interests
          if (!user) return 0;
          const aMatch = a.interests.filter(i => user.preferences.interests.includes(i)).length;
          const bMatch = b.interests.filter(i => user.preferences.interests.includes(i)).length;
          return bMatch - aMatch;
        });
        
        setNearbyUsers(filtered);
        setIsScanning(false);
        
        if (filtered.length > 0) {
          addNotification({
            type: 'nearby',
            title: 'Novas Conexões!',
            message: `Encontramos ${filtered.length} pessoas com interesses similares por perto.`
          });

          // For each user found, ask for permission to show profile
          filtered.forEach(u => {
            addNotification({
              type: 'permission',
              title: `Autorizar ${u.name}?`,
              message: `Deseja mostrar o seu perfil e ver a fotografia de ${u.name}?`,
              userId: u.id,
              avatarUrl: u.avatarUrl,
              onAccept: () => {
                setAuthorizedUsers(prev => new Set(prev).add(u.id));
              },
              onDecline: () => {
                // Keep blurred
              },
              onShareSocials: () => {
                addNotification({
                  type: 'request',
                  title: 'Redes Partilhadas',
                  message: `Enviamos o teu Instagram e Twitter para ${u.name}.`,
                  avatarUrl: u.avatarUrl
                });
              }
            });
          });
        }
      }, 3000);
      return () => clearTimeout(timer);
    } else if (isInvisible && isScanning) {
      setIsScanning(false);
      setNearbyUsers([]);
    }
  }, [isScanning, user, addNotification, isInvisible]);

  useEffect(() => {
    if (!isScanning && nearbyUsers.length > 0 && !isInvisible) {
      const timer = setTimeout(() => {
        const index = Math.floor(Math.random() * nearbyUsers.length);
        const target = nearbyUsers[index];
        if (target.status === 'busy') {
          addNotification({
            type: 'availability',
            title: `${target.name} está disponível`,
            message: 'Agora você pode convidá-lo(a) para conversar!',
            avatarUrl: target.avatarUrl
          });
          setNearbyUsers(prev => prev.map((u, i) => i === index ? { ...u, status: 'available' } : u));
        }
      }, 10000);
      return () => clearTimeout(timer);
    }
  }, [isScanning, nearbyUsers, addNotification]);

  const handleConnect = (targetUser: UserProfile, type: 'chat' | 'person') => {
    setSelectedUser(null);
    addNotification({
      type: 'request',
      title: 'Pedido enviado',
      message: `Você pediu para ${type === 'chat' ? 'conversar via chat' : 'falar pessoalmente'} com ${targetUser.name}.`,
      avatarUrl: targetUser.avatarUrl
    });
  };

  return (
    <div className="space-y-10 pb-10">
      {/* Header */}
      <div className="flex justify-between items-end px-2">
        <motion.div 
          initial={{ opacity: 0, x: -20 }}
          animate={{ opacity: 1, x: 0 }}
        >
          <h1 className="text-5xl font-black text-rose-500 dark:text-rose-400 tracking-tighter italic">Soul</h1>
          <p className="text-slate-500 dark:text-slate-400 font-bold text-xs flex items-center gap-1.5 mt-2 tracking-wide">
            <MapPin size={14} className="text-rose-400" /> {t('discovery.location')}
          </p>
        </motion.div>
        <button 
          onClick={() => setShowFilters(!showFilters)}
          className={cn(
            "p-4 rounded-[28px] transition-all shadow-xl active:scale-90 border-2", 
            showFilters 
              ? "bg-rose-500 text-white border-rose-400" 
              : "bg-white/80 dark:bg-slate-800/80 backdrop-blur-lg text-slate-400 border-white/50 dark:border-white/5"
          )}
        >
          <Filter size={22} />
        </button>
      </div>

      {/* Hero / Radar */}
      <div className="relative aspect-square max-w-[340px] mx-auto flex items-center justify-center">
        <div className="absolute inset-0 border-2 border-rose-500/10 dark:border-rose-500/5 rounded-full animate-[ping_3s_linear_infinite]" />
        <div className="absolute inset-12 border-2 border-rose-500/20 dark:border-rose-500/10 rounded-full animate-[ping_4s_linear_infinite]" />
        <div className="absolute inset-24 border-2 border-rose-500/30 dark:border-rose-500/15 rounded-full" />
        
        <div className="relative z-10 p-10 rounded-full aura-glass shadow-[0_0_100px_rgba(244,63,94,0.15)] ring-4 ring-white/50 dark:ring-white/5">
          <Radar 
            size={72} 
            className={cn("text-rose-500", isScanning && "animate-[spin_4s_linear_infinite]")} 
          />
          {isScanning && (
            <div className="absolute inset-0 rounded-full border-t-4 border-rose-500/40 animate-spin" />
          )}
        </div>

        {isScanning && (
          <motion.div 
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            className="absolute -bottom-12 left-0 right-0 text-center"
          >
            <p className="text-[10px] font-black text-rose-500 dark:text-rose-400 uppercase tracking-[0.3em] animate-pulse">
              {t('discovery.scanning')}...
            </p>
            <div className="flex justify-center gap-1 mt-2">
              {[0, 1, 2].map((i) => (
                <motion.div
                  key={i}
                  animate={{ scale: [1, 1.5, 1], opacity: [0.3, 1, 0.3] }}
                  transition={{ repeat: Infinity, duration: 1, delay: i * 0.2 }}
                  className="w-1 h-1 bg-rose-500 rounded-full"
                />
              ))}
            </div>
          </motion.div>
        )}

        {!isScanning && !isInvisible && nearbyUsers.map((u, i) => {
          const angle = (i / nearbyUsers.length) * Math.PI * 2 + (Math.random() * 0.5);
          const radius = 100 + Math.random() * 40;
          const x = Math.cos(angle) * radius;
          const y = Math.sin(angle) * radius;
          
          return (
            <motion.div
              key={u.id}
              initial={{ scale: 0, opacity: 0 }}
              animate={{ scale: 1, opacity: 1, x, y }}
              transition={{ 
                type: "spring",
                stiffness: 100,
                delay: i * 0.2 
              }}
              className="absolute"
            >
              <div className={cn(
                "w-5 h-5 rounded-full shadow-[0_0_15px_rgba(244,63,94,0.4)] border-2 border-white dark:border-slate-800",
                authorizedUsers.has(u.id) ? "bg-rose-500 animate-pulse" : "bg-slate-300 dark:bg-slate-600"
              )} />
            </motion.div>
          );
        })}

        {isInvisible && (
          <div className="absolute inset-0 flex items-center justify-center">
            <motion.div 
              initial={{ opacity: 0, scale: 0.8 }}
              animate={{ opacity: 1, scale: 1 }}
              className="aura-card p-6 text-center max-w-[220px] z-20 border-rose-100/50"
            >
              <Shield size={36} className="mx-auto text-rose-500 mb-4" strokeWidth={3} />
              <p className="text-xs font-black text-slate-800 dark:text-slate-100 uppercase tracking-widest">{t('discovery.radar_disabled')}</p>
              <p className="text-[10px] text-slate-500 dark:text-slate-400 font-bold mt-2 leading-relaxed">{t('discovery.invisible_msg')}</p>
            </motion.div>
          </div>
        )}
      </div>

      {/* Search Button */}
      <div className="flex justify-center">
        <button 
          onClick={() => { setIsScanning(true); setNearbyUsers([]); setAuthorizedUsers(new Set()); }}
          disabled={isScanning || isInvisible}
          className="aura-button-primary px-12 py-5"
        >
          {isInvisible ? t('discovery.need_visibility') : isScanning ? t('discovery.scanning') : t('discovery.scan_btn')}
        </button>
      </div>

      {/* Discovered Users List */}
      <div className="space-y-6 pt-6">
        <div className="flex items-center justify-between px-2">
          <div className="flex items-center gap-2 text-slate-400 dark:text-slate-500 font-black text-[10px] tracking-[0.25em] uppercase">
            <Users size={16} className="text-rose-400" /> 
            {t('discovery.nearby_count')} {!isInvisible && `(${nearbyUsers.length})`}
          </div>
        </div>
        
        <div className="grid gap-5">
          <AnimatePresence mode="popLayout">
            {isScanning && !isInvisible && (
              [1, 2, 3].map((skeleton) => (
                <motion.div
                  key={`skeleton-${skeleton}`}
                  initial={{ opacity: 0 }}
                  animate={{ opacity: 1 }}
                  exit={{ opacity: 0 }}
                  className="aura-card !p-3 flex items-center gap-5 animate-pulse"
                >
                  <div className="w-24 h-24 rounded-[32px] bg-slate-200 dark:bg-slate-800 shrink-0" />
                  <div className="flex-1 space-y-3">
                    <div className="h-6 bg-slate-200 dark:bg-slate-800 rounded-lg w-2/3" />
                    <div className="h-4 bg-slate-100 dark:bg-slate-800/60 rounded-lg w-full" />
                    <div className="flex gap-2">
                      <div className="h-4 bg-slate-100 dark:bg-slate-800/60 rounded-md w-12" />
                      <div className="h-4 bg-slate-100 dark:bg-slate-800/60 rounded-md w-16" />
                    </div>
                  </div>
                </motion.div>
              ))
            )}
            {!isScanning && !isInvisible && nearbyUsers.map((item, i) => {
              const isAuthorized = authorizedUsers.has(item.id);
              return (
                <motion.div
                  key={item.id}
                  layout
                  initial={{ opacity: 0, x: -20 }}
                  animate={{ opacity: 1, x: 0 }}
                  exit={{ opacity: 0, scale: 0.95 }}
                  transition={{ delay: i * 0.1 }}
                  className="aura-card !p-3 flex items-center gap-5 cursor-pointer hover:border-rose-400/30 transition-all group overflow-hidden relative"
                  onClick={() => setSelectedUser(item)}
                >
                  <div className="absolute inset-0 bg-gradient-to-r from-rose-500/0 via-rose-500/[0.02] to-rose-500/0 opacity-0 group-hover:opacity-100 transition-opacity" />
                  
                  <div className="relative z-10 shrink-0">
                    <div className="w-24 h-24 rounded-[32px] overflow-hidden shadow-lg ring-1 ring-black/5 dark:ring-white/5">
                      <img 
                        src={item.avatarUrl} 
                        alt={item.name} 
                        className={cn(
                          "w-full h-full object-cover transition-all duration-1000 group-hover:scale-110",
                          !isAuthorized && "blur-2xl saturate-0 scale-125 brightness-75"
                        )} 
                        referrerPolicy="no-referrer"
                      />
                      {!isAuthorized && (
                        <div className="absolute inset-0 flex items-center justify-center text-white/40">
                          <Shield size={28} strokeWidth={2.5} />
                        </div>
                      )}
                    </div>
                    <div className={cn(
                      "absolute -bottom-1 -right-1 w-6 h-6 rounded-full border-4 border-white dark:border-[#121418]",
                      item.status === 'available' ? 'bg-emerald-500 animate-pulse' : 'bg-amber-400'
                    )} />
                  </div>
                  
                  <div className="flex-1 min-w-0 pr-2 z-10">
                    <div className="flex items-baseline gap-2 mb-1">
                      <h3 className="font-black text-2xl text-slate-800 dark:text-slate-100 tracking-tight">
                        {isAuthorized ? item.name : 'Utilizador'}
                      </h3>
                      {isAuthorized && <span className="text-slate-400 dark:text-slate-500 font-bold text-sm">{item.age}</span>}
                    </div>
                    <p className="text-xs text-slate-500 dark:text-slate-400 font-medium leading-relaxed line-clamp-2">
                      {isAuthorized ? item.bio : 'Autorização pendente para ver perfil'}
                    </p>
                    {isAuthorized && (
                      <div className="flex gap-1.5 mt-3">
                        {item.interests.slice(0, 2).map(interest => (
                          <span key={interest} className="text-[9px] font-black uppercase tracking-wider bg-slate-100 dark:bg-slate-800 px-2 py-1 rounded-lg text-slate-400 dark:text-slate-500">
                            {interest}
                          </span>
                        ))}
                      </div>
                    )}
                  </div>
                </motion.div>
              );
            })}
          </AnimatePresence>
        </div>
      </div>

      {/* User Selection Modal (Adjusted for privacy) */}
      <AnimatePresence>
        {selectedUser && (
          <>
            <motion.div 
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              onClick={() => setSelectedUser(null)}
              className="fixed inset-0 bg-black/60 dark:bg-black/80 backdrop-blur-sm z-50"
            />
            <motion.div
              initial={{ y: '100%' }}
              animate={{ y: 0 }}
              exit={{ y: '100%' }}
              className="fixed bottom-0 left-0 right-0 bg-white dark:bg-slate-900 rounded-t-[48px] p-10 z-[60] space-y-8 shadow-[0_-20px_60px_rgba(0,0,0,0.2)] border-t border-amber-50 dark:border-slate-800"
            >
              <div className="w-16 h-1.5 bg-slate-100 dark:bg-slate-800 rounded-full mx-auto -mt-4 mb-8" />
              
              <div className="flex flex-col items-center text-center gap-4">
                <div className="w-32 h-32 rounded-[40px] overflow-hidden shadow-2xl border-4 border-rose-50 dark:border-slate-800 relative ring-2 ring-rose-100 dark:ring-rose-900/30">
                  <img 
                    src={selectedUser.avatarUrl} 
                    alt={selectedUser.name} 
                    className={cn(
                      "w-full h-full object-cover transition-all duration-700",
                      !authorizedUsers.has(selectedUser.id) && "blur-2xl scale-125 saturate-50"
                    )} 
                    referrerPolicy="no-referrer"
                  />
                  {!authorizedUsers.has(selectedUser.id) && (
                    <div className="absolute inset-0 flex items-center justify-center">
                      <Shield size={40} className="text-rose-500/50" />
                    </div>
                  )}
                </div>
                <div>
                  <h2 className="text-3xl font-black text-slate-800 dark:text-slate-100">
                    {authorizedUsers.has(selectedUser.id) ? selectedUser.name : 'Utilizador Anónimo'}
                  </h2>
                  <p className="text-slate-500 dark:text-slate-400 font-medium mt-2">
                    {authorizedUsers.has(selectedUser.id) ? selectedUser.bio : 'O perfil está protegido até haver uma conexão autorizada.'}
                  </p>
                </div>
              </div>

              <div className="space-y-4">
                {authorizedUsers.has(selectedUser.id) ? (
                  <>
                    <button onClick={() => handleConnect(selectedUser, 'chat')} className="aura-button-primary w-full">Propor Chat Agora</button>
                    <button onClick={() => handleConnect(selectedUser, 'person')} className="aura-button-outline dark:bg-slate-800 dark:text-rose-400 dark:border-rose-900/30 w-full">Falar Pessoalmente</button>
                  </>
                ) : (
                  <button 
                    onClick={() => {
                      addNotification({
                        type: 'permission',
                        title: `Solicitar Conexão`,
                        message: `Deseja pedir a ${selectedUser.name} para revelar o perfil?`,
                        avatarUrl: selectedUser.avatarUrl,
                        onAccept: () => {
                           // Simulated auto-accept for demo
                           setAuthorizedUsers(prev => new Set(prev).add(selectedUser.id));
                        }
                      });
                      setSelectedUser(null);
                    }}
                    className="aura-button-primary w-full"
                  >
                    Solicitar Autorização
                  </button>
                )}
                
                <div className="pt-4 border-t border-slate-100 dark:border-slate-800">
                  <h4 className="text-[10px] uppercase tracking-widest text-slate-400 dark:text-slate-500 font-black text-center mb-4 italic">Intro Anónima</h4>
                  <textarea className="w-full bg-slate-50 dark:bg-slate-800/50 border-2 border-amber-100 dark:border-slate-800 rounded-2xl p-4 text-slate-600 dark:text-slate-300 placeholder:text-slate-300 dark:placeholder:text-slate-600 resize-none h-24 mb-4 focus:outline-none focus:border-rose-200 dark:focus:border-rose-900" placeholder="Aproxime-se com uma intro criativa..."></textarea>
                  <button className="w-full bg-teal-400 dark:bg-teal-500 text-white font-black py-3 rounded-xl shadow-lg uppercase tracking-wider text-xs active:scale-95 transition-all">ENVIAR INTRO GUARDADA</button>
                </div>
              </div>
            </motion.div>
          </>
        )}
      </AnimatePresence>

      {/* Filters Modal */}
      <AnimatePresence>
        {showFilters && (
          <motion.div
            initial={{ opacity: 0, scale: 0.9 }}
            animate={{ opacity: 1, scale: 1 }}
            exit={{ opacity: 0, scale: 0.9 }}
            className="fixed inset-x-4 top-24 aura-card dark:bg-slate-800 z-50 space-y-6 shadow-2xl max-h-[70vh] overflow-y-auto"
          >
            <h3 className="text-2xl font-black text-slate-800 dark:text-slate-100 italic uppercase tracking-tighter">Filtros Radar</h3>
            
            <div className="space-y-6">
              <div>
                <label className="text-[10px] uppercase tracking-[0.2em] text-rose-400 font-black block mb-3 pl-1">{t('profile.age_range')}</label>
                <div className="flex gap-4 items-center">
                  <input 
                    type="number" 
                    value={user?.preferences.ageRange[0]} 
                    onChange={(e) => {
                      if (user) updateProfile({ preferences: { ...user.preferences, ageRange: [parseInt(e.target.value), user.preferences.ageRange[1]] } });
                    }}
                    className="bg-slate-50 dark:bg-slate-900 border-2 border-slate-100 dark:border-slate-700 w-20 p-3 rounded-xl text-center font-bold text-slate-700 dark:text-slate-300" 
                  />
                  <span className="text-slate-300 dark:text-slate-600 font-black">a</span>
                  <input 
                    type="number" 
                    value={user?.preferences.ageRange[1]} 
                    onChange={(e) => {
                      if (user) updateProfile({ preferences: { ...user.preferences, ageRange: [user.preferences.ageRange[0], parseInt(e.target.value)] } });
                    }}
                    className="bg-slate-50 dark:bg-slate-900 border-2 border-slate-100 dark:border-slate-700 w-20 p-3 rounded-xl text-center font-bold text-slate-700 dark:text-slate-300" 
                  />
                </div>
              </div>
              
              <div>
                <label className="text-[10px] uppercase tracking-[0.2em] text-rose-400 font-black block mb-3 pl-1">Interesses</label>
                <div className="flex flex-wrap gap-2">
                  {['Tech', 'Music', 'Design', 'Outdoors', 'Art', 'Coffee'].map(i => {
                    const isSelected = user?.preferences.interests.includes(i);
                    return (
                      <button 
                        key={i}
                        onClick={() => {
                          if (!user) return;
                          const newInterests = isSelected 
                            ? user.preferences.interests.filter(item => item !== i)
                            : [...user.preferences.interests, i];
                          updateProfile({ preferences: { ...user.preferences, interests: newInterests } });
                        }}
                        className={cn(
                          "text-[10px] px-4 py-2 rounded-xl border-2 transition-all font-black uppercase tracking-widest",
                          isSelected 
                            ? "bg-rose-500 border-rose-500 text-white shadow-lg shadow-rose-500/20" 
                            : "bg-white dark:bg-slate-900 border-slate-100 dark:border-slate-700 text-slate-400"
                        )}
                      >
                        {i}
                      </button>
                    );
                  })}
                </div>
              </div>

              <div>
                <label className="text-[10px] uppercase tracking-[0.2em] text-rose-400 font-black block mb-3 pl-1">{t('profile.pref_gender')}</label>
                <div className="flex flex-wrap gap-2">
                  {['Masculino', 'Feminino', 'Não-binário', 'Outro'].map(g => {
                    const isSelected = user?.preferences.preferredGenders?.includes(g);
                    return (
                      <button 
                        key={g}
                        onClick={() => {
                          if (!user) return;
                          const current = user.preferences.preferredGenders || [];
                          const next = isSelected 
                            ? current.filter(item => item !== g)
                            : [...current, g];
                          updateProfile({ preferences: { ...user.preferences, preferredGenders: next } });
                        }}
                        className={cn(
                          "text-[10px] px-4 py-2 rounded-xl border-2 transition-all font-black uppercase tracking-widest",
                          isSelected 
                            ? "bg-teal-500 border-teal-500 text-white shadow-lg shadow-teal-500/20" 
                            : "bg-white dark:bg-slate-900 border-slate-100 dark:border-slate-700 text-slate-400"
                        )}
                      >
                        {g}
                      </button>
                    );
                  })}
                </div>
              </div>

              <div>
                <label className="text-[10px] uppercase tracking-[0.2em] text-rose-400 font-black block mb-3 pl-1">{t('profile.pref_orientation')}</label>
                <div className="flex flex-wrap gap-2">
                  {['Heterossexual', 'Bissexual', 'Homossexual', 'Pansexual', 'Assexual'].map(o => {
                    const isSelected = user?.preferences.preferredOrientations?.includes(o);
                    return (
                      <button 
                        key={o}
                        onClick={() => {
                          if (!user) return;
                          const current = user.preferences.preferredOrientations || [];
                          const next = isSelected 
                            ? current.filter(item => item !== o)
                            : [...current, o];
                          updateProfile({ preferences: { ...user.preferences, preferredOrientations: next } });
                        }}
                        className={cn(
                          "text-[10px] px-4 py-2 rounded-xl border-2 transition-all font-black uppercase tracking-widest",
                          isSelected 
                            ? "bg-indigo-500 border-indigo-500 text-white shadow-lg shadow-indigo-500/20" 
                            : "bg-white dark:bg-slate-900 border-slate-100 dark:border-slate-700 text-slate-400"
                        )}
                      >
                        {o}
                      </button>
                    );
                  })}
                </div>
              </div>
            </div>

            <button 
              onClick={() => setShowFilters(false)}
              className="w-full bg-slate-900 dark:bg-rose-500 text-white font-black py-5 rounded-2xl mt-4 shadow-xl active:scale-95 transition-all uppercase tracking-[0.2em] text-[10px]"
            >
              Aplicar Filtros
            </button>
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
}
