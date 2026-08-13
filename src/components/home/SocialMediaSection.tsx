import { Instagram, Facebook, ExternalLink } from 'lucide-react';
import { asset } from '../../utils/assets';
import { SectionHeader } from '../ui/SectionHeader';
import { useLanguage } from '../../i18n/LanguageContext';

const INSTAGRAM_URL = 'https://www.instagram.com/hariom66om/';
const FACEBOOK_URL = 'https://www.facebook.com/hariom66om';

type InstagramPost = {
  id: string;
  type: 'image' | 'video';
  src: string;
  caption: string;
  captionHi: string;
  captionJa: string;
};

const instagramPosts: InstagramPost[] = [
  {
    id: '1',
    type: 'image',
    src: asset('/images/insta-preview/hariom66om__2023-03-31T061914.000Z(1).jpg'),
    caption: 'Our fleet on the road!',
    captionHi: 'हमारी फ्लीट सड़क पर!',
    captionJa: '私たちのフリートが走行中！',
  },
  {
    id: '2',
    type: 'video',
    src: asset('/images/insta-preview/hariom66om__2023-10-24T095343.000Z.mp4'),
    caption: 'Memorable journey with OM Tours',
    captionHi: 'ओम टूर्स के साथ यादगार सफर',
    captionJa: 'OMツアーズとの思い出深い旅',
  },
  {
    id: '3',
    type: 'video',
    src: asset('/images/insta-preview/hariom66om__2024-03-25T012530.000Z.mp4'),
    caption: 'Premium travel experience',
    captionHi: 'प्रीमियम यात्रा अनुभव',
    captionJa: 'プレミアムな旅行体験',
  },
  {
    id: '4',
    type: 'video',
    src: asset('/images/insta-preview/hariom66om__2024-06-22T033332.000Z.mp4'),
    caption: 'Explore India with us',
    captionHi: 'हमारे साथ भारत घूमें',
    captionJa: '私たちと一緒にインドを探索',
  },
];

const facebookPosts = [
  {
    id: '1',
    image: 'https://images.pexels.com/photos/1252500/pexels-photo-1252500.jpeg?auto=compress&cs=tinysrgb&w=400',
    title: 'Char Dham Yatra Package',
    titleHi: 'चार धाम यात्रा पैकेज',
    titleJa: 'チャールダーム巡礼パッケージ',
    description: 'Book your spiritual journey with us. Safe and comfortable travel guaranteed.',
    descriptionHi: 'हमारे साथ अपनी आध्यात्मिक यात्रा बुक करें। सुरक्षित और आरामदायक यात्रा की गारंटी।',
    descriptionJa: '私たちと一緒に精神的な旅を予約してください。安全で快適な旅行を保証します。',
  },
  {
    id: '2',
    image: 'https://images.pexels.com/photos/2174656/pexels-photo-2174656.jpeg?auto=compress&cs=tinysrgb&w=400',
    title: 'Airport Transfer Services',
    titleHi: 'एयरपोर्ट ट्रांसफर सेवाएं',
    titleJa: '空港送迎サービス',
    description: 'On-time pickup and drop to Delhi, Jaipur, and Chandigarh airports.',
    descriptionHi: 'दिल्ली, जयपुर और चंडीगढ़ एयरपोर्ट के लिए समय पर पिकअप और ड्रॉप।',
    descriptionJa: 'デリー、ジャイプル、チャンディーガル空港への時間通りの送迎。',
  },
];

interface SocialMediaSectionProps {
  variant?: 'full' | 'compact';
}

