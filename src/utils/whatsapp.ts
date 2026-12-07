const WHATSAPP_NUMBER = '919958460684';

interface BookingMessage {
  serviceType: string;
  pickup?: string;
  drop?: string;
  date?: string;
  time?: string;
  vehicle?: string;
  name?: string;
  phone?: string;
}

interface InquiryMessage {
  name: string;
  phone: string;
  service?: string;
  message: string;
}

interface PackageInquiry {
  packageName: string;
  travelers?: number;
  startDate?: string;
  name?: string;
  phone?: string;
}

interface VehicleInquiry {
  vehicleName: string;
  serviceType?: string;
  date?: string;
}

export function createWhatsAppUrl(message: string): string {
  const encodedMessage = encodeURIComponent(message);
  return `https://wa.me/${WHATSAPP_NUMBER}?text=${encodedMessage}`;
}

export function openWhatsApp(message: string): void {
  const url = createWhatsAppUrl(message);
  window.open(url, '_blank');
}

export function createBookingMessage(data: BookingMessage, language: 'en' | 'hi' | 'ja' | boolean): string {
  const lang = typeof language === 'boolean' ? (language ? 'hi' : 'en') : language;

  if (lang === 'ja') {
    return `こんにちは！予約が必要です。

サービス: ${data.serviceType}
${data.pickup ? `ピックアップ: ${data.pickup}` : ''}
${data.drop ? `ドロップ: ${data.drop}` : ''}
${data.date ? `日付: ${data.date}` : ''}
${data.time ? `時間: ${data.time}` : ''}
${data.vehicle ? `車両: ${data.vehicle}` : ''}
${data.name ? `名前: ${data.name}` : ''}
${data.phone ? `電話: ${data.phone}` : ''}

価格と空き状況を共有してください。`.trim();
  }

  if (lang === 'hi') {
    return `नमस्ते! मुझे बुकिंग चाहिए।

सेवा: ${data.serviceType}
${data.pickup ? `पिकअप: ${data.pickup}` : ''}
${data.drop ? `ड्रॉप: ${data.drop}` : ''}
${data.date ? `तारीख: ${data.date}` : ''}
${data.time ? `समय: ${data.time}` : ''}
${data.vehicle ? `वाहन: ${data.vehicle}` : ''}
${data.name ? `नाम: ${data.name}` : ''}
${data.phone ? `फोन: ${data.phone}` : ''}

कृपया कीमत और उपलब्धता बताएं।`.trim();
  }

  return `Hello! I need a booking.

Service: ${data.serviceType}
${data.pickup ? `Pickup: ${data.pickup}` : ''}
${data.drop ? `Drop: ${data.drop}` : ''}
${data.date ? `Date: ${data.date}` : ''}
${data.time ? `Time: ${data.time}` : ''}
${data.vehicle ? `Vehicle: ${data.vehicle}` : ''}
${data.name ? `Name: ${data.name}` : ''}
${data.phone ? `Phone: ${data.phone}` : ''}

Please share the price and availability.`.trim();
}

export function createInquiryMessage(data: InquiryMessage, language: 'en' | 'hi' | 'ja' | boolean): string {
  const lang = typeof language === 'boolean' ? (language ? 'hi' : 'en') : language;

  if (lang === 'ja') {
    return `こんにちは！お問い合わせがあります。

名前: ${data.name}
電話: ${data.phone}
${data.service ? `サービス: ${data.service}` : ''}
メッセージ: ${data.message}`.trim();
  }

  if (lang === 'hi') {
    return `नमस्ते! मेरी एक पूछताछ है।

नाम: ${data.name}
फोन: ${data.phone}
${data.service ? `सेवा: ${data.service}` : ''}
संदेश: ${data.message}`.trim();
  }

  return `Hello! I have an inquiry.

Name: ${data.name}
Phone: ${data.phone}
${data.service ? `Service: ${data.service}` : ''}
Message: ${data.message}`.trim();
}

