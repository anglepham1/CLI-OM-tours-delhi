import { useState, useMemo } from 'react';
import { asset } from '../../utils/assets';
import { Link } from 'react-router-dom';
import { Phone, MessageCircle, ChevronRight, MapPin, Calendar, Car } from 'lucide-react';
import { useLanguage } from '../../i18n/LanguageContext';
import { PHONE_NUMBER, openWhatsApp, createBookingMessage } from '../../utils/whatsapp';
import { vehicles } from '../../data/vehicles';

export function HeroSection() {
  const { t, isHindi, isJapanese } = useLanguage();
  const [bookingData, setBookingData] = useState({
    pickup: '',
    drop: '',
    date: '',
    vehicle: '',
  });

  const today = useMemo(() => new Date().toISOString().split('T')[0], []);

  const handleQuickBooking = () => {
    const message = createBookingMessage(
      {
        serviceType: isJapanese ? 'クイック予約' : isHindi ? 'त्वरित बुकिंग' : 'Quick Booking',
        pickup: bookingData.pickup,
        drop: bookingData.drop,
        date: bookingData.date,
        vehicle: bookingData.vehicle,
      },
      isJapanese ? 'ja' : isHindi ? 'hi' : 'en'
    );
    openWhatsApp(message);
  };

  return (
    <section className="relative min-h-[90vh] md:min-h-screen flex items-center overflow-hidden">
      <div
        className="absolute inset-0 bg-cover bg-center bg-no-repeat"
        style={{
          backgroundImage: `url(${asset('/images/home/hero.jpg')})`,
        }}
      >
        <div className="absolute inset-0 bg-gradient-to-r from-secondary-900/95 via-secondary-900/80 to-secondary-900/60" />
      </div>

      <div className="container-app relative z-10 py-12 md:py-20">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-8 lg:gap-12 items-center">
          <div className="text-white animate-fade-in">
            <div className="inline-flex items-center gap-2 px-4 py-2 rounded-full bg-primary-500/20 border border-primary-500/30 text-primary-300 text-sm font-medium mb-6">
              <span className="w-2 h-2 bg-primary-500 rounded-full animate-pulse" />
              {t.hero.since}
            </div>

            <h1 className="font-display font-bold text-4xl md:text-5xl lg:text-6xl leading-tight mb-6">
              {t.hero.tagline}
              <span className="block text-gradient mt-2">OM Tours & Travels</span>
            </h1>

            <p className="text-lg md:text-xl text-secondary-300 mb-8 max-w-xl">
              {t.hero.subtitle}
            </p>

            <div className="flex flex-wrap gap-4">
              <a href={`tel:${PHONE_NUMBER}`} className="btn-primary">
                <Phone className="w-5 h-5 mr-2" />
                {t.hero.callUs}
              </a>
              <Link to="/services" className="btn-outline border-white/30 text-white hover:bg-white/10">
                {t.services.viewAll}
                <ChevronRight className="w-5 h-5 ml-1" />
              </Link>
            </div>

            <div className="mt-10 grid grid-cols-2 md:grid-cols-4 gap-4">
              {[
                { value: '19+', label: t.stats.years },
                { value: '50K+', label: t.stats.trips },
                { value: '40K+', label: t.stats.customers },
                { value: '50+', label: t.stats.vehicles },
              ].map((stat, index) => (
                <div key={index} className="text-center md:text-left">
                  <div className="text-2xl md:text-3xl font-bold text-gradient">{stat.value}</div>
                  <div className="text-sm text-secondary-400 mt-1">{stat.label}</div>
                </div>
              ))}
            </div>
          </div>

          <div className="hidden lg:block animate-slide-up">
            <div className="bg-white rounded-3xl shadow-2xl p-6 md:p-8">
              <h3 className="font-display font-semibold text-xl text-secondary-900 mb-6">
                {t.booking.title}
              </h3>

              <div className="space-y-4">
                <div className="relative">
                  <MapPin className="absolute left-4 top-1/2 -translate-y-1/2 w-5 h-5 text-primary-500" />
                  <input
                    type="text"
                    placeholder={t.booking.pickup}
                    value={bookingData.pickup}
                    onChange={(e) => setBookingData({ ...bookingData, pickup: e.target.value })}
                    className="input-field pl-12"
                  />
                </div>

                <div className="relative">
                  <MapPin className="absolute left-4 top-1/2 -translate-y-1/2 w-5 h-5 text-accent-500" />
                  <input
                    type="text"
                    placeholder={t.booking.drop}
                    value={bookingData.drop}
                    onChange={(e) => setBookingData({ ...bookingData, drop: e.target.value })}
                    className="input-field pl-12"
                  />
                </div>

                <div className="relative">
                  <Calendar className="absolute left-4 top-1/2 -translate-y-1/2 w-5 h-5 text-secondary-400" />
                  <input
                    type="date"
                    min={today}
                    value={bookingData.date}
                    onChange={(e) => setBookingData({ ...bookingData, date: e.target.value })}
                    className="input-field pl-12"
                  />
                </div>

                <div className="relative">
                  <Car className="absolute left-4 top-1/2 -translate-y-1/2 w-5 h-5 text-secondary-400" />
                  <select
                    value={bookingData.vehicle}
                    onChange={(e) => setBookingData({ ...bookingData, vehicle: e.target.value })}
                    className="input-field pl-12 appearance-none"
                  >
                    <option value="">{t.booking.vehicle}</option>
                    {vehicles.filter(v => !v.isLuxury).map((vehicle) => (
                      <option key={vehicle.id} value={isJapanese ? vehicle.nameJa : isHindi ? vehicle.nameHi : vehicle.name}>
                        {isJapanese ? vehicle.nameJa : isHindi ? vehicle.nameHi : vehicle.name}
                      </option>
                    ))}
                  </select>
                </div>

                <button onClick={handleQuickBooking} className="btn-whatsapp w-full justify-center">
                  <MessageCircle className="w-5 h-5" />
                  {t.booking.submit}
                </button>
              </div>

              <p className="text-center text-sm text-secondary-500 mt-4">
                {isJapanese ? '即座に返信を取得' : isHindi ? 'तुरंत उत्तर पाएं' : 'Get instant response'}
              </p>
            </div>
          </div>
        </div>
      </div>

      <div className="absolute bottom-0 left-0 right-0 h-32 bg-gradient-to-t from-white to-transparent" />
    </section>
  );
}
