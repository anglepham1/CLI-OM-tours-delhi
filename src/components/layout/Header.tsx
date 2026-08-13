import { useState, useEffect } from 'react';
import { Link, useLocation } from 'react-router-dom';
import { Menu, X, Phone, MessageCircle } from 'lucide-react';
import { Logo } from './Logo';
import { LanguageToggle } from './LanguageToggle';
import { useLanguage } from '../../i18n/LanguageContext';
import { PHONE_NUMBER, createWhatsAppUrl, createGeneralInquiry } from '../../utils/whatsapp';

export function Header() {
  const [isMenuOpen, setIsMenuOpen] = useState(false);
  const [isScrolled, setIsScrolled] = useState(false);
  const { t, isHindi, isJapanese } = useLanguage();
  const location = useLocation();

  useEffect(() => {
    const handleScroll = () => {
      setIsScrolled(window.scrollY > 20);
    };
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  useEffect(() => {
    setIsMenuOpen(false);
  }, [location]);

  const navLinks = [
    { to: '/', label: t.nav.home },
    { to: '/services', label: t.nav.services },
    { to: '/fleet', label: t.nav.fleet },
    { to: '/packages', label: t.nav.packages },
    { to: '/pricing', label: t.nav.pricing },
    { to: '/about', label: t.nav.about },
    { to: '/contact', label: t.nav.contact },
  ];

  const isActive = (path: string) => location.pathname === path;

  return (
    <>
      <header
        className={`fixed top-0 left-0 right-0 z-50 transition-all duration-300 safe-top ${
          isScrolled
            ? 'bg-white/95 backdrop-blur-lg shadow-lg shadow-secondary-900/5'
            : 'bg-transparent'
        }`}
      >
        <div className="container-app">
          <div className="flex items-center justify-between h-16 md:h-20">
            <Link to="/" className="relative z-10">
              <Logo variant={isScrolled || isMenuOpen ? 'dark' : 'dark'} size="md" />
            </Link>

            <nav className="hidden lg:flex items-center gap-1">
              {navLinks.map((link) => (
                <Link
                  key={link.to}
                  to={link.to}
                  className={`px-4 py-2 rounded-lg text-sm font-medium transition-all duration-200 ${
                    isActive(link.to)
                      ? 'bg-primary-50 text-primary-600'
                      : 'text-secondary-600 hover:text-secondary-900 hover:bg-secondary-50'
                  }`}
                >
                  {link.label}
                </Link>
              ))}
            </nav>

            <div className="hidden lg:flex items-center gap-3">
              <LanguageToggle />
              <a
                href={`tel:${PHONE_NUMBER}`}
                className="flex items-center gap-2 px-4 py-2 text-sm font-medium text-secondary-700 hover:text-secondary-900 transition-colors"
              >
                <Phone className="w-4 h-4" />
                <span className="hidden xl:inline">{PHONE_NUMBER}</span>
              </a>
              <a
                href={createWhatsAppUrl(createGeneralInquiry(isJapanese ? 'ja' : isHindi ? 'hi' : 'en'))}
                target="_blank"
                rel="noopener noreferrer"
                className="btn-whatsapp text-sm py-2"
              >
                <MessageCircle className="w-4 h-4" />
                <span>WhatsApp</span>
              </a>
            </div>

            <div className="flex items-center gap-3 lg:hidden">
              <LanguageToggle />
              <button
                onClick={() => setIsMenuOpen(!isMenuOpen)}
                className="p-2 rounded-lg text-secondary-700 hover:bg-secondary-100 transition-colors"
                aria-label="Toggle menu"
              >
                {isMenuOpen ? <X className="w-6 h-6" /> : <Menu className="w-6 h-6" />}
              </button>
            </div>
          </div>
        </div>
      </header>

      <div
        className={`fixed inset-0 z-40 lg:hidden transition-all duration-300 ${
          isMenuOpen ? 'opacity-100 pointer-events-auto' : 'opacity-0 pointer-events-none'
        }`}
      >
        <div
          className="absolute inset-0 bg-secondary-900/50 backdrop-blur-sm"
          onClick={() => setIsMenuOpen(false)}
        />
        <div
          className={`absolute top-0 right-0 w-full max-w-sm h-full bg-white shadow-2xl transform transition-transform duration-300 ${
            isMenuOpen ? 'translate-x-0' : 'translate-x-full'
          }`}
        >
          <div className="flex flex-col h-full pt-20 safe-top">
            <nav className="flex-1 px-4 py-6 overflow-y-auto">
              {navLinks.map((link) => (
                <Link
                  key={link.to}
                  to={link.to}
                  className={`block px-4 py-3 rounded-xl text-lg font-medium transition-all duration-200 mb-1 ${
                    isActive(link.to)
                      ? 'bg-primary-50 text-primary-600'
                      : 'text-secondary-700 hover:bg-secondary-50'
                  }`}
                >
                  {link.label}
                </Link>
              ))}
            </nav>

            <div className="px-4 py-6 border-t border-secondary-100 space-y-3">
              <a
                href={`tel:${PHONE_NUMBER}`}
                className="flex items-center justify-center gap-2 w-full py-3 rounded-xl bg-secondary-100 text-secondary-700 font-medium"
              >
                <Phone className="w-5 h-5" />
                <span>{PHONE_NUMBER}</span>
              </a>
              <a
                href={createWhatsAppUrl(createGeneralInquiry(isJapanese ? 'ja' : isHindi ? 'hi' : 'en'))}
                target="_blank"
                rel="noopener noreferrer"
                className="btn-whatsapp w-full justify-center"
              >
                <MessageCircle className="w-5 h-5" />
                <span>WhatsApp</span>
              </a>
            </div>
          </div>
        </div>
      </div>

      <div className="h-16 md:h-20" />
    </>
  );
}
