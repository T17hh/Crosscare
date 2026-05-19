import Card from "@/components/ui/Card";
import { ClipboardCheck, Heart } from "lucide-react";

const steps = [
  { num: "01", title: "Submit Your Medical Records", desc: "Email your records (English, French, German, or Spanish) to us. Our medical team performs an initial assessment. No commitment needed." },
  { num: "02", title: "Receive Your Personalized Plan", desc: "Within 3 business days: confirmed specialist appointments, preliminary treatment plan with full cost estimates, and (if needed) a video pre-consultation with your doctor." },
  { num: "03", title: "We Welcome You to China", desc: "Once confirmed, we handle everything: medical visa invitation, flight & hotel booking, airport pickup. From the moment you step off the plane, you're in caring hands." },
];

export default function ProcessSection() {
  return (
    <section id="process" className="py-section lg:py-section-lg bg-white scroll-mt-16">
      <div className="max-w-content mx-auto px-4 lg:px-8">
        <div className="text-center mb-10">
          <h2 className="section-title text-center">How It Works</h2>
          <p className="section-subtitle mx-auto text-center">Three simple steps to start your wellness journey.</p>
        </div>
        <div className="grid grid-cols-1 md:grid-cols-3 gap-6 lg:gap-8 max-w-3xl mx-auto">
          {steps.map((s, i) => (
            <Card key={i} className="p-6 lg:p-8 text-center relative overflow-hidden group">
              <span className="absolute top-4 right-4 text-6xl font-heading font-bold text-neutral-gray-50 select-none">{s.num}</span>
              <div className="relative z-10">
                <div className="w-14 h-14 mx-auto mb-5 bg-trust-blue/10 rounded-xl flex items-center justify-center group-hover:bg-trust-blue/20 transition-colors">
                  {i === 0 ? (
                    <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" className="w-7 h-7 text-trust-blue"><path d="M14 2H6a2 2 0 0 0-2 2v16a2 2 0 0 0 2 2h12a2 2 0 0 0 2-2V8z"/><polyline points="14 2 14 8 20 8"/></svg>
                  ) : i === 1 ? (
                    <ClipboardCheck className="w-7 h-7 text-trust-blue" />
                  ) : (
                    <Heart className="w-7 h-7 text-trust-blue" />
                  )}
                </div>
                <h3 className="text-h2 font-heading text-neutral-gray-800 mb-3">{s.title}</h3>
                <p className="text-caption text-neutral-gray-600 leading-relaxed">{s.desc}</p>
              </div>
            </Card>
          ))}
        </div>
      </div>
    </section>
  );
}
