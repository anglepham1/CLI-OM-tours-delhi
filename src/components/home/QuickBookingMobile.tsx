import { useState, useMemo } from 'react';
import { MessageCircle, MapPin, Calendar, Car, ChevronDown } from 'lucide-react';
import { useLanguage } from '../../i18n/LanguageContext';
import { openWhatsApp, createBookingMessage } from '../../utils/whatsapp';
import { vehicles } from '../../data/vehicles';

export function QuickBookingMobile() {
  const { t, isHindi, isJapanese } = useLanguage();
  const [isExpanded, setIsExpanded] = useState(false);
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
    <section className="lg:hidden section-padding bg-white -mt-20 relative z-10">
      <div className="card p-6">
        <button
          onClick={() => setIsExpanded(!isExpanded)}
          className="w-full flex items-center justify-between"
        >
          <h3 className="font-display font-semibold text-lg text-secondary-900">
            {t.booking.title}
          </h3>
          <ChevronDown
            className={`w-5 h-5 text-secondary-500 transition-transform duration-200 ${
              isExpanded ? 'rotate-180' : ''
            }`}
          />
        </button>

        <div className={`overflow-hidden transition-all duration-300 ${isExpanded ? 'max-h-[500px] mt-6' : 'max-h-0'}`}>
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
        </div>

        {!isExpanded && (
          <p className="text-sm text-secondary-500 mt-3 text-center">
            {isJapanese ? 'タップして予約フォームを展開' : isHindi ? 'फॉर्म खोलने के लिए क्लिक करें' : 'Tap to expand booking form'}
          </p>
        )}
      </div>
    </section>
  );
}
