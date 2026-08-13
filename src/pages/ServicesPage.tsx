import { Plane, Building2, MapPin, Clock, Heart, Map, MessageCircle, Check, ChevronRight, Phone } from 'lucide-react';
import { asset } from '../utils/assets';
import { Link } from 'react-router-dom';
import { SectionHeader } from '../components/ui/SectionHeader';
import { useLanguage } from '../i18n/LanguageContext';
import { openWhatsApp, createBookingMessage, PHONE_NUMBER } from '../utils/whatsapp';
import { standardVehicles } from '../data/vehicles';

export function ServicesPage() {
  const { t, isHindi, isJapanese } = useLanguage();

  const handleBookService = (serviceName: string) => {
    const message = createBookingMessage({ serviceType: serviceName }, isJapanese ? 'ja' : isHindi ? 'hi' : 'en');
    openWhatsApp(message);
  };

  const services = [
    {
      id: 'airport',
      icon: Plane,
      gradient: 'from-blue-500 to-cyan-500',
      title: t.services.airportTransfer.title,
      desc: t.services.airportTransfer.desc,
      features: isJapanese
        ? ['デリーIGI空港対応', 'ターミナル1, 2, 3', 'フライト追跡', 'ミート＆グリート', '24時間365日対応', '固定料金']
        : isHindi
        ? ['दिल्ली IGI एयरपोर्ट कवरेज', 'टर्मिनल 1, 2, 3', 'फ्लाइट ट्रैकिंग', 'मीट एंड ग्रीट', '24/7 उपलब्ध', 'निश्चित मूल्य']
        : ['Delhi IGI Airport Coverage', 'Terminal 1, 2, 3', 'Flight Tracking', 'Meet & Greet', '24/7 Available', 'Fixed Pricing'],
      image: asset('/images/services/airport-transfer.jpg'),
    },
    {
      id: 'corporate',
      icon: Building2,
      gradient: 'from-secondary-600 to-secondary-800',
      title: t.services.corporateRental.title,
      desc: t.services.corporateRental.desc,
      features: isJapanese
        ? ['月額レンタル', '専任ドライバー', '柔軟な請求', '複数都市対応', '法人アカウント', '優先予約']
        : isHindi
        ? ['मासिक किराया', 'समर्पित ड्राइवर', 'लचीली बिलिंग', 'मल्टी-सिटी सपोर्ट', 'कॉर्पोरेट खाते', 'प्राथमिकता बुकिंग']
        : ['Monthly Rental', 'Dedicated Driver', 'Flexible Billing', 'Multi-City Support', 'Corporate Accounts', 'Priority Booking'],
      image: asset('/images/services/coroporate-services.jpg'),
    },
    {
      id: 'delhiDarshan',
      icon: MapPin,
      gradient: 'from-primary-500 to-saffron-500',
      title: t.services.delhiDarshan.title,
      desc: t.services.delhiDarshan.desc,
      features: isJapanese
        ? ['インド門', 'レッドフォート', 'クトゥブ・ミナール', 'ロータス寺院', 'アクシャルダム', 'フマユーン廟']
        : isHindi
        ? ['इंडिया गेट', 'लाल किला', 'कुतुब मीनार', 'लोटस टेम्पल', 'अक्षरधाम', 'हुमायूं का मकबरा']
        : ['India Gate', 'Red Fort', 'Qutub Minar', 'Lotus Temple', 'Akshardham', "Humayun's Tomb"],
      image: asset('/images/services/Delhi_Darshan.jpg'),
    },
    {
      id: 'hourly',
      icon: Clock,
      gradient: 'from-accent-500 to-teal-500',
      title: t.services.hourlyRental.title,
      desc: t.services.hourlyRental.desc,
      features: isJapanese
        ? ['4時間 / 40kmパッケージ', '8時間 / 80kmパッケージ', '柔軟な時間設定', '市内移動', 'ショッピング', 'ミーティング＆イベント']
        : isHindi
        ? ['4 घंटे / 40 किमी पैकेज', '8 घंटे / 80 किमी पैकेज', 'लचीला समय', 'स्थानीय यात्रा', 'शॉपिंग ट्रिप्स', 'मीटिंग्स और इवेंट्स']
        : ['4 Hour / 40 KM Package', '8 Hour / 80 KM Package', 'Flexible Timing', 'Local Travel', 'Shopping Trips', 'Meetings & Events'],
      image: asset('/images/services/hourly-rental.jpg'),
    },
    {
      id: 'wedding',
      icon: Heart,
      gradient: 'from-rose-500 to-pink-500',
      title: t.services.weddingEvents.title,
      desc: t.services.weddingEvents.desc,
      features: isJapanese
        ? ['装飾車両', '新郎用車両', 'コンボイ手配', 'ラグジュアリー車両', '結婚式サービス', 'イベント送迎']
        : isHindi
        ? ['सजी हुई कारें', 'दूल्हे की गाड़ी', 'काफिला व्यवस्था', 'लक्जरी विकल्प', 'बारात सेवा', 'इवेंट ट्रांसपोर्ट']
        : ['Decorated Cars', 'Groom Vehicle', 'Convoy Arrangement', 'Luxury Options', 'Baraat Service', 'Event Transport'],
      image: asset('/images/services/wedding-and-events.webp'),
    },
    {
      id: 'outstation',
      icon: Map,
      gradient: 'from-amber-500 to-orange-500',
      title: t.services.outstation.title,
      desc: t.services.outstation.desc,
      features: isJapanese
        ? ['往復旅行', '平地＆山地', '250km/日上限', '経験豊富なドライバー', '通行料/駐車料金別', '柔軟な旅程']
        : isHindi
        ? ['राउंड ट्रिप', 'मैदान और पहाड़', '250 किमी/दिन', 'अनुभवी ड्राइवर', 'टोल/पार्किंग अलग', 'फ्लेक्सिबल इटनररी']
        : ['Round Trips', 'Plains & Hills', '250 KM/Day Limit', 'Experienced Drivers', 'Toll/Parking Extra', 'Flexible Itinerary'],
      image: asset('/images/services/outstation-tips.jpg'),
    },
  ];

  return (
    <div className="min-h-screen bg-white">
      <section className="relative py-20 md:py-28 gradient-dark overflow-hidden">
        <div className="absolute inset-0 opacity-20">
          <div className="absolute top-0 left-0 w-96 h-96 bg-primary-500 rounded-full blur-3xl" />
          <div className="absolute bottom-0 right-0 w-96 h-96 bg-saffron-500 rounded-full blur-3xl" />
        </div>
        <div className="container-app relative z-10 text-center text-white">
          <h1 className="font-display font-bold text-4xl md:text-5xl mb-4">
            {t.services.title}
          </h1>
          <p className="text-lg text-white/70 max-w-2xl mx-auto">
            {t.services.subtitle}
          </p>
        </div>
      </section>

      <section className="section-padding">
        <div className="container-app">
          <div className="space-y-16">
            {services.map((service, index) => {
              const Icon = service.icon;
              const isReversed = index % 2 === 1;

              return (
                <div
                  key={service.id}
                  id={service.id}
                  className={`grid grid-cols-1 lg:grid-cols-2 gap-8 lg:gap-12 items-center ${
                    isReversed ? 'lg:flex-row-reverse' : ''
                  }`}
                >
                  <div className={`${isReversed ? 'lg:order-2' : ''}`}>
                    <div className="relative rounded-2xl overflow-hidden aspect-[4/3]">
                      <img
                        src={service.image}
                        alt={service.title}
                        className="w-full h-full object-cover"
                      />
                      <div className={`absolute inset-0 bg-gradient-to-br ${service.gradient} opacity-20`} />
                    </div>
                  </div>

                  <div className={`${isReversed ? 'lg:order-1' : ''}`}>
                    <div className={`w-14 h-14 rounded-2xl bg-gradient-to-br ${service.gradient} flex items-center justify-center mb-5`}>
                      <Icon className="w-7 h-7 text-white" />
                    </div>

                    <h2 className="font-display font-bold text-2xl md:text-3xl text-secondary-900 mb-4">
                      {service.title}
                    </h2>

                    <p className="text-secondary-600 text-lg mb-6">
                      {service.desc}
                    </p>

                    <div className="grid grid-cols-2 gap-3 mb-6">
                      {service.features.map((feature, i) => (
                        <div key={i} className="flex items-center gap-2">
                          <Check className="w-5 h-5 text-accent-500 flex-shrink-0" />
                          <span className="text-secondary-700 text-sm">{feature}</span>
                        </div>
                      ))}
                    </div>

                    <div className="flex flex-wrap gap-4">
                      <button
                        onClick={() => handleBookService(service.title)}
                        className="btn-whatsapp"
                      >
                        <MessageCircle className="w-5 h-5" />
                        {t.services.bookService}
                      </button>
                      <a href={`tel:${PHONE_NUMBER}`} className="btn-outline">
                        <Phone className="w-5 h-5 mr-2" />
                        {t.hero.callUs}
                      </a>
                    </div>
                  </div>
                </div>
              );
            })}
          </div>
        </div>
      </section>

      <section className="section-padding bg-secondary-50">
        <div className="container-app">
          <SectionHeader
            title={isJapanese ? '時間貸しレンタル料金' : isHindi ? 'घंटे के हिसाब से किराया दरें' : 'Hourly Rental Rates'}
            subtitle={isJapanese ? '市内移動のための透明な料金体系' : isHindi ? 'स्थानीय यात्रा के लिए पारदर्शी मूल्य' : 'Transparent pricing for local travel'}
          />

          <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
            <div className="card p-6">
              <h3 className="font-display font-semibold text-xl text-secondary-900 mb-4 flex items-center gap-2">
                <div className="w-10 h-10 rounded-xl bg-primary-100 flex items-center justify-center">
                  <span className="text-primary-600 font-bold">4H</span>
                </div>
                {t.pricing.fourHour}
              </h3>
              <div className="space-y-3">
                {standardVehicles.filter(v => !v.isContactPrice).map((vehicle) => (
                  <div key={vehicle.id} className="flex items-center justify-between py-2 border-b border-secondary-100 last:border-0">
                    <span className="text-secondary-700">{isJapanese ? vehicle.nameJa : isHindi ? vehicle.nameHi : vehicle.name}</span>
                    <span className="font-bold text-secondary-900">₹{vehicle.local4hr}</span>
                  </div>
                ))}
              </div>
              <p className="mt-4 text-sm text-secondary-500">{t.pricing.tollParking}</p>
            </div>

            <div className="card p-6">
              <h3 className="font-display font-semibold text-xl text-secondary-900 mb-4 flex items-center gap-2">
                <div className="w-10 h-10 rounded-xl bg-accent-100 flex items-center justify-center">
                  <span className="text-accent-600 font-bold">8H</span>
                </div>
                {t.pricing.eightHour}
              </h3>
              <div className="space-y-3">
                {standardVehicles.filter(v => !v.isContactPrice).map((vehicle) => (
                  <div key={vehicle.id} className="flex items-center justify-between py-2 border-b border-secondary-100 last:border-0">
                    <span className="text-secondary-700">{isJapanese ? vehicle.nameJa : isHindi ? vehicle.nameHi : vehicle.name}</span>
                    <span className="font-bold text-secondary-900">₹{vehicle.local8hr}</span>
                  </div>
                ))}
              </div>
              <p className="mt-4 text-sm text-secondary-500">
                {isJapanese ? 'ドライバー手当 - ₹400、午後10時以降の深夜料金' : isHindi ? 'ड्राइवर DA - ₹400, रात्रि शुल्क 10 PM के बाद' : 'Driver DA - ₹400, Night charge after 10 PM'}
              </p>
            </div>
          </div>
        </div>
      </section>

      <section className="section-padding gradient-primary text-center">
        <div className="container-app">
          <h2 className="font-display font-bold text-3xl md:text-4xl text-white mb-4">
            {isJapanese ? '今すぐサービスを予約' : isHindi ? 'अपनी सेवा बुक करें' : 'Book Your Service Today'}
          </h2>
          <p className="text-white/80 text-lg max-w-2xl mx-auto mb-8">
            {isJapanese
              ? 'WhatsAppまたはお電話でお問い合わせいただき、即座に予約確認を受け取れます。'
              : isHindi
              ? 'व्हाट्सएप या कॉल के माध्यम से हमसे संपर्क करें और तुरंत बुकिंग पाएं।'
              : 'Contact us via WhatsApp or call and get instant booking confirmation.'}
          </p>
          <div className="flex flex-wrap justify-center gap-4">
            <button
              onClick={() => handleBookService(isJapanese ? '一般お問い合わせ' : isHindi ? 'सामान्य पूछताछ' : 'General Inquiry')}
              className="btn-whatsapp bg-white text-[#25D366] hover:bg-white/90"
            >
              <MessageCircle className="w-5 h-5" />
              {t.cta.whatsappNow}
            </button>
            <Link to="/pricing" className="btn-outline border-white text-white hover:bg-white/10">
              {isJapanese ? '料金を見る' : isHindi ? 'दरें देखें' : 'View Pricing'}
              <ChevronRight className="w-5 h-5 ml-1" />
            </Link>
          </div>
        </div>
      </section>
    </div>
  );
}
