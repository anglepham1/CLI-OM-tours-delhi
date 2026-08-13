import { Link } from 'react-router-dom';
import { asset } from '../../utils/assets';
import { ChevronRight, MessageCircle } from 'lucide-react';
import { SectionHeader } from '../ui/SectionHeader';
import { useLanguage } from '../../i18n/LanguageContext';
import { openWhatsApp, createBookingMessage } from '../../utils/whatsapp';

const services = [
  {
    id: 'airport',
    image: asset('/images/services/airport-transfer.jpg'),
  },
  {
    id: 'corporate',
    image: asset('/images/services/coroporate-services.jpg'),
  },
  {
    id: 'delhiDarshan',
    image: asset('/images/services/Delhi_Darshan.jpg'),
  },
  {
    id: 'hourly',
    image: asset('/images/services/hourly-rental.jpg'),
  },
  {
    id: 'wedding',
    image: asset('/images/services/wedding-and-events.webp'),
  },
  {
    id: 'outstation',
    image: asset('/images/services/outstation-tips.jpg'),
  },
];

const serviceKeys = {
  airport: 'airportTransfer',
  corporate: 'corporateRental',
  delhiDarshan: 'delhiDarshan',
  hourly: 'hourlyRental',
  wedding: 'weddingEvents',
  outstation: 'outstation',
} as const;

export function ServicesSection() {
  const { t, isHindi, isJapanese } = useLanguage();

  const handleBookService = (serviceName: string) => {
    const message = createBookingMessage(
      { serviceType: serviceName },
      isJapanese ? 'ja' : isHindi ? 'hi' : 'en'
    );
    openWhatsApp(message);
  };

  return (
    <section className="section-padding bg-secondary-50">
      <div className="container-app">
        <SectionHeader title={t.services.title} subtitle={t.services.subtitle} />

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
          {services.map((service) => {
            const key = serviceKeys[service.id as keyof typeof serviceKeys];
            const serviceData = t.services[key];

            return (
              <div
                key={service.id}
                className="group relative rounded-2xl overflow-hidden cursor-pointer shadow-lg hover:shadow-2xl transition-all duration-300"
                onClick={() => handleBookService(serviceData.title)}
              >
                <div className="aspect-[4/3] overflow-hidden">
                  <img
                    src={service.image}
                    alt={serviceData.title}
                    className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-500"
                  />
                </div>

                <div className="absolute inset-0 bg-gradient-to-t from-secondary-900/90 via-secondary-900/40 to-transparent" />

                <div className="absolute inset-0 flex flex-col justify-end p-5">
                  <h3 className="font-display font-semibold text-xl text-white mb-2">
                    {serviceData.title}
                  </h3>

                  <p className="text-white/80 text-sm leading-relaxed mb-4 line-clamp-2">
                    {serviceData.desc}
                  </p>

                  <div className="flex items-center gap-2 text-primary-400 font-medium text-sm group-hover:text-primary-300 transition-colors">
                    <MessageCircle className="w-4 h-4" />
                    <span>{t.services.bookService}</span>
                    <ChevronRight className="w-4 h-4 group-hover:translate-x-1 transition-transform" />
                  </div>
                </div>

                <div className="absolute inset-0 bg-primary-500/0 group-hover:bg-primary-500/10 transition-colors duration-300" />
              </div>
            );
          })}
        </div>

        <div className="text-center mt-10">
          <Link to="/services" className="btn-primary">
            {t.services.viewAll}
            <ChevronRight className="w-5 h-5 ml-1" />
          </Link>
        </div>
      </div>
    </section>
  );
}
