import { useState, useRef, useEffect } from 'react';
import { Star, ChevronLeft, ChevronRight, Quote, ExternalLink } from 'lucide-react';
import { SectionHeader } from '../ui/SectionHeader';
import { useLanguage } from '../../i18n/LanguageContext';
import { testimonials, GOOGLE_REVIEWS_URL } from '../../data/testimonials';

function getInitials(name: string): string {
  return name
    .split(' ')
    .map(word => word[0])
    .join('')
    .toUpperCase()
    .slice(0, 2);
}

function getAvatarColor(name: string): string {
  const colors = [
    'bg-primary-500',
    'bg-saffron-500',
    'bg-teal-500',
    'bg-emerald-500',
    'bg-sky-500',
    'bg-rose-500',
  ];
  const index = name.charCodeAt(0) % colors.length;
  return colors[index];
}

export function TestimonialsSection() {
  const { t, isHindi, isJapanese } = useLanguage();
  const scrollRef = useRef<HTMLDivElement>(null);
  const [canScrollLeft, setCanScrollLeft] = useState(false);
  const [canScrollRight, setCanScrollRight] = useState(true);

  const checkScroll = () => {
    if (scrollRef.current) {
      const { scrollLeft, scrollWidth, clientWidth } = scrollRef.current;
      setCanScrollLeft(scrollLeft > 0);
      setCanScrollRight(scrollLeft < scrollWidth - clientWidth - 10);
    }
  };

  useEffect(() => {
    checkScroll();
    window.addEventListener('resize', checkScroll);
    return () => window.removeEventListener('resize', checkScroll);
  }, []);

  const scroll = (direction: 'left' | 'right') => {
    if (scrollRef.current) {
      const scrollAmount = direction === 'left' ? -320 : 320;
      scrollRef.current.scrollBy({ left: scrollAmount, behavior: 'smooth' });
      setTimeout(checkScroll, 300);
    }
  };

  return (
    <section className="section-padding">
      <div className="container-app">
        <SectionHeader title={t.testimonials.title} subtitle={t.testimonials.subtitle} />

        <div className="flex flex-col sm:flex-row items-center justify-center gap-4 mb-8">
          <a
            href={GOOGLE_REVIEWS_URL}
            target="_blank"
            rel="noopener noreferrer"
            className="flex items-center gap-3 bg-white border border-secondary-200 rounded-xl px-5 py-3 shadow-sm hover:shadow-md transition-all group"
          >
            <div className="flex items-center gap-1">
              {[...Array(5)].map((_, i) => (
                <Star key={i} className="w-5 h-5 text-saffron-400 fill-saffron-400" />
              ))}
            </div>
            <div className="h-6 w-px bg-secondary-200" />
            <span className="font-semibold text-secondary-800">
              {isJapanese ? 'Googleで5.0評価' : isHindi ? 'Google पर 5.0 रेटिंग' : '5.0 Rating on Google'}
            </span>
            <ExternalLink className="w-4 h-4 text-secondary-400 group-hover:text-primary-500 transition-colors" />
          </a>
        </div>

        <div className="relative">
          <div className="hidden md:flex absolute -left-4 top-1/2 -translate-y-1/2 z-10">
            <button
              onClick={() => scroll('left')}
              disabled={!canScrollLeft}
              className={`w-12 h-12 rounded-full bg-white shadow-lg flex items-center justify-center transition-all ${
                canScrollLeft ? 'text-secondary-700 hover:bg-secondary-50' : 'text-secondary-300 cursor-not-allowed'
              }`}
            >
              <ChevronLeft className="w-6 h-6" />
            </button>
          </div>

          <div className="hidden md:flex absolute -right-4 top-1/2 -translate-y-1/2 z-10">
            <button
              onClick={() => scroll('right')}
              disabled={!canScrollRight}
              className={`w-12 h-12 rounded-full bg-white shadow-lg flex items-center justify-center transition-all ${
                canScrollRight ? 'text-secondary-700 hover:bg-secondary-50' : 'text-secondary-300 cursor-not-allowed'
              }`}
            >
              <ChevronRight className="w-6 h-6" />
            </button>
          </div>

          <div
            ref={scrollRef}
            onScroll={checkScroll}
            className="flex gap-6 overflow-x-auto scrollbar-hide snap-x-mandatory pb-4"
          >
            {testimonials.map((testimonial) => (
              <div
                key={testimonial.id}
                className="flex-shrink-0 w-[300px] md:w-[360px] card p-6 snap-start"
              >
                <div className="flex items-center gap-1 mb-4">
                  {[...Array(5)].map((_, i) => (
                    <Star
                      key={i}
                      className={`w-5 h-5 ${
                        i < testimonial.rating ? 'text-saffron-400 fill-saffron-400' : 'text-secondary-200'
                      }`}
                    />
                  ))}
                </div>

                <div className="relative mb-4">
                  <Quote className="absolute -top-2 -left-2 w-8 h-8 text-primary-100" />
                  <p className="text-secondary-700 leading-relaxed relative z-10">
                    {isJapanese ? testimonial.textJa : isHindi ? testimonial.textHi : testimonial.text}
                  </p>
                </div>

                <div className="flex items-center gap-3 pt-4 border-t border-secondary-100">
                  <div className={`w-12 h-12 rounded-full flex items-center justify-center text-white font-semibold ${getAvatarColor(testimonial.name)}`}>
                    {getInitials(testimonial.name)}
                  </div>
                  <div>
                    <h4 className="font-semibold text-secondary-900">
                      {testimonial.name}
                    </h4>
                    <p className="text-sm text-secondary-500">
                      {isJapanese ? 'Googleレビュー' : isHindi ? 'Google समीक्षा' : 'Google Review'}
                    </p>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>

        <div className="flex justify-center gap-2 mt-6 md:hidden">
          {testimonials.map((_, index) => (
            <div
              key={index}
              className="w-2 h-2 rounded-full bg-secondary-200"
            />
          ))}
        </div>

        <div className="text-center mt-8">
          <a
            href={GOOGLE_REVIEWS_URL}
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center gap-2 text-primary-600 hover:text-primary-700 font-medium transition-colors"
          >
            {isJapanese ? 'Googleですべてのレビューを見る' : isHindi ? 'Google पर सभी समीक्षाएं देखें' : 'View All Reviews on Google'}
            <ExternalLink className="w-4 h-4" />
          </a>
        </div>
      </div>
    </section>
  );
}
