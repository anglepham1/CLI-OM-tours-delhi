import { useState } from 'react';
import { Users, Briefcase, Check, MessageCircle, Sparkles, Filter } from 'lucide-react';
import { SectionHeader } from '../components/ui/SectionHeader';
import { useLanguage } from '../i18n/LanguageContext';
import { vehicles } from '../data/vehicles';
import { openWhatsApp, createVehicleInquiryMessage } from '../utils/whatsapp';

type VehicleType = 'all' | 'sedan' | 'suv' | 'muv' | 'luxury' | 'tempo';

export function FleetPage() {
  const { t, isHindi, isJapanese } = useLanguage();
  const [activeFilter, setActiveFilter] = useState<VehicleType>('all');
  const [compareList, setCompareList] = useState<string[]>([]);

  const filters: { id: VehicleType; label: string }[] = [
    { id: 'all', label: isHindi ? 'सभी' : 'All' },
    { id: 'sedan', label: isHindi ? 'सेडान' : 'Sedan' },
    { id: 'muv', label: 'MUV' },
    { id: 'luxury', label: isHindi ? 'लक्जरी' : 'Luxury' },
    { id: 'tempo', label: isHindi ? 'टेम्पो' : 'Tempo' },
  ];

  const filteredVehicles = activeFilter === 'all'
    ? vehicles
    : vehicles.filter(v => v.type === activeFilter || (activeFilter === 'luxury' && v.isLuxury));

  const handleBookVehicle = (vehicleName: string) => {
    const message = createVehicleInquiryMessage({ vehicleName }, isHindi);
    openWhatsApp(message);
  };

  const toggleCompare = (id: string) => {
    if (compareList.includes(id)) {
      setCompareList(compareList.filter(v => v !== id));
    } else if (compareList.length < 3) {
      setCompareList([...compareList, id]);
    }
  };

  const compareVehicles = vehicles.filter(v => compareList.includes(v.id));

  return (
    <div className="min-h-screen bg-secondary-50">
      <section className="relative py-20 md:py-28 gradient-dark overflow-hidden">
        <div className="absolute inset-0 opacity-20">
          <div className="absolute top-0 left-0 w-96 h-96 bg-primary-500 rounded-full blur-3xl" />
          <div className="absolute bottom-0 right-0 w-96 h-96 bg-saffron-500 rounded-full blur-3xl" />
        </div>
        <div className="container-app relative z-10 text-center text-white">
          <h1 className="font-display font-bold text-4xl md:text-5xl mb-4">
            {t.fleet.title}
          </h1>
          <p className="text-lg text-white/70 max-w-2xl mx-auto">
            {t.fleet.subtitle}
          </p>
        </div>
      </section>

      <section className="section-padding">
        <div className="container-app">
          <div className="flex flex-wrap items-center justify-center gap-3 mb-10">
            <Filter className="w-5 h-5 text-secondary-500" />
            {filters.map((filter) => (
              <button
                key={filter.id}
                onClick={() => setActiveFilter(filter.id)}
                className={`px-5 py-2 rounded-full text-sm font-medium transition-all ${
                  activeFilter === filter.id
                    ? 'bg-primary-500 text-white shadow-lg shadow-primary-500/25'
                    : 'bg-white text-secondary-600 hover:bg-secondary-100 border border-secondary-200'
                }`}
              >
                {filter.label}
              </button>
            ))}
          </div>

          {compareList.length > 0 && (
            <div className="mb-8 p-4 bg-primary-50 rounded-xl flex items-center justify-between">
              <span className="text-primary-700 font-medium">
                {isHindi ? `${compareList.length} वाहन तुलना के लिए चुने गए` : `${compareList.length} vehicle(s) selected for comparison`}
              </span>
              <button
                onClick={() => setCompareList([])}
                className="text-primary-600 hover:text-primary-700 text-sm font-medium"
              >
                {isHindi ? 'साफ करें' : 'Clear'}
              </button>
            </div>
          )}

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-6">
            {filteredVehicles.map((vehicle) => (
              <div
                key={vehicle.id}
                className={`card-elevated overflow-hidden group ${
                  compareList.includes(vehicle.id) ? 'ring-2 ring-primary-500' : ''
                }`}
              >
                <div className="relative h-48 overflow-hidden">
                  <img
                    src={vehicle.image}
                    alt={isJapanese ? vehicle.nameJa : isHindi ? vehicle.nameHi : vehicle.name}
                    className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-500"
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-secondary-900/70 to-transparent" />

                  {vehicle.isLuxury && (
                    <div className="absolute top-3 left-3 flex items-center gap-1 px-2 py-1 rounded-full bg-saffron-500 text-white text-xs font-medium">
                      <Sparkles className="w-3 h-3" />
                      {isHindi ? 'लक्जरी' : 'Luxury'}
                    </div>
                  )}

                  <div className="absolute bottom-3 left-3 right-3 flex items-center justify-between text-white">
                    <div className="flex items-center gap-4">
                      <span className="flex items-center gap-1 text-sm">
                        <Users className="w-4 h-4" />
                        {vehicle.seats}
                      </span>
                      <span className="flex items-center gap-1 text-sm">
                        <Briefcase className="w-4 h-4" />
                        {vehicle.luggage}
                      </span>
                    </div>
                  </div>
                </div>

                <div className="p-5">
                  <h3 className="font-display font-semibold text-lg text-secondary-900 mb-2">
                    {isJapanese ? vehicle.nameJa : isHindi ? vehicle.nameHi : vehicle.name}
                  </h3>

                  <div className="flex flex-wrap gap-1.5 mb-4">
                    {(isJapanese ? vehicle.featuresJa : isHindi ? vehicle.featuresHi : vehicle.features).slice(0, 4).map((feature, index) => (
                      <span
                        key={index}
                        className="px-2 py-0.5 bg-secondary-100 text-secondary-600 text-xs rounded-full"
                      >
                        {feature}
                      </span>
                    ))}
                  </div>

                  <div className="mb-4">
                    {vehicle.isContactPrice ? (
                      <span className="font-bold text-saffron-600">{t.fleet.contactPrice}</span>
                    ) : (
                      <div className="space-y-1 text-sm">
                        <div className="flex justify-between">
                          <span className="text-secondary-500">{t.pricing.fourHour}:</span>
                          <span className="font-semibold text-secondary-900">₹{vehicle.local4hr}</span>
                        </div>
                        <div className="flex justify-between">
                          <span className="text-secondary-500">{t.pricing.outstation}:</span>
                          <span className="font-semibold text-secondary-900">₹{vehicle.outstationPlains}{t.fleet.perKm}</span>
                        </div>
                      </div>
                    )}
                  </div>

                  <div className="flex gap-2">
                    <button
                      onClick={() => handleBookVehicle(isJapanese ? vehicle.nameJa : isHindi ? vehicle.nameHi : vehicle.name)}
                      className="flex-1 btn-whatsapp text-sm py-2.5"
                    >
                      <MessageCircle className="w-4 h-4" />
                      {t.fleet.bookNow}
                    </button>
                    <button
                      onClick={() => toggleCompare(vehicle.id)}
                      className={`p-2.5 rounded-xl border transition-colors ${
                        compareList.includes(vehicle.id)
                          ? 'bg-primary-50 border-primary-200 text-primary-600'
                          : 'border-secondary-200 text-secondary-400 hover:text-secondary-600'
                      }`}
                      title={isHindi ? 'तुलना करें' : 'Compare'}
                    >
                      <Check className="w-5 h-5" />
                    </button>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {compareList.length >= 2 && (
        <section className="section-padding bg-white">
          <div className="container-app">
            <SectionHeader
              title={isHindi ? 'वाहन तुलना' : 'Vehicle Comparison'}
              subtitle={isHindi ? 'चुने गए वाहनों की तुलना करें' : 'Compare selected vehicles side by side'}
            />

            <div className="overflow-x-auto">
              <table className="w-full min-w-[600px]">
                <thead>
                  <tr className="border-b border-secondary-200">
                    <th className="text-left py-4 text-secondary-500 font-medium">
                      {isHindi ? 'विशेषता' : 'Feature'}
                    </th>
                    {compareVehicles.map((vehicle) => (
                      <th key={vehicle.id} className="text-center py-4">
                        <img
                          src={vehicle.image}
                          alt={isJapanese ? vehicle.nameJa : isHindi ? vehicle.nameHi : vehicle.name}
                          className="w-32 h-20 object-cover rounded-lg mx-auto mb-2"
                        />
                        <span className="font-semibold text-secondary-900">
                          {isJapanese ? vehicle.nameJa : isHindi ? vehicle.nameHi : vehicle.name}
                        </span>
                      </th>
                    ))}
                  </tr>
                </thead>
                <tbody>
                  <tr className="border-b border-secondary-100">
                    <td className="py-3 text-secondary-600">{t.fleet.seats}</td>
                    {compareVehicles.map((v) => (
                      <td key={v.id} className="py-3 text-center font-medium">{v.seats}</td>
                    ))}
                  </tr>
                  <tr className="border-b border-secondary-100">
                    <td className="py-3 text-secondary-600">{t.fleet.luggage}</td>
                    {compareVehicles.map((v) => (
                      <td key={v.id} className="py-3 text-center font-medium">{v.luggage}</td>
                    ))}
                  </tr>
                  <tr className="border-b border-secondary-100">
                    <td className="py-3 text-secondary-600">{t.pricing.fourHour}</td>
                    {compareVehicles.map((v) => (
                      <td key={v.id} className="py-3 text-center font-medium">
                        {v.local4hr ? `₹${v.local4hr}` : t.fleet.contactPrice}
                      </td>
                    ))}
                  </tr>
                  <tr className="border-b border-secondary-100">
                    <td className="py-3 text-secondary-600">{t.pricing.eightHour}</td>
                    {compareVehicles.map((v) => (
                      <td key={v.id} className="py-3 text-center font-medium">
                        {v.local8hr ? `₹${v.local8hr}` : t.fleet.contactPrice}
                      </td>
                    ))}
                  </tr>
                  <tr className="border-b border-secondary-100">
                    <td className="py-3 text-secondary-600">{t.pricing.outstation} ({t.pricing.plains})</td>
                    {compareVehicles.map((v) => (
                      <td key={v.id} className="py-3 text-center font-medium">
                        {v.outstationPlains ? `₹${v.outstationPlains}${t.fleet.perKm}` : t.fleet.contactPrice}
                      </td>
                    ))}
                  </tr>
                </tbody>
              </table>
            </div>
          </div>
        </section>
      )}

      <section className="section-padding bg-secondary-900 text-white text-center">
        <div className="container-app">
          <h2 className="font-display font-bold text-3xl mb-4">
            {isJapanese ? '適切な車両が見つかりませんか？' : isHindi ? 'अपना सही वाहन नहीं मिला?' : "Can't find the right vehicle?"}
          </h2>
          <p className="text-secondary-400 mb-6 max-w-xl mx-auto">
            {isJapanese
              ? 'より多くのオプションをご用意しています。ご要望をお聞かせいただければ、最適なオプションをご提案いたします。'
              : isHindi
              ? 'हमारे पास और भी विकल्प उपलब्ध हैं। अपनी आवश्यकता बताएं और हम सबसे अच्छा विकल्प सुझाएंगे।'
              : 'We have more options available. Tell us your requirements and we will suggest the best option.'}
          </p>
          <button
            onClick={() => openWhatsApp(isJapanese ? 'こんにちは！車両選択のサポートが必要です。' : isHindi ? 'नमस्ते! मुझे वाहन चयन में सहायता चाहिए।' : 'Hello! I need help choosing a vehicle.')}
            className="btn-whatsapp"
          >
            <MessageCircle className="w-5 h-5" />
            {t.cta.whatsappNow}
          </button>
        </div>
      </section>
    </div>
  );
}
