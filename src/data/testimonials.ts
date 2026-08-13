export interface Testimonial {
  id: string;
  name: string;
  rating: number;
  text: string;
  textHi: string;
  textJa: string;
}

export const testimonials: Testimonial[] = [
  {
    id: '1',
    name: 'Divakar Bhargava',
    rating: 5,
    text: 'I used their taxi service for four days - Mr Hari Om was very polite, knew the roads in four different cities and drove like an expert. Overall, I am very pleased with the taxi service he provided.',
    textHi: 'मैंने चार दिनों के लिए उनकी टैक्सी सेवा का उपयोग किया - श्री हरि ओम बहुत विनम्र थे, चार अलग-अलग शहरों की सड़कों को जानते थे और एक विशेषज्ञ की तरह गाड़ी चलाते थे। कुल मिलाकर, मैं उनकी टैक्सी सेवा से बहुत संतुष्ट हूं।',
    textJa: '4日間タクシーサービスを利用しました。ハリ・オムさんはとても礼儀正しく、4つの異なる都市の道路を熟知しており、専門家のように運転されました。全体的に、彼のタクシーサービスにとても満足しています。',
  },
  {
    id: '2',
    name: 'Huma Khan',
    rating: 5,
    text: 'Om Tours & Travels company is good. The driver Mr. Hari Om gave good services during travel time with friendly nature and good care for us. He was good, I recommend please travel by this company.',
    textHi: 'ओम टूर्स एंड ट्रैवल्स कंपनी अच्छी है। ड्राइवर श्री हरि ओम ने यात्रा के दौरान मित्रवत स्वभाव और अच्छी देखभाल के साथ अच्छी सेवाएं दीं। मैं इस कंपनी से यात्रा करने की सिफारिश करती हूं।',
    textJa: 'OM Tours & Travelsは良い会社です。ドライバーのハリ・オムさんは旅行中、親切で細やかな気遣いで良いサービスを提供してくれました。この会社での旅行をお勧めします。',
  },
  {
    id: '3',
    name: 'Sumera Khanam',
    rating: 5,
    text: 'Excellent service - very safe and comfortable journey with them. Very expert driver, highly recommend. The entire trip was handled professionally, and the vehicle was in pristine condition, making our travel completely stress-free.',
    textHi: 'उत्कृष्ट सेवा - उनके साथ बहुत सुरक्षित और आरामदायक यात्रा। बहुत विशेषज्ञ ड्राइवर, अत्यधिक अनुशंसित। पूरी यात्रा पेशेवर तरीके से संभाली गई और वाहन बेहतरीन स्थिति में था।',
    textJa: '素晴らしいサービス - 非常に安全で快適な旅でした。とても熟練したドライバーで、強くお勧めします。全行程がプロフェッショナルに管理され、車両は最高の状態で、完全にストレスフリーな旅行でした。',
  },
  {
    id: '4',
    name: 'Sapna Jaat',
    rating: 5,
    text: 'It was very nice - their car was very nice and the driving rate was also very good. Thanks Om Tours! The driver was punctual, deeply knowledgeable about the local routes, and very courteous to us.',
    textHi: 'बहुत अच्छा था - उनकी कार बहुत अच्छी थी और ड्राइविंग भी बहुत अच्छी थी। धन्यवाद ओम टूर्स! ड्राइवर समय के पाबंद थे, स्थानीय मार्गों के बारे में गहरी जानकारी रखते थे।',
    textJa: 'とても良かったです - 車はとても良く、運転も非常に上手でした。OM Toursありがとう！ドライバーは時間厳守で、地元のルートに精通しており、とても礼儀正しかったです。',
  },
  {
    id: '5',
    name: 'Sandeep Yadav',
    rating: 5,
    text: 'Very good service, clean car. I really appreciated the prompt pickup and the driver\'s focus on safety. It made for a highly relaxing, comfortable, and hassle-free experience from start to finish.',
    textHi: 'बहुत अच्छी सेवा, साफ कार। मैंने समय पर पिकअप और ड्राइवर की सुरक्षा पर ध्यान की सराहना की। शुरू से अंत तक आरामदायक और परेशानी मुक्त अनुभव रहा।',
    textJa: '非常に良いサービス、清潔な車。迅速なピックアップと安全重視のドライバーに感謝します。最初から最後まで、非常にリラックスした快適で手間のかからない体験でした。',
  },
  {
    id: '6',
    name: 'Shri Shyam Insurance',
    rating: 5,
    text: 'Good service, safe and secure driving and good behaviour. The booking process was seamless, and the driver ensured we reached our destinations on time while maintaining a very polite and helpful attitude.',
    textHi: 'अच्छी सेवा, सुरक्षित ड्राइविंग और अच्छा व्यवहार। बुकिंग प्रक्रिया सहज थी और ड्राइवर ने सुनिश्चित किया कि हम समय पर अपने गंतव्य तक पहुंचें।',
    textJa: '良いサービス、安全な運転と良い態度。予約プロセスはスムーズで、ドライバーは非常に礼儀正しく親切な態度を保ちながら、時間通りに目的地に到着するよう配慮してくれました。',
  },
  {
    id: '7',
    name: 'Rahul Yadav',
    rating: 5,
    text: 'Very nice service for tour. Our driver was incredibly friendly, the vehicle was spotless, and the overall itinerary was perfectly managed, making our vacation truly memorable, enjoyable, and completely stress-free.',
    textHi: 'टूर के लिए बहुत अच्छी सेवा। हमारे ड्राइवर बेहद मिलनसार थे, वाहन बेदाग था और कार्यक्रम पूरी तरह से प्रबंधित था, जिससे हमारी छुट्टी यादगार बन गई।',
    textJa: 'ツアーに最適なサービス。ドライバーは非常にフレンドリーで、車両は完璧に清潔、全体の旅程も完璧に管理されており、休暇を本当に思い出深く、楽しく、完全にストレスフリーにしてくれました。',
  },
  {
    id: '8',
    name: 'Vikash Yadav',
    rating: 5,
    text: 'Affordable and convenient cab service. The pricing was completely transparent with no hidden fees, and the driver was polite, accommodating, and navigated through the city traffic with impressive ease and expertise.',
    textHi: 'किफायती और सुविधाजनक कैब सेवा। मूल्य निर्धारण पूरी तरह से पारदर्शी था, कोई छिपी हुई फीस नहीं और ड्राइवर विनम्र था और शहर की ट्रैफिक में आसानी से नेविगेट करता था।',
    textJa: '手頃な価格で便利なタクシーサービス。料金は完全に透明で隠れた費用はなく、ドライバーは礼儀正しく、親切で、印象的な容易さと専門知識で市内の交通を案内してくれました。',
  },
  {
    id: '9',
    name: 'Sandeep Yadav',
    rating: 5,
    text: 'Good service. The ride was extremely comfortable from start to finish, the driver was professional and courteous, and I would definitely choose this travel company again for all my future trips.',
    textHi: 'अच्छी सेवा। सवारी शुरू से अंत तक बेहद आरामदायक थी, ड्राइवर पेशेवर और विनम्र था और मैं निश्चित रूप से अपनी भविष्य की यात्राओं के लिए इस कंपनी को चुनूंगा।',
    textJa: '良いサービス。最初から最後まで非常に快適な乗車でした。ドライバーはプロフェッショナルで礼儀正しく、今後のすべての旅行で必ずこの旅行会社を選びます。',
  },
];

export const GOOGLE_REVIEWS_URL = 'https://www.google.com/maps/place/OM+Tours+%26+Travels/@28.474908,77.0732803,16.39z/data=!4m8!3m7!1s0x390d194ee2d7fd15:0x7f49d21a1c67a7d2!8m2!3d28.4742867!4d77.0729346!9m1!1b1!16s%2Fg%2F11kjy7wkz7!17m2!4m1!1e3!18m1!1e1?entry=ttu&g_ep=EgoyMDI2MDMxMS4wIKXMDSoASAFQAw%3D%3D';
