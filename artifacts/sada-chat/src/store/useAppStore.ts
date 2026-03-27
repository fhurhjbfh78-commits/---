import { create } from 'zustand';
import { persist } from 'zustand/middleware';

export interface Message {
  id: string;
  role: 'user' | 'assistant';
  content: string;
  timestamp: number;
  image?: string;
  file?: { name: string; url: string; type: string };
  audioUrl?: string;
}

export interface ChatRoom {
  id: string;
  title: string;
  messages: Message[];
  createdAt: number;
}

export interface UserProfile {
  name: string;
  bio: string;
  avatar: string;
  userId: string;
}

export interface FeedPost {
  id: string;
  author: string;
  authorId: string;
  content: string;
  image?: string;
  timestamp: number;
  comments: { id: string; author: string; content: string; timestamp: number }[];
}

export interface GridCell {
  element: string | null;
  color: string;
  rotation: number;
}

export interface GameProject {
  id: string;
  name: string;
  grid: GridCell[][];
  gridSize: number;
  bgColor: string;
  showGrid: boolean;
  createdAt: number;
  updatedAt: number;
}

export type ThemeMode = 'dark' | 'light';
export type ThemeAccent = 'ocean' | 'emerald' | 'sunset' | 'purple' | 'rose' | 'amber' | 'crimson' | 'teal' | 'indigo' | 'lime';
export type ChatCategory = 'beginner' | 'intermediate' | 'pro';

export type SupportedLanguage =
  | 'ar' | 'en' | 'fa' | 'tr' | 'ku' | 'fr' | 'de' | 'es' | 'it' | 'ru'
  | 'zh' | 'ja' | 'ko' | 'hi' | 'ur' | 'bn' | 'ms' | 'id' | 'th' | 'vi'
  | 'el' | 'nl' | 'sv' | 'da' | 'no' | 'fi' | 'pl' | 'cs' | 'hu' | 'ro'
  | 'he' | 'sw';

export const SUPPORTED_LANGUAGES: { code: SupportedLanguage; label: string; flag: string; rtl: boolean }[] = [
  { code: 'ar', label: 'العربية', flag: '🇸🇦', rtl: true },
  { code: 'en', label: 'English', flag: '🇬🇧', rtl: false },
  { code: 'fa', label: 'فارسی', flag: '🇮🇷', rtl: true },
  { code: 'tr', label: 'Türkçe', flag: '🇹🇷', rtl: false },
  { code: 'ku', label: 'کوردی', flag: '🏳️', rtl: true },
  { code: 'fr', label: 'Français', flag: '🇫🇷', rtl: false },
  { code: 'de', label: 'Deutsch', flag: '🇩🇪', rtl: false },
  { code: 'es', label: 'Español', flag: '🇪🇸', rtl: false },
  { code: 'it', label: 'Italiano', flag: '🇮🇹', rtl: false },
  { code: 'ru', label: 'Русский', flag: '🇷🇺', rtl: false },
  { code: 'zh', label: '中文', flag: '🇨🇳', rtl: false },
  { code: 'ja', label: '日本語', flag: '🇯🇵', rtl: false },
  { code: 'ko', label: '한국어', flag: '🇰🇷', rtl: false },
  { code: 'hi', label: 'हिन्दी', flag: '🇮🇳', rtl: false },
  { code: 'ur', label: 'اردو', flag: '🇵🇰', rtl: true },
  { code: 'bn', label: 'বাংলা', flag: '🇧🇩', rtl: false },
  { code: 'ms', label: 'Bahasa Melayu', flag: '🇲🇾', rtl: false },
  { code: 'id', label: 'Bahasa Indonesia', flag: '🇮🇩', rtl: false },
  { code: 'th', label: 'ภาษาไทย', flag: '🇹🇭', rtl: false },
  { code: 'vi', label: 'Tiếng Việt', flag: '🇻🇳', rtl: false },
  { code: 'el', label: 'Ελληνικά', flag: '🇬🇷', rtl: false },
  { code: 'nl', label: 'Nederlands', flag: '🇳🇱', rtl: false },
  { code: 'sv', label: 'Svenska', flag: '🇸🇪', rtl: false },
  { code: 'da', label: 'Dansk', flag: '🇩🇰', rtl: false },
  { code: 'no', label: 'Norsk', flag: '🇳🇴', rtl: false },
  { code: 'fi', label: 'Suomi', flag: '🇫🇮', rtl: false },
  { code: 'pl', label: 'Polski', flag: '🇵🇱', rtl: false },
  { code: 'cs', label: 'Čeština', flag: '🇨🇿', rtl: false },
  { code: 'hu', label: 'Magyar', flag: '🇭🇺', rtl: false },
  { code: 'ro', label: 'Română', flag: '🇷🇴', rtl: false },
  { code: 'he', label: 'עברית', flag: '🇮🇱', rtl: true },
  { code: 'sw', label: 'Kiswahili', flag: '🇰🇪', rtl: false },
];

export const isRTL = (lang: SupportedLanguage) =>
  SUPPORTED_LANGUAGES.find(l => l.code === lang)?.rtl ?? true;

export type AppTranslations = typeof AR_TRANSLATIONS;

export const AR_TRANSLATIONS = {
  appName: 'صدى',
  settings: 'الاعدادات',
  profile: 'الملف الشخصي',
  chat: 'الدردشة',
  notifications: 'الاشعارات',
  language: 'اللغة',
  languageList: 'قائمة اللغات',
  privacy: 'الخصوصية والأمان',
  appearance: 'المظهر والثيمات',
  logout: 'تسجيل الخروج',
  login: 'تسجيل الدخول',
  register: 'إنشاء حساب',
  email: 'الايميل',
  password: 'كلمة المرور',
  chatSettings: 'اعدادات المحادثة',
  accountSettings: 'اعدادات الحساب',
  adminRoom: 'غرفة المدير',
  backup: 'نسخ احتياطي',
  light: 'فاتح',
  dark: 'داكن',
  mode: 'الوضع',
  colors: 'الألوان',
  updatesNotifications: 'التحديثات والاشعارات',
  messages: 'الرسائل الخاصة',
  sendMessage: 'إرسال',
  typeMessage: 'اكتب رسالتك...',
  beginner: 'مبتدئ',
  intermediate: 'متوسط',
  pro: 'محترف',
  newChat: 'محادثة جديدة',
  back: 'رجوع',
  save: 'حفظ',
  cancel: 'إلغاء',
  enter: 'دخول',
  adminCode: 'أدخل رمز المدير',
  secretCode: 'الرمز السري',
  uploadImage: 'رفع صورة',
  uploadFile: 'رفع ملف',
  voiceNote: 'رسالة صوتية',
  more: 'المزيد',
  searchUser: 'بحث بمعرف المستخدم',
  startChat: 'بدء محادثة',
  noChats: 'لا توجد محادثات بعد',
  searchUserId: 'أدخل معرف المستخدم (ID)...',
  search: 'بحث',
  userIdCopied: 'تم نسخ المعرف',
  bio: 'السيرة الذاتية',
  addBio: 'اضغط على القلم لإضافة سيرة ذاتية',
  addName: 'اضغط لإضافة اسمك',
  uploadFromGallery: 'رفع صورة من المعرض',
  capturePhoto: 'التقاط صورة',
  privacyTitle: 'الخصوصية والأمان',
  subscribeNow: 'اشترك الآن',
  freeMessagesEnded: 'انتهت الرسائل المجانية لوضع',
};

export const EN_TRANSLATIONS: AppTranslations = {
  appName: 'Sada',
  settings: 'Settings',
  profile: 'Profile',
  chat: 'Chat',
  notifications: 'Notifications',
  language: 'Language',
  languageList: 'Language List',
  privacy: 'Privacy & Security',
  appearance: 'Appearance & Themes',
  logout: 'Logout',
  login: 'Login',
  register: 'Create Account',
  email: 'Email',
  password: 'Password',
  chatSettings: 'Chat Settings',
  accountSettings: 'Account Settings',
  adminRoom: 'Admin Room',
  backup: 'Backup',
  light: 'Light',
  dark: 'Dark',
  mode: 'Mode',
  colors: 'Colors',
  updatesNotifications: 'Updates & Notifications',
  messages: 'Direct Messages',
  sendMessage: 'Send',
  typeMessage: 'Type your message...',
  beginner: 'Beginner',
  intermediate: 'Intermediate',
  pro: 'Pro',
  newChat: 'New Chat',
  back: 'Back',
  save: 'Save',
  cancel: 'Cancel',
  enter: 'Enter',
  adminCode: 'Enter Admin Code',
  secretCode: 'Secret Code',
  uploadImage: 'Upload Image',
  uploadFile: 'Upload File',
  voiceNote: 'Voice Note',
  more: 'More',
  searchUser: 'Search by User ID',
  startChat: 'Start Chat',
  noChats: 'No chats yet',
  searchUserId: 'Enter User ID...',
  search: 'Search',
  userIdCopied: 'ID copied',
  bio: 'Bio',
  addBio: 'Tap the pencil to add a bio',
  addName: 'Tap to add your name',
  uploadFromGallery: 'Upload from Gallery',
  capturePhoto: 'Take Photo',
  privacyTitle: 'Privacy & Security',
  subscribeNow: 'Subscribe Now',
  freeMessagesEnded: 'Free messages ended for mode',
};

