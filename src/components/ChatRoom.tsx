import { useState, useEffect, useRef } from 'react';
import { useParams, useNavigate } from 'react-router-dom';
import { motion, AnimatePresence } from 'motion/react';
import { Send, ChevronLeft, Phone, MoreVertical, ShieldCheck, Shield } from 'lucide-react';
import { ChatMessage } from '../types';
import { cn } from '../lib/utils';

const MOCK_MESSAGES: ChatMessage[] = [
  { id: '1', senderId: 'user-1', text: 'Olá! Vi que estamos perto um do outro.', timestamp: Date.now() - 1000 * 60 * 10 },
  { id: '2', senderId: 'current-user-id', text: 'Sim! Estás por aqui no café?', timestamp: Date.now() - 1000 * 60 * 5 },
  { id: '3', senderId: 'user-1', text: 'Estou sim, na mesa do fundo. :)', timestamp: Date.now() - 1000 * 60 * 2 },
  { id: '4', senderId: 'user-1', text: 'Mensagem anónima inicial...', timestamp: Date.now() - 1000 * 60 * 20, isAnonymous: true },
];

export function ChatRoom() {
  const { id } = useParams();
  const navigate = useNavigate();
  const [messages, setMessages] = useState<ChatMessage[]>(MOCK_MESSAGES);
  const [inputText, setInputText] = useState('');
  const scrollRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    if (scrollRef.current) {
      scrollRef.current.scrollTop = scrollRef.current.scrollHeight;
    }
  }, [messages]);

  const handleSend = () => {
    if (!inputText.trim()) return;
    
    const newMessage: ChatMessage = {
      id: Math.random().toString(36).substr(2, 9),
      senderId: 'current-user-id',
      text: inputText,
      timestamp: Date.now(),
    };
    
    setMessages([...messages, newMessage]);
    setInputText('');
  };

  return (
    <div className="fixed inset-0 bg-aura-bg dark:bg-slate-900 z-50 flex flex-col pb-0">
      {/* Header */}
      <header className="bg-white dark:bg-slate-900 p-6 flex items-center gap-4 sticky top-0 z-10 border-b-4 border-amber-100 dark:border-slate-800">
        <button onClick={() => navigate(-1)} className="p-2 -ml-2 text-slate-400 hover:text-rose-500">
          <ChevronLeft size={28} strokeWidth={3} />
        </button>
        <div className="flex-1 flex items-center gap-3">
          <div className="w-12 h-12 rounded-[18px] overflow-hidden border-2 border-amber-50 dark:border-slate-700 relative">
            <img 
              src="https://images.unsplash.com/photo-1494790108377-be9c29b29330?w=100&h=100&fit=crop" 
              alt="Ana" 
              className="w-full h-full object-cover blur-sm brightness-75 transition-all" 
              referrerPolicy="no-referrer"
            />
            <div className="absolute inset-0 flex items-center justify-center text-white/50">
              <Shield size={18} />
            </div>
          </div>
          <div>
            <h3 className="font-black text-slate-800 dark:text-slate-100 text-lg leading-none">Ana Silva</h3>
            <div className="flex items-center gap-2 mt-1.5">
              <div className="w-2.5 h-2.5 bg-emerald-500 rounded-full animate-pulse" />
              <span className="text-[9px] text-emerald-600 dark:text-emerald-500 font-black uppercase tracking-[0.15em]">Conectado via Aura</span>
            </div>
          </div>
        </div>
        <div className="flex gap-1">
          <button className="p-2 text-slate-400 dark:text-slate-500 bg-slate-50 dark:bg-slate-800 rounded-xl"><Phone size={20} /></button>
          <button className="p-2 text-slate-400 dark:text-slate-500 bg-slate-50 dark:bg-slate-800 rounded-xl"><MoreVertical size={20} /></button>
        </div>
      </header>

      {/* Messages View */}
      <div 
        ref={scrollRef}
        className="flex-1 overflow-y-auto p-6 space-y-6 mask-edge-fade pt-8 dark:bg-slate-900"
      >
        <div className="flex justify-center mb-8">
          <div className="bg-emerald-50 dark:bg-emerald-900/20 text-emerald-700 dark:text-emerald-400 px-4 py-2 rounded-full text-[9px] font-black uppercase tracking-widest flex items-center gap-2 border border-emerald-100 dark:border-emerald-900/30 shadow-sm transition-colors">
            <ShieldCheck size={14} /> Espaço seguro e criptografado
          </div>
        </div>

        {messages.map((m, i) => {
          const isMine = m.senderId === 'current-user-id';
          return (
            <motion.div
              key={m.id}
              initial={{ opacity: 0, y: 15, scale: 0.9 }}
              animate={{ opacity: 1, y: 0, scale: 1 }}
              className={cn(
                "flex flex-col gap-1.5 max-w-[80%]",
                isMine ? "ml-auto items-end" : "mr-auto items-start"
              )}
            >
              <div className={cn(
                "px-6 py-3.5 rounded-[28px] text-[15px] font-medium leading-relaxed shadow-sm transition-colors",
                isMine ? "bg-rose-500 text-white rounded-tr-none" : "bg-white dark:bg-slate-800 text-slate-700 dark:text-slate-200 border-2 border-amber-100 dark:border-slate-700 rounded-tl-none",
                m.isAnonymous && "bg-teal-400 dark:bg-teal-600 text-white italic border-none"
              )}>
                {m.isAnonymous && (
                  <div className="text-[9px] uppercase tracking-wider opacity-80 mb-1.5 flex items-center gap-1 font-black">
                     Intro Anónima
                  </div>
                )}
                {m.text}
              </div>
              <span className="text-[9px] text-slate-400 dark:text-slate-500 font-black uppercase tracking-tight px-2">
                {new Date(m.timestamp).toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' })}
              </span>
            </motion.div>
          );
        })}
      </div>

      {/* Input Area */}
      <footer className="p-6 bg-white dark:bg-slate-900 border-t-4 border-amber-100 dark:border-slate-800 pb-28">
        <div className="flex gap-3">
          <input 
            type="text" 
            placeholder="Escreve uma mensagem..."
            value={inputText}
            onChange={(e) => setInputText(e.target.value)}
            onKeyDown={(e) => e.key === 'Enter' && handleSend()}
            className="flex-1 bg-slate-50 dark:bg-slate-800/50 border-2 border-transparent focus:border-rose-200 dark:focus:border-rose-900 px-6 py-4 rounded-[20px] focus:outline-none placeholder:text-slate-300 dark:placeholder:text-slate-600 text-[15px] font-medium transition-all dark:text-slate-200"
          />
          <button 
            onClick={handleSend}
            disabled={!inputText.trim()}
            className="bg-rose-500 text-white p-5 rounded-[20px] shadow-xl shadow-rose-500/20 disabled:opacity-30 disabled:shadow-none hover:bg-rose-600 transition-all hover:scale-105 active:scale-95"
          >
            <Send size={24} strokeWidth={3} />
          </button>
        </div>
      </footer>
    </div>
  );
}
