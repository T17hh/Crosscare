"use client";

import { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { ChevronDown, ChevronUp } from "lucide-react";
import Card from "@/components/ui/Card";
import type { ServiceCategory } from "@/data/pricing";

interface PricingAccordionProps {
  categories: ServiceCategory[];
}

export default function PricingAccordion({ categories }: PricingAccordionProps) {
  const [openCat, setOpenCat] = useState<number | null>(0);

  return (
    <div className="max-w-3xl mx-auto space-y-3">
      {categories.map((cat, i) => (
        <Card key={i} className="overflow-hidden" hover={false}>
          <button
            onClick={() => setOpenCat(openCat === i ? null : i)}
            className="w-full flex items-center justify-between p-5 text-left hover:bg-neutral-gray-50 transition-colors"
          >
            <h3 className="text-h2 font-heading text-neutral-gray-800">{cat.name}</h3>
            {openCat === i ? <ChevronUp className="w-5 h-5 text-neutral-gray-600" /> : <ChevronDown className="w-5 h-5 text-neutral-gray-600" />}
          </button>
          <AnimatePresence>
            {openCat === i && (
              <motion.div initial={{ height: 0, opacity: 0 }} animate={{ height: "auto", opacity: 1 }} exit={{ height: 0, opacity: 0 }} transition={{ duration: 0.2 }} className="overflow-hidden">
                <div className="px-5 pb-5 divide-y divide-neutral-gray-50">
                  {cat.items.map((item, j) => (
                    <div key={j} className="flex items-center justify-between py-3 gap-4">
                      <div className="flex-1 min-w-0">
                        <p className="text-caption font-medium text-neutral-gray-800">{item.name}</p>
                        <p className="text-xs text-neutral-gray-500">{item.detail}</p>
                      </div>
                      <span className="text-caption font-semibold text-trust-blue flex-shrink-0">{item.price}</span>
                    </div>
                  ))}
                </div>
              </motion.div>
            )}
          </AnimatePresence>
        </Card>
      ))}
    </div>
  );
}
