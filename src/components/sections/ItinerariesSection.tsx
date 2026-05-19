import { itineraries } from "@/data/pricing";
import type { ItineraryDay } from "@/data/pricing";
import Card from "@/components/ui/Card";

export default function ItinerariesSection() {
  return (
    <section className="py-section lg:py-section-lg bg-neutral-gray-50">
      <div className="max-w-content mx-auto px-4 lg:px-8">
        <div className="text-center mb-10">
          <h2 className="section-title text-center">Sample Itineraries</h2>
          <p className="section-subtitle mx-auto text-center">Fully customizable. These are examples of what we can arrange.</p>
        </div>
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-8 max-w-4xl mx-auto">
          {itineraries.map((iti, idx) => (
            <div key={idx} className={`animate-fade-in-up delay-${idx + 1}`}>
              <Card className="p-6 h-full" hover={false}>
                <div className="mb-5">
                  <h3 className="text-h1 font-heading text-neutral-gray-800 mb-1">{iti.title}</h3>
                  <p className="text-caption text-neutral-gray-600">{iti.subtitle}</p>
                </div>
                <div className="space-y-4 mb-5">
                  {iti.days.map((d: ItineraryDay, j: number) => (
                    <div key={j} className="flex gap-3">
                      <div className="w-8 h-8 rounded-full bg-trust-blue/10 flex items-center justify-center flex-shrink-0">
                        <span className="text-xs font-bold text-trust-blue">{j + 1}</span>
                      </div>
                      <div>
                        <p className="text-caption font-semibold text-neutral-gray-800">{d.label}</p>
                        <p className="text-caption text-neutral-gray-600">{d.desc}</p>
                        <span className="text-xs font-semibold text-health-green">{d.cost}</span>
                      </div>
                    </div>
                  ))}
                </div>
                <div className="border-t border-neutral-gray-100 pt-4">
                  <p className="text-h2 font-heading text-trust-blue">{iti.total}</p>
                  <p className="text-xs text-neutral-gray-500">{iti.totalNote}</p>
                </div>
              </Card>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
