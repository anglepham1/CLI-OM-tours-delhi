import { CheckCircle, MapPin, Calendar, MessageCircle, ChevronRight, Mountain, Palmtree } from 'lucide-react';
import { SectionHeader } from '../components/ui/SectionHeader';
import { useLanguage } from '../i18n/LanguageContext';
import { destinations, dhamPackages } from '../data/destinations';
import { openWhatsApp, createPackageInquiryMessage } from '../utils/whatsapp';

export function PackagesPage() {
  const { t, isHindi, isJapanese } = useLanguage();

  const handleEnquire = (packageName: string) => {
    const message = createPackageInquiryMessage({ packageName }, isJapanese ? 'ja' : isHindi ? 'hi' : 'en');
    openWhatsApp(message);
  };

  const regionGroups = [
    {
      id: 'pilgrimage',
      name: isJapanese ? '巡礼ツアー' : isHindi ? 'तीर्थ यात्रा' : 'Pilgrimage Tours',
      icon: Mountain,
      description: isJapanese ? '聖地への精神的な旅' : isHindi ? 'पवित्र धामों की आध्यात्मिक यात्रा' : 'Spiritual journeys to sacred destinations',
      destinations: ['vaishno-devi', 'mathura-vrindavan', 'varanasi', 'ayodhya'],
    },
    {
      id: 'hill-stations',
      name: isJapanese ? '山岳リゾート' : isHindi ? 'हिल स्टेशन' : 'Hill Stations',
      icon: Mountain,
      description: isJapanese ? 'ヒマラヤの懐で平和と美しさを' : isHindi ? 'हिमालय की गोद में शांति और सौंदर्य' : 'Peace and beauty in the lap of Himalayas',
      destinations: ['shimla', 'manali', 'nainital', 'rishikesh-haridwar'],
    },
    {
      id: 'heritage',
      name: isJapanese ? '遺産と文化' : isHindi ? 'विरासत और संस्कृति' : 'Heritage & Culture',
      icon: Palmtree,
      description: isJapanese ? 'インドの豊かな文化遺産を探索' : isHindi ? 'भारत की समृद्ध सांस्कृतिक विरासत का अन्वेषण करें' : 'Explore India\'s rich cultural heritage',
      destinations: ['delhi-darshan', 'agra', 'jaipur', 'amritsar'],
    },
  ];

  return (
    <div className="min-h-screen bg-white">
      <section className="relative py-20 md:py-28 overflow-hidden">
        <div
          className="absolute inset-0 bg-cover bg-center"
          style={{
            backgroundImage: 'url(https://images.pexels.com/photos/6422399/pexels-photo-6422399.jpeg?auto=compress&cs=tinysrgb&w=1920)',
          }}
        >
          <div className="absolute inset-0 bg-secondary-900/80" />
        </div>
        <div className="container-app relative z-10 text-center text-white">
          <h1 className="font-display font-bold text-4xl md:text-5xl mb-4">
            {t.packages.title}
          </h1>
          <p className="text-lg text-white/70 max-w-2xl mx-auto">
            {t.packages.subtitle}
          </p>
        </div>
      </section>

      <section className="section-padding bg-gradient-to-br from-saffron-50 via-white to-primary-50">
        <div className="container-app">
          <SectionHeader
            title={isJapanese ? 'ダーム・ヤートラ・パッケージ' : isHindi ? 'धाम यात्रा पैकेज' : 'Dham Yatra Packages'}
            subtitle={isJapanese ? '聖なるチャル・ダームへの巡礼' : isHindi ? 'पवित्र चार धामों की तीर्थयात्रा' : 'Sacred pilgrimage to the holy Char Dhams'}
          />

          <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
            {dhamPackages.map((pkg) => (
              <div key={pkg.id} className="card-elevated overflow-hidden group">
                <div className="relative h-64 overflow-hidden">
                  <img
                    src={pkg.image}
                    alt={isJapanese ? pkg.nameJa : isHindi ? pkg.nameHi : pkg.name}
                    className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500"
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-secondary-900/90 via-secondary-900/40 to-transparent" />

                  <div className="absolute top-4 left-4 flex items-center gap-2">
                    <span className="px-3 py-1 rounded-full bg-primary-500 text-white text-sm font-medium flex items-center gap-1">
                      <Calendar className="w-4 h-4" />
                      {isJapanese ? pkg.durationJa : isHindi ? pkg.durationHi : pkg.duration}
                    </span>
                  </div>

                  <div className="absolute bottom-4 left-4 right-4 text-white">
                    <h3 className="font-display font-bold text-2xl md:text-3xl mb-2">
                      {isJapanese ? pkg.nameJa : isHindi ? pkg.nameHi : pkg.name}
                    </h3>
                    <div className="flex flex-wrap gap-2">
                      {(isJapanese ? pkg.placesJa : isHindi ? pkg.placesHi : pkg.places).map((place, index) => (
                        <span key={index} className="flex items-center gap-1 text-sm text-white/80">
                          <MapPin className="w-3 h-3" />
                          {place}
                        </span>
                      ))}
                    </div>
                  </div>
                </div>

                <div className="p-6">
                  <p className="text-secondary-600 mb-4">
                    {isJapanese ? pkg.descriptionJa : isHindi ? pkg.descriptionHi : pkg.description}
                  </p>

                  <div className="mb-4 p-4 bg-accent-50 rounded-xl">
                    <h4 className="font-medium text-accent-800 mb-2 flex items-center gap-2">
                      <CheckCircle className="w-5 h-5" />
                      {t.packages.allIncluded}:
                    </h4>
                    <div className="flex flex-wrap gap-3">
                      {(isJapanese ? pkg.inclusionsJa : isHindi ? pkg.inclusionsHi : pkg.inclusions).map((inclusion, index) => (
                        <span key={index} className="text-sm text-accent-700">
                          {inclusion}
                        </span>
                      ))}
                    </div>
                  </div>

                  <div className="bg-secondary-50 rounded-xl p-4 mb-4">
                    <h4 className="font-medium text-secondary-700 mb-3">
                      {isJapanese ? '車両別の1日あたりの料金' : isHindi ? 'वाहन अनुसार दर (प्रति दिन)' : 'Per Day Rates by Vehicle'}
                    </h4>
                    <div className="grid grid-cols-2 sm:grid-cols-4 gap-4">
                      {Object.entries(pkg.pricing).map(([vehicle, price]) => (
                        <div key={vehicle} className="text-center">
                          <div className="text-xs text-secondary-500 uppercase tracking-wide">
                            {vehicle}
                          </div>
                          <div className="font-bold text-secondary-900 mt-1">
                            ₹{price}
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
        </div>
      </section>

      {regionGroups.map((group) => {
        const Icon = group.icon;
        const groupDestinations = destinations.filter(d => group.destinations.includes(d.id));

        return (
          <section key={group.id} className="section-padding even:bg-secondary-50">
            <div className="container-app">
              <div className="flex items-center gap-3 mb-2">
                <div className="w-10 h-10 rounded-xl bg-primary-100 flex items-center justify-center">
                  <Icon className="w-5 h-5 text-primary-600" />
                </div>
                <h2 className="font-display font-bold text-2xl md:text-3xl text-secondary-900">
                  {group.name}
                </h2>
              </div>
              <p className="text-secondary-600 mb-8">{group.description}</p>

              <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
                {groupDestinations.map((dest) => (
                  <div
                    key={dest.id}
                    id={dest.id}
                    className="card-elevated overflow-hidden group cursor-pointer"
                    onClick={() => handleEnquire(`${isJapanese ? dest.nameJa : isHindi ? dest.nameHi : dest.name} ${isHindi ? 'यात्रा' : 'Trip'}`)}
                  >
                    <div className="relative h-48 overflow-hidden">
                      <img
                        src={dest.image}
                        alt={isJapanese ? dest.nameJa : isHindi ? dest.nameHi : dest.name}
                        className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-500"
                      />
                      <div className="absolute inset-0 bg-gradient-to-t from-secondary-900/80 to-transparent" />

                      {dest.distance && (
                        <div className="absolute top-3 right-3 px-2 py-1 rounded-full bg-white/90 text-secondary-700 text-xs font-medium">
                          {dest.distance}
                        </div>
                      )}

                      <div className="absolute bottom-3 left-3 right-3 text-white">
                        <p className="text-xs text-white/70 mb-1">{isJapanese ? dest.regionJa : isHindi ? dest.regionHi : dest.region}</p>
                        <h3 className="font-semibold text-lg">{isJapanese ? dest.nameJa : isHindi ? dest.nameHi : dest.name}</h3>
                      </div>
                    </div>

                    <div className="p-4">
                      <p className="text-secondary-600 text-sm mb-3 line-clamp-2">
                        {isJapanese ? dest.descriptionJa : isHindi ? dest.descriptionHi : dest.description}
                      </p>

                      <div className="flex flex-wrap gap-1 mb-4">
                        {(isJapanese ? dest.highlightsJa : isHindi ? dest.highlightsHi : dest.highlights).slice(0, 3).map((highlight, index) => (
                          <span key={index} className="px-2 py-0.5 bg-secondary-100 text-secondary-600 text-xs rounded-full">
                            {highlight}
                          </span>
                        ))}
                        {dest.highlights.length > 3 && (
                          <span className="px-2 py-0.5 bg-primary-50 text-primary-600 text-xs rounded-full">
                            +{dest.highlights.length - 3}
                          </span>
                        )}
                      </div>

                      <div className="flex items-center justify-between">
                        <span className="text-primary-600 font-medium text-sm flex items-center gap-1 group-hover:gap-2 transition-all">
                          {t.packages.enquireNow}
                          <ChevronRight className="w-4 h-4" />
                        </span>
                        {dest.duration && (
                          <span className="text-xs text-secondary-500">{dest.duration}</span>
                        )}
                      </div>
                    </div>
                  </div>
                ))}
              </div>
            </div>
          </section>
        );
      })}

      <section className="section-padding bg-secondary-900 text-white">
        <div className="container-app">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-center">
            <div>
              <h2 className="font-display font-bold text-3xl md:text-4xl mb-4">
                {isJapanese ? 'カスタムツアーを作成' : isHindi ? 'कस्टम टूर बनवाएं' : 'Create Custom Tour'}
              </h2>
              <p className="text-secondary-400 text-lg mb-6">
                {isJapanese
                  ? 'お好みに合わせて旅程を作成できます。お客様のご要望に応じて、旅行全体の計画をお手伝いいたします。'
                  : isHindi
                  ? 'अपनी पसंद के अनुसार यात्रा कार्यक्रम बनाएं। हम आपकी आवश्यकताओं के अनुसार पूरी यात्रा की योजना बनाने में मदद करेंगे।'
                  : 'Create an itinerary according to your preferences. We will help you plan the entire trip as per your requirements.'}
              </p>
              <ul className="space-y-3 mb-8">
                {[
                  isJapanese ? 'お好みの目的地を選択' : isHindi ? 'अपनी पसंद के गंतव्य चुनें' : 'Choose your preferred destinations',
                  isJapanese ? '柔軟な日程と時間' : isHindi ? 'लचीली तारीखें और समय' : 'Flexible dates and timing',
                  isJapanese ? 'ホテルと食事の手配' : isHindi ? 'होटल और भोजन व्यवस्था' : 'Hotel and meal arrangements',
                  isJapanese ? '特別なリクエストへの対応' : isHindi ? 'विशेष अनुरोधों का ध्यान' : 'Attention to special requests',
                ].map((item, index) => (
                  <li key={index} className="flex items-center gap-3">
                    <CheckCircle className="w-5 h-5 text-accent-500" />
                    <span className="text-secondary-300">{item}</span>
                  </li>
                ))}
              </ul>
              <button
                onClick={() => handleEnquire(isJapanese ? 'カスタムツアー' : isHindi ? 'कस्टम टूर' : 'Custom Tour')}
                className="btn-whatsapp"
              >
                <MessageCircle className="w-5 h-5" />
                {isJapanese ? 'ツアーを計画する' : isHindi ? 'अपना टूर प्लान करें' : 'Plan Your Tour'}
              </button>
            </div>

            <div className="grid grid-cols-2 gap-4">
              <img
                src="https://images.pexels.com/photos/15395061/pexels-photo-15395061.jpeg?auto=compress&cs=tinysrgb&w=600"
                alt="Jaipur"
                className="rounded-2xl h-40 w-full object-cover"
              />
              <img
                src="https://images.pexels.com/photos/16100415/pexels-photo-16100415.jpeg?auto=compress&cs=tinysrgb&w=600"
                alt="Amritsar"
                className="rounded-2xl h-40 w-full object-cover mt-8"
              />
              <img
                src="https://images.pexels.com/photos/5694207/pexels-photo-5694207.jpeg?auto=compress&cs=tinysrgb&w=600"
                alt="Manali"
                className="rounded-2xl h-40 w-full object-cover"
              />
              <img
                src="https://images.pexels.com/photos/28582410/pexels-photo-28582410.jpeg?auto=compress&cs=tinysrgb&w=600"
                alt="Agra"
                className="rounded-2xl h-40 w-full object-cover mt-8"
              />
            </div>
          </div>
        </div>
      </section>
    </div>
  );
}
