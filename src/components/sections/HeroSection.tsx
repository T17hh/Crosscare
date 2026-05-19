import { Star, MessageCircle, ExternalLink } from "lucide-react";
import Link from "next/link";

export default function HeroSection() {
  return (
    <section className="relative min-h-[90vh] flex items-center overflow-hidden">
      <div className="absolute inset-0 bg-gradient-to-br from-trust-blue via-trust-blue/85 to-trust-blue-deep">
        <div className="absolute inset-0 opacity-20" style={{
          backgroundImage: "radial-gradient(circle at 15% 25%, rgba(245,230,211,0.4) 0%, transparent 45%), radial-gradient(circle at 85% 75%, rgba(201,169,110,0.25) 0%, transparent 50%)"
        }} />
      </div>
      <div className="relative z-10 max-w-content mx-auto px-4 lg:px-8 w-full text-center py-16">
        <div className="animate-fade-in-up">
          <div className="inline-flex items-center gap-2 bg-white/10 text-white px-4 py-2 rounded-full text-caption mb-6">
            <Star className="w-4 h-4 fill-luxury-gold text-luxury-gold" />
            <span>China — Asia&apos;s Leading Medical Destination</span>
          </div>
          <h1 className="text-[2rem] lg:text-[3.2rem] font-heading text-white max-w-3xl mx-auto leading-tight mb-6">
            World-Class Medical Care in China, <br className="hidden sm:block" />
            at a Fraction of Western Prices
          </h1>
          <p className="text-body lg:text-lg text-white/80 max-w-xl mx-auto mb-4 leading-relaxed">
            Save over 90% on costs. Skip months of waiting. Same quality — faster, warmer, and fully supported.
          </p>
          <div className="flex flex-wrap justify-center gap-3 mb-8">
            {["$10,259 → $150", "6 weeks → 3 days", "Waiting → Results"].map((h, i) => (
              <span key={i} className="text-caption bg-white/10 text-white/90 px-3 py-1.5 rounded-full border border-white/15">{h}</span>
            ))}
          </div>
          <div className="flex flex-col sm:flex-row gap-3 justify-center">
            <Link href="/quote" target="_blank"
              className="inline-flex items-center justify-center gap-2 px-8 py-4 min-w-[220px] bg-white text-trust-blue font-semibold text-body rounded-btn transition-all duration-200 hover:bg-warm-apricot hover:shadow-card-hover group">
              <MessageCircle className="w-5 h-5" />
              Get a Free Quote
              <ExternalLink className="w-4 h-4 group-hover:translate-x-0.5 transition-transform" />
            </Link>
          </div>
        </div>
      </div>
    </section>
  );
}
