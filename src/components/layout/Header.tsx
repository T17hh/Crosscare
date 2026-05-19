"use client";

import Link from "next/link";
import { Globe } from "lucide-react";
import Button from "../ui/Button";

export default function Header() {
  return (
    <header className="hidden lg:block fixed top-0 left-0 right-0 z-50 bg-white/90 backdrop-blur-nav shadow-sm">
      <div className="max-w-content mx-auto flex items-center justify-between px-8 h-16">
        <Link href="/" className="flex items-center gap-2">
          <div className="w-8 h-8 bg-trust-blue rounded-lg flex items-center justify-center">
            <span className="text-white font-bold text-sm">C</span>
          </div>
          <span className="font-heading text-xl font-semibold text-neutral-gray-800">
            CrossCare
          </span>
        </Link>

        <nav className="flex items-center gap-8">
          {[
            { href: "#hospitals", label: "Hospitals" },
            { href: "#process", label: "How It Works" },
            { href: "#faq", label: "FAQ" },
            { href: "#contact", label: "Contact" },
          ].map((item) => (
            <a key={item.href} href={item.href}
              className="text-sm font-medium text-neutral-gray-800 transition-colors hover:text-trust-blue">
              {item.label}
            </a>
          ))}
        </nav>

        <div className="flex items-center gap-4">
          <button
            className="p-2 rounded-full hover:bg-neutral-gray-50 text-neutral-gray-600 transition-colors"
            aria-label="Switch language"
          >
            <Globe className="w-5 h-5" />
          </button>
          <Link href="/quote" target="_blank">
            <Button size="sm">
              Get Quote
            </Button>
          </Link>
        </div>
      </div>
    </header>
  );
}
