import { useState, useMemo } from 'react';
import { Phone, MessageCircle, MapPin, Clock, Send, Building2, User, FileText, Mail } from 'lucide-react';
import { SectionHeader } from '../components/ui/SectionHeader';
import { SocialMediaSection } from '../components/home/SocialMediaSection';
import { useLanguage } from '../i18n/LanguageContext';
import {
  PHONE_NUMBER,
  PHONE_NUMBER_2,
  WHATSAPP_DISPLAY,
  EMAIL,
  openWhatsApp,
  createInquiryMessage,
  createBookingMessage,
  createCorporateInquiry,
  createWhatsAppUrl,
  createGeneralInquiry,
} from '../utils/whatsapp';

type FormType = 'general' | 'booking' | 'corporate';

export function ContactPage() {
  const { t, isHindi, isJapanese } = useLanguage();
  const [activeForm, setActiveForm] = useState<FormType>('general');
  const today = useMemo(() => new Date().toISOString().split('T')[0], []);

  const [generalForm, setGeneralForm] = useState({
    name: '',
    phone: '',
    message: '',
  });

  const [bookingForm, setBookingForm] = useState({
    name: '',
    phone: '',
    serviceType: '',
    pickup: '',
    drop: '',
    date: '',
    vehicle: '',
  });

  const [corporateForm, setCorporateForm] = useState({
    company: '',
    contact: '',
    requirements: '',
  });

  const handleGeneralSubmit = () => {
    const message = createInquiryMessage(
      {
        name: generalForm.name,
        phone: generalForm.phone,
        message: generalForm.message,
      },
      isHindi
    );
    openWhatsApp(message);
  };

  const handleBookingSubmit = () => {
    const message = createBookingMessage(
      {
        serviceType: bookingForm.serviceType,
        pickup: bookingForm.pickup,
        drop: bookingForm.drop,
        date: bookingForm.date,
        vehicle: bookingForm.vehicle,
        name: bookingForm.name,
        phone: bookingForm.phone,
      },
      isHindi
    );
    openWhatsApp(message);
  };

  const handleCorporateSubmit = () => {
    const message = createCorporateInquiry(
      {
        company: corporateForm.company,
        contact: corporateForm.contact,
        requirements: corporateForm.requirements,
      },
      isHindi
    );
    openWhatsApp(message);
  };

  const serviceOptions = [
    { value: 'airport', label: isHindi ? 'एयरपोर्ट ट्रांसफर' : 'Airport Transfer' },
    { value: 'local', label: isHindi ? 'लोकल रेंटल' : 'Local Rental' },
    { value: 'outstation', label: isHindi ? 'आउटस्टेशन' : 'Outstation' },
    { value: 'dham-yatra', label: isHindi ? 'धाम यात्रा' : 'Dham Yatra' },
    { value: 'wedding', label: isHindi ? 'शादी सेवा' : 'Wedding Service' },
    { value: 'delhi-darshan', label: isHindi ? 'दिल्ली दर्शन' : 'Delhi Darshan' },
  ];

  const formTabs = [
    { id: 'general' as FormType, label: isHindi ? 'सामान्य पूछताछ' : 'General Inquiry', icon: FileText },
    { id: 'booking' as FormType, label: isHindi ? 'बुकिंग अनुरोध' : 'Booking Request', icon: Send },
    { id: 'corporate' as FormType, label: isHindi ? 'कॉर्पोरेट पूछताछ' : 'Corporate Inquiry', icon: Building2 },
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
            {t.contact.title}
          </h1>
          <p className="text-lg text-white/70 max-w-2xl mx-auto">
            {t.contact.subtitle}
          </p>
        </div>
      </section>

      <section className="section-padding">
        <div className="container-app">
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-5 gap-6 mb-16">
            <a
              href={`tel:${PHONE_NUMBER}`}
              className="card-elevated p-6 text-center group hover:border-primary-200"
            >
              <div className="w-14 h-14 rounded-2xl bg-primary-100 flex items-center justify-center mx-auto mb-4 group-hover:scale-110 transition-transform">
                <Phone className="w-7 h-7 text-primary-600" />
              </div>
              <h3 className="font-semibold text-secondary-900 mb-1">{t.contact.phone}</h3>
              <a href={`tel:+91${PHONE_NUMBER}`} className="block text-primary-600 font-medium hover:text-primary-700 transition-colors">
                {PHONE_NUMBER}
              </a>
              <a href={`tel:+91${PHONE_NUMBER_2}`} className="block text-primary-600 font-medium hover:text-primary-700 transition-colors">
                {PHONE_NUMBER_2}
              </a>
              <p className="text-xs text-secondary-500 mt-2">{isHindi ? 'कॉल करने के लिए टैप करें' : 'Tap to call'}</p>
            </a>

            <a
              href={createWhatsAppUrl(createGeneralInquiry(isHindi))}
              target="_blank"
              rel="noopener noreferrer"
              className="card-elevated p-6 text-center group hover:border-[#25D366]/30"
            >
              <div className="w-14 h-14 rounded-2xl bg-[#25D366]/10 flex items-center justify-center mx-auto mb-4 group-hover:scale-110 transition-transform">
                <MessageCircle className="w-7 h-7 text-[#25D366]" />
              </div>
              <h3 className="font-semibold text-secondary-900 mb-1">{t.contact.whatsapp}</h3>
              <p className="text-[#25D366] font-medium">{WHATSAPP_DISPLAY}</p>
              <p className="text-xs text-secondary-500 mt-2">{isHindi ? 'चैट करने के लिए टैप करें' : 'Tap to chat'}</p>
            </a>

            <div className="card-elevated p-6 text-center">
              <div className="w-14 h-14 rounded-2xl bg-accent-100 flex items-center justify-center mx-auto mb-4">
                <MapPin className="w-7 h-7 text-accent-600" />
              </div>
              <h3 className="font-semibold text-secondary-900 mb-1">{t.contact.address}</h3>
              <p className="text-sm text-secondary-600">Gurugram, Haryana</p>
              <p className="text-xs text-secondary-500 mt-2">Sector 28, IFFCO Metro</p>
            </div>

            <div className="card-elevated p-6 text-center">
              <div className="w-14 h-14 rounded-2xl bg-saffron-100 flex items-center justify-center mx-auto mb-4">
                <Clock className="w-7 h-7 text-saffron-600" />
              </div>
              <h3 className="font-semibold text-secondary-900 mb-1">{t.contact.hours}</h3>
              <p className="text-saffron-600 font-medium">{t.contact.available}</p>
              <p className="text-xs text-secondary-500 mt-2">{isHindi ? 'सभी दिन' : 'All Days'}</p>
            </div>

            <a
              href={`mailto:${EMAIL}`}
              className="card-elevated p-6 text-center group hover:border-primary-200"
            >
              <div className="w-14 h-14 rounded-2xl bg-primary-100 flex items-center justify-center mx-auto mb-4 group-hover:scale-110 transition-transform">
                <Mail className="w-7 h-7 text-primary-600" />
              </div>
              <h3 className="font-semibold text-secondary-900 mb-1">{isHindi ? 'ईमेल' : 'Email'}</h3>
              <p className="text-primary-600 font-medium text-xs break-all">{EMAIL}</p>
              <p className="text-xs text-secondary-500 mt-2">{isHindi ? 'ईमेल करने के लिए टैप करें' : 'Tap to email'}</p>
            </a>
          </div>
        </div>
      </section>

      <SocialMediaSection />

      <section className="section-padding">
        <div className="container-app">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-12">
            <div>
              <SectionHeader
                title={isHindi ? 'हमसे संपर्क करें' : 'Get In Touch'}
                subtitle={isHindi ? 'फॉर्म भरें, हम व्हाट्सएप पर जवाब देंगे' : 'Fill the form, we will respond on WhatsApp'}
                align="left"
              />

              <div className="flex gap-2 mb-6 overflow-x-auto pb-2">
                {formTabs.map((tab) => {
                  const Icon = tab.icon;
                  return (
                    <button
                      key={tab.id}
                      onClick={() => setActiveForm(tab.id)}
                      className={`flex items-center gap-2 px-4 py-2 rounded-full text-sm font-medium whitespace-nowrap transition-all ${
                        activeForm === tab.id
                          ? 'bg-primary-500 text-white'
                          : 'bg-secondary-100 text-secondary-600 hover:bg-secondary-200'
                      }`}
                    >
                      <Icon className="w-4 h-4" />
                      {tab.label}
                    </button>
                  );
                })}
              </div>

              {activeForm === 'general' && (
                <div className="card p-6 space-y-4">
                  <div className="relative">
                    <User className="absolute left-4 top-1/2 -translate-y-1/2 w-5 h-5 text-secondary-400" />
                    <input
                      type="text"
                      placeholder={t.contact.form.name}
                      value={generalForm.name}
                      onChange={(e) => setGeneralForm({ ...generalForm, name: e.target.value })}
                      className="input-field pl-12"
                    />
                  </div>
                  <div className="relative">
                    <Phone className="absolute left-4 top-1/2 -translate-y-1/2 w-5 h-5 text-secondary-400" />
                    <input
                      type="tel"
                      placeholder={t.contact.form.phone}
                      value={generalForm.phone}
                      onChange={(e) => setGeneralForm({ ...generalForm, phone: e.target.value })}
                      className="input-field pl-12"
                    />
                  </div>
                  <textarea
                    placeholder={t.contact.form.message}
                    value={generalForm.message}
                    onChange={(e) => setGeneralForm({ ...generalForm, message: e.target.value })}
                    rows={4}
                    className="input-field resize-none"
                  />
                  <button onClick={handleGeneralSubmit} className="btn-whatsapp w-full justify-center">
                    <MessageCircle className="w-5 h-5" />
                    {t.contact.form.submit}
                  </button>
                </div>
              )}

              {activeForm === 'booking' && (
                <div className="card p-6 space-y-4">
                  <div className="grid grid-cols-2 gap-4">
                    <div className="relative">
                      <User className="absolute left-4 top-1/2 -translate-y-1/2 w-5 h-5 text-secondary-400" />
                      <input
                        type="text"
                        placeholder={t.contact.form.name}
                        value={bookingForm.name}
                        onChange={(e) => setBookingForm({ ...bookingForm, name: e.target.value })}
                        className="input-field pl-12"
                      />
                    </div>
                    <div className="relative">
                      <Phone className="absolute left-4 top-1/2 -translate-y-1/2 w-5 h-5 text-secondary-400" />
                      <input
                        type="tel"
                        placeholder={t.contact.form.phone}
                        value={bookingForm.phone}
                        onChange={(e) => setBookingForm({ ...bookingForm, phone: e.target.value })}
                        className="input-field pl-12"
                      />
                    </div>
                  </div>
                  <select
                    value={bookingForm.serviceType}
                    onChange={(e) => setBookingForm({ ...bookingForm, serviceType: e.target.value })}
                    className="input-field"
                  >
                    <option value="">{t.contact.form.service}</option>
                    {serviceOptions.map((option) => (
                      <option key={option.value} value={option.label}>{option.label}</option>
                    ))}
                  </select>
                  <div className="grid grid-cols-2 gap-4">
                    <input
                      type="text"
                      placeholder={t.booking.pickup}
                      value={bookingForm.pickup}
                      onChange={(e) => setBookingForm({ ...bookingForm, pickup: e.target.value })}
                      className="input-field"
                    />
                    <input
                      type="text"
                      placeholder={t.booking.drop}
                      value={bookingForm.drop}
                      onChange={(e) => setBookingForm({ ...bookingForm, drop: e.target.value })}
                      className="input-field"
                    />
                  </div>
                  <div className="grid grid-cols-2 gap-4">
                    <input
                      type="date"
                      min={today}
                      value={bookingForm.date}
                      onChange={(e) => setBookingForm({ ...bookingForm, date: e.target.value })}
                      className="input-field"
                    />
                    <input
                      type="text"
                      placeholder={t.booking.vehicle}
                      value={bookingForm.vehicle}
                      onChange={(e) => setBookingForm({ ...bookingForm, vehicle: e.target.value })}
                      className="input-field"
                    />
                  </div>
                  <button onClick={handleBookingSubmit} className="btn-whatsapp w-full justify-center">
                    <MessageCircle className="w-5 h-5" />
                    {t.contact.form.submit}
                  </button>
                </div>
              )}

              {activeForm === 'corporate' && (
                <div className="card p-6 space-y-4">
                  <div className="relative">
                    <Building2 className="absolute left-4 top-1/2 -translate-y-1/2 w-5 h-5 text-secondary-400" />
                    <input
                      type="text"
                      placeholder={isHindi ? 'कंपनी का नाम' : 'Company Name'}
                      value={corporateForm.company}
                      onChange={(e) => setCorporateForm({ ...corporateForm, company: e.target.value })}
                      className="input-field pl-12"
                    />
                  </div>
                  <div className="relative">
                    <User className="absolute left-4 top-1/2 -translate-y-1/2 w-5 h-5 text-secondary-400" />
                    <input
                      type="text"
                      placeholder={isHindi ? 'संपर्क व्यक्ति और नंबर' : 'Contact Person & Number'}
                      value={corporateForm.contact}
                      onChange={(e) => setCorporateForm({ ...corporateForm, contact: e.target.value })}
                      className="input-field pl-12"
                    />
                  </div>
                  <textarea
                    placeholder={isHindi ? 'आपकी आवश्यकताएं (वाहनों की संख्या, समय, अवधि)' : 'Your Requirements (vehicles needed, timing, duration)'}
                    value={corporateForm.requirements}
                    onChange={(e) => setCorporateForm({ ...corporateForm, requirements: e.target.value })}
                    rows={4}
                    className="input-field resize-none"
                  />
                  <button onClick={handleCorporateSubmit} className="btn-whatsapp w-full justify-center">
                    <MessageCircle className="w-5 h-5" />
                    {t.contact.form.submit}
                  </button>
                </div>
              )}
            </div>

            <div>
              <SectionHeader
                title={isHindi ? 'हमारा स्थान' : 'Our Location'}
                subtitle={isHindi ? 'IFFCO मेट्रो के पास, गुरुग्राम' : 'Near IFFCO Metro, Gurugram'}
                align="left"
              />

              <div className="card overflow-hidden h-[400px]">
                <iframe
                  src="https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d3507.9526776074!2d77.06444!3d28.4574!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x390d18fae5f6f3d7%3A0x8e8c44f9e8c8f8c8!2sSector%2028%2C%20Gurugram%2C%20Haryana!5e0!3m2!1sen!2sin!4v1234567890"
                  width="100%"
                  height="100%"
                  style={{ border: 0 }}
                  allowFullScreen
                  loading="lazy"
                  referrerPolicy="no-referrer-when-downgrade"
                  title="OM Tours & Travels Location"
                />
              </div>

              <div className="mt-6 card p-6">
                <h4 className="font-semibold text-secondary-900 mb-3">{isHindi ? 'पूरा पता' : 'Full Address'}</h4>
                <p className="text-secondary-600">
                  Shop 327, 3rd Floor, EWS Flats, near IFFCO Metro, Sector 28, Sushant Lok Phase I, Gurugram, Haryana 122009
                </p>
                <div className="mt-4 flex gap-3">
                  <a
                    href="https://maps.google.com/?q=Sector+28+Gurugram"
                    target="_blank"
                    rel="noopener noreferrer"
                    className="btn-outline text-sm py-2"
                  >
                    <MapPin className="w-4 h-4 mr-1" />
                    {isHindi ? 'दिशा निर्देश' : 'Get Directions'}
                  </a>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      <section className="section-padding bg-secondary-900 text-white">
        <div className="container-app">
          <div className="text-center max-w-2xl mx-auto">
            <h2 className="font-display font-bold text-3xl md:text-4xl mb-4">
              {isHindi ? 'तुरंत सहायता चाहिए?' : 'Need Immediate Assistance?'}
            </h2>
            <p className="text-secondary-400 mb-8">
              {isHindi
                ? 'हमारी टीम 24/7 उपलब्ध है। अभी कॉल करें या व्हाट्सएप करें।'
                : 'Our team is available 24/7. Call or WhatsApp us now.'}
            </p>
            <div className="flex flex-wrap justify-center gap-4">
              <a href={`tel:${PHONE_NUMBER}`} className="btn-primary">
                <Phone className="w-5 h-5 mr-2" />
                {PHONE_NUMBER}
              </a>
              <a
                href={createWhatsAppUrl(createGeneralInquiry(isHindi))}
                target="_blank"
                rel="noopener noreferrer"
                className="btn-whatsapp"
              >
                <MessageCircle className="w-5 h-5" />
                WhatsApp
              </a>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
}
