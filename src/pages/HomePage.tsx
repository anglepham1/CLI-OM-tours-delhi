import { HeroSection } from '../components/home/HeroSection';
import { QuickBookingMobile } from '../components/home/QuickBookingMobile';
import { ServicesSection } from '../components/home/ServicesSection';
import { FleetSection } from '../components/home/FleetSection';
import { PackagesSection } from '../components/home/PackagesSection';
import { DestinationsSection } from '../components/home/DestinationsSection';
import { PricingPreview } from '../components/home/PricingPreview';
import { WhyUsSection } from '../components/home/WhyUsSection';
import { TestimonialsSection } from '../components/home/TestimonialsSection';
import { SocialMediaSection } from '../components/home/SocialMediaSection';
import { FAQSection } from '../components/home/FAQSection';
import { CTASection } from '../components/home/CTASection';

export function HomePage() {
  return (
    <div>
      <HeroSection />
      <QuickBookingMobile />
      <ServicesSection />
      <FleetSection />
      <PackagesSection />
      <DestinationsSection />
      <PricingPreview />
      <WhyUsSection />
      <TestimonialsSection />
      <SocialMediaSection />
      <FAQSection />
      <CTASection />
    </div>
  );
}