const TRANSLATIONS_MAP: Record<string, AppTranslations> = {
  ar: AR_TRANSLATIONS,
  en: EN_TRANSLATIONS,
  fa: { ...AR_TRANSLATIONS, appName: 'صدا', settings: 'تنظیمات', profile: 'پروفایل', chat: 'چت', notifications: 'اعلان‌ها', language: 'زبان', languageList: 'فهرست زبان‌ها', privacy: 'حریم خصوصی و امنیت', appearance: 'ظاهر و پوسته‌ها', logout: 'خروج', login: 'ورود', register: 'ایجاد حساب', email: 'ایمیل', password: 'رمز عبور', chatSettings: 'تنظیمات چت', accountSettings: 'تنظیمات حساب', adminRoom: 'اتاق مدیر', backup: 'پشتیبان‌گیری', light: 'روشن', dark: 'تاریک', mode: 'حالت', colors: 'رنگ‌ها', updatesNotifications: 'به‌روزرسانی‌ها و اعلان‌ها', messages: 'پیام‌های خصوصی', sendMessage: 'ارسال', typeMessage: 'پیام خود را بنویسید...', beginner: 'مبتدی', intermediate: 'متوسط', pro: 'حرفه‌ای', newChat: 'چت جدید', back: 'برگشت', save: 'ذخیره', cancel: 'لغو', enter: 'ورود', adminCode: 'کد مدیر را وارد کنید', secretCode: 'کد مخفی', uploadImage: 'آپلود تصویر', uploadFile: 'آپلود فایل', voiceNote: 'پیام صوتی', more: 'بیشتر', searchUser: 'جستجو با شناسه کاربر', startChat: 'شروع چت', noChats: 'هنوز چتی وجود ندارد', searchUserId: 'شناسه کاربر را وارد کنید...', search: 'جستجو', userIdCopied: 'شناسه کپی شد', bio: 'بیوگرافی', addBio: 'برای افزودن بیوگرافی کلیک کنید', addName: 'برای افزودن نام کلیک کنید', uploadFromGallery: 'آپلود از گالری', capturePhoto: 'عکس گرفتن', privacyTitle: 'حریم خصوصی و امنیت', subscribeNow: 'اشتراک بگیرید', freeMessagesEnded: 'پیام‌های رایگان برای حالت تمام شد' },
  tr: { ...EN_TRANSLATIONS, appName: 'Sada', settings: 'Ayarlar', profile: 'Profil', chat: 'Sohbet', notifications: 'Bildirimler', language: 'Dil', languageList: 'Dil Listesi', privacy: 'Gizlilik ve Güvenlik', appearance: 'Görünüm ve Temalar', logout: 'Çıkış', login: 'Giriş', register: 'Hesap Oluştur', email: 'E-posta', password: 'Şifre', chatSettings: 'Sohbet Ayarları', accountSettings: 'Hesap Ayarları', adminRoom: 'Yönetici Odası', backup: 'Yedekleme', light: 'Açık', dark: 'Koyu', mode: 'Mod', colors: 'Renkler', updatesNotifications: 'Güncellemeler ve Bildirimler', messages: 'Özel Mesajlar', sendMessage: 'Gönder', typeMessage: 'Mesajınızı yazın...', beginner: 'Başlangıç', intermediate: 'Orta', pro: 'Pro', newChat: 'Yeni Sohbet', back: 'Geri', save: 'Kaydet', cancel: 'İptal', enter: 'Gir', adminCode: 'Yönetici Kodunu Girin', secretCode: 'Gizli Kod', uploadImage: 'Resim Yükle', uploadFile: 'Dosya Yükle', voiceNote: 'Sesli Not', more: 'Daha Fazla', searchUser: 'Kullanıcı ID ile Ara', startChat: 'Sohbet Başlat', noChats: 'Henüz sohbet yok', searchUserId: 'Kullanıcı ID girin...', search: 'Ara', userIdCopied: 'ID kopyalandı', bio: 'Biyografi', addBio: 'Biyografi eklemek için kaleme tıklayın', addName: 'İsim eklemek için tıklayın', uploadFromGallery: 'Galeriden Yükle', capturePhoto: 'Fotoğraf Çek', privacyTitle: 'Gizlilik ve Güvenlik', subscribeNow: 'Şimdi Abone Ol', freeMessagesEnded: 'Mod için ücretsiz mesajlar bitti' },
  ku: { ...AR_TRANSLATIONS, appName: 'دەنگ', settings: 'ڕێکخستنەکان', profile: 'پرۆفایل', chat: 'چات', notifications: 'ئاگادارکردنەوەکان', language: 'زمان', languageList: 'لیستی زمانەکان', privacy: 'تایبەتمەندی و ئەمنیەت' },
  fr: { ...EN_TRANSLATIONS, settings: 'Paramètres', profile: 'Profil', chat: 'Discussion', notifications: 'Notifications', language: 'Langue', languageList: 'Liste des langues', privacy: 'Confidentialité & Sécurité', appearance: 'Apparence & Thèmes', logout: 'Déconnexion', login: 'Connexion', register: 'Créer un compte', email: 'E-mail', password: 'Mot de passe', chatSettings: 'Paramètres de discussion', accountSettings: 'Paramètres du compte', adminRoom: 'Salle Admin', backup: 'Sauvegarde', light: 'Clair', dark: 'Sombre', mode: 'Mode', colors: 'Couleurs', updatesNotifications: 'Mises à jour & Notifications', messages: 'Messages directs', sendMessage: 'Envoyer', typeMessage: 'Écrivez votre message...', beginner: 'Débutant', intermediate: 'Intermédiaire', pro: 'Pro', newChat: 'Nouvelle discussion', back: 'Retour', save: 'Enregistrer', cancel: 'Annuler', enter: 'Entrer', adminCode: 'Entrer le code admin', secretCode: 'Code secret', uploadImage: 'Télécharger image', uploadFile: 'Télécharger fichier', voiceNote: 'Note vocale', more: 'Plus', searchUser: 'Chercher par ID', startChat: 'Démarrer', noChats: 'Aucune discussion', searchUserId: "Entrez l'ID...", search: 'Chercher', userIdCopied: 'ID copié', bio: 'Bio', addBio: 'Cliquez pour ajouter une bio', addName: 'Cliquez pour ajouter votre nom', uploadFromGallery: 'Depuis la galerie', capturePhoto: 'Prendre une photo', privacyTitle: 'Confidentialité & Sécurité', subscribeNow: "S'abonner", freeMessagesEnded: 'Messages gratuits terminés pour le mode' },
  de: { ...EN_TRANSLATIONS, settings: 'Einstellungen', profile: 'Profil', chat: 'Chat', notifications: 'Benachrichtigungen', language: 'Sprache', languageList: 'Sprachenliste', privacy: 'Datenschutz & Sicherheit', appearance: 'Erscheinungsbild & Themen', logout: 'Abmelden', login: 'Anmelden', register: 'Konto erstellen', email: 'E-Mail', password: 'Passwort', chatSettings: 'Chat-Einstellungen', accountSettings: 'Kontoeinstellungen', adminRoom: 'Adminraum', backup: 'Sicherung', light: 'Hell', dark: 'Dunkel', mode: 'Modus', colors: 'Farben', updatesNotifications: 'Updates & Benachrichtigungen', messages: 'Direktnachrichten', sendMessage: 'Senden', typeMessage: 'Schreibe deine Nachricht...', beginner: 'Anfänger', intermediate: 'Mittelstufe', pro: 'Pro', newChat: 'Neuer Chat', back: 'Zurück', save: 'Speichern', cancel: 'Abbrechen', enter: 'Eintreten', adminCode: 'Admin-Code eingeben', secretCode: 'Geheimcode', uploadImage: 'Bild hochladen', uploadFile: 'Datei hochladen', voiceNote: 'Sprachnachricht', more: 'Mehr', searchUser: 'Nach Benutzer-ID suchen', startChat: 'Chat starten', noChats: 'Noch keine Chats', searchUserId: 'Benutzer-ID eingeben...', search: 'Suchen', userIdCopied: 'ID kopiert', bio: 'Bio', addBio: 'Tippe auf den Stift, um eine Bio hinzuzufügen', addName: 'Tippe, um deinen Namen hinzuzufügen', uploadFromGallery: 'Aus Galerie', capturePhoto: 'Foto aufnehmen', privacyTitle: 'Datenschutz & Sicherheit', subscribeNow: 'Jetzt abonnieren', freeMessagesEnded: 'Kostenlose Nachrichten für Modus beendet' },
  es: { ...EN_TRANSLATIONS, settings: 'Configuración', profile: 'Perfil', chat: 'Chat', notifications: 'Notificaciones', language: 'Idioma', languageList: 'Lista de idiomas', privacy: 'Privacidad y seguridad', appearance: 'Apariencia y temas', logout: 'Cerrar sesión', login: 'Iniciar sesión', register: 'Crear cuenta', email: 'Correo electrónico', password: 'Contraseña', chatSettings: 'Configuración de chat', accountSettings: 'Configuración de cuenta', adminRoom: 'Sala de admin', backup: 'Copia de seguridad', light: 'Claro', dark: 'Oscuro', mode: 'Modo', colors: 'Colores', updatesNotifications: 'Actualizaciones y notificaciones', messages: 'Mensajes directos', sendMessage: 'Enviar', typeMessage: 'Escribe tu mensaje...', beginner: 'Principiante', intermediate: 'Intermedio', pro: 'Pro', newChat: 'Nuevo chat', back: 'Atrás', save: 'Guardar', cancel: 'Cancelar', enter: 'Entrar', adminCode: 'Ingresa el código de admin', secretCode: 'Código secreto', uploadImage: 'Subir imagen', uploadFile: 'Subir archivo', voiceNote: 'Nota de voz', more: 'Más', searchUser: 'Buscar por ID', startChat: 'Iniciar chat', noChats: 'No hay chats aún', searchUserId: 'Ingresa el ID...', search: 'Buscar', userIdCopied: 'ID copiado', bio: 'Biografía', addBio: 'Toca el lápiz para agregar biografía', addName: 'Toca para agregar tu nombre', uploadFromGallery: 'Desde galería', capturePhoto: 'Tomar foto', privacyTitle: 'Privacidad y seguridad', subscribeNow: 'Suscribirse', freeMessagesEnded: 'Mensajes gratuitos terminados para modo' },
  it: { ...EN_TRANSLATIONS, settings: 'Impostazioni', profile: 'Profilo', chat: 'Chat', notifications: 'Notifiche', language: 'Lingua', languageList: 'Elenco lingue', privacy: 'Privacy e sicurezza', appearance: 'Aspetto e temi', logout: 'Disconnetti', login: 'Accedi', register: 'Crea account', email: 'Email', password: 'Password', chatSettings: 'Impostazioni chat', accountSettings: 'Impostazioni account', adminRoom: 'Stanza admin', backup: 'Backup', light: 'Chiaro', dark: 'Scuro', mode: 'Modalità', colors: 'Colori', updatesNotifications: 'Aggiornamenti e notifiche', messages: 'Messaggi diretti', sendMessage: 'Invia', typeMessage: 'Scrivi il tuo messaggio...', beginner: 'Principiante', intermediate: 'Intermedio', pro: 'Pro', newChat: 'Nuova chat', back: 'Indietro', save: 'Salva', cancel: 'Annulla', enter: 'Entra', adminCode: 'Inserisci il codice admin', secretCode: 'Codice segreto', uploadImage: 'Carica immagine', uploadFile: 'Carica file', voiceNote: 'Nota vocale', more: 'Altro', searchUser: 'Cerca per ID', startChat: 'Inizia chat', noChats: 'Nessuna chat ancora', searchUserId: 'Inserisci ID...', search: 'Cerca', userIdCopied: 'ID copiato', bio: 'Bio', addBio: 'Tocca la matita per aggiungere una bio', addName: 'Tocca per aggiungere il tuo nome', uploadFromGallery: 'Dalla galleria', capturePhoto: 'Scatta foto', privacyTitle: 'Privacy e sicurezza', subscribeNow: 'Abbonati ora', freeMessagesEnded: 'Messaggi gratuiti terminati per modalità' },
  ru: { ...EN_TRANSLATIONS, settings: 'Настройки', profile: 'Профиль', chat: 'Чат', notifications: 'Уведомления', language: 'Язык', languageList: 'Список языков', privacy: 'Конфиденциальность и безопасность', appearance: 'Внешний вид и темы', logout: 'Выход', login: 'Войти', register: 'Создать аккаунт', email: 'Электронная почта', password: 'Пароль', chatSettings: 'Настройки чата', accountSettings: 'Настройки аккаунта', adminRoom: 'Комната администратора', backup: 'Резервное копирование', light: 'Светлый', dark: 'Тёмный', mode: 'Режим', colors: 'Цвета', updatesNotifications: 'Обновления и уведомления', messages: 'Личные сообщения', sendMessage: 'Отправить', typeMessage: 'Напишите сообщение...', beginner: 'Начинающий', intermediate: 'Средний', pro: 'Про', newChat: 'Новый чат', back: 'Назад', save: 'Сохранить', cancel: 'Отмена', enter: 'Войти', adminCode: 'Введите код администратора', secretCode: 'Секретный код', uploadImage: 'Загрузить изображение', uploadFile: 'Загрузить файл', voiceNote: 'Голосовое сообщение', more: 'Ещё', searchUser: 'Поиск по ID', startChat: 'Начать чат', noChats: 'Нет чатов', searchUserId: 'Введите ID...', search: 'Поиск', userIdCopied: 'ID скопирован', bio: 'Биография', addBio: 'Нажмите карандаш для добавления биографии', addName: 'Нажмите для добавления имени', uploadFromGallery: 'Из галереи', capturePhoto: 'Сделать фото', privacyTitle: 'Конфиденциальность и безопасность', subscribeNow: 'Подписаться', freeMessagesEnded: 'Бесплатные сообщения для режима закончились' },
  zh: { ...EN_TRANSLATIONS, settings: '设置', profile: '个人资料', chat: '聊天', notifications: '通知', language: '语言', languageList: '语言列表', privacy: '隐私与安全', appearance: '外观和主题', logout: '退出', login: '登录', register: '创建账户', email: '电子邮件', password: '密码', chatSettings: '聊天设置', accountSettings: '账户设置', adminRoom: '管理员室', backup: '备份', light: '浅色', dark: '深色', mode: '模式', colors: '颜色', updatesNotifications: '更新与通知', messages: '私信', sendMessage: '发送', typeMessage: '输入您的消息...', beginner: '初学者', intermediate: '中级', pro: '专业', newChat: '新聊天', back: '返回', save: '保存', cancel: '取消', enter: '进入', adminCode: '输入管理员代码', secretCode: '秘密代码', uploadImage: '上传图片', uploadFile: '上传文件', voiceNote: '语音消息', more: '更多', searchUser: '按ID搜索', startChat: '开始聊天', noChats: '还没有聊天', searchUserId: '输入用户ID...', search: '搜索', userIdCopied: 'ID已复制', bio: '个人简介', addBio: '点击铅笔添加个人简介', addName: '点击添加您的名字', uploadFromGallery: '从相册上传', capturePhoto: '拍照', privacyTitle: '隐私与安全', subscribeNow: '立即订阅', freeMessagesEnded: '模式的免费消息已结束' },
  ja: { ...EN_TRANSLATIONS, settings: '設定', profile: 'プロフィール', chat: 'チャット', notifications: '通知', language: '言語', languageList: '言語リスト', privacy: 'プライバシーとセキュリティ', appearance: '外観とテーマ', logout: 'ログアウト', login: 'ログイン', register: 'アカウント作成', email: 'メール', password: 'パスワード', chatSettings: 'チャット設定', accountSettings: 'アカウント設定', adminRoom: '管理者室', backup: 'バックアップ', light: 'ライト', dark: 'ダーク', mode: 'モード', colors: 'カラー', updatesNotifications: 'アップデートと通知', messages: 'ダイレクトメッセージ', sendMessage: '送信', typeMessage: 'メッセージを入力...', beginner: '初心者', intermediate: '中級', pro: 'プロ', newChat: '新しいチャット', back: '戻る', save: '保存', cancel: 'キャンセル', enter: '入る', adminCode: '管理者コードを入力', secretCode: '秘密コード', uploadImage: '画像をアップロード', uploadFile: 'ファイルをアップロード', voiceNote: '音声メモ', more: 'もっと', searchUser: 'IDで検索', startChat: 'チャット開始', noChats: 'チャットなし', searchUserId: 'ユーザーIDを入力...', search: '検索', userIdCopied: 'IDコピー済み', bio: '自己紹介', addBio: 'ペンをタップして自己紹介を追加', addName: 'タップして名前を追加', uploadFromGallery: 'ギャラリーから', capturePhoto: '写真を撮る', privacyTitle: 'プライバシーとセキュリティ', subscribeNow: '今すぐ購読', freeMessagesEnded: 'モードの無料メッセージが終了しました' },
  ko: { ...EN_TRANSLATIONS, settings: '설정', profile: '프로필', chat: '채팅', notifications: '알림', language: '언어', languageList: '언어 목록', privacy: '개인정보 및 보안', appearance: '외관 및 테마', logout: '로그아웃', login: '로그인', register: '계정 만들기', email: '이메일', password: '비밀번호', chatSettings: '채팅 설정', accountSettings: '계정 설정', adminRoom: '관리자 방', backup: '백업', light: '밝게', dark: '어둡게', mode: '모드', colors: '색상', updatesNotifications: '업데이트 및 알림', messages: '다이렉트 메시지', sendMessage: '전송', typeMessage: '메시지를 입력하세요...', beginner: '초보자', intermediate: '중급', pro: '프로', newChat: '새 채팅', back: '뒤로', save: '저장', cancel: '취소', enter: '입장', adminCode: '관리자 코드를 입력하세요', secretCode: '비밀 코드', uploadImage: '이미지 업로드', uploadFile: '파일 업로드', voiceNote: '음성 메모', more: '더 보기', searchUser: 'ID로 검색', startChat: '채팅 시작', noChats: '채팅 없음', searchUserId: '사용자 ID 입력...', search: '검색', userIdCopied: 'ID 복사됨', bio: '자기소개', addBio: '펜을 눌러 자기소개 추가', addName: '눌러서 이름 추가', uploadFromGallery: '갤러리에서', capturePhoto: '사진 찍기', privacyTitle: '개인정보 및 보안', subscribeNow: '지금 구독', freeMessagesEnded: '모드의 무료 메시지가 종료되었습니다' },
  hi: { ...EN_TRANSLATIONS, settings: 'सेटिंग्स', profile: 'प्रोफ़ाइल', chat: 'चैट', notifications: 'सूचनाएं', language: 'भाषा', languageList: 'भाषा सूची', privacy: 'गोपनीयता और सुरक्षा', appearance: 'रूप और थीम', logout: 'लॉगआउट', login: 'लॉगिन', register: 'खाता बनाएं', email: 'ईमेल', password: 'पासवर्ड', chatSettings: 'चैट सेटिंग्स', accountSettings: 'खाता सेटिंग्स', adminRoom: 'एडमिन रूम', backup: 'बैकअप', light: 'हल्का', dark: 'गहरा', mode: 'मोड', colors: 'रंग', updatesNotifications: 'अपडेट और सूचनाएं', messages: 'डायरेक्ट मैसेज', sendMessage: 'भेजें', typeMessage: 'अपना संदेश लिखें...', beginner: 'शुरुआती', intermediate: 'मध्यवर्ती', pro: 'प्रो', newChat: 'नई चैट', back: 'वापस', save: 'सहेजें', cancel: 'रद्द करें', enter: 'प्रवेश', adminCode: 'एडमिन कोड दर्ज करें', secretCode: 'गुप्त कोड', uploadImage: 'छवि अपलोड करें', uploadFile: 'फ़ाइल अपलोड करें', voiceNote: 'वॉयस नोट', more: 'और', searchUser: 'ID से खोजें', startChat: 'चैट शुरू करें', noChats: 'अभी कोई चैट नहीं', searchUserId: 'यूजर ID दर्ज करें...', search: 'खोजें', userIdCopied: 'ID कॉपी हुई', bio: 'जीवनी', addBio: 'जीवनी जोड़ने के लिए पेंसिल पर टैप करें', addName: 'नाम जोड़ने के लिए टैप करें', uploadFromGallery: 'गैलरी से', capturePhoto: 'फोटो लें', privacyTitle: 'गोपनीयता और सुरक्षा', subscribeNow: 'अभी सदस्यता लें', freeMessagesEnded: 'मोड के लिए मुफ़्त संदेश समाप्त हो गए' },
  ur: { ...AR_TRANSLATIONS, appName: 'صدا', settings: 'ترتیبات', profile: 'پروفائل', chat: 'چیٹ', notifications: 'اطلاعات', language: 'زبان', languageList: 'زبانوں کی فہرست', privacy: 'رازداری اور سیکیورٹی' },
  bn: { ...EN_TRANSLATIONS, settings: 'সেটিংস', profile: 'প্রোফাইল', chat: 'চ্যাট', notifications: 'বিজ্ঞপ্তি', language: 'ভাষা', languageList: 'ভাষার তালিকা', privacy: 'গোপনীয়তা ও নিরাপত্তা', appearance: 'চেহারা ও থিম', logout: 'লগ আউট', login: 'লগ ইন', register: 'অ্যাকাউন্ট তৈরি করুন', email: 'ইমেইল', password: 'পাসওয়ার্ড', chatSettings: 'চ্যাট সেটিংস', accountSettings: 'অ্যাকাউন্ট সেটিংস', adminRoom: 'অ্যাডমিন রুম', backup: 'ব্যাকআপ', light: 'হালকা', dark: 'গাঢ়', mode: 'মোড', colors: 'রং', updatesNotifications: 'আপডেট ও বিজ্ঞপ্তি', messages: 'সরাসরি বার্তা', sendMessage: 'পাঠান', typeMessage: 'আপনার বার্তা লিখুন...', beginner: 'শিক্ষার্থী', intermediate: 'মধ্যবর্তী', pro: 'প্রো', newChat: 'নতুন চ্যাট', back: 'ফিরে', save: 'সংরক্ষণ', cancel: 'বাতিল', enter: 'প্রবেশ', adminCode: 'অ্যাডমিন কোড দিন', secretCode: 'গোপন কোড', uploadImage: 'ছবি আপলোড', uploadFile: 'ফাইল আপলোড', voiceNote: 'ভয়েস নোট', more: 'আরও', searchUser: 'ID দিয়ে খুঁজুন', startChat: 'চ্যাট শুরু', noChats: 'কোনো চ্যাট নেই', searchUserId: 'ব্যবহারকারী ID লিখুন...', search: 'খুঁজুন', userIdCopied: 'ID কপি হয়েছে', bio: 'জীবনী', addBio: 'জীবনী যোগ করতে পেন্সিল ট্যাপ করুন', addName: 'নাম যোগ করতে ট্যাপ করুন', uploadFromGallery: 'গ্যালারি থেকে', capturePhoto: 'ছবি তুলুন', privacyTitle: 'গোপনীয়তা ও নিরাপত্তা', subscribeNow: 'এখনই সাবস্ক্রাইব', freeMessagesEnded: 'মোডের জন্য বিনামূল্যে বার্তা শেষ' },
  ms: { ...EN_TRANSLATIONS, settings: 'Tetapan', profile: 'Profil', chat: 'Sembang', notifications: 'Pemberitahuan', language: 'Bahasa', languageList: 'Senarai Bahasa', privacy: 'Privasi & Keselamatan', appearance: 'Penampilan & Tema', logout: 'Log keluar', login: 'Log masuk', register: 'Buat akaun', email: 'E-mel', password: 'Kata laluan', chatSettings: 'Tetapan sembang', accountSettings: 'Tetapan akaun', adminRoom: 'Bilik admin', backup: 'Sandaran', light: 'Cerah', dark: 'Gelap', mode: 'Mod', colors: 'Warna', updatesNotifications: 'Kemas kini & Pemberitahuan', messages: 'Mesej terus', sendMessage: 'Hantar', typeMessage: 'Taip mesej anda...', beginner: 'Pemula', intermediate: 'Pertengahan', pro: 'Pro', newChat: 'Sembang baharu', back: 'Kembali', save: 'Simpan', cancel: 'Batal', enter: 'Masuk', adminCode: 'Masukkan kod admin', secretCode: 'Kod rahsia', uploadImage: 'Muat naik gambar', uploadFile: 'Muat naik fail', voiceNote: 'Nota suara', more: 'Lagi', searchUser: 'Cari dengan ID', startChat: 'Mulakan sembang', noChats: 'Tiada sembang lagi', searchUserId: 'Masukkan ID...', search: 'Cari', userIdCopied: 'ID disalin', bio: 'Bio', addBio: 'Ketik pensel untuk tambah bio', addName: 'Ketik untuk tambah nama', uploadFromGallery: 'Dari galeri', capturePhoto: 'Ambil gambar', privacyTitle: 'Privasi & Keselamatan', subscribeNow: 'Langgan sekarang', freeMessagesEnded: 'Mesej percuma untuk mod tamat' },
  id: { ...EN_TRANSLATIONS, settings: 'Pengaturan', profile: 'Profil', chat: 'Obrolan', notifications: 'Notifikasi', language: 'Bahasa', languageList: 'Daftar Bahasa', privacy: 'Privasi & Keamanan', appearance: 'Tampilan & Tema', logout: 'Keluar', login: 'Masuk', register: 'Buat akun', email: 'Email', password: 'Kata sandi', chatSettings: 'Pengaturan obrolan', accountSettings: 'Pengaturan akun', adminRoom: 'Ruang admin', backup: 'Cadangan', light: 'Terang', dark: 'Gelap', mode: 'Mode', colors: 'Warna', updatesNotifications: 'Pembaruan & Notifikasi', messages: 'Pesan langsung', sendMessage: 'Kirim', typeMessage: 'Ketik pesan Anda...', beginner: 'Pemula', intermediate: 'Menengah', pro: 'Pro', newChat: 'Obrolan baru', back: 'Kembali', save: 'Simpan', cancel: 'Batal', enter: 'Masuk', adminCode: 'Masukkan kode admin', secretCode: 'Kode rahasia', uploadImage: 'Unggah gambar', uploadFile: 'Unggah file', voiceNote: 'Pesan suara', more: 'Lainnya', searchUser: 'Cari dengan ID', startChat: 'Mulai obrolan', noChats: 'Belum ada obrolan', searchUserId: 'Masukkan ID...', search: 'Cari', userIdCopied: 'ID disalin', bio: 'Bio', addBio: 'Ketuk pensil untuk menambahkan bio', addName: 'Ketuk untuk menambahkan nama', uploadFromGallery: 'Dari galeri', capturePhoto: 'Ambil foto', privacyTitle: 'Privasi & Keamanan', subscribeNow: 'Berlangganan sekarang', freeMessagesEnded: 'Pesan gratis untuk mode habis' },
  th: { ...EN_TRANSLATIONS, settings: 'การตั้งค่า', profile: 'โปรไฟล์', chat: 'แชท', notifications: 'การแจ้งเตือน', language: 'ภาษา', languageList: 'รายการภาษา', privacy: 'ความเป็นส่วนตัวและความปลอดภัย', appearance: 'รูปลักษณ์และธีม', logout: 'ออกจากระบบ', login: 'เข้าสู่ระบบ', register: 'สร้างบัญชี', email: 'อีเมล', password: 'รหัสผ่าน', chatSettings: 'การตั้งค่าแชท', accountSettings: 'การตั้งค่าบัญชี', adminRoom: 'ห้องแอดมิน', backup: 'สำรองข้อมูล', light: 'สว่าง', dark: 'มืด', mode: 'โหมด', colors: 'สี', updatesNotifications: 'อัปเดตและการแจ้งเตือน', messages: 'ข้อความส่วนตัว', sendMessage: 'ส่ง', typeMessage: 'พิมพ์ข้อความ...', beginner: 'ผู้เริ่มต้น', intermediate: 'ระดับกลาง', pro: 'โปร', newChat: 'แชทใหม่', back: 'กลับ', save: 'บันทึก', cancel: 'ยกเลิก', enter: 'เข้า', adminCode: 'ป้อนรหัสแอดมิน', secretCode: 'รหัสลับ', uploadImage: 'อัปโหลดรูปภาพ', uploadFile: 'อัปโหลดไฟล์', voiceNote: 'บันทึกเสียง', more: 'เพิ่มเติม', searchUser: 'ค้นหาด้วย ID', startChat: 'เริ่มแชท', noChats: 'ยังไม่มีแชท', searchUserId: 'ป้อน ID...', search: 'ค้นหา', userIdCopied: 'คัดลอก ID แล้ว', bio: 'ประวัติ', addBio: 'แตะดินสอเพื่อเพิ่มประวัติ', addName: 'แตะเพื่อเพิ่มชื่อ', uploadFromGallery: 'จากแกลเลอรี', capturePhoto: 'ถ่ายภาพ', privacyTitle: 'ความเป็นส่วนตัวและความปลอดภัย', subscribeNow: 'สมัครสมาชิกตอนนี้', freeMessagesEnded: 'ข้อความฟรีสำหรับโหมดหมดแล้ว' },
  vi: { ...EN_TRANSLATIONS, settings: 'Cài đặt', profile: 'Hồ sơ', chat: 'Trò chuyện', notifications: 'Thông báo', language: 'Ngôn ngữ', languageList: 'Danh sách ngôn ngữ', privacy: 'Quyền riêng tư & Bảo mật', appearance: 'Giao diện & Chủ đề', logout: 'Đăng xuất', login: 'Đăng nhập', register: 'Tạo tài khoản', email: 'Email', password: 'Mật khẩu', chatSettings: 'Cài đặt trò chuyện', accountSettings: 'Cài đặt tài khoản', adminRoom: 'Phòng quản trị', backup: 'Sao lưu', light: 'Sáng', dark: 'Tối', mode: 'Chế độ', colors: 'Màu sắc', updatesNotifications: 'Cập nhật & Thông báo', messages: 'Tin nhắn trực tiếp', sendMessage: 'Gửi', typeMessage: 'Nhập tin nhắn...', beginner: 'Người mới', intermediate: 'Trung cấp', pro: 'Pro', newChat: 'Trò chuyện mới', back: 'Quay lại', save: 'Lưu', cancel: 'Hủy', enter: 'Vào', adminCode: 'Nhập mã quản trị', secretCode: 'Mã bí mật', uploadImage: 'Tải ảnh lên', uploadFile: 'Tải file lên', voiceNote: 'Ghi âm', more: 'Thêm', searchUser: 'Tìm theo ID', startChat: 'Bắt đầu trò chuyện', noChats: 'Chưa có cuộc trò chuyện', searchUserId: 'Nhập ID người dùng...', search: 'Tìm kiếm', userIdCopied: 'Đã sao chép ID', bio: 'Tiểu sử', addBio: 'Chạm bút chì để thêm tiểu sử', addName: 'Chạm để thêm tên', uploadFromGallery: 'Từ thư viện', capturePhoto: 'Chụp ảnh', privacyTitle: 'Quyền riêng tư & Bảo mật', subscribeNow: 'Đăng ký ngay', freeMessagesEnded: 'Tin nhắn miễn phí cho chế độ đã hết' },
  el: { ...EN_TRANSLATIONS, settings: 'Ρυθμίσεις', profile: 'Προφίλ', chat: 'Συνομιλία', notifications: 'Ειδοποιήσεις', language: 'Γλώσσα', languageList: 'Λίστα γλωσσών', privacy: 'Απόρρητο & Ασφάλεια', appearance: 'Εμφάνιση & Θέματα', logout: 'Αποσύνδεση', login: 'Σύνδεση', register: 'Δημιουργία λογαριασμού', email: 'Email', password: 'Κωδικός', chatSettings: 'Ρυθμίσεις συνομιλίας', accountSettings: 'Ρυθμίσεις λογαριασμού', adminRoom: 'Δωμάτιο διαχειριστή', backup: 'Αντίγραφο ασφαλείας', light: 'Φωτεινό', dark: 'Σκοτεινό', mode: 'Λειτουργία', colors: 'Χρώματα', updatesNotifications: 'Ενημερώσεις & Ειδοποιήσεις', messages: 'Άμεσα μηνύματα', sendMessage: 'Αποστολή', typeMessage: 'Γράψτε το μήνυμά σας...', beginner: 'Αρχάριος', intermediate: 'Μέσος', pro: 'Pro', newChat: 'Νέα συνομιλία', back: 'Πίσω', save: 'Αποθήκευση', cancel: 'Ακύρωση', enter: 'Είσοδος', adminCode: 'Εισαγωγή κωδικού διαχειριστή', secretCode: 'Μυστικός κωδικός', uploadImage: 'Μεταφόρτωση εικόνας', uploadFile: 'Μεταφόρτωση αρχείου', voiceNote: 'Ηχητική σημείωση', more: 'Περισσότερα', searchUser: 'Αναζήτηση με ID', startChat: 'Έναρξη συνομιλίας', noChats: 'Δεν υπάρχουν συνομιλίες', searchUserId: 'Εισαγάγετε ID...', search: 'Αναζήτηση', userIdCopied: 'Αντιγράφηκε το ID', bio: 'Βιογραφία', addBio: 'Πατήστε το μολύβι για βιογραφία', addName: 'Πατήστε για προσθήκη ονόματος', uploadFromGallery: 'Από τη γκαλερί', capturePhoto: 'Λήψη φωτογραφίας', privacyTitle: 'Απόρρητο & Ασφάλεια', subscribeNow: 'Εγγραφή τώρα', freeMessagesEnded: 'Τα δωρεάν μηνύματα για τη λειτουργία τελείωσαν' },
  nl: { ...EN_TRANSLATIONS, settings: 'Instellingen', profile: 'Profiel', chat: 'Chat', notifications: 'Meldingen', language: 'Taal', languageList: 'Taallijst', privacy: 'Privacy & Beveiliging', appearance: 'Uiterlijk & Thema\'s', logout: 'Uitloggen', login: 'Inloggen', register: 'Account aanmaken', email: 'E-mail', password: 'Wachtwoord', chatSettings: 'Chat-instellingen', accountSettings: 'Accountinstellingen', adminRoom: 'Beheerderskamer', backup: 'Back-up', light: 'Licht', dark: 'Donker', mode: 'Modus', colors: 'Kleuren', updatesNotifications: 'Updates & Meldingen', messages: 'Directe berichten', sendMessage: 'Sturen', typeMessage: 'Typ je bericht...', beginner: 'Beginner', intermediate: 'Gemiddeld', pro: 'Pro', newChat: 'Nieuwe chat', back: 'Terug', save: 'Opslaan', cancel: 'Annuleren', enter: 'Invoeren', adminCode: 'Beheerdersscode invoeren', secretCode: 'Geheime code', uploadImage: 'Afbeelding uploaden', uploadFile: 'Bestand uploaden', voiceNote: 'Voicenote', more: 'Meer', searchUser: 'Zoeken op ID', startChat: 'Chat starten', noChats: 'Nog geen chats', searchUserId: 'Voer gebruikers-ID in...', search: 'Zoeken', userIdCopied: 'ID gekopieerd', bio: 'Bio', addBio: 'Tik op het potlood om een bio toe te voegen', addName: 'Tik om je naam toe te voegen', uploadFromGallery: 'Uit galerij', capturePhoto: 'Foto maken', privacyTitle: 'Privacy & Beveiliging', subscribeNow: 'Nu abonneren', freeMessagesEnded: 'Gratis berichten voor modus zijn op' },
  sv: { ...EN_TRANSLATIONS, settings: 'Inställningar', profile: 'Profil', chat: 'Chatt', notifications: 'Aviseringar', language: 'Språk', languageList: 'Språklista', privacy: 'Integritet & Säkerhet', appearance: 'Utseende & Teman', logout: 'Logga ut', login: 'Logga in', register: 'Skapa konto', email: 'E-post', password: 'Lösenord', chatSettings: 'Chattinställningar', accountSettings: 'Kontoinställningar', adminRoom: 'Adminrum', backup: 'Säkerhetskopia', light: 'Ljust', dark: 'Mörkt', mode: 'Läge', colors: 'Färger', updatesNotifications: 'Uppdateringar & Aviseringar', messages: 'Direktmeddelanden', sendMessage: 'Skicka', typeMessage: 'Skriv ditt meddelande...', beginner: 'Nybörjare', intermediate: 'Mellannivå', pro: 'Pro', newChat: 'Ny chatt', back: 'Tillbaka', save: 'Spara', cancel: 'Avbryt', enter: 'Gå in', adminCode: 'Ange adminkod', secretCode: 'Hemlig kod', uploadImage: 'Ladda upp bild', uploadFile: 'Ladda upp fil', voiceNote: 'Röstmeddelande', more: 'Mer', searchUser: 'Sök med ID', startChat: 'Starta chatt', noChats: 'Inga chattar ännu', searchUserId: 'Ange användar-ID...', search: 'Sök', userIdCopied: 'ID kopierat', bio: 'Bio', addBio: 'Tryck på pennan för att lägga till bio', addName: 'Tryck för att lägga till ditt namn', uploadFromGallery: 'Från galleriet', capturePhoto: 'Ta foto', privacyTitle: 'Integritet & Säkerhet', subscribeNow: 'Prenumerera nu', freeMessagesEnded: 'Gratis meddelanden för läge avslutade' },
  da: { ...EN_TRANSLATIONS, settings: 'Indstillinger', profile: 'Profil', chat: 'Chat', notifications: 'Notifikationer', language: 'Sprog', languageList: 'Sprogliste', privacy: 'Privatliv & Sikkerhed', appearance: 'Udseende & Temaer', logout: 'Log ud', login: 'Log ind', register: 'Opret konto', email: 'E-mail', password: 'Adgangskode', chatSettings: 'Chatindstillinger', accountSettings: 'Kontoindstillinger', adminRoom: 'Adminrum', backup: 'Sikkerhedskopi', light: 'Lyst', dark: 'Mørkt', mode: 'Tilstand', colors: 'Farver', updatesNotifications: 'Opdateringer & Notifikationer', messages: 'Direkte beskeder', sendMessage: 'Send', typeMessage: 'Skriv din besked...', beginner: 'Begynder', intermediate: 'Mellemniveau', pro: 'Pro', newChat: 'Ny chat', back: 'Tilbage', save: 'Gem', cancel: 'Annuller', enter: 'Gå ind', adminCode: 'Indtast adminkode', secretCode: 'Hemmelig kode', uploadImage: 'Upload billede', uploadFile: 'Upload fil', voiceNote: 'Talebeskede', more: 'Mere', searchUser: 'Søg med ID', startChat: 'Start chat', noChats: 'Ingen chats endnu', searchUserId: 'Indtast bruger-ID...', search: 'Søg', userIdCopied: 'ID kopieret', bio: 'Bio', addBio: 'Tryk på blyanten for at tilføje bio', addName: 'Tryk for at tilføje dit navn', uploadFromGallery: 'Fra galleri', capturePhoto: 'Tag foto', privacyTitle: 'Privatliv & Sikkerhed', subscribeNow: 'Abonner nu', freeMessagesEnded: 'Gratis beskeder for tilstand er afsluttet' },
  no: { ...EN_TRANSLATIONS, settings: 'Innstillinger', profile: 'Profil', chat: 'Chat', notifications: 'Varsler', language: 'Språk', languageList: 'Språkliste', privacy: 'Personvern & Sikkerhet', appearance: 'Utseende & Temaer', logout: 'Logg ut', login: 'Logg inn', register: 'Opprett konto', email: 'E-post', password: 'Passord', chatSettings: 'Chatinnstillinger', accountSettings: 'Kontoinnstillinger', adminRoom: 'Adminrom', backup: 'Sikkerhetskopi', light: 'Lyst', dark: 'Mørkt', mode: 'Modus', colors: 'Farger', updatesNotifications: 'Oppdateringer & Varsler', messages: 'Direktemeldinger', sendMessage: 'Send', typeMessage: 'Skriv meldingen din...', beginner: 'Nybegynner', intermediate: 'Mellomsteg', pro: 'Pro', newChat: 'Ny chat', back: 'Tilbake', save: 'Lagre', cancel: 'Avbryt', enter: 'Gå inn', adminCode: 'Skriv inn adminkode', secretCode: 'Hemmelig kode', uploadImage: 'Last opp bilde', uploadFile: 'Last opp fil', voiceNote: 'Talemelding', more: 'Mer', searchUser: 'Søk med ID', startChat: 'Start chat', noChats: 'Ingen chatter ennå', searchUserId: 'Skriv inn bruker-ID...', search: 'Søk', userIdCopied: 'ID kopiert', bio: 'Bio', addBio: 'Trykk på blyanten for å legge til bio', addName: 'Trykk for å legge til navnet ditt', uploadFromGallery: 'Fra galleri', capturePhoto: 'Ta foto', privacyTitle: 'Personvern & Sikkerhet', subscribeNow: 'Abonner nå', freeMessagesEnded: 'Gratismeldinger for modus er avsluttet' },
  fi: { ...EN_TRANSLATIONS, settings: 'Asetukset', profile: 'Profiili', chat: 'Chat', notifications: 'Ilmoitukset', language: 'Kieli', languageList: 'Kieliluettelo', privacy: 'Yksityisyys & Turvallisuus', appearance: 'Ulkoasu & Teemat', logout: 'Kirjaudu ulos', login: 'Kirjaudu sisään', register: 'Luo tili', email: 'Sähköposti', password: 'Salasana', chatSettings: 'Chatin asetukset', accountSettings: 'Tilin asetukset', adminRoom: 'Ylläpitohuone', backup: 'Varmuuskopio', light: 'Vaalea', dark: 'Tumma', mode: 'Tila', colors: 'Värit', updatesNotifications: 'Päivitykset & Ilmoitukset', messages: 'Suorat viestit', sendMessage: 'Lähetä', typeMessage: 'Kirjoita viestisi...', beginner: 'Aloittelija', intermediate: 'Keskitaso', pro: 'Pro', newChat: 'Uusi chat', back: 'Takaisin', save: 'Tallenna', cancel: 'Peruuta', enter: 'Syötä', adminCode: 'Syötä ylläpitokoodi', secretCode: 'Salainen koodi', uploadImage: 'Lataa kuva', uploadFile: 'Lataa tiedosto', voiceNote: 'Äänilokiviesti', more: 'Lisää', searchUser: 'Etsi ID:llä', startChat: 'Aloita chat', noChats: 'Ei chattejä vielä', searchUserId: 'Syötä käyttäjän ID...', search: 'Etsi', userIdCopied: 'ID kopioitu', bio: 'Bio', addBio: 'Napauta kynää lisätäksesi bion', addName: 'Napauta lisätäksesi nimesi', uploadFromGallery: 'Galleriasta', capturePhoto: 'Ota kuva', privacyTitle: 'Yksityisyys & Turvallisuus', subscribeNow: 'Tilaa nyt', freeMessagesEnded: 'Ilmaisviestit tilalle loppuivat' },
  pl: { ...EN_TRANSLATIONS, settings: 'Ustawienia', profile: 'Profil', chat: 'Czat', notifications: 'Powiadomienia', language: 'Język', languageList: 'Lista języków', privacy: 'Prywatność i bezpieczeństwo', appearance: 'Wygląd i motywy', logout: 'Wyloguj', login: 'Zaloguj', register: 'Utwórz konto', email: 'E-mail', password: 'Hasło', chatSettings: 'Ustawienia czatu', accountSettings: 'Ustawienia konta', adminRoom: 'Pokój administratora', backup: 'Kopia zapasowa', light: 'Jasny', dark: 'Ciemny', mode: 'Tryb', colors: 'Kolory', updatesNotifications: 'Aktualizacje i powiadomienia', messages: 'Wiadomości bezpośrednie', sendMessage: 'Wyślij', typeMessage: 'Wpisz wiadomość...', beginner: 'Początkujący', intermediate: 'Średni', pro: 'Pro', newChat: 'Nowy czat', back: 'Wstecz', save: 'Zapisz', cancel: 'Anuluj', enter: 'Wejdź', adminCode: 'Wpisz kod administratora', secretCode: 'Tajny kod', uploadImage: 'Prześlij obraz', uploadFile: 'Prześlij plik', voiceNote: 'Wiadomość głosowa', more: 'Więcej', searchUser: 'Szukaj po ID', startChat: 'Rozpocznij czat', noChats: 'Brak czatów', searchUserId: 'Wpisz ID użytkownika...', search: 'Szukaj', userIdCopied: 'ID skopiowane', bio: 'Bio', addBio: 'Kliknij ołówek, aby dodać bio', addName: 'Kliknij, aby dodać imię', uploadFromGallery: 'Z galerii', capturePhoto: 'Zrób zdjęcie', privacyTitle: 'Prywatność i bezpieczeństwo', subscribeNow: 'Subskrybuj teraz', freeMessagesEnded: 'Darmowe wiadomości dla trybu zakończyły się' },
  cs: { ...EN_TRANSLATIONS, settings: 'Nastavení', profile: 'Profil', chat: 'Chat', notifications: 'Oznámení', language: 'Jazyk', languageList: 'Seznam jazyků', privacy: 'Soukromí a bezpečnost', appearance: 'Vzhled a motivy', logout: 'Odhlásit se', login: 'Přihlásit se', register: 'Vytvořit účet', email: 'E-mail', password: 'Heslo', chatSettings: 'Nastavení chatu', accountSettings: 'Nastavení účtu', adminRoom: 'Místnost správce', backup: 'Záloha', light: 'Světlý', dark: 'Tmavý', mode: 'Režim', colors: 'Barvy', updatesNotifications: 'Aktualizace a oznámení', messages: 'Přímé zprávy', sendMessage: 'Odeslat', typeMessage: 'Napište zprávu...', beginner: 'Začátečník', intermediate: 'Střední', pro: 'Pro', newChat: 'Nový chat', back: 'Zpět', save: 'Uložit', cancel: 'Zrušit', enter: 'Vstoupit', adminCode: 'Zadejte kód správce', secretCode: 'Tajný kód', uploadImage: 'Nahrát obrázek', uploadFile: 'Nahrát soubor', voiceNote: 'Hlasová zpráva', more: 'Více', searchUser: 'Hledat podle ID', startChat: 'Zahájit chat', noChats: 'Žádné chaty', searchUserId: 'Zadejte ID uživatele...', search: 'Hledat', userIdCopied: 'ID zkopírováno', bio: 'Bio', addBio: 'Klikněte na tužku pro přidání bios', addName: 'Klikněte pro přidání jména', uploadFromGallery: 'Z galerie', capturePhoto: 'Pořídit foto', privacyTitle: 'Soukromí a bezpečnost', subscribeNow: 'Přihlásit se k odběru', freeMessagesEnded: 'Bezplatné zprávy pro režim skončily' },
  hu: { ...EN_TRANSLATIONS, settings: 'Beállítások', profile: 'Profil', chat: 'Chat', notifications: 'Értesítések', language: 'Nyelv', languageList: 'Nyelvlista', privacy: 'Adatvédelem és biztonság', appearance: 'Megjelenés és témák', logout: 'Kijelentkezés', login: 'Bejelentkezés', register: 'Fiók létrehozása', email: 'E-mail', password: 'Jelszó', chatSettings: 'Chat-beállítások', accountSettings: 'Fiókbeállítások', adminRoom: 'Adminisztrátori szoba', backup: 'Biztonsági mentés', light: 'Világos', dark: 'Sötét', mode: 'Mód', colors: 'Színek', updatesNotifications: 'Frissítések és értesítések', messages: 'Közvetlen üzenetek', sendMessage: 'Küldés', typeMessage: 'Írja be az üzenetét...', beginner: 'Kezdő', intermediate: 'Középhaladó', pro: 'Pro', newChat: 'Új chat', back: 'Vissza', save: 'Mentés', cancel: 'Mégse', enter: 'Belépés', adminCode: 'Adja meg az admin kódot', secretCode: 'Titkos kód', uploadImage: 'Kép feltöltése', uploadFile: 'Fájl feltöltése', voiceNote: 'Hangüzenet', more: 'Több', searchUser: 'Keresés ID alapján', startChat: 'Chat indítása', noChats: 'Még nincs chat', searchUserId: 'Adja meg a felhasználói ID-t...', search: 'Keresés', userIdCopied: 'ID másolva', bio: 'Bio', addBio: 'Kattintson a ceruzára a bio hozzáadásához', addName: 'Kattintson a neve hozzáadásához', uploadFromGallery: 'A galériából', capturePhoto: 'Fotó készítése', privacyTitle: 'Adatvédelem és biztonság', subscribeNow: 'Feliratkozás most', freeMessagesEnded: 'Az ingyenes üzenetek módhoz véget értek' },
  ro: { ...EN_TRANSLATIONS, settings: 'Setări', profile: 'Profil', chat: 'Chat', notifications: 'Notificări', language: 'Limbă', languageList: 'Lista de limbi', privacy: 'Confidențialitate și securitate', appearance: 'Aspect și teme', logout: 'Deconectare', login: 'Autentificare', register: 'Creare cont', email: 'E-mail', password: 'Parolă', chatSettings: 'Setări chat', accountSettings: 'Setări cont', adminRoom: 'Camera administratorului', backup: 'Copie de rezervă', light: 'Luminos', dark: 'Întunecat', mode: 'Mod', colors: 'Culori', updatesNotifications: 'Actualizări și notificări', messages: 'Mesaje directe', sendMessage: 'Trimite', typeMessage: 'Scrie mesajul tău...', beginner: 'Începător', intermediate: 'Intermediar', pro: 'Pro', newChat: 'Chat nou', back: 'Înapoi', save: 'Salvare', cancel: 'Anulare', enter: 'Intrare', adminCode: 'Introduceți codul de administrator', secretCode: 'Cod secret', uploadImage: 'Încarcă imagine', uploadFile: 'Încarcă fișier', voiceNote: 'Mesaj vocal', more: 'Mai mult', searchUser: 'Caută după ID', startChat: 'Începe chat', noChats: 'Nu există chat-uri', searchUserId: 'Introduceți ID-ul utilizatorului...', search: 'Caută', userIdCopied: 'ID copiat', bio: 'Bio', addBio: 'Atinge creionul pentru a adăuga bio', addName: 'Atinge pentru a adăuga numele', uploadFromGallery: 'Din galerie', capturePhoto: 'Fă o fotografie', privacyTitle: 'Confidențialitate și securitate', subscribeNow: 'Abonează-te acum', freeMessagesEnded: 'Mesajele gratuite pentru mod s-au terminat' },
  he: { ...AR_TRANSLATIONS, appName: 'הד', settings: 'הגדרות', profile: 'פרופיל', chat: 'צ\'אט', notifications: 'התראות', language: 'שפה', languageList: 'רשימת שפות', privacy: 'פרטיות ואבטחה', appearance: 'מראה ונושאים', logout: 'התנתק', login: 'התחבר', register: 'יצירת חשבון', email: 'אימייל', password: 'סיסמה', chatSettings: 'הגדרות צ\'אט', accountSettings: 'הגדרות חשבון', adminRoom: 'חדר מנהל', backup: 'גיבוי', light: 'בהיר', dark: 'כהה', mode: 'מצב', colors: 'צבעים', updatesNotifications: 'עדכונים והתראות', messages: 'הודעות ישירות', sendMessage: 'שלח', typeMessage: 'כתוב את ההודעה שלך...', beginner: 'מתחיל', intermediate: 'בינוני', pro: 'פרו', newChat: 'צ\'אט חדש', back: 'חזור', save: 'שמור', cancel: 'ביטול', enter: 'כניסה', adminCode: 'הזן קוד מנהל', secretCode: 'קוד סודי', uploadImage: 'העלה תמונה', uploadFile: 'העלה קובץ', voiceNote: 'הודעה קולית', more: 'עוד', searchUser: 'חפש לפי ID', startChat: 'התחל צ\'אט', noChats: 'אין צ\'אטים עדיין', searchUserId: 'הזן ID משתמש...', search: 'חפש', userIdCopied: 'ID הועתק', bio: 'ביוגרפיה', addBio: 'לחץ על העיפרון להוספת ביוגרפיה', addName: 'לחץ להוספת שמך', uploadFromGallery: 'מהגלריה', capturePhoto: 'צלם תמונה', privacyTitle: 'פרטיות ואבטחה', subscribeNow: 'הירשם עכשיו', freeMessagesEnded: 'הודעות חינם למצב הסתיימו' },
  sw: { ...EN_TRANSLATIONS, settings: 'Mipangilio', profile: 'Wasifu', chat: 'Mazungumzo', notifications: 'Arifa', language: 'Lugha', languageList: 'Orodha ya Lugha', privacy: 'Faragha na Usalama', appearance: 'Muonekano na Mandhari', logout: 'Toka', login: 'Ingia', register: 'Unda akaunti', email: 'Barua pepe', password: 'Neno la siri', chatSettings: 'Mipangilio ya mazungumzo', accountSettings: 'Mipangilio ya akaunti', adminRoom: 'Chumba cha msimamizi', backup: 'Nakala rudufu', light: 'Mwanga', dark: 'Giza', mode: 'Hali', colors: 'Rangi', updatesNotifications: 'Masasisho na Arifa', messages: 'Ujumbe wa moja kwa moja', sendMessage: 'Tuma', typeMessage: 'Andika ujumbe wako...', beginner: 'Mwanzo', intermediate: 'Kati', pro: 'Pro', newChat: 'Mazungumzo mapya', back: 'Rudi', save: 'Hifadhi', cancel: 'Ghairi', enter: 'Ingia', adminCode: 'Ingiza msimbo wa msimamizi', secretCode: 'Msimbo wa siri', uploadImage: 'Pakia picha', uploadFile: 'Pakia faili', voiceNote: 'Kumbukumbu ya sauti', more: 'Zaidi', searchUser: 'Tafuta kwa ID', startChat: 'Anza mazungumzo', noChats: 'Hakuna mazungumzo bado', searchUserId: 'Ingiza ID ya mtumiaji...', search: 'Tafuta', userIdCopied: 'ID imenakiliwa', bio: 'Wasifu', addBio: 'Gusa kalamu kuongeza wasifu', addName: 'Gusa kuongeza jina lako', uploadFromGallery: 'Kutoka kwenye matunzio', capturePhoto: 'Piga picha', privacyTitle: 'Faragha na Usalama', subscribeNow: 'Jiandikishe sasa', freeMessagesEnded: 'Ujumbe wa bure kwa hali umekwisha' },
};

