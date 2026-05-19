"use client";

import { useState } from "react";
import { ArrowLeft, MessageCircle, CheckCircle, ChevronDown } from "lucide-react";
import Link from "next/link";
import Button from "@/components/ui/Button";
import Card from "@/components/ui/Card";
import Input from "@/components/ui/Input";
import { serviceCategories, itineraries } from "@/data/pricing";
import { motion } from "framer-motion";

export default function QuotePage() {
  const [selected, setSelected] = useState<Set<string>>(new Set());
  const [selectedItinerary, setSelectedItinerary] = useState<number | null>(null);
  const [expandedItinerary, setExpandedItinerary] = useState<number | null>(null);
  const [name, setName] = useState("");
  const [email, setEmail] = useState("");
  const [notes, setNotes] = useState("");
  const [submitted, setSubmitted] = useState(false);

  const toggle = (id: string) => {
    const next = new Set(selected);
    if (next.has(id)) next.delete(id); else next.add(id);
    setSelected(next);
  };

  const selectedItems = serviceCategories.flatMap((c) => c.items).filter((i) => selected.has(i.id));
  const totalUsd = selectedItems.reduce((sum, i) => sum + i.usdValue, 0)
    + (selectedItinerary !== null ? itineraries[selectedItinerary].usdTotal : 0);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    setSubmitted(true);
    setTimeout(() => {
      setSubmitted(false);
      setName(""); setEmail(""); setNotes("");
      setSelected(new Set());
      setSelectedItinerary(null);
    }, 4000);
  };

  return (
    <div className="min-h-screen bg-neutral-gray-50 pb-28 lg:pb-8">
      <div className="bg-white border-b border-neutral-gray-100">
        <div className="max-w-content mx-auto px-4 lg:px-8 py-6">
          <Link href="/" className="inline-flex items-center gap-2 text-caption text-neutral-gray-600 hover:text-trust-blue transition-colors mb-4">
            <ArrowLeft className="w-4 h-4" /> Back to CrossCare
          </Link>
          <h1 className="section-title">Build Your Quote</h1>
          <p className="section-subtitle">Select services → see your instant estimate → submit. Real-time, transparent, no commitment.</p>
        </div>
      </div>

      <div className="max-w-content mx-auto px-4 lg:px-8 py-8">
        <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
          <div className="lg:col-span-2 space-y-4">
            {serviceCategories.map((cat) => (
              <Card key={cat.name} className="p-5" hover={false}>
                <h3 className="text-h2 font-heading text-neutral-gray-800 mb-4">{cat.name}</h3>
                <div className="space-y-2">
                  {cat.items.map((item) => {
                    const checked = selected.has(item.id);
                    return (
                      <label
                        key={item.id}
                        onClick={() => toggle(item.id)}
                        className={`flex items-center gap-3 p-3 rounded-btn border cursor-pointer transition-all ${
                          checked ? "border-trust-blue bg-trust-blue/5" : "border-neutral-gray-100 hover:border-neutral-gray-200"
                        }`}
                      >
                        <div className={`w-5 h-5 rounded border-2 flex items-center justify-center flex-shrink-0 transition-colors ${
                          checked ? "bg-trust-blue border-trust-blue" : "border-neutral-gray-300"
                        }`}>
                          {checked && <CheckCircle className="w-3.5 h-3.5 text-white" />}
                        </div>
                        <div className="flex-1 min-w-0">
                          <div className="flex items-center justify-between gap-3">
                            <p className="text-caption font-medium text-neutral-gray-800">{item.name}</p>
                            <span className="text-caption font-semibold text-trust-blue flex-shrink-0">{item.price}</span>
                          </div>
                          <p className="text-xs text-neutral-gray-500">{item.detail}</p>
                        </div>
                      </label>
                    );
                  })}
                </div>
              </Card>
            ))}

            <Card className="p-5" hover={false}>
              <h3 className="text-h2 font-heading text-neutral-gray-800 mb-4">📋 Ready-Made Packages</h3>
              <p className="text-xs text-neutral-gray-500 mb-4">All-inclusive itineraries with fixed pricing. Select one to instantly add it to your estimate.</p>
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                {itineraries.map((iti, idx) => {
                  const isSelected = selectedItinerary === idx;
                  const isExpanded = expandedItinerary === idx;
                  return (
                    <div
                      key={idx}
                      className={`flex flex-col p-4 rounded-card border-2 cursor-pointer transition-all ${
                        isSelected ? "border-trust-blue bg-trust-blue/5" : "border-neutral-gray-100 hover:border-neutral-gray-200"
                      }`}
                    >
                      <div onClick={() => setSelectedItinerary(isSelected ? null : idx)}>
                        <div className="flex items-start justify-between mb-2">
                          <p className="text-caption font-semibold text-neutral-gray-800">{iti.title}</p>
                          <div className={`w-5 h-5 rounded-full border-2 flex items-center justify-center flex-shrink-0 transition-colors ${
                            isSelected ? "border-trust-blue bg-trust-blue" : "border-neutral-gray-300"
                          }`}>
                            {isSelected && <CheckCircle className="w-3 h-3 text-white" />}
                          </div>
                        </div>
                        <p className="text-xs text-neutral-gray-500 mb-3">{iti.subtitle}</p>
                        {iti.days.map((d, j) => (
                          <p key={j} className={`text-xs text-neutral-gray-600 mb-1 ${!isExpanded ? "truncate" : ""}`}>
                            · {d.label}: {d.desc}
                          </p>
                        ))}
                        <div className="mt-auto pt-3 border-t border-neutral-gray-100 flex items-baseline justify-between">
                          <span className="text-h2 font-heading font-bold text-trust-blue">{iti.total}</span>
                          <span className="text-xs text-neutral-gray-500">{iti.totalNote}</span>
                        </div>
                      </div>
                      <button
                        onClick={() => setExpandedItinerary(isExpanded ? null : idx)}
                        className="mt-2 flex items-center justify-center gap-1 text-xs text-trust-blue font-medium hover:text-trust-blue-deep transition-colors"
                      >
                        {isExpanded ? "Hide Details" : "View Details"}
                        <ChevronDown className={`w-3.5 h-3.5 transition-transform ${isExpanded ? "rotate-180" : ""}`} />
                      </button>
                    </div>
                  );
                })}
              </div>
            </Card>

            <Card className="p-5 bg-warm-apricot-light border border-warm-apricot" hover={false}>
              <div className="flex items-start gap-3">
                <span className="text-xl mt-0.5">🏨</span>
                <div>
                  <p className="text-caption font-semibold text-neutral-gray-800 mb-1">Need Hotel or Dining?</p>
                  <p className="text-xs text-neutral-gray-600 leading-relaxed">
                    We'll help you book the best options — from 5-star hotels to serviced apartments for recovery. Just let us know in the notes and we'll include options in your personalized plan.
                  </p>
                </div>
              </div>
            </Card>
          </div>

          <div className="lg:sticky lg:top-20 self-start">
            <Card className="overflow-hidden" hover={false}>
              <div className="p-5 bg-gradient-to-br from-trust-blue to-trust-blue-deep text-white">
                <h3 className="text-h2 font-heading mb-1">Your Estimate</h3>
                <p className="text-sm text-white/70 mb-3">
                  {selectedItems.length === 0
                    ? "No services selected yet"
                    : `${selectedItems.length} service${selectedItems.length !== 1 ? "s" : ""} selected`}
                </p>
                <div className="text-4xl font-heading font-bold mb-1">
                  <span className="text-sm opacity-70">$</span>
                  {totalUsd.toLocaleString()}
                </div>
                <p className="text-sm text-white/60 mb-4">Estimated total (USD) — for reference only</p>
                {selectedItems.length > 0 && (
                  <div className="py-3 border-y border-white/15 space-y-1.5 mb-4">
                    {selectedItems.map((item) => (
                      <div key={item.id} className="flex justify-between text-sm text-white/80">
                        <span className="truncate max-w-[180px]">{item.name}</span>
                        <span className="flex-shrink-0">${item.usdValue}</span>
                      </div>
                    ))}
                  </div>
                )}
                {selectedItinerary !== null && (
                  <div className="py-3 border-y border-white/15 space-y-1.5 mb-4">
                    <div className="flex justify-between text-sm text-white/80">
                      <span className="font-semibold">{itineraries[selectedItinerary].title}</span>
                      <span>${itineraries[selectedItinerary].usdTotal.toLocaleString()}</span>
                    </div>
                  </div>
                )}
                <div className="bg-white/10 text-xs text-white/70 rounded-btn p-2.5 leading-relaxed">
                  ⚠ This is an estimate only. Final pricing depends on your medical condition, dates, and availability. Your concierge will provide a firm quotation after case review.
                </div>
                <p className="text-xs text-white/40 mt-3">*Medical procedures billed separately by hospital.</p>
              </div>

              {submitted ? (
                <motion.div initial={{ scale: 0.9, opacity: 0 }} animate={{ scale: 1, opacity: 1 }} className="text-center py-8 px-5">
                  <div className="w-14 h-14 rounded-full bg-health-green mx-auto mb-3 flex items-center justify-center">
                    <CheckCircle className="w-7 h-7 text-white" />
                  </div>
                  <h3 className="text-h2 font-heading text-neutral-gray-800 mb-1">Quote Submitted!</h3>
                  <p className="text-caption text-neutral-gray-600">We'll send your personalized plan within 24 hours.</p>
                </motion.div>
              ) : (
                <div id="details" className="p-5 bg-white border-t border-neutral-gray-100 scroll-mt-20">
                  <h3 className="text-h2 font-heading text-neutral-gray-800 mb-4">Your Details</h3>
                  <div className="bg-warm-apricot-light border border-warm-apricot rounded-btn p-3 mb-4 text-caption text-neutral-gray-800 leading-relaxed">
                    <strong>📧 Send your medical records</strong> to <a href="mailto:jamzhang@myplatforminc.com" className="text-trust-blue font-semibold underline">jamzhang@myplatforminc.com</a> so we can prepare a more accurate quote.
                  </div>
                  <form onSubmit={handleSubmit} className="space-y-4">
                    <Input label="Full Name" id="name" placeholder="John Smith" value={name} onChange={(e) => setName(e.target.value)} required />
                    <Input label="Email Address" id="email" type="email" placeholder="john@example.com" value={email} onChange={(e) => setEmail(e.target.value)} required />
                    <div>
                      <label className="block text-caption font-medium text-neutral-gray-800 mb-1">Additional Notes</label>
                      <textarea value={notes} onChange={(e) => setNotes(e.target.value)} rows={3} placeholder="What condition are you looking to treat?" className="input-field resize-none" />
                    </div>
                    <Button type="submit" className="w-full text-sm">
                      <MessageCircle className="w-4 h-4 mr-2" />
                      Submit & Get My Quote
                    </Button>
                  </form>
                  <p className="text-xs text-neutral-gray-500 mt-3 text-center">
                    We'll also send a WhatsApp message within hours.
                  </p>
                </div>
              )}
            </Card>
          </div>
        </div>
      </div>

      {/* Mobile sticky total bar */}
      <div className="lg:hidden fixed bottom-0 left-0 right-0 z-50 bg-white border-t border-neutral-gray-100 px-4 py-3 shadow-lg">
        <div className="flex items-center justify-between gap-3">
          <div className="flex-1 min-w-0">
            <div className="flex items-baseline gap-1.5">
              <span className="text-xs text-neutral-gray-600">Estimate</span>
              <span className="text-h2 font-heading font-bold text-trust-blue">
                ${totalUsd.toLocaleString()}
              </span>
            </div>
            <p className="text-[10px] text-neutral-gray-500">
              {selectedItems.length === 0 ? "Select services above" : `${selectedItems.length} service${selectedItems.length !== 1 ? "s" : ""} · for reference only`}
            </p>
          </div>
          <div
            className="cursor-pointer"
            onClick={() => {
              document.getElementById("details")?.scrollIntoView({ behavior: "smooth", block: "start" });
            }}
          >
            <Button size="sm" className="flex-shrink-0 pointer-events-none">
              Next: Your Details ↓
            </Button>
          </div>
        </div>
      </div>
    </div>
  );
}
