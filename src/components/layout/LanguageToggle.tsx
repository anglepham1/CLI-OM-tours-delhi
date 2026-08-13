import { useLanguage } from '../../i18n/LanguageContext';

interface LanguageToggleProps {
  variant?: 'light' | 'dark';
}

export function LanguageToggle({ variant = 'dark' }: LanguageToggleProps) {
  const { language, setLanguage } = useLanguage();

  const bgClass = variant === 'light'
    ? 'bg-white/20 border-white/30'
    : 'bg-secondary-100 border-secondary-200';

  const activeClass = variant === 'light'
    ? 'bg-white text-secondary-900'
    : 'bg-primary-500 text-white';

  const inactiveClass = variant === 'light'
    ? 'text-white/80 hover:text-white'
    : 'text-secondary-600 hover:text-secondary-900';

  return (
    <div className={`flex items-center rounded-full p-1 ${bgClass} border`}>
      <button
        onClick={() => setLanguage('en')}
        className={`px-3 py-1 rounded-full text-sm font-medium transition-all duration-200 ${
          language === 'en' ? activeClass : inactiveClass
        }`}
      >
        EN
      </button>
      <button
        onClick={() => setLanguage('hi')}
        className={`px-3 py-1 rounded-full text-sm font-medium transition-all duration-200 ${
          language === 'hi' ? activeClass : inactiveClass
        }`}
      >
        HI
      </button>
      <button
        onClick={() => setLanguage('ja')}
        className={`px-3 py-1 rounded-full text-sm font-medium transition-all duration-200 ${
          language === 'ja' ? activeClass : inactiveClass
        }`}
      >
        JP
      </button>
    </div>
  );
}