export const getTranslations = (lang: SupportedLanguage): AppTranslations => {
  return TRANSLATIONS_MAP[lang] || AR_TRANSLATIONS;
};

export const THEME_ACCENTS: Record<ThemeAccent, { label: string; primary: string; preview: string }> = {
  ocean: { label: 'محيط', primary: '195 100% 50%', preview: '#00bfff' },
  emerald: { label: 'زمرد', primary: '160 84% 39%', preview: '#10b981' },
  sunset: { label: 'غروب', primary: '25 95% 53%', preview: '#f97316' },
  purple: { label: 'بنفسجي', primary: '270 76% 60%', preview: '#8b5cf6' },
  rose: { label: 'وردي', primary: '340 82% 52%', preview: '#f43f5e' },
  amber: { label: 'كهرماني', primary: '38 92% 50%', preview: '#f59e0b' },
  crimson: { label: 'قرمزي', primary: '0 72% 51%', preview: '#ef4444' },
  teal: { label: 'أزرق مخضر', primary: '175 77% 40%', preview: '#14b8a6' },
  indigo: { label: 'نيلي', primary: '239 84% 67%', preview: '#6366f1' },
  lime: { label: 'ليموني', primary: '84 81% 44%', preview: '#84cc16' },
};

const TEXT_AI_KEYS = [
  'openai_api_key', 'deepai_api_key', 'darkai_api_key', 'deepseek_api_key',
  'anthropic_api_key', 'cohere_api_key', 'mistral_api_key', 'groq_api_key',
  'together_api_key', 'perplexity_api_key', 'google_gemini_api_key', 'azure_openai_key',
  'fireworks_api_key', 'huggingface_api_key', 'replicate_api_key', 'openrouter_api_key',
  'novita_api_key', 'ai21_api_key', 'xai_api_key', 'ollama_api_key',
];

