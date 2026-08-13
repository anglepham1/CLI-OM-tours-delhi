import { Link } from 'react-router-dom';
import { ChevronRight, Check, Info } from 'lucide-react';
import { SectionHeader } from '../ui/SectionHeader';
import { useLanguage } from '../../i18n/LanguageContext';
import { standardVehicles } from '../../data/vehicles';

export function PricingPreview() {
  const { t, isHindi, isJapanese } = useLanguage();

  const displayVehicles = standardVehicles.filter(v => !v.isContactPrice);

  return (
    <section className="section-padding">
      <div className="container-app">
        <SectionHeader title={t.pricing.title} subtitle={t.pricing.subtitle} />

        <div className="grid grid-cols-1 lg:grid-cols-2 gap-8 mb-8">
          <div className="card p-6">
            <h3 className="font-display font-semibold text-lg text-secondary-900 mb-4 flex items-center gap-2">
              <div className="w-8 h-8 rounded-lg bg-primary-100 flex items-center justify-center">
                <span className="text-primary-600 font-bold text-sm">4H</span>
              </div>
              {t.pricing.fourHour}
            </h3>

            <div className="space-y-3">
              {displayVehicles.map((vehicle) => (
                <div key={vehicle.id} className="flex items-center justify-between py-2 border-b border-secondary-100 last:border-0">
                  <span className="text-secondary-700">{isJapanese ? vehicle.nameJa : isHindi ? vehicle.nameHi : vehicle.name}</span>
                  <span className="font-bold text-secondary-900">₹{vehicle.local4hr}</span>
                </div>
              ))}
            </div>

            <div className="mt-4 flex items-start gap-2 text-sm text-secondary-500">
              <Info className="w-4 h-4 flex-shrink-0 mt-0.5" />
              <span>{t.pricing.tollParking}</span>
            </div>
          </div>

          <div className="card p-6">
            <h3 className="font-display font-semibold text-lg text-secondary-900 mb-4 flex items-center gap-2">
              <div className="w-8 h-8 rounded-lg bg-accent-100 flex items-center justify-center">
                <span className="text-accent-600 font-bold text-sm">8H</span>
              </div>
              {t.pricing.eightHour}
            </h3>

            <div className="space-y-3">
              {displayVehicles.map((vehicle) => (
                <div key={vehicle.id} className="flex items-center justify-between py-2 border-b border-secondary-100 last:border-0">
                  <span className="text-secondary-700">{isJapanese ? vehicle.nameJa : isHindi ? vehicle.nameHi : vehicle.name}</span>
                  <span className="font-bold text-secondary-900">₹{vehicle.local8hr}</span>
                </div>
              ))}
            </div>

            <div className="mt-4 flex items-start gap-2 text-sm text-secondary-500">
              <Info className="w-4 h-4 flex-shrink-0 mt-0.5" />
              <span>{isJapanese ? 'ドライバー手当 - ₹400、午後10時以降の夜間料金' : isHindi ? 'ड्राइवर DA - ₹400, रात्रि शुल्क 10 PM के बाद' : 'Driver DA - ₹400, Night charge after 10 PM'}</span>
            </div>
          </div>
        </div>

        <div className="card p-6">
          <h3 className="font-display font-semibold text-lg text-secondary-900 mb-4">
            {t.pricing.outstation}
          </h3>

          <div className="overflow-x-auto">
            <table className="w-full min-w-[500px]">
              <thead>
                <tr className="border-b border-secondary-200">
                  <th className="text-left py-3 text-secondary-500 font-medium text-sm">
                    {isJapanese ? '車両' : isHindi ? 'वाहन' : 'Vehicle'}
                  </th>
                  <th className="text-center py-3 text-secondary-500 font-medium text-sm">
                    {t.pricing.plains}
                  </th>
                  <th className="text-center py-3 text-secondary-500 font-medium text-sm">
                    {t.pricing.hills}
                  </th>
                </tr>
              </thead>
              <tbody>
                {displayVehicles.map((vehicle) => (
                  <tr key={vehicle.id} className="border-b border-secondary-100 last:border-0">
                    <td className="py-3 text-secondary-700">
                      {isHindi ? vehicle.nameHi : vehicle.name}
                    </td>
                    <td className="py-3 text-center">
                      <span className="font-bold text-secondary-900">₹{vehicle.outstationPlains}</span>
                      <span className="text-secondary-500 text-sm">{t.fleet.perKm}</span>
                    </td>
                    <td className="py-3 text-center">
                      <span className="font-bold text-secondary-900">₹{vehicle.outstationHills}</span>
                      <span className="text-secondary-500 text-sm">{t.fleet.perKm}</span>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>

          <div className="mt-4 p-4 bg-secondary-50 rounded-xl">
            <h4 className="font-medium text-secondary-900 mb-2">{t.pricing.terms}:</h4>
            <ul className="space-y-1 text-sm text-secondary-600">
              <li className="flex items-center gap-2">
                <Check className="w-4 h-4 text-accent-500" />
                {isJapanese ? '最低250 km/日' : isHindi ? 'न्यूनतम 250 किमी/दिन' : 'Minimum 250 km/day'}
              </li>
              <li className="flex items-center gap-2">
                <Check className="w-4 h-4 text-accent-500" />
                {isJapanese ? '通行料/駐車料金、州税は別途' : isHindi ? 'टोल/पार्किंग, राज्य कर अतिरिक्त' : 'Toll/Parking, State Tax extra'}
              </li>
              <li className="flex items-center gap-2">
                <Check className="w-4 h-4 text-accent-500" />
                {isJapanese ? 'ドライバー手当：平地₹400、丘陵₹500' : isHindi ? 'ड्राइवर DA: मैदान ₹400, पहाड़ ₹500' : 'Driver DA: Plains ₹400, Hills ₹500'}
              </li>
              <li className="flex items-center gap-2">
                <Check className="w-4 h-4 text-accent-500" />
                {isJapanese ? '午後10時以降の夜間料金' : isHindi ? 'रात्रि शुल्क 10 PM के बाद' : 'Night charge after 10 PM'}
              </li>
            </ul>
          </div>
        </div>

        <div className="text-center mt-10">
          <Link to="/pricing" className="btn-primary">
            {t.pricing.calculate}
            <ChevronRight className="w-5 h-5 ml-1" />
          </Link>
        </div>
      </div>
    </section>
  );
}
