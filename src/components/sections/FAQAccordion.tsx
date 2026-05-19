"use client";

import { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { ChevronDown, ChevronUp } from "lucide-react";
import Card from "@/components/ui/Card";
import type { FAQ } from "@/data/pricing";

interface FAQAccordionProps {
  faqs: FAQ[];
}

export default function FAQAccordion({ faqs }: FAQAccordionProps) {
  const [open, setOpen] = useState<number | null>(null);

  return (
    <div className="max-w-2xl mx-auto space-y-3">
      {faqs.map((faq, i) => (
        <Card key={i} className="overflow-hidden" hover={false}>
          <button
            onClick={() => setOpen(open === i ? null : i)}
            className="w-full flex items-center justify-between p-5 text-left hover:bg-neutral-gray-50 transition-colors"
          >
            <span className="text-caption font-semibold text-neutral-gray-800 pr-4">{faq.q}</span>
            {open === i ? <ChevronUp className="w-5 h-5 text-neutral-gray-600 flex-shrink-0" /> : <ChevronDown className="w-5 h-5 text-neutral-gray-600 flex-shrink-0" />}
          </button>
          <AnimatePresence>
            {open === i && (
              <motion.div initial={{ height: 0, opacity: 0 }} animate={{ height: "auto", opacity: 1 }} exit={{ height: 0, opacity: 0 }} transition={{ duration: 0.2 }} className="overflow-hidden">
                <p className="px-5 pb-5 text-caption text-neutral-gray-600 leading-relaxed">{faq.a}</p>
              </motion.div>
            )}
          </AnimatePresence>
        </Card>
      ))}
    </div>
  );
}