const IMAGE_AI_KEYS = [
  'openai_image_key', 'stability_api_key', 'midjourney_api_key', 'leonardo_api_key',
  'deepai_image_key', 'replicate_image_key', 'huggingface_image_key', 'dreamstudio_api_key',
  'clipdrop_api_key', 'getimg_api_key', 'playground_api_key', 'krea_api_key',
  'invokeai_api_key', 'runway_api_key', 'scenario_api_key', 'pixai_api_key',
  'ideogram_api_key', 'segmind_api_key', 'novelai_image_key', 'mage_api_key',
];

export { TEXT_AI_KEYS, IMAGE_AI_KEYS };

const generateUniqueUserId = (): string => {
  const timestamp = Date.now().toString(36).toUpperCase();
  const random = crypto.randomUUID().replace(/-/g, '').slice(0, 6).toUpperCase();
  return `${timestamp}-${random}`;
};

const hashPassword = (email: string, password: string): string => {
  const str = email.toLowerCase().trim() + ':' + password + ':sada-secure-2024';
  let hash = 5381;
  for (let i = 0; i < str.length; i++) {
    hash = ((hash << 5) + hash) + str.charCodeAt(i);
    hash = hash & hash;
  }
  return Math.abs(hash).toString(36) + '_' + btoa(str.slice(0, 8)).replace(/=/g, '');
};

