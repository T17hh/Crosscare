import type { Config } from "tailwindcss";

const config: Config = {
  content: [
    "./src/pages/**/*.{js,ts,jsx,tsx,mdx}",
    "./src/components/**/*.{js,ts,jsx,tsx,mdx}",
    "./src/app/**/*.{js,ts,jsx,tsx,mdx}",
  ],
  theme: {
    extend: {
      colors: {
        "trust-blue": {
          DEFAULT: "#4A9E9E",
          deep: "#358080",
          light: "#D4EDED",
        },
        "warm-apricot": {
          DEFAULT: "#F5E6D3",
          light: "#FAF2E8",
        },
        "health-green": {
          DEFAULT: "#6BBF8A",
          light: "#E8F5EF",
        },
        "luxury-gold": {
          DEFAULT: "#C9A96E",
          light: "#F5EDDF",
        },
        "soft-red": "#E89080",
        "neutral-gray": {
          50: "#F7F7F7",
          100: "#EFEFEF",
          200: "#E0E0E0",
          600: "#6B6B6B",
          800: "#4A4A4A",
        },
      },
      fontFamily: {
        sans: ["Inter", "system-ui", "sans-serif"],
        heading: ["Playfair Display", "Georgia", "serif"],
      },
      fontSize: {
        "hero": ["2.25rem", { lineHeight: "1.2", fontWeight: "700" }],
        "h1": ["1.75rem", { lineHeight: "1.3", fontWeight: "600" }],
        "h2": ["1.25rem", { lineHeight: "1.3", fontWeight: "600" }],
        "body": ["1rem", { lineHeight: "1.6" }],
        "caption": ["0.875rem", { lineHeight: "1.5" }],
      },
      borderRadius: {
        "card": "16px",
        "btn": "10px",
        "full": "9999px",
      },
      boxShadow: {
        "card": "0 2px 16px rgba(0,0,0,0.04)",
        "card-hover": "0 8px 25px rgba(0,0,0,0.06)",
        "bubble": "0 2px 12px rgba(0,0,0,0.06)",
      },
      maxWidth: {
        "content": "1280px",
      },
      spacing: {
        "section": "64px",
        "section-lg": "80px",
      },
    },
  },
  plugins: [],
};
export default config;
