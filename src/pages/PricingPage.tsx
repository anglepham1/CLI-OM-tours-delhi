import { useState } from 'react';
import { Check, Info, Calculator, MessageCircle, Mountain, Building } from 'lucide-react';
import { SectionHeader } from '../components/ui/SectionHeader';
import { useLanguage } from '../i18n/LanguageContext';
import { standardVehicles } from '../data/vehicles';
import { openWhatsApp, createBookingMessage } from '../utils/whatsapp';

export function PricingPage() {
  const { t, isHindi, isJapanese } = useLanguage();
  const [calculatorData, setCalculatorData] = useState({
    distance: 300,
    days: 2,
    vehicle: 'dzire',
    terrain: 'plains' as 'plains' | 'hills',
  });

  const selectedVehicle = standardVehicles.find(v => v.id === calculatorData.vehicle);

  const calculateEstimate = () => {
    if (!selectedVehicle || selectedVehicle.isContactPrice) return null;

    const ratePerKm = calculatorData.terrain === 'plains'
      ? selectedVehicle.outstationPlains!
      : selectedVehicle.outstationHills!;

    const minKmPerDay = 250;
    const totalMinKm = minKmPerDay * calculatorData.days;
    const chargeableKm = Math.max(calculatorData.distance, totalMinKm);

    const vehicleCost = chargeableKm * ratePerKm;
    const driverDA = calculatorData.terrain === 'plains' ? 400 * calculatorData.days : 500 * calculatorData.days;
    const total = vehicleCost + driverDA;

    return {
      vehicleCost,
      driverDA,
      chargeableKm,
      total,
    };
  };

  const estimate = calculateEstimate();

  const handleGetQuote = () => {
    const vehicleName = isHindi ? selectedVehicle?.nameHi : selectedVehicle?.name;
    const message = createBookingMessage(
      {
        serviceType: isHindi ? 'आउटस्टेशन यात्रा' : 'Outstation Trip',
        vehicle: vehicleName || '',
      },
      isHindi
    );
    openWhatsApp(message + `\n\n${isHindi ? 'अनुमानित दूरी' : 'Estimated Distance'}: ${calculatorData.distance} km\n${isHindi ? 'दिन' : 'Days'}: ${calculatorData.days}\n${isHindi ? 'क्षेत्र' : 'Terrain'}: ${calculatorData.terrain === 'plains' ? (isHindi ? 'मैदान' : 'Plains') : (isHindi ? 'पहाड़' : 'Hills')}`);
  };

  return (
    <div className="min-h-screen bg-white">
      <section className="relative py-20 md:py-28 gradient-dark overflow-hidden">
        <div className="absolute inset-0 opacity-20">
          <div className="absolute top-0 left-0 w-96 h-96 bg-primary-500 rounded-full blur-3xl" />
          <div className="absolute bottom-0 right-0 w-96 h-96 bg-saffron-500 rounded-full blur-3xl" />
        </div>
        <div className="container-app relative z-10 text-center text-white">
          <h1 className="font-display font-bold text-4xl md:text-5xl mb-4">
            {t.pricing.title}
          </h1>
          <p className="text-lg text-white/70 max-w-2xl mx-auto">
            {t.pricing.subtitle}
          </p>
        </div>
      </section>

      <section className="section-padding">
        <div className="container-app">
          <SectionHeader
            title={t.pricing.local}
            subtitle={isHindi ? 'स्थानीय यात्रा के लिए पारदर्शी दरें' : 'Transparent rates for local travel'}
          />

          <div className="grid grid-cols-1 md:grid-cols-2 gap-8 max-w-4xl mx-auto">
            <div className="card-elevated p-6 border-t-4 border-primary-500">
              <div className="flex items-center gap-3 mb-6">
                <div className="w-12 h-12 rounded-xl bg-primary-100 flex items-center justify-center">
                  <span className="text-primary-600 font-bold text-lg">4H</span>
                </div>
                <div>
                  <h3 className="font-display font-semibold text-xl text-secondary-900">
                    {t.pricing.fourHour}
                  </h3>
                  <p className="text-sm text-secondary-500">40 km {isHindi ? 'शामिल' : 'included'}</p>
                </div>
              </div>

              <div className="space-y-3">
                {standardVehicles.filter(v => !v.isContactPrice).map((vehicle) => (
                  <div key={vehicle.id} className="flex items-center justify-between py-3 border-b border-secondary-100 last:border-0">
                    <span className="text-secondary-700 font-medium">{isJapanese ? vehicle.nameJa : isHindi ? vehicle.nameHi : vehicle.name}</span>
                    <span className="font-bold text-xl text-secondary-900">₹{vehicle.local4hr}</span>
                  </div>
                ))}
                <div className="flex items-center justify-between py-3 border-b border-secondary-100">
                  <span className="text-secondary-700 font-medium">{isHindi ? 'अर्बानिया / टेम्पो' : 'Urbania / Tempo'}</span>
                  <span className="font-medium text-saffron-600">{t.fleet.contactPrice}</span>
                </div>
              </div>

              <div className="mt-6 p-4 bg-secondary-50 rounded-xl">
                <div className="flex items-start gap-2">
                  <Info className="w-5 h-5 text-secondary-500 flex-shrink-0 mt-0.5" />
                  <p className="text-sm text-secondary-600">{t.pricing.tollParking}</p>
                </div>
              </div>
            </div>

            <div className="card-elevated p-6 border-t-4 border-accent-500">
              <div className="flex items-center gap-3 mb-6">
                <div className="w-12 h-12 rounded-xl bg-accent-100 flex items-center justify-center">
                  <span className="text-accent-600 font-bold text-lg">8H</span>
                </div>
                <div>
                  <h3 className="font-display font-semibold text-xl text-secondary-900">
                    {t.pricing.eightHour}
                  </h3>
                  <p className="text-sm text-secondary-500">80 km {isHindi ? 'शामिल' : 'included'}</p>
                </div>
              </div>

              <div className="space-y-3">
                {standardVehicles.filter(v => !v.isContactPrice).map((vehicle) => (
                  <div key={vehicle.id} className="flex items-center justify-between py-3 border-b border-secondary-100 last:border-0">
                    <span className="text-secondary-700 font-medium">{isJapanese ? vehicle.nameJa : isHindi ? vehicle.nameHi : vehicle.name}</span>
                    <span className="font-bold text-xl text-secondary-900">₹{vehicle.local8hr}</span>
                  </div>
                ))}
                <div className="flex items-center justify-between py-3 border-b border-secondary-100">
                  <span className="text-secondary-700 font-medium">{isHindi ? 'अर्बानिया / टेम्पो' : 'Urbania / Tempo'}</span>
                  <span className="font-medium text-saffron-600">{t.fleet.contactPrice}</span>
                </div>
              </div>

              <div className="mt-6 p-4 bg-secondary-50 rounded-xl space-y-2">
                <div className="flex items-start gap-2">
                  <Info className="w-5 h-5 text-secondary-500 flex-shrink-0 mt-0.5" />
                  <p className="text-sm text-secondary-600">{t.pricing.tollParking}</p>
                </div>
                <div className="flex items-start gap-2">
                  <Info className="w-5 h-5 text-secondary-500 flex-shrink-0 mt-0.5" />
                  <p className="text-sm text-secondary-600">
                    {isHindi ? 'ड्राइवर DA - ₹400, रात्रि शुल्क 10 PM के बाद' : 'Driver DA - ₹400, Night charge after 10 PM'}
                  </p>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      <section className="section-padding bg-secondary-50">
        <div className="container-app">
          <SectionHeader
            title={t.pricing.outstation}
            subtitle={isHindi ? 'आउटस्टेशन यात्रा के लिए प्रति किलोमीटर दरें' : 'Per kilometer rates for outstation travel'}
          />

          <div className="grid grid-cols-1 md:grid-cols-2 gap-8 max-w-4xl mx-auto">
            <div className="card p-6">
              <div className="flex items-center gap-3 mb-6">
                <div className="w-12 h-12 rounded-xl bg-blue-100 flex items-center justify-center">
                  <Building className="w-6 h-6 text-blue-600" />
                </div>
                <div>
                  <h3 className="font-display font-semibold text-xl text-secondary-900">
                    {t.pricing.plains}
                  </h3>
                  <p className="text-sm text-secondary-500">{isHindi ? 'मैदानी इलाके' : 'Plain areas'}</p>
                </div>
              </div>

              <div className="space-y-3">
                {standardVehicles.filter(v => !v.isContactPrice).map((vehicle) => (
                  <div key={vehicle.id} className="flex items-center justify-between py-3 border-b border-secondary-100 last:border-0">
                    <span className="text-secondary-700">{isJapanese ? vehicle.nameJa : isHindi ? vehicle.nameHi : vehicle.name}</span>
                    <span className="font-bold text-secondary-900">₹{vehicle.outstationPlains}<span className="text-sm font-normal text-secondary-500">/km</span></span>
                  </div>
                ))}
              </div>

              <div className="mt-4 p-3 bg-blue-50 rounded-lg text-center">
                <span className="text-blue-700 font-medium">{isHindi ? 'ड्राइवर DA: ₹400/दिन' : 'Driver DA: ₹400/day'}</span>
              </div>
            </div>

            <div className="card p-6">
              <div className="flex items-center gap-3 mb-6">
                <div className="w-12 h-12 rounded-xl bg-green-100 flex items-center justify-center">
                  <Mountain className="w-6 h-6 text-green-600" />
                </div>
                <div>
                  <h3 className="font-display font-semibold text-xl text-secondary-900">
                    {t.pricing.hills}
                  </h3>
                  <p className="text-sm text-secondary-500">{isHindi ? 'पहाड़ी इलाके' : 'Hill areas'}</p>
                </div>
              </div>

              <div className="space-y-3">
                {standardVehicles.filter(v => !v.isContactPrice).map((vehicle) => (
                  <div key={vehicle.id} className="flex items-center justify-between py-3 border-b border-secondary-100 last:border-0">
                    <span className="text-secondary-700">{isJapanese ? vehicle.nameJa : isHindi ? vehicle.nameHi : vehicle.name}</span>
                    <span className="font-bold text-secondary-900">₹{vehicle.outstationHills}<span className="text-sm font-normal text-secondary-500">/km</span></span>
                  </div>
                ))}
              </div>

              <div className="mt-4 p-3 bg-green-50 rounded-lg text-center">
                <span className="text-green-700 font-medium">{isHindi ? 'ड्राइवर DA: ₹500/दिन' : 'Driver DA: ₹500/day'}</span>
              </div>
            </div>
          </div>

          <div className="mt-8 max-w-4xl mx-auto card p-6">
            <h4 className="font-semibold text-secondary-900 mb-4">{t.pricing.terms}:</h4>
            <div className="grid grid-cols-1 md:grid-cols-2 gap-3">
              {[
                isHindi ? 'न्यूनतम 250 किमी प्रति दिन' : 'Minimum 250 km per day',
                isHindi ? 'टोल/पार्किंग/राज्य कर अतिरिक्त' : 'Toll/Parking/State Tax extra',
                isHindi ? 'रात्रि शुल्क 10 PM के बाद' : 'Night charge after 10 PM',
                isHindi ? 'राउंड ट्रिप केवल' : 'Round trips only',
              ].map((term, index) => (
                <div key={index} className="flex items-center gap-2">
                  <Check className="w-5 h-5 text-accent-500" />
                  <span className="text-secondary-700">{term}</span>
                </div>
              ))}
            </div>
          </div>
        </div>
      </section>

      <section className="section-padding">
        <div className="container-app">
          <SectionHeader
            title={t.pricing.calculate}
            subtitle={isHindi ? 'अपनी यात्रा का अनुमानित खर्च जानें' : 'Get an estimate for your trip'}
          />

          <div className="max-w-3xl mx-auto">
            <div className="card-elevated p-6 md:p-8">
              <div className="flex items-center gap-3 mb-6">
                <div className="w-12 h-12 rounded-xl bg-primary-100 flex items-center justify-center">
                  <Calculator className="w-6 h-6 text-primary-600" />
                </div>
                <h3 className="font-display font-semibold text-xl text-secondary-900">
                  {isHindi ? 'यात्रा कैलकुलेटर' : 'Trip Calculator'}
                </h3>
              </div>

              <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                <div>
                  <label className="block text-sm font-medium text-secondary-700 mb-2">
                    {isHindi ? 'वाहन चुनें' : 'Select Vehicle'}
                  </label>
                  <select
                    value={calculatorData.vehicle}
                    onChange={(e) => setCalculatorData({ ...calculatorData, vehicle: e.target.value })}
                    className="input-field"
                  >
                    {standardVehicles.filter(v => !v.isContactPrice).map((vehicle) => (
                      <option key={vehicle.id} value={vehicle.id}>
                        {isJapanese ? vehicle.nameJa : isHindi ? vehicle.nameHi : vehicle.name}
                      </option>
                    ))}
                  </select>
                </div>

                <div>
                  <label className="block text-sm font-medium text-secondary-700 mb-2">
                    {isHindi ? 'क्षेत्र' : 'Terrain'}
                  </label>
                  <div className="flex gap-4">
                    <button
                      onClick={() => setCalculatorData({ ...calculatorData, terrain: 'plains' })}
                      className={`flex-1 py-3 rounded-xl font-medium transition-all ${
                        calculatorData.terrain === 'plains'
                          ? 'bg-primary-500 text-white'
                          : 'bg-secondary-100 text-secondary-600 hover:bg-secondary-200'
                      }`}
                    >
                      {t.pricing.plains}
                    </button>
                    <button
                      onClick={() => setCalculatorData({ ...calculatorData, terrain: 'hills' })}
                      className={`flex-1 py-3 rounded-xl font-medium transition-all ${
                        calculatorData.terrain === 'hills'
                          ? 'bg-primary-500 text-white'
                          : 'bg-secondary-100 text-secondary-600 hover:bg-secondary-200'
                      }`}
                    >
                      {t.pricing.hills}
                    </button>
                  </div>
                </div>

                <div>
                  <label className="block text-sm font-medium text-secondary-700 mb-2">
                    {isHindi ? 'अनुमानित दूरी (किमी)' : 'Estimated Distance (km)'}
                  </label>
                  <input
                    type="number"
                    value={calculatorData.distance}
                    onChange={(e) => setCalculatorData({ ...calculatorData, distance: parseInt(e.target.value) || 0 })}
                    className="input-field"
                    min="0"
                  />
                </div>

                <div>
                  <label className="block text-sm font-medium text-secondary-700 mb-2">
                    {isHindi ? 'दिनों की संख्या' : 'Number of Days'}
                  </label>
                  <input
                    type="number"
                    value={calculatorData.days}
                    onChange={(e) => setCalculatorData({ ...calculatorData, days: parseInt(e.target.value) || 1 })}
                    className="input-field"
                    min="1"
                  />
                </div>
              </div>

              {estimate && (
                <div className="mt-8 p-6 bg-gradient-to-br from-primary-50 to-saffron-50 rounded-xl">
                  <h4 className="font-semibold text-secondary-900 mb-4">
                    {isHindi ? 'अनुमानित लागत' : 'Estimated Cost'}
                  </h4>

                  <div className="space-y-3">
                    <div className="flex justify-between">
                      <span className="text-secondary-600">
                        {isHindi ? 'वाहन शुल्क' : 'Vehicle Charges'} ({estimate.chargeableKm} km)
                      </span>
                      <span className="font-medium text-secondary-900">₹{estimate.vehicleCost.toLocaleString()}</span>
                    </div>
                    <div className="flex justify-between">
                      <span className="text-secondary-600">
                        {isHindi ? 'ड्राइवर भत्ता' : 'Driver Allowance'} ({calculatorData.days} {isHindi ? 'दिन' : 'days'})
                      </span>
                      <span className="font-medium text-secondary-900">₹{estimate.driverDA.toLocaleString()}</span>
                    </div>
                    <div className="border-t border-secondary-200 pt-3 flex justify-between">
                      <span className="font-semibold text-secondary-900">{isHindi ? 'कुल' : 'Total'}</span>
                      <span className="font-bold text-2xl text-primary-600">₹{estimate.total.toLocaleString()}</span>
                    </div>
                  </div>

                  <p className="mt-4 text-sm text-secondary-500 flex items-start gap-2">
                    <Info className="w-4 h-4 flex-shrink-0 mt-0.5" />
                    {isHindi
                      ? 'टोल, पार्किंग और राज्य कर इसमें शामिल नहीं है।'
                      : 'Toll, parking and state tax not included.'}
                  </p>

                  <button onClick={handleGetQuote} className="btn-whatsapp w-full mt-6 justify-center">
                    <MessageCircle className="w-5 h-5" />
                    {t.cta.getQuote}
                  </button>
                </div>
              )}
            </div>
          </div>
        </div>
      </section>

      <section className="section-padding gradient-primary text-center">
        <div className="container-app">
          <h2 className="font-display font-bold text-3xl md:text-4xl text-white mb-4">
            {isHindi ? 'सटीक कोटेशन चाहिए?' : 'Need an Exact Quote?'}
          </h2>
          <p className="text-white/80 text-lg max-w-2xl mx-auto mb-8">
            {isHindi
              ? 'हमसे संपर्क करें और अपनी यात्रा की पूरी जानकारी दें। हम आपको सर्वोत्तम मूल्य देंगे।'
              : 'Contact us with your complete trip details. We will provide you the best price.'}
          </p>
          <button
            onClick={() => openWhatsApp(isHindi ? 'नमस्ते! मुझे अपनी यात्रा के लिए कोटेशन चाहिए।' : 'Hello! I need a quotation for my trip.')}
            className="btn-whatsapp bg-white text-[#25D366] hover:bg-white/90"
          >
            <MessageCircle className="w-5 h-5" />
            {t.cta.getQuote}
          </button>
        </div>
      </section>
    </div>
  );
}
