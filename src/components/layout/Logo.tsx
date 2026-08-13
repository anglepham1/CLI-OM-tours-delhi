import { useLanguage } from '../../i18n/LanguageContext';

interface LogoProps {
  variant?: 'light' | 'dark';
  size?: 'sm' | 'md' | 'lg';
}

export function Logo({ variant = 'dark', size = 'md' }: LogoProps) {
  const { isHindi, isJapanese } = useLanguage();

  const sizeClasses = {
    sm: 'text-xl',
    md: 'text-2xl',
    lg: 'text-3xl',
  };

  const colorClasses = {
    light: 'text-white',
    dark: 'text-secondary-900',
  };

  return (
    <div className="flex items-center gap-2">
      <div className="relative">
        <div className={`font-display font-bold ${sizeClasses[size]} ${colorClasses[variant]}`}>
          <span className="text-gradient">OM</span>
        </div>
        <div className="absolute -top-1 -right-1 w-2 h-2 bg-primary-500 rounded-full animate-pulse-soft" />
      </div>
      <div className="flex flex-col leading-none">
        <span className={`font-display font-semibold ${size === 'sm' ? 'text-sm' : size === 'md' ? 'text-base' : 'text-lg'} ${colorClasses[variant]}`}>
          {isJapanese ? 'ツアーズ＆トラベルズ' : isHindi ? 'टूर्स एंड ट्रैवल्स' : 'Tours & Travels'}
        </span>
        <span className={`text-xs ${variant === 'light' ? 'text-white/70' : 'text-secondary-500'}`}>
          {isJapanese ? '2005年設立' : isHindi ? '2005 से' : 'Since 2005'}
        </span>
      </div>
    </div>
  );
}
