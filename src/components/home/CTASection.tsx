import { Phone, MessageCircle, MapPin } from 'lucide-react';
import { useLanguage } from '../../i18n/LanguageContext';
import { PHONE_NUMBER, PHONE_NUMBER_2, WHATSAPP_DISPLAY, createWhatsAppUrl, createGeneralInquiry } from '../../utils/whatsapp';

export function CTASection() {
  const { t, isHindi, isJapanese } = useLanguage();

  return (
    <section className="section-padding gradient-primary">
      <div className="container-app">
        <div className="text-center text-white mb-10">
          <h2 className="font-display font-bold text-3xl md:text-4xl mb-4">
            {isJapanese ? '今すぐご予約ください！' : isHindi ? 'अभी बुकिंग करें!' : 'Book Your Ride Today!'}
          </h2>
          <p className="text-white/80 text-lg max-w-2xl mx-auto">
            {isJapanese
              ? '今日お問い合わせいただき、旅行を計画してください。24時間365日お客様にサービスを提供しています。'
              : isHindi
              ? 'आज ही हमसे संपर्क करें और अपनी यात्रा की योजना बनाएं। हम आपकी सेवा में 24/7 उपलब्ध हैं।'
              : 'Contact us today and plan your journey. We are available 24/7 at your service.'}
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-6 max-w-4xl mx-auto">
          <a
            href={`tel:${PHONE_NUMBER}`}
            className="glass rounded-2xl p-6 text-center hover:bg-white/30 transition-all group"
          >
            <div className="w-14 h-14 rounded-full bg-white/20 flex items-center justify-center mx-auto mb-4 group-hover:scale-110 transition-transform">
              <Phone className="w-7 h-7 text-white" />
            </div>
            <h3 className="font-semibold text-white text-lg mb-1">{t.contact.phone}</h3>
            <a href={`tel:+91${PHONE_NUMBER}`} className="block text-white/80 hover:text-white transition-colors">{PHONE_NUMBER}</a>
            <a href={`tel:+91${PHONE_NUMBER_2}`} className="block text-white/80 hover:text-white transition-colors">{PHONE_NUMBER_2}</a>
          </a>

          <a
            href={createWhatsAppUrl(createGeneralInquiry(isJapanese ? 'ja' : isHindi ? 'hi' : 'en'))}
            target="_blank"
            rel="noopener noreferrer"
            className="glass rounded-2xl p-6 text-center hover:bg-white/30 transition-all group"
          >
            <div className="w-14 h-14 rounded-full bg-[#25D366]/30 flex items-center justify-center mx-auto mb-4 group-hover:scale-110 transition-transform">
              <MessageCircle className="w-7 h-7 text-white" />
            </div>
            <h3 className="font-semibold text-white text-lg mb-1">{t.contact.whatsapp}</h3>
            <p className="text-white/80">{WHATSAPP_DISPLAY}</p>
          </a>

          <div className="glass rounded-2xl p-6 text-center">
            <div className="w-14 h-14 rounded-full bg-white/20 flex items-center justify-center mx-auto mb-4">
              <MapPin className="w-7 h-7 text-white" />
            </div>
            <h3 className="font-semibold text-white text-lg mb-1">{t.contact.address}</h3>
            <p className="text-white/80 text-sm">Gurugram, Haryana</p>
          </div>
        </div>
      </div>
    </section>
  );
}