export function SocialMediaSection({ variant = 'full' }: SocialMediaSectionProps) {
  const { isHindi, isJapanese } = useLanguage();

  if (variant === 'compact') {
    return (
      <section className="py-12">
        <div className="container-app">
          <h3 className="font-display font-bold text-xl mb-6 text-center">
            {isJapanese ? 'ソーシャルメディアでフォロー' : isHindi ? 'सोशल मीडिया पर फॉलो करें' : 'Follow Us on Social Media'}
          </h3>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            <a
              href={INSTAGRAM_URL}
              target="_blank"
              rel="noopener noreferrer"
              className="card p-6 flex items-center gap-4 group hover:border-pink-300 transition-all"
            >
              <div className="w-14 h-14 rounded-2xl bg-gradient-to-br from-pink-500 via-red-500 to-yellow-500 flex items-center justify-center flex-shrink-0">
                <Instagram className="w-7 h-7 text-white" />
              </div>
              <div className="flex-1 min-w-0">
                <h4 className="font-semibold text-secondary-900 mb-1">Instagram</h4>
                <p className="text-sm text-secondary-500 truncate">@hariom66om</p>
              </div>
              <ExternalLink className="w-5 h-5 text-secondary-400 group-hover:text-pink-500 transition-colors flex-shrink-0" />
            </a>

            <a
              href={FACEBOOK_URL}
              target="_blank"
              rel="noopener noreferrer"
              className="card p-6 flex items-center gap-4 group hover:border-blue-300 transition-all"
            >
              <div className="w-14 h-14 rounded-2xl bg-[#1877F2] flex items-center justify-center flex-shrink-0">
                <Facebook className="w-7 h-7 text-white" />
              </div>
              <div className="flex-1 min-w-0">
                <h4 className="font-semibold text-secondary-900 mb-1">Facebook</h4>
                <p className="text-sm text-secondary-500 truncate">OM Tours & Travels</p>
              </div>
              <ExternalLink className="w-5 h-5 text-secondary-400 group-hover:text-[#1877F2] transition-colors flex-shrink-0" />
            </a>
          </div>
        </div>
      </section>
    );
  }

  return (
    <section className="section-padding bg-secondary-50">
      <div className="container-app">
        <SectionHeader
          title={isJapanese ? 'ソーシャルメディアで私たちをフォロー' : isHindi ? 'सोशल मीडिया पर हमें फॉलो करें' : 'Follow Us on Social Media'}
          subtitle={isJapanese ? '旅行の写真とアップデートのためにつながりましょう' : isHindi ? 'यात्रा की तस्वीरें और अपडेट के लिए जुड़े रहें' : 'Stay connected for travel photos and updates'}
        />

        <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
          <div className="card overflow-hidden">
            <div className="bg-gradient-to-r from-pink-500 via-red-500 to-yellow-500 p-4">
              <div className="flex items-center justify-between">
                <div className="flex items-center gap-3">
                  <div className="w-10 h-10 rounded-full bg-white/20 flex items-center justify-center">
                    <Instagram className="w-5 h-5 text-white" />
                  </div>
                  <div>
                    <h3 className="font-semibold text-white">Instagram</h3>
                    <p className="text-white/80 text-sm">@hariom66om</p>
                  </div>
                </div>
                <a
                  href={INSTAGRAM_URL}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="px-4 py-2 bg-white rounded-full text-sm font-medium text-pink-600 hover:bg-pink-50 transition-colors"
                >
                  {isJapanese ? 'フォロー' : isHindi ? 'फॉलो करें' : 'Follow'}
                </a>
              </div>
            </div>

            <div className="p-4">
              <div className="grid grid-cols-2 gap-3">
                {instagramPosts.map((post) => (
                  <a
                    key={post.id}
                    href={INSTAGRAM_URL}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="group relative aspect-square rounded-xl overflow-hidden bg-secondary-100"
                  >
                    {post.type === 'video' ? (
                      <video
                        src={post.src}
                        muted
                        loop
                        playsInline
                        onMouseEnter={(e) => (e.currentTarget as HTMLVideoElement).play()}
                        onMouseLeave={(e) => (e.currentTarget as HTMLVideoElement).pause()}
                        className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-300"
                      />
                    ) : (
                      <img
                        src={post.src}
                        alt={isJapanese ? post.captionJa : isHindi ? post.captionHi : post.caption}
                        className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-300"
                      />
                    )}
                    <div className="absolute inset-0 bg-gradient-to-t from-black/60 to-transparent opacity-0 group-hover:opacity-100 transition-opacity flex items-end p-3">
                      <p className="text-white text-xs line-clamp-2">
                        {isJapanese ? post.captionJa : isHindi ? post.captionHi : post.caption}
                      </p>
                    </div>
                  </a>
                ))}
              </div>
              <a
                href={INSTAGRAM_URL}
                target="_blank"
                rel="noopener noreferrer"
                className="mt-4 flex items-center justify-center gap-2 w-full py-3 text-sm font-medium text-pink-600 hover:bg-pink-50 rounded-lg transition-colors"
              >
                {isJapanese ? 'Instagramでもっと見る' : isHindi ? 'Instagram पर और देखें' : 'View More on Instagram'}
                <ExternalLink className="w-4 h-4" />
              </a>
            </div>
          </div>

          <div className="card overflow-hidden">
            <div className="bg-[#1877F2] p-4">
              <div className="flex items-center justify-between">
                <div className="flex items-center gap-3">
                  <div className="w-10 h-10 rounded-full bg-white/20 flex items-center justify-center">
                    <Facebook className="w-5 h-5 text-white" />
                  </div>
                  <div>
                    <h3 className="font-semibold text-white">Facebook</h3>
                    <p className="text-white/80 text-sm">OM Tours & Travels</p>
                  </div>
                </div>
                <a
                  href={FACEBOOK_URL}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="px-4 py-2 bg-white rounded-full text-sm font-medium text-[#1877F2] hover:bg-blue-50 transition-colors"
                >
                  {isJapanese ? 'いいね' : isHindi ? 'लाइक करें' : 'Like'}
                </a>
              </div>
            </div>

            <div className="p-4 space-y-4">
              {facebookPosts.map((post) => (
                <a
                  key={post.id}
                  href={FACEBOOK_URL}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="flex gap-4 p-3 rounded-xl hover:bg-secondary-50 transition-colors group"
                >
                  <img
                    src={post.image}
                    alt={isJapanese ? post.titleJa : isHindi ? post.titleHi : post.title}
                    className="w-24 h-24 rounded-lg object-cover flex-shrink-0"
                  />
                  <div className="flex-1 min-w-0">
                    <h4 className="font-semibold text-secondary-900 mb-1 group-hover:text-[#1877F2] transition-colors">
                      {isJapanese ? post.titleJa : isHindi ? post.titleHi : post.title}
                    </h4>
                    <p className="text-sm text-secondary-600 line-clamp-2">
                      {isJapanese ? post.descriptionJa : isHindi ? post.descriptionHi : post.description}
                    </p>
                  </div>
                </a>
              ))}
              <a
                href={FACEBOOK_URL}
                target="_blank"
                rel="noopener noreferrer"
                className="flex items-center justify-center gap-2 w-full py-3 text-sm font-medium text-[#1877F2] hover:bg-blue-50 rounded-lg transition-colors"
              >
                {isJapanese ? 'Facebookでもっと見る' : isHindi ? 'Facebook पर और देखें' : 'View More on Facebook'}
                <ExternalLink className="w-4 h-4" />
              </a>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
