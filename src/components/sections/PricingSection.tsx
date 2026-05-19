import { serviceCategories } from "@/data/pricing";
import PricingAccordion from "@/components/sections/PricingAccordion";

export default function PricingSection() {
  return (
    <section id="pricing" className="py-section lg:py-section-lg bg-white scroll-mt-16">
      <div className="max-w-content mx-auto px-4 lg:px-8">
        <div className="text-center mb-10">
          <h2 className="section-title text-center">Service Pricing</h2>
          <p className="section-subtitle mx-auto text-center">À la carte. Fully customizable. Choose only what you need.</p>
        </div>
        <PricingAccordion categories={serviceCategories} />
      </div>
    </section>
  );
}
