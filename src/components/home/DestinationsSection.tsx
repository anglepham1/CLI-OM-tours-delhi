import { Link } from 'react-router-dom';
import { ChevronRight, MapPin } from 'lucide-react';
import { SectionHeader } from '../ui/SectionHeader';
import { useLanguage } from '../../i18n/LanguageContext';
import { destinations } from '../../data/destinations';

export function DestinationsSection() {
  const { t, isHindi, isJapanese } = useLanguage();

  const featuredDestinations = destinations.slice(0, 8);

  return (
    <section className="section-padding bg-secondary-900">
      <div className="container-app">
        <SectionHeader
          title={t.destinations.title}
          subtitle={t.destinations.subtitle}
          light
        />

        <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-4 md:gap-6">
          {featuredDestinations.map((dest, index) => (
            <Link
              key={dest.id}
              to={`/packages#${dest.id}`}
              className={`group relative rounded-2xl overflow-hidden ${
                index === 0 ? 'md:col-span-2 md:row-span-2' : ''
              }`}
            >
              <div className={`${index === 0 ? 'aspect-square md:aspect-[4/3]' : 'aspect-[4/3]'}`}>
                <img
                  src={dest.image}
                  alt={isJapanese ? dest.nameJa : isHindi ? dest.nameHi : dest.name}
                  className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-500"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-secondary-900/90 via-secondary-900/30 to-transparent" />

                <div className="absolute inset-0 flex flex-col justify-end p-4 md:p-5">
                  <div className="flex items-center gap-1 text-primary-400 text-xs mb-1">
                    <MapPin className="w-3 h-3" />
                    {isJapanese ? dest.regionJa : isHindi ? dest.regionHi : dest.region}
                  </div>
                  <h3 className={`font-display font-semibold text-white ${index === 0 ? 'text-xl md:text-2xl' : 'text-sm md:text-base'}`}>
                    {isJapanese ? dest.nameJa : isHindi ? dest.nameHi : dest.name}
                  </h3>
                  {dest.distance && (
                    <p className="text-white/60 text-xs mt-1">{dest.distance}</p>
                  )}
                </div>

                <div className="absolute inset-0 bg-primary-500/20 opacity-0 group-hover:opacity-100 transition-opacity duration-300" />
              </div>
            </Link>
          ))}
        </div>

        <div className="text-center mt-10">
          <Link to="/packages" className="btn-outline border-white/30 text-white hover:bg-white/10">
            {t.cta.viewMore}
            <ChevronRight className="w-5 h-5 ml-1" />
          </Link>
        </div>
      </div>
    </section>
  );
}
