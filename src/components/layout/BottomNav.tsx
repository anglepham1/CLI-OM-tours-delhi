import { Link, useLocation } from 'react-router-dom';
import { Home, Car, Briefcase, Package, Phone } from 'lucide-react';
import { useLanguage } from '../../i18n/LanguageContext';

export function BottomNav() {
  const { t } = useLanguage();
  const location = useLocation();

  const navItems = [
    { to: '/', icon: Home, label: t.nav.home },
    { to: '/services', icon: Briefcase, label: t.nav.services },
    { to: '/fleet', icon: Car, label: t.nav.fleet },
    { to: '/packages', icon: Package, label: t.nav.packages },
    { to: '/contact', icon: Phone, label: t.nav.contact },
  ];

  const isActive = (path: string) => location.pathname === path;

  return (
    <nav className="fixed bottom-0 left-0 right-0 z-40 lg:hidden bg-white border-t border-secondary-200 pb-safe">
      <div className="flex items-center justify-around h-16">
        {navItems.map((item) => {
          const Icon = item.icon;
          const active = isActive(item.to);
          return (
            <Link
              key={item.to}
              to={item.to}
              className={`flex flex-col items-center justify-center flex-1 h-full pt-2 pb-1 transition-all duration-200 ${
                active ? 'text-primary-500' : 'text-secondary-400'
              }`}
            >
              <div className={`relative ${active ? 'scale-110' : ''} transition-transform duration-200`}>
                <Icon className="w-5 h-5" />
                {active && (
                  <div className="absolute -bottom-1 left-1/2 -translate-x-1/2 w-1 h-1 bg-primary-500 rounded-full" />
                )}
              </div>
              <span className={`text-[10px] mt-1 font-medium ${active ? 'text-primary-600' : 'text-secondary-500'}`}>
                {item.label}
              </span>
            </Link>
          );
        })}
      </div>
    </nav>
  );
}
