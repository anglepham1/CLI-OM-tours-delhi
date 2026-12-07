import { Link } from 'react-router-dom';
import { Phone, MessageCircle, MapPin, Facebook, Instagram, Youtube, Clock, Mail } from 'lucide-react';
import { Logo } from './Logo';
import { useLanguage } from '../../i18n/LanguageContext';
import { PHONE_NUMBER, PHONE_NUMBER_2, WHATSAPP_DISPLAY, EMAIL, INSTAGRAM_URL, FACEBOOK_URL, createWhatsAppUrl, createGeneralInquiry } from '../../utils/whatsapp';

export function Footer() {
  const { t, isHindi, isJapanese } = useLanguage();
  const currentYear = new Date().getFullYear();

  const quickLinks = [
    { to: '/', label: t.nav.home },
    { to: '/services', label: t.nav.services },
    { to: '/fleet', label: t.nav.fleet },
    { to: '/packages', label: t.nav.packages },
    { to: '/pricing', label: t.nav.pricing },
    { to: '/about', label: t.nav.about },
    { to: '/contact', label: t.nav.contact },
  ];

  const services = [
    isJapanese ? '空港送迎' : isHindi ? 'एयरपोर्ट ट्रांसफर' : 'Airport Transfer',
    isJapanese ? '法人レンタル' : isHindi ? 'कॉर्पोरेट रेंटल' : 'Corporate Rental',
    isJapanese ? 'デリー観光' : isHindi ? 'दिल्ली दर्शन' : 'Delhi Darshan',
    isJapanese ? '時間制レンタル' : isHindi ? 'घंटे के हिसाब से किराया' : 'Hourly Rental',
    isJapanese ? '結婚式サービス' : isHindi ? 'शादी सेवाएं' : 'Wedding Services',
    isJapanese ? '市外旅行' : isHindi ? 'आउटस्टेशन यात्रा' : 'Outstation Trips',
  ];

  return (
    <footer className="bg-secondary-900 text-white pb-20 lg:pb-0">
      <div className="container-app py-12 md:py-16">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8 lg:gap-12">
          <div className="lg:col-span-1">
            <Logo variant="light" size="lg" />
            <p className="mt-4 text-secondary-400 text-sm leading-relaxed">
              {t.footer.tagline}
            </p>
            <div className="flex items-center gap-3 mt-6">
              <a
                href={FACEBOOK_URL}
                target="_blank"
                rel="noopener noreferrer"
                className="w-10 h-10 rounded-full bg-white/10 flex items-center justify-center hover:bg-primary-500 transition-colors"
                aria-label="Facebook"
              >
                <Facebook className="w-5 h-5" />
              </a>
              <a
                href={INSTAGRAM_URL}
                target="_blank"
                rel="noopener noreferrer"
                className="w-10 h-10 rounded-full bg-white/10 flex items-center justify-center hover:bg-primary-500 transition-colors"
                aria-label="Instagram"
              >
                <Instagram className="w-5 h-5" />
              </a>
              <a
                href="#"
                className="w-10 h-10 rounded-full bg-white/10 flex items-center justify-center hover:bg-primary-500 transition-colors"
                aria-label="YouTube"
              >
                <Youtube className="w-5 h-5" />
              </a>
            </div>
          </div>

          <div>
            <h3 className="text-lg font-semibold mb-4">{t.footer.quickLinks}</h3>
            <ul className="space-y-2">
              {quickLinks.map((link) => (
                <li key={link.to}>
                  <Link
                    to={link.to}
                    className="text-secondary-400 hover:text-white transition-colors text-sm"
                  >
                    {link.label}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          <div>
            <h3 className="text-lg font-semibold mb-4">{t.footer.services}</h3>
            <ul className="space-y-2">
              {services.map((service, index) => (
                <li key={index}>
                  <Link
                    to="/services"
                    className="text-secondary-400 hover:text-white transition-colors text-sm"
                  >
                    {service}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          <div>
            <h3 className="text-lg font-semibold mb-4">{t.footer.contact}</h3>
            <ul className="space-y-4">
              <li className="flex items-start gap-3">
                <Phone className="w-5 h-5 text-primary-500 flex-shrink-0 mt-0.5" />
                <div>
                  <a href={`tel:+91${PHONE_NUMBER}`} className="block text-white hover:text-primary-400 transition-colors">
                    {PHONE_NUMBER}
                  </a>
                  <a href={`tel:+91${PHONE_NUMBER_2}`} className="block text-white hover:text-primary-400 transition-colors">
                    {PHONE_NUMBER_2}
                  </a>
                </div>
              </li>
              <li className="flex items-start gap-3">
                <MessageCircle className="w-5 h-5 text-[#25D366] flex-shrink-0 mt-0.5" />
                <div>
                  <a
                    href={createWhatsAppUrl(createGeneralInquiry(isJapanese ? 'ja' : isHindi ? 'hi' : 'en'))}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="text-white hover:text-[#25D366] transition-colors"
                  >
                    {WHATSAPP_DISPLAY}
                  </a>
                </div>
              </li>
              <li className="flex items-start gap-3">
                <MapPin className="w-5 h-5 text-primary-500 flex-shrink-0 mt-0.5" />
                <span className="text-secondary-400 text-sm">
                  Shop 327, 3rd Floor, EWS Flats, near IFFCO Metro, Sector 28, Sushant Lok Phase I, Gurugram, Haryana 122009
                </span>
              </li>
              <li className="flex items-start gap-3">
                <Mail className="w-5 h-5 text-primary-500 flex-shrink-0 mt-0.5" />
                <a href={`mailto:${EMAIL}`} className="text-white hover:text-primary-400 transition-colors text-sm break-all">
                  {EMAIL}
                </a>
              </li>
              <li className="flex items-start gap-3">
                <Clock className="w-5 h-5 text-primary-500 flex-shrink-0 mt-0.5" />
                <span className="text-secondary-400 text-sm">
                  {t.contact.available}
                </span>
              </li>
            </ul>
          </div>
        </div>

        <div className="mt-12 pt-8 border-t border-white/10 flex flex-col md:flex-row items-center justify-between gap-4">
          <p className="text-secondary-400 text-sm text-center md:text-left">
            &copy; {currentYear} OM Tours & Travels. {t.footer.copyright}.
          </p>
          <div className="flex items-center gap-6">
            <Link to="/privacy" className="text-secondary-400 hover:text-white text-sm transition-colors">
              {t.footer.privacy}
            </Link>
            <Link to="/terms" className="text-secondary-400 hover:text-white text-sm transition-colors">
              {t.footer.terms}
            </Link>
          </div>
        </div>
      </div>
    </footer>
  );
}
