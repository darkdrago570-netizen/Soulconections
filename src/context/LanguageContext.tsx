import React, { createContext, useContext, useState, useEffect } from 'react';

type Language = 'pt' | 'en' | 'es' | 'zh' | 'ja';

interface Translations {
  [key: string]: {
    [key in Language]: string;
  };
}

const translations: Translations = {
  // Navigation
  'nav.discovery': { pt: 'Descobrir', en: 'Discovery', es: 'Descubrir', zh: '发现', ja: 'ディスカバリー' },
  'nav.meetups': { pt: 'Encontros', en: 'Meetups', es: 'Quedadas', zh: '聚会', ja: 'ミートアップ' },
  'nav.chats': { pt: 'Chats', en: 'Chats', es: 'Chats', zh: '聊天', ja: 'チャット' },
  'nav.profile': { pt: 'Perfil', en: 'Profile', es: 'Perfil', zh: '个人资料', ja: 'プロフィール' },

  // Discovery
  'discovery.title': { pt: 'Discovery', en: 'Discovery', es: 'Discovery', zh: '发现', ja: 'ディスカバリー' },
  'discovery.location': { pt: 'Porto, Portugal', en: 'Porto, Portugal', es: 'Oporto, Portugal', zh: '葡萄牙波尔图', ja: 'ポルトガル、ポルト' },
  'discovery.radar_disabled': { pt: 'Radar Desativado', en: 'Radar Disabled', es: 'Radar Desactivado', zh: '雷达已禁用', ja: 'レーダー無効' },
  'discovery.invisible_msg': { pt: 'Estás invisível. Ativa a visibilidade para ver outros.', en: "You're invisible. Enable visibility to see others.", es: 'Estás invisible. Activa la visibilidad para ver a otros.', zh: '您处于隐身状态。启用可见性以查看他人。', ja: 'あなたは非表示です。他の人を見るには表示を有効にしてください。' },
  'discovery.scan_btn': { pt: 'Novo Escaneamento', en: 'New Scan', es: 'Nuevo Escaneo', zh: '重新扫描', ja: '新しいスキャン' },
  'discovery.scanning': { pt: 'Escanerizando...', en: 'Scanning...', es: 'Escaneando...', zh: '正在扫描...', ja: 'スキャン中...' },
  'discovery.need_visibility': { pt: 'Visibilidade Necessária', en: 'Visibility Required', es: 'Visibilidad Necesaria', zh: '需要可见性', ja: '表示が必要です' },
  'discovery.nearby_count': { pt: 'Pessoas Próximas', en: 'People Nearby', es: 'Personas Cercanas', zh: '附近的人', ja: '近くの人' },
  'discovery.user': { pt: 'Utilizador', en: 'User', es: 'Usuario', zh: '用户', ja: 'ユーザー' },
  'discovery.pending_auth': { pt: 'Autorização pendente para ver perfil', en: 'Pending authorization to see profile', es: 'Autorización pendiente para ver perfil', zh: '等待授权以查看个人资料', ja: 'プロフィールを表示するには認証待ちです' },

  // Profile
  'profile.title': { pt: 'O Teu Aura', en: 'Your Aura', es: 'Tu Aura', zh: '你的 Aura', ja: 'あなたの Aura' },
  'profile.identity': { pt: 'Identidade', en: 'Identity', es: 'Identidad', zh: '身份', ja: 'アイデンティティ' },
  'profile.socials': { pt: 'Redes Sociais', en: 'Social Links', es: 'Redes Sociales', zh: '社交链接', ja: 'ソーシャルリンク' },
  'profile.status_available': { pt: 'Ativo', en: 'Active', es: 'Activo', zh: '在线', ja: 'アクティブ' },
  'profile.status_busy': { pt: 'Ocupado', en: 'Busy', es: 'Ocupado', zh: '忙碌', ja: '取り込み中' },
  'profile.status_invisible': { pt: 'Invisível', en: 'Invisible', es: 'Invisible', zh: '隐身', ja: '非表示' },
  'profile.gender': { pt: 'Género', en: 'Gender', es: 'Género', zh: '性别', ja: '性別' },
  'profile.orientation': { pt: 'Orientação', en: 'Orientation', es: 'Orientación', zh: '取向', ja: '性的指向' },
  'profile.about': { pt: 'Sobre você', en: 'About you', es: 'Sobre ti', zh: '关于你', ja: '自己紹介' },
  'profile.preferences': { pt: 'Preferências', en: 'Preferences', es: 'Preferencias', zh: '偏好', ja: '設定' },
  'profile.age_range': { pt: 'Faixa Etária', en: 'Age Range', es: 'Rango de Edad', zh: '年龄范围', ja: '年齢層' },
  'profile.visibility_mode': { pt: 'Modo de Visibilidade', en: 'Visibility Mode', es: 'Modo de Visibilidad', zh: '可见性模式', ja: '表示モード' },
  'profile.language': { pt: 'Idioma', en: 'Language', es: 'Idioma', zh: '语言', ja: '言語' },
  'profile.security': { pt: 'Segurança e Conta', en: 'Security & Account', es: 'Seguridad y Cuenta', zh: '安全与账户', ja: 'セキュリティとアカウント' },
  'profile.personal_data': { pt: 'Dados Pessoais', en: 'Personal Data', es: 'Datos Personales', zh: '个人数据', ja: '個人データ' },
  'profile.logout': { pt: 'Sair do Soul', en: 'Logout', es: 'Cerrar Sesión', zh: '退出登录', ja: 'ログアウト' },
  'profile.pref_gender': { pt: 'Preferência de Género', en: 'Gender Preference', es: 'Preferencia de Género', zh: '性别偏好', ja: '性別の好み' },
  'profile.pref_orientation': { pt: 'Preferência de Orientação', en: 'Orientation Preference', es: 'Preferencia de Orientación', zh: '取向偏好', ja: '性的指向の好み' },

  // Meetups
  'meetups.title': { pt: 'Meetups', en: 'Meetups', es: 'Meetups', zh: '聚会', ja: 'ミートアップ' },
  'meetups.subtitle': { pt: 'Encontra o teu Aura na vida real.', en: 'Find your Aura in real life.', es: 'Encuentra tu Aura en la vida real.', zh: '在现实生活中发现你的 Aura。', ja: '現実の世界であなたの Aura を見つけましょう。' },
  'meetups.upcoming': { pt: 'Encontros Próximos', en: 'Upcoming Meetups', es: 'Próximos Encuentros', zh: '即将到来的聚会', ja: '今後のミートアップ' },
  'meetups.new': { pt: 'Novo Encontro', en: 'New Meetup', es: 'Nuevo Encuentro', zh: '新建聚会', ja: '新しいミートアップ' },
  'meetups.join': { pt: 'Participar', en: 'Join', es: 'Participar', zh: '加入', ja: '参加する' },
  'meetups.create_btn': { pt: 'Criar Encontro', en: 'Create Meetup', es: 'Crear Encuentro', zh: '创建聚会', ja: 'ミートアップを作成' },
  'meetups.field_title': { pt: 'O que vamos fazer?', en: 'What are we doing?', es: '¿Qué vamos a hacer?', zh: '我们要去做什么？', ja: '何をしますか？' },
  'meetups.field_location': { pt: 'Onde?', en: 'Where?', es: '¿Dónde?', zh: '哪里？', ja: 'どこで？' },
  'meetups.field_datetime': { pt: 'Data e Hora', en: 'Date & Time', es: 'Fecha y Hora', zh: '日期与时间', ja: '日時' },
  'meetups.field_description': { pt: 'Diz mais qualquer coisa', en: 'Tell us more', es: 'Cuéntanos más', zh: '告诉我们更多', ja: '詳細' },
  'meetups.field_category': { pt: 'Categoria', en: 'Category', es: 'Categoría', zh: '类别', ja: 'カテゴリー' },
  'meetups.placeholder_title': { pt: 'Ex: Piquenique Aura', en: 'Ex: Aura Picnic', es: 'Ej: Picnic Aura', zh: '例如：Aura 野餐', ja: '例：Aura ピクニック' },
  'meetups.placeholder_location': { pt: 'Local, Morada...', en: 'Location, Address...', es: 'Local, Dirección...', zh: '地点，地址...', ja: '場所、住所...' },
  'meetups.placeholder_description': { pt: 'Algum detalhe importante?', en: 'Any important details?', es: '¿Algún detalle importante?', zh: '有什么重要的细节吗？', ja: '重要な詳細はありますか？' },
  'meetups.attending_suffix': { pt: 'Vais', en: 'Going', es: 'Van', zh: '人参加', ja: '人が参加' },

  // Chats
  'chats.title': { pt: 'Mensagens', en: 'Messages', es: 'Mensajes', zh: '消息', ja: 'メッセージ' },
  'chats.subtitle': { pt: 'Conexões recentes e ativas.', en: 'Recent and active connections.', es: 'Conexiones recientes y activas.', zh: '最近且活跃的联系。', ja: '最近の活発な接続。' },
  'chats.search': { pt: 'Procurar conversas...', en: 'Search conversations...', es: 'Buscar conversaciones...', zh: '搜索聊天...', ja: '会話を検索...' },
};

interface LanguageContextType {
  language: Language;
  setLanguage: (lang: Language) => void;
  t: (key: string) => string;
}

const LanguageContext = createContext<LanguageContextType | undefined>(undefined);

export function LanguageProvider({ children }: { children: React.ReactNode }) {
  const [language, setLanguage] = useState<Language>(() => {
    const saved = localStorage.getItem('aura-lang');
    return (saved as Language) || 'pt';
  });

  useEffect(() => {
    localStorage.setItem('aura-lang', language);
  }, [language]);

  const t = (key: string) => {
    return translations[key]?.[language] || key;
  };

  return (
    <LanguageContext.Provider value={{ language, setLanguage, t }}>
      {children}
    </LanguageContext.Provider>
  );
}

export function useLanguage() {
  const context = useContext(LanguageContext);
  if (context === undefined) {
    throw new Error('useLanguage must be used within a LanguageProvider');
  }
  return context;
}
