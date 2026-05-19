import { hospitals } from "@/data/pricing";
import Card from "@/components/ui/Card";
import { Shield, Star } from "lucide-react";

export default function HospitalsSection() {
  return (
    <section id="hospitals" className="py-section lg:py-section-lg bg-neutral-gray-50 scroll-mt-16">
      <div className="max-w-content mx-auto px-4 lg:px-8">
        <div className="text-center mb-10">
          <h2 className="section-title text-center">Our Partner Hospitals</h2>
          <p className="section-subtitle mx-auto text-center">World-class institutions, directly accessible through us.</p>
        </div>
        <div className="grid grid-cols-1 md:grid-cols-2 gap-5">
          {hospitals.map((h, i) => (
            <div key={i} className={`animate-fade-in-up delay-${i + 1}`}>
              <Card className="p-6 h-full" hover={false}>
                <div className="flex items-start gap-3 mb-3">
                  <div className="w-10 h-10 bg-trust-blue/10 rounded-xl flex items-center justify-center flex-shrink-0">
                    <Shield className="w-5 h-5 text-trust-blue" />
                  </div>
                  <div>
                    <h3 className="text-h2 font-heading text-neutral-gray-800">{h.short}</h3>
                    <p className="text-xs text-neutral-gray-500">{h.name}</p>
                  </div>
                </div>
                <p className="text-caption text-neutral-gray-600 mb-3 leading-relaxed">{h.desc}</p>
                <div className="bg-warm-apricot-light text-caption text-trust-blue font-medium px-3 py-1.5 rounded-btn inline-flex items-center gap-1.5">
                  <Star className="w-3.5 h-3.5 fill-luxury-gold text-luxury-gold" /> {h.highlight}
                </div>
              </Card>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
