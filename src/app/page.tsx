import HeroSection from "@/components/sections/HeroSection";
import StoriesSection from "@/components/sections/StoriesSection";
import CostComparison from "@/components/sections/CostComparison";
import SpeedComparison from "@/components/sections/SpeedComparison";
import HospitalsSection from "@/components/sections/HospitalsSection";
import PricingSection from "@/components/sections/PricingSection";
import ItinerariesSection from "@/components/sections/ItinerariesSection";
import ProcessSection from "@/components/sections/ProcessSection";
import WhatsAppSection from "@/components/sections/WhatsAppSection";
import FAQSection from "@/components/sections/FAQSection";

export default function HomePage() {
  return (
    <div>
      <HeroSection />
      <StoriesSection />
      <CostComparison />
      <SpeedComparison />
      <HospitalsSection />
      <PricingSection />
      <ItinerariesSection />
      <ProcessSection />
      <WhatsAppSection />
      <FAQSection />
    </div>
  );
}
