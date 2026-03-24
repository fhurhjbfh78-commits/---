import { useAppStore, SUPPORTED_LANGUAGES, SupportedLanguage } from '@/store/useAppStore';
import { Check } from 'lucide-react';
import PageHeader from '@/components/PageHeader';
import BottomNav from '@/components/BottomNav';

const LanguagePage = () => {
  const { language, setLanguage, t } = useAppStore();

  return (
    <div className="flex flex-col h-[100dvh] gradient-bg">
      <PageHeader title={t.languageList} />
      <div className="flex-1 overflow-y-auto px-4 py-3 space-y-2">
        {SUPPORTED_LANGUAGES.map((lang) => {
          const isActive = language === lang.code;
          return (
            <button
              key={lang.code}
              onClick={() => setLanguage(lang.code as SupportedLanguage)}
              className={`w-full p-3 rounded-2xl flex items-center gap-3 transition-all active:scale-[0.98] ${isActive ? 'glow-btn' : 'glass-card'}`}
            >
              <div className="flex-shrink-0 w-5 flex items-center justify-center">
                {isActive ? <Check className="w-4 h-4" /> : <div className="w-4" />}
              </div>
              <span className="text-lg flex-shrink-0">{lang.flag}</span>
              <span className="font-bold text-sm flex-1 min-w-0 truncate text-left">{lang.label}</span>
            </button>
          );
        })}
      </div>
      <BottomNav />
    </div>
  );
};

export default LanguagePage;
