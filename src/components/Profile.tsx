import { useState } from 'react';
import { useAuth } from '../context/AuthContext';
import { motion } from 'motion/react';
import { Camera, Shield, LogOut, Settings, Heart, Users, ChevronRight, Instagram, Twitter, Moon, Sun, User as UserIcon, Languages } from 'lucide-react';
import { cn } from '../lib/utils';
import { useTheme } from '../context/ThemeContext';
import { useLanguage } from '../context/LanguageContext';

export function Profile() {
  const { user, signOut, updateProfile } = useAuth();
  const { theme, toggleTheme } = useTheme();
  const { language, setLanguage, t } = useLanguage();
  const [isEditing, setIsEditing] = useState(false);

  if (!user) return null;

  return (
    <div className="space-y-8 pb-24">
      {/* Profile Header */}
      <div className="flex justify-between items-center px-4">
        <h1 className="text-3xl font-black text-slate-800 dark:text-slate-100 tracking-tighter uppercase italic">{t('profile.title')}</h1>
        <button 
          onClick={toggleTheme}
          className="p-3 bg-white dark:bg-slate-800 rounded-2xl shadow-sm border-2 border-amber-50 dark:border-slate-700 text-slate-600 dark:text-slate-300 transition-all active:scale-95"
        >
          {theme === 'light' ? <Moon size={20} /> : <Sun size={20} />}
        </button>
      </div>

      <div className="relative flex flex-col items-center">
        <div className="relative group">
          <img 
            src={user.avatarUrl} 
            alt={user.name} 
            className="w-40 h-40 rounded-[48px] object-cover shadow-2xl border-4 border-white dark:border-slate-800 ring-2 ring-rose-100 dark:ring-rose-900/30"
          />
          <button className="absolute bottom-0 right-0 bg-rose-500 text-white p-4 rounded-[24px] shadow-xl hover:scale-110 transition-all border-4 border-white dark:border-slate-800">
            <Camera size={22} strokeWidth={3} />
          </button>
        </div>
        <div className="mt-8 text-center">
          <h2 className="text-4xl font-black text-slate-800 dark:text-slate-100 tracking-tight">{user.name}</h2>
          <div className="flex items-center justify-center gap-3 mt-2">
            <span className={cn(
              "px-3 py-1 rounded-full text-[10px] font-black uppercase tracking-widest ring-1",
              user.status === 'available' ? "bg-emerald-100 text-emerald-700 ring-emerald-200" : "bg-amber-100 text-amber-700 ring-amber-200"
            )}>
              {user.status === 'available' ? t('profile.status_available') : t('profile.status_busy')}
            </span>
            <span className="text-slate-400 dark:text-slate-500 font-bold text-sm">{user.age} {language === 'pt' ? 'anos' : 'years'}</span>
          </div>
        </div>
      </div>

      {/* Identity Section */}
      <div className="space-y-4">
        <div className="flex items-center gap-2 text-slate-400 dark:text-slate-500 font-black text-[10px] tracking-[0.2em] uppercase px-2">
          <UserIcon size={14} className="text-rose-400" /> 
          {t('profile.identity')}
        </div>
        <div className="aura-card grid grid-cols-2 gap-4 bg-white/40 dark:bg-black/20 backdrop-blur-xl border border-white/20 dark:border-white/5">
          <div className="space-y-1">
            <p className="text-[9px] text-slate-400 font-black uppercase tracking-tighter">{t('profile.gender')}</p>
            <p className="font-bold text-slate-800 dark:text-slate-200 text-lg tracking-tight">{user.gender || (language === 'pt' ? 'Não definido' : 'Not defined')}</p>
          </div>
          <div className="space-y-1 border-l border-slate-100 dark:border-white/5 pl-4">
            <p className="text-[9px] text-slate-400 font-black uppercase tracking-tighter">{t('profile.orientation')}</p>
            <p className="font-bold text-slate-800 dark:text-slate-200 text-lg tracking-tight">{user.sexualOrientation || (language === 'pt' ? 'Não definido' : 'Not defined')}</p>
          </div>
        </div>
      </div>

      {/* Bio / Info */}
      <div className="aura-card space-y-4 bg-white/40 dark:bg-black/20 border border-rose-100/30 dark:border-rose-900/10">
        <label className="text-[10px] uppercase tracking-widest text-rose-400 font-black block italic">{t('profile.about')}</label>
        <p className="text-slate-700 dark:text-slate-300 leading-relaxed font-medium text-lg tracking-tight">{user.bio}</p>
        
        <div className="flex flex-wrap gap-2 pt-2">
          {user.interests.map(i => (
            <span key={i} className="px-5 py-2 bg-rose-500/5 dark:bg-rose-500/10 border border-rose-500/20 rounded-2xl text-[10px] font-black uppercase tracking-widest text-rose-500 dark:text-rose-400">
              {i}
            </span>
          ))}
        </div>
      </div>

      {/* Language Section */}
      <div className="space-y-4">
        <div className="flex items-center gap-2 text-slate-400 dark:text-slate-500 font-black text-[10px] tracking-[0.2em] uppercase px-2">
          <Languages size={14} className="text-rose-400" /> 
          {t('profile.language')}
        </div>
        <div className="aura-glass grid grid-cols-2 sm:grid-cols-3 gap-2 p-1.5 rounded-[32px] ring-1 ring-black/5 dark:ring-white/5">
          {[
            { id: 'pt', flag: '🇵🇹', label: 'PT' },
            { id: 'en', flag: '🇬🇧', label: 'EN' },
            { id: 'es', flag: '🇪🇸', label: 'ES' },
            { id: 'zh', flag: '🇨🇳', label: 'ZH' },
            { id: 'ja', flag: '🇯🇵', label: 'JA' }
          ].map((lang) => (
            <button
              key={lang.id}
              onClick={() => setLanguage(lang.id as any)}
              className={cn(
                "py-3 rounded-[24px] text-[10px] font-black uppercase transition-all flex items-center justify-center gap-2",
                language === lang.id 
                  ? "bg-rose-500 text-white shadow-lg shadow-rose-500/20 scale-105" 
                  : "text-slate-400 dark:text-slate-500 hover:bg-white/50 dark:hover:bg-white/5"
              )}
            >
              <span className="text-base">{lang.flag}</span> {lang.label}
            </button>
          ))}
        </div>
      </div>

      {/* Social Links */}
      {user.socialLinks && (
        <div className="space-y-4">
          <div className="flex items-center gap-2 text-slate-400 font-black text-xs tracking-widest uppercase px-2">
            <Users size={14} className="text-rose-400" /> 
            {t('profile.socials')}
          </div>
          <div className="aura-card flex gap-4">
            {user.socialLinks.instagram && (
              <div className="flex items-center gap-2 bg-slate-50 dark:bg-slate-800 px-4 py-2 rounded-xl text-slate-600 dark:text-slate-300 font-bold text-sm">
                <Instagram size={16} className="text-rose-500" />
                {user.socialLinks.instagram}
              </div>
            )}
            {user.socialLinks.twitter && (
              <div className="flex items-center gap-2 bg-slate-50 dark:bg-slate-800 px-4 py-2 rounded-xl text-slate-600 dark:text-slate-300 font-bold text-sm">
                <Twitter size={16} className="text-sky-500" />
                {user.socialLinks.twitter}
              </div>
            )}
          </div>
        </div>
      )}

      {/* Preferences Section (Filtering) */}
      <div className="space-y-4">
        <div className="flex items-center gap-2 text-slate-400 dark:text-slate-500 font-black text-[10px] tracking-[0.2em] uppercase px-2">
          <Settings size={14} className="text-rose-400" /> 
          {t('profile.preferences')}
        </div>
        
        <div className="grid gap-4">
          <div className="aura-card flex justify-between items-center bg-gradient-to-br from-white/80 to-rose-50/30 dark:from-white/5 dark:to-rose-500/5">
            <div>
              <p className="font-black text-slate-800 dark:text-slate-100 text-lg tracking-tight">{t('profile.age_range')}</p>
              <p className="text-xs text-slate-500 dark:text-slate-400 font-bold tracking-wide">{user.preferences.ageRange[0]} - {user.preferences.ageRange[1]} {language === 'pt' ? 'anos' : 'years'}</p>
            </div>
            <div className="p-3 bg-rose-500/10 rounded-2xl ring-1 ring-rose-500/20">
              <Heart className="text-rose-500 fill-rose-500" size={24} />
            </div>
          </div>

          <div className="aura-card space-y-4 bg-gradient-to-br from-white/80 to-teal-50/30 dark:from-white/5 dark:to-teal-500/5">
            <div className="flex justify-between items-start">
              <div className="space-y-3">
                <p className="font-black text-slate-800 dark:text-slate-100 text-lg tracking-tight uppercase italic">{t('profile.preferences')}</p>
                <div className="space-y-4">
                  <div>
                    <label className="text-[10px] uppercase tracking-widest text-emerald-500 font-black block mb-2">{t('profile.pref_gender')}</label>
                    <div className="flex flex-wrap gap-2">
                      {user.preferences.preferredGenders?.map(g => (
                        <span key={g} className="bg-emerald-500/10 text-emerald-600 dark:text-emerald-400 text-[10px] font-black px-3 py-1 rounded-lg uppercase tracking-wider">{g}</span>
                      ))}
                      {(!user.preferences.preferredGenders || user.preferences.preferredGenders.length === 0) && (
                        <span className="text-slate-400 text-xs italic">{language === 'pt' ? 'Qualquer' : 'Any'}</span>
                      )}
                    </div>
                  </div>
                  <div>
                    <label className="text-[10px] uppercase tracking-widest text-indigo-500 font-black block mb-2">{t('profile.pref_orientation')}</label>
                    <div className="flex flex-wrap gap-2">
                      {user.preferences.preferredOrientations?.map(o => (
                        <span key={o} className="bg-indigo-500/10 text-indigo-600 dark:text-indigo-400 text-[10px] font-black px-3 py-1 rounded-lg uppercase tracking-wider">{o}</span>
                      ))}
                      {(!user.preferences.preferredOrientations || user.preferences.preferredOrientations.length === 0) && (
                        <span className="text-slate-400 text-xs italic">{language === 'pt' ? 'Qualquer' : 'Any'}</span>
                      )}
                    </div>
                  </div>
                </div>
              </div>
            </div>
          </div>

          <div className="aura-card space-y-5 bg-gradient-to-br from-white/80 to-teal-50/30 dark:from-white/5 dark:to-teal-500/5">
            <div className="flex justify-between items-center">
              <div className="space-y-1">
                <p className="font-black text-slate-800 dark:text-slate-100 text-lg tracking-tight">{t('profile.visibility_mode')}</p>
                <p className="text-[10px] text-slate-500 dark:text-slate-400 font-bold uppercase tracking-wide leading-relaxed">
                  {user.status === 'available' && (language === 'pt' ? 'Visível para todos no radar' : 'Visible on radar')}
                  {user.status === 'busy' && (language === 'pt' ? 'Ocupado: Sem notificações' : 'Busy: No notifications')}
                  {user.status === 'invisible' && (language === 'pt' ? 'Invisível: Modo Ghost' : 'Invisible: Ghost mode')}
                </p>
              </div>
            </div>
            
            <div className="grid grid-cols-3 gap-2 aura-glass p-1 rounded-3xl ring-1 ring-black/5 dark:ring-white/5">
              {(['available', 'busy', 'invisible'] as const).map((s) => (
                <button
                  key={s}
                  onClick={() => updateProfile({ status: s })}
                  className={cn(
                    "py-2.5 rounded-[22px] text-[9px] font-black uppercase tracking-widest transition-all",
                    user.status === s 
                      ? "bg-rose-500 text-white shadow-lg shadow-rose-500/20 scale-105" 
                      : "text-slate-400 dark:text-slate-500 hover:bg-white/50 dark:hover:bg-white/5"
                  )}
                >
                  {s === 'available' ? t('profile.status_available') : s === 'busy' ? t('profile.status_busy') : t('profile.status_invisible')}
                </button>
              ))}
            </div>
          </div>
        </div>
      </div>

      {/* Account Settings */}
      <div className="space-y-4">
        <div className="flex items-center gap-2 text-slate-400 dark:text-slate-500 font-black text-[10px] tracking-[0.2em] uppercase px-2">
          <Shield size={14} className="text-rose-400" /> 
          {t('profile.security')}
        </div>
        
        <div className="aura-glass rounded-[40px] overflow-hidden shadow-xl ring-1 ring-black/5 dark:ring-white/5">
          <button className="w-full flex items-center justify-between p-7 hover:bg-rose-50/50 dark:hover:bg-white/5 transition-all text-left group">
            <span className="text-base font-black text-slate-700 dark:text-slate-300 tracking-tight">{t('profile.personal_data')}</span>
            <ChevronRight size={20} className="text-slate-300 group-hover:text-rose-500 group-hover:translate-x-1 transition-all" />
          </button>
          <div className="h-px bg-slate-100 dark:bg-white/5 mx-7" />
          <button 
            onClick={() => signOut()}
            className="w-full flex items-center justify-between p-7 hover:bg-rose-50 dark:hover:bg-rose-500/10 transition-all text-left text-rose-500 group"
          >
            <span className="text-base font-black tracking-tight">{t('profile.logout')}</span>
            <div className="p-2 bg-rose-500/10 rounded-xl group-hover:scale-110 transition-all">
              <LogOut size={20} strokeWidth={3} />
            </div>
          </button>
        </div>
      </div>

      <div className="text-center py-10">
        <p className="text-[10px] font-black uppercase tracking-[0.3em] text-slate-300">Aura • Conexões Reais</p>
      </div>
    </div>
  );
}
