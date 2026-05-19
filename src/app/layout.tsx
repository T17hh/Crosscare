import type { Metadata } from "next";
import { Inter, Playfair_Display } from "next/font/google";
import "./globals.css";
import Header from "@/components/layout/Header";
import MobileHeader from "@/components/layout/MobileHeader";
import dynamic from "next/dynamic";

const WhatsAppFloat = dynamic(() => import("@/components/layout/WhatsAppFloat"), { ssr: false });

const inter = Inter({
  subsets: ["latin"],
  variable: "--font-inter",
  display: "swap",
});

const playfairDisplay = Playfair_Display({
  subsets: ["latin"],
  variable: "--font-playfair",
  display: "swap",
});

export const metadata: Metadata = {
  title: "CrossCare — World-Class Medical Care in China",
  description:
    "Save 90%+ on medical costs. Skip months of waiting. Top hospitals across China, directly accessible.",
};

export const viewport = {
  width: "device-width",
  initialScale: 1,
  viewportFit: "cover",
};

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html lang="en" className={`${inter.variable} ${playfairDisplay.variable}`}>
      <body className="min-h-screen">
        <Header />
        <MobileHeader />
        <main className="pt-14 lg:pt-16">{children}</main>
        <WhatsAppFloat />
      </body>
    </html>
  );
}
