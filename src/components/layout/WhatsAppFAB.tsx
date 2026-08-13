import { MessageCircle } from 'lucide-react';
import { useLanguage } from '../../i18n/LanguageContext';
import { createWhatsAppUrl, createGeneralInquiry } from '../../utils/whatsapp';

export function WhatsAppFAB() {
  const { isHindi, isJapanese } = useLanguage();

  return (
    <a
      href={createWhatsAppUrl(createGeneralInquiry(isJapanese ? 'ja' : isHindi ? 'hi' : 'en'))}
      target="_blank"
      rel="noopener noreferrer"
      className="fixed right-4 bottom-20 lg:bottom-6 z-30 w-14 h-14 bg-[#25D366] rounded-full flex items-center justify-center shadow-lg shadow-[#25D366]/30 hover:scale-110 active:scale-95 transition-transform duration-200"
      aria-label="Chat on WhatsApp"
    >
      <MessageCircle className="w-7 h-7 text-white" />
      <span className="absolute -top-1 -right-1 w-4 h-4 bg-red-500 rounded-full flex items-center justify-center">
        <span className="w-2 h-2 bg-white rounded-full animate-pulse" />
      </span>
    </a>
  );
}