export interface LocalAccount {
  id: string;
  email: string;
  passwordHash: string;
  createdAt: number;
}

export interface AppState {
  localAccounts: LocalAccount[];
  currentUserId: string | null;
  localSignIn: (email: string, password: string) => { error: string | null };
  localSignUp: (email: string, password: string) => { error: string | null };
  localSignOut: () => void;

  isLoggedIn: boolean;
  email: string;
  password: string;
  login: (email: string, password: string) => void;
  logout: () => void;
  register: (email: string, password: string) => void;

  profile: UserProfile;
  updateProfile: (profile: Partial<UserProfile>) => void;

  chatRooms: ChatRoom[];
  activeChatId: string | null;
  chatCategory: ChatCategory;
  setChatCategory: (cat: ChatCategory) => void;
  createChat: () => string;
  deleteChat: (id: string) => void;
  addMessage: (chatId: string, message: Omit<Message, 'id' | 'timestamp'>) => void;
  setActiveChat: (id: string | null) => void;

  aiMode: 'fast' | 'thinker' | 'pro';
  messageCount: { fast: number; thinker: number; pro: number };
  setAiMode: (mode: 'fast' | 'thinker' | 'pro') => void;
  incrementMessageCount: () => void;
  isPaid: boolean;
  setPaid: (paid: boolean) => void;

