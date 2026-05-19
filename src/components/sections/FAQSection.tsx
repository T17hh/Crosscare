import { faqs } from "@/data/pricing";
import FAQAccordion from "@/components/sections/FAQAccordion";

export default function FAQSection() {
  return (
    <section id="faq" className="py-section lg:py-section-lg bg-warm-apricot-light scroll-mt-16">
      <div className="max-w-content mx-auto px-4 lg:px-8">
        <div className="text-center mb-10">
          <h2 className="section-title text-center">FAQ</h2>
        </div>
        <FAQAccordion faqs={faqs} />
      </div>
    </section>
  );
}
