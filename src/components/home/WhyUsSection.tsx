import { Shield, Car, Receipt, Headphones, MapPin, CreditCard } from 'lucide-react';
import { SectionHeader } from '../ui/SectionHeader';
import { useLanguage } from '../../i18n/LanguageContext';

const features = [
  {
    id: 'drivers',
    icon: Shield,
    color: 'from-blue-500 to-blue-600',
    bgColor: 'bg-blue-50',
  },
  {
    id: 'vehicles',
    icon: Car,
    color: 'from-accent-500 to-accent-600',
    bgColor: 'bg-accent-50',
  },
  {
    id: 'pricing',
    icon: Receipt,
    color: 'from-primary-500 to-primary-600',
    bgColor: 'bg-primary-50',
  },
  {
    id: 'support',
    icon: Headphones,
    color: 'from-rose-500 to-rose-600',
    bgColor: 'bg-rose-50',
  },
  {
    id: 'tracking',
    icon: MapPin,
    color: 'from-amber-500 to-amber-600',
    bgColor: 'bg-amber-50',
  },
  {
    id: 'payment',
    icon: CreditCard,
    color: 'from-secondary-600 to-secondary-700',
    bgColor: 'bg-secondary-50',
  },
];

export function WhyUsSection() {
  const { t } = useLanguage();

  return (
    <section className="section-padding bg-secondary-50">
      <div className="container-app">
        <SectionHeader title={t.whyUs.title} subtitle={t.whyUs.subtitle} />

        <div className="grid grid-cols-2 md:grid-cols-3 gap-6">
          {features.map((feature) => {
            const Icon = feature.icon;
            const featureData = t.whyUs[feature.id as keyof typeof t.whyUs];

            if (typeof featureData === 'string') return null;

            return (
              <div
                key={feature.id}
                className="card p-6 text-center group hover:bg-white transition-colors"
              >
                <div className={`w-16 h-16 rounded-2xl ${feature.bgColor} flex items-center justify-center mx-auto mb-4 group-hover:scale-110 transition-transform duration-300`}>
                  <div className={`w-12 h-12 rounded-xl bg-gradient-to-br ${feature.color} flex items-center justify-center`}>
                    <Icon className="w-6 h-6 text-white" />
                  </div>
                </div>

                <h3 className="font-display font-semibold text-secondary-900 mb-2">
                  {featureData.title}
                </h3>

                <p className="text-sm text-secondary-600">
                  {featureData.desc}
                </p>
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
}