export function createPackageInquiryMessage(data: PackageInquiry, language: 'en' | 'hi' | 'ja' | boolean): string {
  const lang = typeof language === 'boolean' ? (language ? 'hi' : 'en') : language;

  if (lang === 'ja') {
    return `こんにちは！${data.packageName}パッケージに興味があります。

${data.travelers ? `旅行者数: ${data.travelers}` : ''}
${data.startDate ? `出発日: ${data.startDate}` : ''}
${data.name ? `名前: ${data.name}` : ''}
${data.phone ? `電話: ${data.phone}` : ''}

完全な詳細と価格を共有してください。`.trim();
  }

  if (lang === 'hi') {
    return `नमस्ते! मुझे ${data.packageName} पैकेज में रुचि है।

${data.travelers ? `यात्रियों की संख्या: ${data.travelers}` : ''}
${data.startDate ? `प्रस्थान तिथि: ${data.startDate}` : ''}
${data.name ? `नाम: ${data.name}` : ''}
${data.phone ? `फोन: ${data.phone}` : ''}

कृपया पूरी जानकारी और कीमत भेजें।`.trim();
  }

  return `Hello! I'm interested in the ${data.packageName} package.

${data.travelers ? `Number of Travelers: ${data.travelers}` : ''}
${data.startDate ? `Departure Date: ${data.startDate}` : ''}
${data.name ? `Name: ${data.name}` : ''}
${data.phone ? `Phone: ${data.phone}` : ''}

Please share complete details and pricing.`.trim();
}

export function createVehicleInquiryMessage(data: VehicleInquiry, language: 'en' | 'hi' | 'ja' | boolean): string {
  const lang = typeof language === 'boolean' ? (language ? 'hi' : 'en') : language;

  if (lang === 'ja') {
    return `こんにちは！${data.vehicleName}を予約したいです。

${data.serviceType ? `サービスタイプ: ${data.serviceType}` : ''}
${data.date ? `日付: ${data.date}` : ''}

空き状況と価格を共有してください。`.trim();
  }

  if (lang === 'hi') {
    return `नमस्ते! मुझे ${data.vehicleName} बुक करना है।

${data.serviceType ? `सेवा प्रकार: ${data.serviceType}` : ''}
${data.date ? `तारीख: ${data.date}` : ''}

कृपया उपलब्धता और कीमत बताएं।`.trim();
  }

  return `Hello! I want to book ${data.vehicleName}.

${data.serviceType ? `Service Type: ${data.serviceType}` : ''}
${data.date ? `Date: ${data.date}` : ''}

Please share availability and pricing.`.trim();
}

export function createGeneralInquiry(language: 'en' | 'hi' | 'ja' | boolean): string {
  const lang = typeof language === 'boolean' ? (language ? 'hi' : 'en') : language;

  if (lang === 'ja') {
    return 'こんにちは！OMツアーズ＆トラベルズのサービスについて詳しく知りたいです。';
  }
  if (lang === 'hi') {
    return 'नमस्ते! मुझे ओम टूर्स एंड ट्रैवल्स की सेवाओं के बारे में जानकारी चाहिए।';
  }
  return 'Hello! I would like to know more about OM Tours & Travels services.';
}

export function createCorporateInquiry(data: { company: string; requirements: string; contact: string }, language: 'en' | 'hi' | 'ja' | boolean): string {
  const lang = typeof language === 'boolean' ? (language ? 'hi' : 'en') : language;

  if (lang === 'ja') {
    return `こんにちは！法人レンタルに興味があります。

会社: ${data.company}
要件: ${data.requirements}
連絡先: ${data.contact}

法人パッケージの詳細を共有してください。`.trim();
  }

  if (lang === 'hi') {
    return `नमस्ते! मुझे कॉर्पोरेट रेंटल में रुचि है।

कंपनी: ${data.company}
आवश्यकताएं: ${data.requirements}
संपर्क: ${data.contact}

कृपया कॉर्पोरेट पैकेज की जानकारी भेजें।`.trim();
  }

  return `Hello! I'm interested in Corporate Rental.

Company: ${data.company}
Requirements: ${data.requirements}
Contact: ${data.contact}

Please share corporate package details.`.trim();
}

export const PHONE_NUMBER = '9958460684';
export const PHONE_NUMBER_2 = '8802256622';
export const WHATSAPP_DISPLAY = '9958460684';
export const EMAIL = 'omtourstravels24@gmail.com';
export const INSTAGRAM_URL = 'https://www.instagram.com/omtourstravels24/';
export const FACEBOOK_URL = 'https://www.facebook.com/p/OM-Tours-Travels-61576667016107/';
