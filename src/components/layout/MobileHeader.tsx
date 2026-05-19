"use client";

import Link from "next/link";
import { Globe, MessageCircle } from "lucide-react";

export default function MobileHeader() {
  return (
    <header className="lg:hidden fixed top-0 left-0 right-0 z-50 bg-white/80 backdrop-blur-nav border-b border-neutral-gray-100">
      <div className="flex items-center justify-between px-4 h-14">
        <Link href="/" className="flex items-center gap-2">
          <div className="w-7 h-7 bg-trust-blue rounded-lg flex items-center justify-center">
            <span className="text-white font-bold text-xs">C</span>
          </div>
          <span className="font-heading text-lg font-semibold text-neutral-gray-800">
            CrossCare
          </span>
        </Link>
        <div className="flex items-center gap-2">
          <Link href="/quote" target="_blank"
            className="flex items-center gap-1.5 px-3 py-1.5 rounded-btn bg-trust-blue text-white text-xs font-semibold hover:bg-trust-blue-deep transition-colors">
            <MessageCircle className="w-3.5 h-3.5" />
            Get Quote
          </Link>
          <button
            className="p-2 rounded-full hover:bg-neutral-gray-50 text-neutral-gray-600"
            aria-label="Switch language"
          >
            <Globe className="w-5 h-5" />
          </button>
        </div>
      </div>
    </header>
  );
}
