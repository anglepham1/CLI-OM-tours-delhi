import { Link } from 'react-router-dom';
import { CheckCircle, ChevronRight, MessageCircle } from 'lucide-react';
import { SectionHeader } from '../ui/SectionHeader';
import { useLanguage } from '../../i18n/LanguageContext';
import { dhamPackages } from '../../data/destinations';
import { openWhatsApp, createPackageInquiryMessage } from '../../utils/whatsapp';

export function PackagesSection() {
  const { t, isHindi, isJapanese } = useLanguage();

  const handleEnquire = (packageName: string) => {
    const message = createPackageInquiryMessage({ packageName }, isJapanese ? 'ja' : isHindi ? 'hi' : 'en');
    openWhatsApp(message);
  };

  return (
    <section className="section-padding bg-gradient-to-br from-saffron-50 via-white to-primary-50">
      <div className="container-app">
        <SectionHeader title={t.packages.title} subtitle={t.packages.subtitle} />

        <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
          {dhamPackages.map((pkg) => (
            <div key={pkg.id} className="card-elevated overflow-hidden group">
              <div className="relative h-56 overflow-hidden">
                <img
                  src={pkg.image}
                  alt={isJapanese ? pkg.nameJa : isHindi ? pkg.nameHi : pkg.name}
                  className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-secondary-900/80 via-secondary-900/40 to-transparent" />

                <div className="absolute top-4 left-4">
                  <span className="px-3 py-1 rounded-full bg-primary-500 text-white text-sm font-medium">
                    {isJapanese ? pkg.durationJa : isHindi ? pkg.durationHi : pkg.duration}
                  </span>
                </div>

                <div className="absolute bottom-4 left-4 right-4 text-white">
                  <h3 className="font-display font-bold text-2xl mb-1">
                    {isJapanese ? pkg.nameJa : isHindi ? pkg.nameHi : pkg.name}
                  </h3>
                  <div className="flex flex-wrap gap-2">
                    {(isJapanese ? pkg.placesJa : isHindi ? pkg.placesHi : pkg.places).map((place, index) => (
                      <span key={index} className="text-sm text-white/80">
                        {place}{index < pkg.places.length - 1 ? ' •' : ''}
                      </span>
                    ))}
                  </div>
                </div>
              </div>

              <div className="p-6">
                <p className="text-secondary-600 mb-4">
                  {isJapanese ? pkg.descriptionJa : isHindi ? pkg.descriptionHi : pkg.description}
                </p>

                <div className="mb-4">
                  <h4 className="font-medium text-secondary-900 mb-2">{t.packages.inclusions}:</h4>
                  <div className="flex flex-wrap gap-3">
                    {(isJapanese ? pkg.inclusionsJa : isHindi ? pkg.inclusionsHi : pkg.inclusions).map((inclusion, index) => (
                      <span key={index} className="flex items-center gap-1 text-sm text-accent-600">
                        <CheckCircle className="w-4 h-4" />
                        {inclusion}
                      </span>
                    ))}
                  </div>
                </div>

                <div className="bg-secondary-50 rounded-xl p-4 mb-4">
                  <div className="grid grid-cols-2 sm:grid-cols-4 gap-4">
                    {Object.entries(pkg.pricing).map(([vehicle, price]) => (
                      <div key={vehicle} className="text-center">
                        <div className="text-xs text-secondary-500 uppercase tracking-wide">
                          {vehicle}
                        </div>
                        <div className="font-bold text-secondary-900 mt-1">
                          ₹{price}
                          <span className="text-xs font-normal text-secondary-500">/{t.packages.perDayRate}</span>
                        </div>
                      </div>
                    ))}
                  </div>
                </div>

                <button
                  onClick={() => handleEnquire(isJapanese ? pkg.nameJa : isHindi ? pkg.nameHi : pkg.name)}
                  className="btn-whatsapp w-full justify-center"
                >
                  <MessageCircle className="w-5 h-5" />
                  {t.packages.enquireNow}
                </button>
              </div>
            </div>
          ))}
        </div>

        <div className="text-center mt-10">
          <Link to="/packages" className="btn-primary">
            {t.cta.viewMore}
            <ChevronRight className="w-5 h-5 ml-1" />
          </Link>
        </div>
      </div>
    </section>
  );
}
