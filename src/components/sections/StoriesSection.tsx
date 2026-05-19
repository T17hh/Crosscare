import { patientStories } from "@/data/pricing";
import Card from "@/components/ui/Card";
import { CheckCircle, ArrowRight } from "lucide-react";

export default function StoriesSection() {
  return (
    <section className="py-section lg:py-section-lg bg-white">
      <div className="max-w-content mx-auto px-4 lg:px-8">
        <div className="text-center mb-10 animate-fade-in-up">
          <span className="inline-flex items-center gap-2 bg-soft-red/10 text-soft-red px-3 py-1.5 rounded-full text-caption font-medium mb-4">
            Real Stories. Real Savings.
          </span>
          <h2 className="section-title text-center">These aren&apos;t exceptions —</h2>
          <p className="section-subtitle mx-auto text-center">they&apos;re the daily reality of Western healthcare.</p>
        </div>
        <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
          {patientStories.map((s, i) => (
            <div key={i} className={`animate-fade-in-up delay-${i + 1}`}>
              <Card className="p-0 overflow-hidden h-full" hover={false}>
                <div className="p-5">
                  <div className="flex items-center gap-3 mb-3">
                    <div className="w-10 h-10 rounded-full bg-soft-red/10 flex items-center justify-center flex-shrink-0">
                      <span className="text-sm font-bold text-soft-red">{s.name.charAt(0)}</span>
                    </div>
                    <div>
                      <p className="text-caption font-semibold text-neutral-gray-800">{s.name}</p>
                      <p className="text-xs text-neutral-gray-500">{s.location}</p>
                    </div>
                  </div>
                  <div className="bg-soft-red/5 border-l-[3px] border-soft-red pl-3 py-2 mb-3 rounded-r-btn">
                    <p className="text-sm text-soft-red font-semibold leading-snug">{s.issue}</p>
                  </div>
                  <p className="text-sm text-neutral-gray-600 leading-relaxed">{s.story}</p>
                </div>
                <div className="bg-health-green/5 px-5 py-3 flex items-start gap-2.5">
                  <CheckCircle className="w-5 h-5 text-health-green flex-shrink-0 mt-0.5" />
                  <p className="text-sm text-health-green font-semibold leading-snug">{s.result}</p>
                </div>
              </Card>
            </div>
          ))}
        </div>
        <div className="text-center mt-8">
          <p className="text-caption text-neutral-gray-600 max-w-2xl mx-auto leading-relaxed">
            A CT scan that costs <strong className="text-soft-red">$3,000+</strong> in the US costs{" "}
            <strong className="text-health-green">under $150</strong> at a top hospital in Guangzhou.{" "}
            <span className="font-semibold text-neutral-gray-800">Same technology. Same quality.</span>
          </p>
          <p className="text-sm text-neutral-gray-800 mt-3 font-semibold flex items-center justify-center gap-1">
            Why wait? Why pay more? There&apos;s a smarter choice — Guangzhou, China. <ArrowRight className="w-4 h-4" />
          </p>
        </div>
      </div>
    </section>
  );
}