  selectedTextAiKey: string;
  selectedImageAiKey: string;
  apiKeys: Record<string, string>;
  setSelectedTextAiKey: (key: string) => void;
  setSelectedImageAiKey: (key: string) => void;
  setApiKey: (keyName: string, value: string) => void;
  masterCardNumber: string;
  setMasterCardNumber: (num: string) => void;
  serverUrl: string;
  setServerUrl: (url: string) => void;
  subscriptionPrices: { beginner: string; intermediate: string; pro: string };
  setSubscriptionPrice: (tier: 'beginner' | 'intermediate' | 'pro', price: string) => void;

  themeMode: ThemeMode;
  themeAccent: ThemeAccent;
  setThemeMode: (mode: ThemeMode) => void;
  setThemeAccent: (accent: ThemeAccent) => void;

  notifications: { id: string; title: string; description: string; icon: string; read: boolean }[];
  addNotification: (n: Omit<AppState['notifications'][0], 'id' | 'read'>) => void;

  drawings: { id: string; dataUrl: string; createdAt: number }[];
  saveDrawing: (dataUrl: string) => void;

  feedPosts: FeedPost[];
  addPost: (content: string, image?: string) => void;
  editPost: (id: string, content: string) => void;
  deletePost: (id: string) => void;
  addComment: (postId: string, content: string) => void;

