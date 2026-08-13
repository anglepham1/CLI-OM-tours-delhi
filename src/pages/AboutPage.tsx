import { Shield, Award, Users, Target, Heart, CheckCircle, Star, MapPin, Calendar, Car } from 'lucide-react';
import { asset } from '../utils/assets';
import { Link } from 'react-router-dom';
import { SectionHeader } from '../components/ui/SectionHeader';
import { useLanguage } from '../i18n/LanguageContext';

export function AboutPage() {
  const { t, isHindi, isJapanese } = useLanguage();

  const milestones = [
    { year: '2005', title: isHindi ? 'स्थापना' : 'Founded', desc: isHindi ? 'गुरुग्राम में छोटी शुरुआत' : 'Humble beginnings in Gurugram' },
    { year: '2010', title: isHindi ? 'विस्तार' : 'Expansion', desc: isHindi ? 'दिल्ली NCR में सेवा विस्तार' : 'Service expansion to Delhi NCR' },
    { year: '2015', title: isHindi ? '10 साल' : '10 Years', desc: isHindi ? '10,000+ सफल यात्राएं पूरी' : '10,000+ successful trips completed' },
    { year: '2020', title: isHindi ? 'लक्जरी फ्लीट' : 'Luxury Fleet', desc: isHindi ? 'प्रीमियम वाहनों का संग्रह' : 'Addition of premium vehicles' },
    { year: '2024', title: isHindi ? 'आज' : 'Today', desc: isHindi ? '50+ वाहन, 50,000+ ग्राहक' : '50+ vehicles, 50,000+ customers' },
  ];

  const values = [
    {
      icon: Shield,
      title: t.about.safety,
      desc: isHindi ? 'आपकी सुरक्षा हमारी पहली प्राथमिकता है' : 'Your safety is our top priority',
      color: 'from-blue-500 to-blue-600',
      bgColor: 'bg-blue-50',
    },
    {
      icon: Target,
      title: t.about.reliability,
      desc: isHindi ? 'समय की पाबंदी और विश्वसनीयता' : 'Punctuality and dependability',
      color: 'from-accent-500 to-accent-600',
      bgColor: 'bg-accent-50',
    },
    {
      icon: Heart,
      title: t.about.customerFocus,
      desc: isHindi ? 'ग्राहक संतुष्टि सर्वोपरि' : 'Customer satisfaction above all',
      color: 'from-rose-500 to-rose-600',
      bgColor: 'bg-rose-50',
    },
    {
      icon: Award,
      title: t.about.transparency,
      desc: isHindi ? 'स्पष्ट मूल्य और ईमानदार सेवा' : 'Clear pricing and honest service',
      color: 'from-saffron-500 to-saffron-600',
      bgColor: 'bg-saffron-50',
    },
  ];

  const stats = [
    { value: '19+', label: isHindi ? 'वर्षों का अनुभव' : 'Years of Experience', icon: Calendar },
    { value: '50K+', label: isHindi ? 'सफल यात्राएं' : 'Successful Trips', icon: MapPin },
    { value: '50+', label: isHindi ? 'वाहन' : 'Vehicles', icon: Car },
    { value: '40K+', label: isHindi ? 'खुश ग्राहक' : 'Happy Customers', icon: Users },
  ];

  const teamFeatures = [
    {
      title: isHindi ? 'अनुभवी ड्राइवर' : 'Experienced Drivers',
      desc: isHindi ? 'सभी ड्राइवर 5+ वर्षों के अनुभव के साथ' : 'All drivers with 5+ years of experience',
    },
    {
      title: isHindi ? 'पृष्ठभूमि सत्यापन' : 'Background Verified',
      desc: isHindi ? 'पूर्ण पुलिस सत्यापन और दस्तावेज जांच' : 'Complete police verification and document check',
    },
    {
      title: isHindi ? 'प्रशिक्षित पेशेवर' : 'Trained Professionals',
      desc: isHindi ? 'नियमित प्रशिक्षण और सुरक्षा कार्यशालाएं' : 'Regular training and safety workshops',
    },
    {
      title: isHindi ? 'स्थानीय ज्ञान' : 'Local Knowledge',
      desc: isHindi ? 'सभी मार्गों और गंतव्यों की गहन जानकारी' : 'Deep knowledge of all routes and destinations',
    },
  ];

  return (
    <div className="min-h-screen bg-white">
      <section className="relative py-20 md:py-28 overflow-hidden">
        <div
          className="absolute inset-0 bg-cover bg-center"
          style={{
            backgroundImage: 'url(https://images.pexels.com/photos/5835354/pexels-photo-5835354.jpeg?auto=compress&cs=tinysrgb&w=1920)',
          }}
        >
          <div className="absolute inset-0 bg-secondary-900/85" />
        </div>
        <div className="container-app relative z-10 text-center text-white">
          <h1 className="font-display font-bold text-4xl md:text-5xl mb-4">
            {t.about.title}
          </h1>
          <p className="text-lg text-white/70 max-w-2xl mx-auto">
            {t.about.subtitle}
          </p>
        </div>
      </section>

      <section className="section-padding">
        <div className="container-app">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-center">
            <div>
              <div className="inline-flex items-center gap-2 px-4 py-2 rounded-full bg-primary-50 text-primary-600 text-sm font-medium mb-6">
                <Star className="w-4 h-4" />
                {isHindi ? '2005 से सेवा में' : 'Serving Since 2005'}
              </div>

              <h2 className="font-display font-bold text-3xl md:text-4xl text-secondary-900 mb-6">
                {t.about.story}
              </h2>

              <p className="text-secondary-600 text-lg leading-relaxed mb-6">
                {t.about.storyText}
              </p>

              <p className="text-secondary-600 leading-relaxed mb-6">
                {isHindi
                  ? 'हमारी टीम ने 19+ वर्षों में हजारों यात्रियों की सेवा की है। चाहे एयरपोर्ट ट्रांसफर हो या धाम यात्रा, हम हर यात्रा को यादगार बनाने के लिए प्रतिबद्ध हैं।'
                  : 'Our team has served thousands of travelers over 19+ years. Whether it\'s an airport transfer or a pilgrimage, we are committed to making every journey memorable.'}
              </p>

              <div className="grid grid-cols-2 gap-4">
                {stats.map((stat, index) => {
                  const Icon = stat.icon;
                  return (
                    <div key={index} className="card p-4 text-center">
                      <Icon className="w-6 h-6 text-primary-500 mx-auto mb-2" />
                      <div className="font-bold text-2xl text-secondary-900">{stat.value}</div>
                      <div className="text-sm text-secondary-500">{stat.label}</div>
                    </div>
                  );
                })}
              </div>
            </div>

            <div className="relative">
              <div className="grid grid-cols-2 gap-4">
                <img
                  src={asset('/images/ourstory/WhatsApp_Image_2026-02-28_at_12.46.46.jpeg')}
                  alt="Our Story"
                  className="rounded-2xl w-full h-48 object-cover"
                />
                <img
                  src={asset('/images/ourstory/WhatsApp_Image_2026-02-28_at_12.46.48_(2).jpeg')}
                  alt="Our Fleet"
                  className="rounded-2xl w-full h-48 object-cover mt-8"
                />
                <img
                  src={asset('/images/ourstory/WhatsApp_Image_2026-02-28_at_12.46.50.jpeg')}
                  alt="Our Team"
                  className="rounded-2xl w-full h-48 object-cover"
                />
                <img
                  src={asset('/images/ourstory/WhatsApp_Image_2026-02-28_at_12.57.21.jpeg')}
                  alt="Our Journey"
                  className="rounded-2xl w-full h-48 object-cover mt-8"
                />
              </div>
              <div className="absolute -bottom-4 -left-4 bg-primary-500 text-white p-4 rounded-2xl shadow-xl">
                <div className="text-3xl font-bold">19+</div>
                <div className="text-sm text-white/80">{isHindi ? 'वर्षों का अनुभव' : 'Years'}</div>
              </div>
            </div>
          </div>
        </div>
      </section>

      <section className="section-padding bg-secondary-50">
        <div className="container-app">
          <SectionHeader
            title={isHindi ? 'हमारा मिशन और विजन' : 'Our Mission & Vision'}
          />

          <div className="grid grid-cols-1 md:grid-cols-2 gap-8 max-w-4xl mx-auto">
            <div className="card-elevated p-8">
              <div className="w-14 h-14 rounded-2xl bg-primary-100 flex items-center justify-center mb-5">
                <Target className="w-7 h-7 text-primary-600" />
              </div>
              <h3 className="font-display font-semibold text-xl text-secondary-900 mb-3">
                {t.about.mission}
              </h3>
              <p className="text-secondary-600 leading-relaxed">
                {t.about.missionText}
              </p>
            </div>

            <div className="card-elevated p-8">
              <div className="w-14 h-14 rounded-2xl bg-accent-100 flex items-center justify-center mb-5">
                <Award className="w-7 h-7 text-accent-600" />
              </div>
              <h3 className="font-display font-semibold text-xl text-secondary-900 mb-3">
                {isHindi ? 'हमारा विजन' : 'Our Vision'}
              </h3>
              <p className="text-secondary-600 leading-relaxed">
                {isHindi
                  ? 'दिल्ली NCR में सबसे भरोसेमंद और पसंदीदा टैक्सी सेवा बनना, जहां हर ग्राहक को परिवार की तरह सेवा मिले।'
                  : 'To become the most trusted and preferred taxi service in Delhi NCR, where every customer is treated like family.'}
              </p>
            </div>
          </div>
        </div>
      </section>

      <section className="section-padding">
        <div className="container-app">
          <SectionHeader
            title={t.about.values}
            subtitle={isHindi ? 'जो सिद्धांत हमें मार्गदर्शन करते हैं' : 'The principles that guide us'}
          />

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
            {values.map((value, index) => {
              const Icon = value.icon;
              return (
                <div key={index} className="card p-6 text-center group hover:shadow-xl transition-all">
                  <div className={`w-16 h-16 rounded-2xl ${value.bgColor} flex items-center justify-center mx-auto mb-4 group-hover:scale-110 transition-transform`}>
                    <div className={`w-12 h-12 rounded-xl bg-gradient-to-br ${value.color} flex items-center justify-center`}>
                      <Icon className="w-6 h-6 text-white" />
                    </div>
                  </div>
                  <h3 className="font-display font-semibold text-secondary-900 mb-2">{value.title}</h3>
                  <p className="text-sm text-secondary-600">{value.desc}</p>
                </div>
              );
            })}
          </div>
        </div>
      </section>

      <section className="section-padding bg-secondary-900 text-white">
        <div className="container-app">
          <SectionHeader
            title={isHindi ? 'हमारी यात्रा' : 'Our Journey'}
            subtitle={isHindi ? '2005 से आज तक का सफर' : 'Our journey from 2005 to today'}
            light
          />

          <div className="relative max-w-3xl mx-auto">
            <div className="absolute left-4 md:left-1/2 top-0 bottom-0 w-0.5 bg-white/20 md:-translate-x-0.5" />

            {milestones.map((milestone, index) => (
              <div
                key={index}
                className={`relative flex items-center gap-6 mb-8 ${
                  index % 2 === 0 ? 'md:flex-row' : 'md:flex-row-reverse'
                }`}
              >
                <div className={`flex-1 ${index % 2 === 0 ? 'md:text-right' : 'md:text-left'} pl-12 md:pl-0`}>
                  <div className="card bg-white/10 backdrop-blur p-5 border-white/10">
                    <div className="text-primary-400 font-bold text-lg mb-1">{milestone.year}</div>
                    <h4 className="font-semibold text-white mb-1">{milestone.title}</h4>
                    <p className="text-sm text-white/70">{milestone.desc}</p>
                  </div>
                </div>

                <div className="absolute left-0 md:left-1/2 w-8 h-8 rounded-full bg-primary-500 border-4 border-secondary-900 md:-translate-x-1/2 flex items-center justify-center">
                  <div className="w-2 h-2 bg-white rounded-full" />
                </div>

                <div className="hidden md:block flex-1" />
              </div>
            ))}
          </div>
        </div>
      </section>

      <section className="section-padding">
        <div className="container-app">
          <SectionHeader
            title={isHindi ? 'हमारी टीम' : 'Our Team'}
            subtitle={isHindi ? 'पेशेवर और प्रशिक्षित टीम' : 'Professional and trained team'}
          />

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
            {teamFeatures.map((feature, index) => (
              <div key={index} className="card p-6">
                <CheckCircle className="w-8 h-8 text-accent-500 mb-4" />
                <h3 className="font-semibold text-secondary-900 mb-2">{feature.title}</h3>
                <p className="text-sm text-secondary-600">{feature.desc}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      <section className="section-padding gradient-primary text-center">
        <div className="container-app">
          <h2 className="font-display font-bold text-3xl md:text-4xl text-white mb-4">
            {isHindi ? 'आज ही जुड़ें!' : 'Join Us Today!'}
          </h2>
          <p className="text-white/80 text-lg max-w-2xl mx-auto mb-8">
            {isHindi
              ? 'हमारे साथ अपनी यात्रा शुरू करें और अंतर महसूस करें।'
              : 'Start your journey with us and experience the difference.'}
          </p>
          <div className="flex flex-wrap justify-center gap-4">
            <Link to="/contact" className="btn-secondary bg-white text-secondary-900 hover:bg-white/90">
              {t.nav.contact}
            </Link>
            <Link to="/fleet" className="btn-outline border-white text-white hover:bg-white/10">
              {t.nav.fleet}
            </Link>
          </div>
        </div>
      </section>
    </div>
  );
}
