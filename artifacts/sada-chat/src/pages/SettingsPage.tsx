import { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { useAppStore, THEME_ACCENTS, ThemeAccent } from '@/store/useAppStore';
import { useAuth } from '@/hooks/useAuth';
import { User, Lock, Bell, MessageCircle, Shield, CloudUpload, ChevronDown, Globe, Palette, Sun, Moon, X } from 'lucide-react';
import PageHeader from '@/components/PageHeader';
import BottomNav from '@/components/BottomNav';

const PRIVACY_TEXT = `تطبيق صدى يلتزم بأعلى معايير الأمان والخصوصية لضمان حماية بيانات المستخدمين. يوفر نظام تسجيل دخول آمن يعتمد على كلمات مرور مشفرة لحماية حسابات المستخدمين. يتم تخزين جميع البيانات الشخصية بطريقة مشفرة باستخدام أحدث تقنيات التشفير لضمان عدم الوصول غير المصرح به. يتم الحفاظ على سرية جميع المعلومات الخاصة بالمستخدمين ولا يتم مشاركتها مع أي طرف ثالث بدون إذن واضح من المستخدم.

يسمح التطبيق للمستخدم بالتحكم الكامل في إعدادات الخصوصية مثل إخفاء الملف الشخصي أو إخفاء النشاطات. يوفر التطبيق ميزة تسجيل الخروج التلقائي بعد فترة من عدم النشاط لحماية الحساب. يدعم التطبيق المصادقة الثنائية لتوفير طبقة أمان إضافية. يسمح التطبيق بتغيير كلمة المرور في أي وقت مع إعلام المستخدم بأي تغييرات تطرأ على حسابه.

يستخدم التطبيق بروتوكولات HTTPS لتشفير جميع البيانات أثناء النقل. يتم فحص التطبيق بشكل دوري للتأكد من عدم وجود ثغرات أمنية. تُدار كلمات المرور بشكل آمن ومشفّر يمنع وصول أي جهة خارجية إليها. تتم حماية جميع الصور والملفات التي يرفعها المستخدم. يمكن للمستخدمين الإبلاغ عن أي نشاط مشبوه أو محتوى غير مناسب، ويعالج التطبيق هذه البلاغات بسرية وأمان. يتم تحديث نظام الأمان باستمرار لمواكبة أحدث التهديدات الإلكترونية.

يوفر التطبيق إشعارات لحظية حول أي نشاط غير عادي. يتم التحكم بالوصول إلى البيانات الحساسة بحيث يقتصر على الأشخاص المصرح لهم فقط. جميع عمليات الدفع والمعاملات المالية محمية باستخدام تشفير قوي. يتم تسجيل الدخول من الأجهزة الجديدة بموافقة المستخدم لضمان الأمان. يمنح التطبيق للمستخدم القدرة على مراجعة وتعديل المعلومات الشخصية في أي وقت. يتم تخزين جميع سجلات النشاطات بشكل آمن لتتبع أي استخدام مشبوه دون المساس بالخصوصية.

يتم حماية البيانات من الهجمات الخارجية مثل الاختراقات أو محاولات الوصول غير المصرح به. يوفر التطبيق ميزة الحماية من هجمات التصيد الاحتيالي ويتم فحص الروابط والملفات المرفقة لضمان الأمان. يتم التأكد من تحديث جميع مكونات التطبيق بانتظام. يوفر التطبيق تعليمات واضحة حول حماية الحسابات. يمنع التطبيق تخزين كلمات المرور بشكل نص عادي. يحافظ التطبيق على سرية المحادثات والرسائل دون أي تدخل خارجي.

تتم مراقبة الأنشطة المشبوهة على المنصة بشكل مستمر. يمنح التطبيق إمكانية تفعيل وإيقاف مشاركة الموقع الجغرافي بشكل كامل. يتيح التطبيق للمستخدم التحكم في من يمكنه رؤية ملفه الشخصي. يوفر التطبيق نسخ احتياطية مشفرة للبيانات. يتم فحص التطبيق باستمرار من قبل خبراء الأمن. تتم حماية قواعد البيانات باستخدام طبقات متعددة من الأمان. يوفر التطبيق تعليمات واضحة حول كيفية التعامل مع محاولات الاحتيال الإلكتروني.

يتم تشفير جميع المحادثات والمرفقات. يتم إخطار المستخدم فور حدوث أي تغييرات على إعدادات الأمان. يتم التحكم بإمكانية مشاركة البيانات مع أطراف ثالثة بشكل صارم. تتم مراقبة أي محاولات تسجيل دخول غير مصرح بها. يوفر التطبيق آليات لإعادة تعيين كلمة المرور بأمان. يتم تشفير جميع الرسائل والملفات. تتم حماية الوصول إلى الحساب من خلال جلسات مؤقتة تنتهي بعد وقت محدد.

يتم تسجيل جميع محاولات الدخول غير الناجحة وتحليلها. يوفر التطبيق إشعارات حول الأنشطة غير المعتادة. تتم حماية جميع مكونات التطبيق من التلاعب. يتم تشفير جميع بيانات الموقع الجغرافي. يتم تحديث نظام الأمان تلقائياً. يتم التحكم بالوصول إلى المعلومات الحساسة. يوفر التطبيق حماية كاملة للبيانات المالية. يتم تقديم تعليمات واضحة حول الاستخدام الآمن. يتم منع تخزين البيانات في أماكن غير آمنة.

تتم مراقبة محاولات الوصول غير المصرح بها. يتم إخطار المستخدم بأي نشاط غير عادي. يتم إدارة جميع الصلاحيات من قبل المسؤولين المصرح لهم فقط. يوفر التطبيق نظام تنبيهات للتهديدات. يتم تشفير كلمات المرور بتقنيات حديثة. يُمنع الوصول من الأجهزة غير المعروفة. تُراقب التغييرات على إعدادات الأمان. تُحمى الصور والملفات بتشفير تام. يُمنع مشاركة البيانات بدون موافقة صريحة. تُحدّث بروتوكولات الأمان بانتظام.

تُقدم تعليمات للتعامل مع البريد المشبوه. تُراقب الأنشطة لمنع الهجمات. تتوفر آليات لاستعادة الحسابات. تُفحص الروابط والمرفقات قبل عرضها. تُقيد مشاركة المعلومات الحساسة. تُرسل إشعارات فورية عند محاولات الدخول غير المصرح بها. يُفحص التطبيق لاكتشاف الثغرات. تُقدم إرشادات لحماية الحساب. تتوفر حماية من البرمجيات الضارة. تُدار الصلاحيات بدقة. تُقدم تعليمات لحماية المعلومات الدائمة.

تُحمى سجلات النشاطات من التلاعب. تُراقب عمليات الدفع بصرامة. تتوفر إشعارات للنشاط غير المعتاد. يُتحكم في مشاركة الموقع لضمان الخصوصية. تُحمى المحادثات والملفات. تُحدّث أنظمة الأمان باستمرار. تُقدم تعليمات لاستخدام كلمات مرور قوية. تُدار الجلسات لتنتهي تلقائياً. تُراقب محاولات الوصول الفورية. تُحمى مكونات التطبيق من التعديلات. يُخطر المستخدم بتغييرات الخصوصية. ويوفر التطبيق التحكم الكامل في إعدادات الخصوصية والأمان لضمان تجربة استخدام آمنة ومريحة.`;

const SettingsPage = () => {
  const { themeMode, setThemeMode, themeAccent, setThemeAccent, t } = useAppStore();
  const { signOut } = useAuth();
  const navigate = useNavigate();
  const [showAdmin, setShowAdmin] = useState(false);
  const [adminCode, setAdminCode] = useState('');
  const [showAppearance, setShowAppearance] = useState(false);
  const [showPrivacy, setShowPrivacy] = useState(false);

  const handleAdminAccess = () => {
    if (adminCode === 'Abod/0774') {
      navigate('/admin');
      setShowAdmin(false);
      setAdminCode('');
    }
  };

  const handleLogout = async () => {
    await signOut();
    navigate('/login');
  };

  const sections = [
    { icon: User, label: t.accountSettings, action: () => navigate('/profile') },
    { icon: Bell, label: t.notifications, action: () => navigate('/notifications') },
    { icon: MessageCircle, label: t.chatSettings, action: () => navigate('/chat') },
  ];

  return (
    <div className="flex flex-col h-[100dvh] gradient-bg">
      <PageHeader title={t.settings} />
      <div className="flex-1 overflow-y-auto px-4 py-4 space-y-3">
        {sections.map(({ icon: Icon, label, action }) => (
          <button key={label} onClick={action} className="w-full glass-card p-4 flex items-center justify-between active:scale-[0.98] transition-transform">
            <ChevronDown className="w-5 h-5 text-muted-foreground -rotate-90" />
            <div className="flex items-center gap-3 min-w-0 flex-1 justify-end">
              <span className="font-bold text-sm truncate">{label}</span>
              <div className="w-10 h-10 rounded-full bg-primary/20 flex items-center justify-center flex-shrink-0"><Icon className="w-5 h-5 text-primary" /></div>
            </div>
          </button>
        ))}

        {/* Privacy & Security */}
        <button onClick={() => setShowPrivacy(true)} className="w-full glass-card p-4 flex items-center justify-between active:scale-[0.98] transition-transform">
          <ChevronDown className="w-5 h-5 text-muted-foreground -rotate-90" />
          <div className="flex items-center gap-3 min-w-0 flex-1 justify-end">
            <span className="font-bold text-sm truncate">{t.privacy}</span>
            <div className="w-10 h-10 rounded-full bg-primary/20 flex items-center justify-center flex-shrink-0"><Lock className="w-5 h-5 text-primary" /></div>
          </div>
        </button>

        {/* Appearance */}
        <button onClick={() => setShowAppearance(!showAppearance)} className="w-full glass-card p-4 flex items-center justify-between active:scale-[0.98] transition-transform">
          <ChevronDown className={`w-5 h-5 text-muted-foreground transition-transform ${showAppearance ? '' : '-rotate-90'}`} />
          <div className="flex items-center gap-3 min-w-0 flex-1 justify-end">
            <span className="font-bold text-sm truncate">{t.appearance}</span>
            <div className="w-10 h-10 rounded-full bg-primary/20 flex items-center justify-center flex-shrink-0"><Palette className="w-5 h-5 text-primary" /></div>
          </div>
        </button>

        {showAppearance && (
          <div className="glass-card p-4 space-y-4 animate-fade-in">
            <div className="flex items-center justify-between flex-wrap gap-2">
              <div className="flex gap-2 flex-wrap">
                <button onClick={() => setThemeMode('light')} className={`flex items-center gap-1 px-3 py-2 rounded-xl text-xs font-bold transition-all active:scale-95 ${themeMode === 'light' ? 'glow-btn' : 'glass-card'}`}>
                  <Sun className="w-4 h-4" /> {t.light}
                </button>
                <button onClick={() => setThemeMode('dark')} className={`flex items-center gap-1 px-3 py-2 rounded-xl text-xs font-bold transition-all active:scale-95 ${themeMode === 'dark' ? 'glow-btn' : 'glass-card'}`}>
                  <Moon className="w-4 h-4" /> {t.dark}
                </button>
              </div>
              <span className="text-sm font-bold">{t.mode}</span>
            </div>
            <div>
              <p className="text-sm font-bold text-right mb-3">{t.colors}</p>
              <div className="grid grid-cols-5 gap-2">
                {(Object.keys(THEME_ACCENTS) as ThemeAccent[]).map((accent) => (
                  <button key={accent} onClick={() => setThemeAccent(accent)} className={`flex flex-col items-center gap-1 p-2 rounded-xl transition-all active:scale-90 ${themeAccent === accent ? 'ring-2 ring-primary bg-primary/10' : 'glass-card'}`}>
                    <div className="w-8 h-8 rounded-full border-2 border-background" style={{ backgroundColor: THEME_ACCENTS[accent].preview }} />
                    <span className="text-[9px] text-center leading-tight">{THEME_ACCENTS[accent].label}</span>
                  </button>
                ))}
              </div>
            </div>
          </div>
        )}

        <button onClick={() => navigate('/language')} className="w-full glass-card p-4 flex items-center justify-between active:scale-[0.98] transition-transform">
          <ChevronDown className="w-5 h-5 text-muted-foreground -rotate-90" />
          <div className="flex items-center gap-3 min-w-0 flex-1 justify-end">
            <span className="font-bold text-sm truncate">{t.language}</span>
            <div className="w-10 h-10 rounded-full bg-primary/20 flex items-center justify-center flex-shrink-0"><Globe className="w-5 h-5 text-primary" /></div>
          </div>
        </button>

        <button onClick={() => setShowAdmin(true)} className="w-full glass-card p-4 flex items-center justify-between active:scale-[0.98] transition-transform">
          <ChevronDown className="w-5 h-5 text-muted-foreground -rotate-90" />
          <div className="flex items-center gap-3 min-w-0 flex-1 justify-end">
            <span className="font-bold text-sm truncate">{t.adminRoom}</span>
            <div className="w-10 h-10 rounded-full bg-primary/20 flex items-center justify-center flex-shrink-0"><Shield className="w-5 h-5 text-primary" /></div>
          </div>
        </button>

        <button className="w-full glass-card p-4 flex items-center justify-between active:scale-[0.98] transition-transform">
          <ChevronDown className="w-5 h-5 text-muted-foreground -rotate-90" />
          <div className="flex items-center gap-3 min-w-0 flex-1 justify-end">
            <span className="font-bold text-sm truncate">{t.backup}</span>
            <div className="w-10 h-10 rounded-full bg-primary/20 flex items-center justify-center flex-shrink-0"><CloudUpload className="w-5 h-5 text-primary" /></div>
          </div>
        </button>

        <button onClick={handleLogout} className="w-full py-3 text-destructive text-sm font-bold">{t.logout}</button>
      </div>

      {/* Privacy Modal */}
      {showPrivacy && (
        <div className="fixed inset-0 bg-background/90 backdrop-blur-sm flex flex-col z-50">
          <div className="flex items-center justify-between px-4 py-3 border-b border-border/30">
            <button onClick={() => setShowPrivacy(false)} className="p-2 active:scale-95"><X className="w-5 h-5" /></button>
            <h2 className="font-bold text-base">{t.privacyTitle}</h2>
            <div className="w-9" />
          </div>
          <div className="flex-1 overflow-y-auto px-4 py-4">
            <div className="glass-card p-4 rounded-2xl">
              <p className="text-sm leading-relaxed text-right whitespace-pre-line text-foreground">{PRIVACY_TEXT}</p>
            </div>
          </div>
        </div>
      )}

      {showAdmin && (
        <div className="fixed inset-0 bg-background/80 backdrop-blur-sm flex items-center justify-center z-50 px-6">
          <div className="glass-card p-6 w-full max-w-sm animate-fade-in">
            <h3 className="text-lg font-bold text-center mb-4">{t.adminCode}</h3>
            <input type="password" value={adminCode} onChange={(e) => setAdminCode(e.target.value)} onKeyDown={(e) => e.key === 'Enter' && handleAdminAccess()} className="w-full glass-input px-4 py-3 text-center mb-4 text-foreground" placeholder={t.secretCode} autoFocus />
            <div className="flex gap-2">
              <button onClick={() => { setShowAdmin(false); setAdminCode(''); }} className="flex-1 glass-card py-2.5 text-sm active:scale-95 transition-transform">{t.cancel}</button>
              <button onClick={handleAdminAccess} className="flex-1 glow-btn py-2.5 text-sm active:scale-95 transition-transform">{t.enter}</button>
            </div>
          </div>
        </div>
      )}

      <BottomNav />
    </div>
  );
};

export default SettingsPage;
