interface SectionHeaderProps {
  title: string;
  subtitle?: string;
  align?: 'left' | 'center';
  light?: boolean;
}

export function SectionHeader({ title, subtitle, align = 'center', light = false }: SectionHeaderProps) {
  const alignClass = align === 'center' ? 'text-center' : 'text-left';

  return (
    <div className={`${alignClass} mb-8 md:mb-12`}>
      <h2 className={`font-display font-bold text-2xl md:text-3xl lg:text-4xl ${light ? 'text-white' : 'text-secondary-900'}`}>
        {title}
      </h2>
      {subtitle && (
        <p className={`mt-3 text-base md:text-lg max-w-2xl ${align === 'center' ? 'mx-auto' : ''} ${light ? 'text-white/70' : 'text-secondary-600'}`}>
          {subtitle}
        </p>
      )}
    </div>
  );
}