  language: SupportedLanguage;
  setLanguage: (lang: SupportedLanguage) => void;
  t: AppTranslations;

  gameProjects: GameProject[];
  activeProjectId: string | null;
  createGameProject: (name: string, size: number) => string;
  deleteGameProject: (id: string) => void;
  setActiveProject: (id: string | null) => void;
  updateGridCell: (projectId: string, row: number, col: number, element: string | null) => void;
  updateProjectSettings: (projectId: string, settings: Partial<Pick<GameProject, 'bgColor' | 'showGrid' | 'gridSize' | 'name'>>) => void;
}

const createEmptyGrid = (size: number): GridCell[][] =>
  Array.from({ length: size }, () =>
    Array.from({ length: size }, () => ({ element: null, color: '#333333', rotation: 0 }))
  );

export const useAppStore = create<AppState>()(
  persist(
    (set, get) => ({
      localAccounts: [],
      currentUserId: null,
      localSignIn: (email, password) => {
        const accounts = get().localAccounts;
        const hash = hashPassword(email, password);
        const account = accounts.find(
          (a) => a.email.toLowerCase() === email.toLowerCase().trim() && a.passwordHash === hash
        );
        if (!account) {
          return { error: 'البريد الإلكتروني أو كلمة المرور غير صحيحة' };
        }
        set({ currentUserId: account.id, isLoggedIn: true, email: account.email });
        return { error: null };
      },
      localSignUp: (email, password) => {
        const accounts = get().localAccounts;
        const exists = accounts.find((a) => a.email.toLowerCase() === email.toLowerCase().trim());
        if (exists) {
          return { error: 'هذا البريد الإلكتروني مسجل بالفعل' };
        }
        const id = generateUniqueUserId();
        const newAccount: LocalAccount = {
          id,
          email: email.toLowerCase().trim(),
          passwordHash: hashPassword(email, password),
          createdAt: Date.now(),
        };
        set((s) => ({
          localAccounts: [...s.localAccounts, newAccount],
          currentUserId: id,
          isLoggedIn: true,
          email: newAccount.email,
          profile: { ...s.profile, userId: id },
        }));
        return { error: null };
      },
      localSignOut: () => set({ currentUserId: null, isLoggedIn: false, email: '' }),

      isLoggedIn: false,
      email: '',
      password: '',
      login: (email, password) => {
        const state = get();
        if (state.email === email && state.password === password) {
          set({ isLoggedIn: true });
        } else if (!state.email) {
          set({ isLoggedIn: true, email, password });
        }
      },
      logout: () => set({ isLoggedIn: false }),
      register: (email, password) => {
        const userId = generateUniqueUserId();
        set({ email, password, isLoggedIn: true, profile: { ...get().profile, userId } });
      },

      profile: { name: '', bio: '', avatar: '', userId: generateUniqueUserId() },
      updateProfile: (p) => set((s) => ({ profile: { ...s.profile, ...p } })),

      chatRooms: [],
      activeChatId: null,
      chatCategory: 'beginner',
      setChatCategory: (cat) => set({ chatCategory: cat }),
      createChat: () => {
        const id = crypto.randomUUID();
        set((s) => ({
          chatRooms: [...s.chatRooms, { id, title: `محادثة جديدة`, messages: [], createdAt: Date.now() }],
          activeChatId: id,
        }));
        return id;
      },
      deleteChat: (id) => set((s) => ({
        chatRooms: s.chatRooms.filter((c) => c.id !== id),
        activeChatId: s.activeChatId === id ? null : s.activeChatId,
      })),
      addMessage: (chatId, msg) => set((s) => ({
        chatRooms: s.chatRooms.map((c) =>
          c.id === chatId
            ? { ...c, messages: [...c.messages, { ...msg, id: crypto.randomUUID(), timestamp: Date.now() }] }
            : c
        ),
      })),
      setActiveChat: (id) => set({ activeChatId: id }),

      aiMode: 'fast',
      messageCount: { fast: 0, thinker: 0, pro: 0 },
      setAiMode: (mode) => set({ aiMode: mode }),
      incrementMessageCount: () => set((s) => ({
        messageCount: { ...s.messageCount, [s.aiMode]: s.messageCount[s.aiMode] + 1 },
      })),
      isPaid: false,
      setPaid: (paid) => set({ isPaid: paid }),

      selectedTextAiKey: 'openai_api_key',
      selectedImageAiKey: 'openai_image_key',
      apiKeys: {},
      setSelectedTextAiKey: (key) => set({ selectedTextAiKey: key }),
      setSelectedImageAiKey: (key) => set({ selectedImageAiKey: key }),
      setApiKey: (keyName, value) => set((s) => ({ apiKeys: { ...s.apiKeys, [keyName]: value } })),
      masterCardNumber: '',
      setMasterCardNumber: (num) => set({ masterCardNumber: num }),
      serverUrl: '',
      setServerUrl: (url) => set({ serverUrl: url }),
      subscriptionPrices: { beginner: '', intermediate: '', pro: '' },
      setSubscriptionPrice: (tier, price) => set((s) => ({
        subscriptionPrices: { ...s.subscriptionPrices, [tier]: price },
      })),

      themeMode: 'dark',
      themeAccent: 'ocean',
      setThemeMode: (mode) => set({ themeMode: mode }),
      setThemeAccent: (accent) => set({ themeAccent: accent }),

      notifications: [
        { id: '1', title: 'تحديث صدى 2.0', description: 'تحديث صدى 2.0 جاهز للتثبيت - إضافة ميزات جديدة وتحسينات في الأداء', icon: 'settings', read: false },
        { id: '2', title: 'أسعار الاشتراكات', description: 'تحقق من أحدث أسعار باقات الاشتراك في صدى', icon: 'payment', read: false },
        { id: '3', title: 'ميزة جديدة: الرسائل الصوتية', description: 'يمكنك الآن إرسال رسائل صوتية في المحادثات', icon: 'settings', read: false },
      ],
      addNotification: (n) => set((s) => ({
        notifications: [...s.notifications, { ...n, id: crypto.randomUUID(), read: false }],
      })),

      drawings: [],
      saveDrawing: (dataUrl) => set((s) => ({
        drawings: [...s.drawings, { id: crypto.randomUUID(), dataUrl, createdAt: Date.now() }],
      })),

      feedPosts: [
        {
          id: '1',
          author: 'صدى',
          authorId: 'SYSTEM',
          content: 'مرحباً بالجميع في تطبيق صدى! 🎉',
          timestamp: Date.now() - 3600000,
          comments: [
            { id: 'c1', author: 'صدى', content: 'أهلاً وسهلاً! 👋', timestamp: Date.now() - 3000000 },
          ],
        },
      ],
      addPost: (content, image?) => set((s) => ({
        feedPosts: [
          { id: crypto.randomUUID(), author: s.profile.name || 'مجهول', authorId: s.profile.userId, content, image, timestamp: Date.now(), comments: [] },
          ...s.feedPosts,
        ],
      })),
      editPost: (id, content) => set((s) => ({
        feedPosts: s.feedPosts.map((p) => (p.id === id ? { ...p, content } : p)),
      })),
      deletePost: (id) => set((s) => ({
        feedPosts: s.feedPosts.filter((p) => p.id !== id),
      })),
      addComment: (postId, content) => set((s) => ({
        feedPosts: s.feedPosts.map((p) =>
          p.id === postId
            ? {
                ...p,
                comments: [
                  ...p.comments,
                  { id: crypto.randomUUID(), author: s.profile.name || 'مجهول', content, timestamp: Date.now() },
                ],
              }
            : p
        ),
      })),

      language: 'ar',
      setLanguage: (lang) => {
        const t = getTranslations(lang);
        const rtl = isRTL(lang);
        document.documentElement.dir = rtl ? 'rtl' : 'ltr';
        document.documentElement.lang = lang;
        set({ language: lang, t });
      },
      t: AR_TRANSLATIONS,

      gameProjects: [],
      activeProjectId: null,
      createGameProject: (name, size) => {
        const id = crypto.randomUUID();
        set((s) => ({
          gameProjects: [
            ...s.gameProjects,
            { id, name, grid: createEmptyGrid(size), gridSize: size, bgColor: '#1a1a2e', showGrid: true, createdAt: Date.now(), updatedAt: Date.now() },
          ],
          activeProjectId: id,
        }));
        return id;
      },
      deleteGameProject: (id) => set((s) => ({
        gameProjects: s.gameProjects.filter((p) => p.id !== id),
        activeProjectId: s.activeProjectId === id ? null : s.activeProjectId,
      })),
      setActiveProject: (id) => set({ activeProjectId: id }),
      updateGridCell: (projectId, row, col, element) => set((s) => ({
        gameProjects: s.gameProjects.map((p) => {
          if (p.id !== projectId) return p;
          const newGrid = p.grid.map((r, ri) =>
            r.map((c, ci) => (ri === row && ci === col ? { ...c, element } : c))
          );
          return { ...p, grid: newGrid, updatedAt: Date.now() };
        }),
      })),
      updateProjectSettings: (projectId, settings) => set((s) => ({
        gameProjects: s.gameProjects.map((p) => {
          if (p.id !== projectId) return p;
          const updated = { ...p, ...settings, updatedAt: Date.now() };
          if (settings.gridSize && settings.gridSize !== p.gridSize) {
            updated.grid = createEmptyGrid(settings.gridSize);
          }
          return updated;
        }),
      })),
    }),
    {
      name: 'sada-storage',
      onRehydrateStorage: () => (state) => {
        if (state) {
          state.t = getTranslations(state.language || 'ar');
          const rtl = isRTL(state.language || 'ar');
          document.documentElement.dir = rtl ? 'rtl' : 'ltr';
          document.documentElement.lang = state.language || 'ar';
        }
      },
    }
  )
);
