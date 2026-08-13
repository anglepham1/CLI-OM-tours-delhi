import { Link } from 'react-router-dom';
import { Users, Briefcase, ChevronRight, MessageCircle, Sparkles } from 'lucide-react';
import { SectionHeader } from '../ui/SectionHeader';
import { useLanguage } from '../../i18n/LanguageContext';
import { standardVehicles, luxuryVehicles } from '../../data/vehicles';
import { openWhatsApp, createVehicleInquiryMessage } from '../../utils/whatsapp';

export function FleetSection() {
  const { t, isHindi, isJapanese } = useLanguage();

  const handleBookVehicle = (vehicleName: string) => {
    const message = createVehicleInquiryMessage({ vehicleName }, isJapanese ? 'ja' : isHindi ? 'hi' : 'en');
    openWhatsApp(message);
  };

  return (
    <section className="section-padding">
      <div className="container-app">
        <SectionHeader title={t.fleet.title} subtitle={t.fleet.subtitle} />

        <div className="mb-8">
          <h3 className="font-display font-semibold text-xl text-secondary-900 mb-6">
            {t.fleet.standardFleet}
          </h3>
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
            {standardVehicles.slice(0, 4).map((vehicle) => (
              <div key={vehicle.id} className="card-elevated overflow-hidden group">
                <div className="relative h-44 overflow-hidden">
                  <img
                    src={vehicle.image}
                    alt={isJapanese ? vehicle.nameJa : isHindi ? vehicle.nameHi : vehicle.name}
                    className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-500"
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-secondary-900/60 to-transparent" />
                  <div className="absolute bottom-3 left-3 right-3 flex items-center justify-between text-white text-sm">
                    <div className="flex items-center gap-3">
                      <span className="flex items-center gap-1">
                        <Users className="w-4 h-4" />
                        {vehicle.seats}
                      </span>
                      <span className="flex items-center gap-1">
                        <Briefcase className="w-4 h-4" />
                        {vehicle.luggage}
                      </span>
                    </div>
                  </div>
                </div>

                <div className="p-4">
                  <h4 className="font-semibold text-secondary-900">
                    {isJapanese ? vehicle.nameJa : isHindi ? vehicle.nameHi : vehicle.name}
                  </h4>

                  <div className="mt-2 flex items-center justify-between">
                    <div className="text-sm">
                      <span className="text-secondary-500">{t.fleet.startingFrom}</span>
                      <span className="font-bold text-primary-600 ml-1">
                        {vehicle.isContactPrice ? t.fleet.contactPrice : `₹${vehicle.outstationPlains}${t.fleet.perKm}`}
                      </span>
                    </div>
                  </div>

                  <button
                    onClick={() => handleBookVehicle(isJapanese ? vehicle.nameJa : isHindi ? vehicle.nameHi : vehicle.name)}
                    className="mt-4 w-full py-2 rounded-lg bg-primary-50 text-primary-600 font-medium text-sm flex items-center justify-center gap-2 hover:bg-primary-100 transition-colors"
                  >
                    <MessageCircle className="w-4 h-4" />
                    {t.fleet.bookNow}
                  </button>
                </div>
              </div>
            ))}
          </div>
        </div>

        <div className="mt-12">
          <div className="flex items-center gap-3 mb-6">
            <Sparkles className="w-6 h-6 text-saffron-500" />
            <h3 className="font-display font-semibold text-xl text-secondary-900">
              {t.fleet.luxuryFleet}
            </h3>
          </div>

          <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-6 gap-4">
            {luxuryVehicles.map((vehicle) => (
              <div
                key={vehicle.id}
                onClick={() => handleBookVehicle(isJapanese ? vehicle.nameJa : isHindi ? vehicle.nameHi : vehicle.name)}
                className="card group cursor-pointer p-4 text-center hover:border-saffron-200"
              >
                <div className="w-full aspect-video rounded-lg overflow-hidden mb-3">
                  <img
                    src={vehicle.image}
                    alt={isJapanese ? vehicle.nameJa : isHindi ? vehicle.nameHi : vehicle.name}
                    className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-300"
                  />
                </div>
                <h4 className="font-medium text-sm text-secondary-900 truncate">
                  {isJapanese ? vehicle.nameJa : isHindi ? vehicle.nameHi : vehicle.name}
                </h4>
                <p className="text-xs text-saffron-600 mt-1">{t.fleet.contactPrice}</p>
              </div>
            ))}
          </div>
        </div>

        <div className="text-center mt-10">
          <Link to="/fleet" className="btn-secondary">
            {t.cta.viewMore}
            <ChevronRight className="w-5 h-5 ml-1" />
          </Link>
        </div>
      </div>
    </section>
  );
}
