"use client";

import { useState } from "react";

const colorMap: Record<string, [string, string]> = {
  doctor: ["#E8F0FE", "#1C4E80"],
  hero: ["#1C4E80", "#0F3A5C"],
  city: ["#F5EDDF", "#C9A96E"],
  hotel: ["#E8F5EF", "#2D8659"],
  dining: ["#FFF0E6", "#D3864E"],
  attraction: ["#F3E8FF", "#7C3AED"],
  avatar: ["#E0E7FF", "#4F46E5"],
  case: ["#E8F0FE", "#1C4E80"],
};

function generateDataUrl(label: string, key: string): string {
  const [bg, fg] = colorMap[key] || colorMap.doctor;
  const initials = label
    .split(" ")
    .map((w) => w.charAt(0))
    .join("")
    .slice(0, 2)
    .toUpperCase();

  const svg = `<svg xmlns="http://www.w3.org/2000/svg" width="400" height="400" viewBox="0 0 400 400">
    <rect width="400" height="400" fill="${bg}"/>
    <text x="200" y="200" text-anchor="middle" dominant-baseline="central"
          font-family="Inter, sans-serif" font-size="120" font-weight="700" fill="${fg}" opacity="0.7">${initials}</text>
  </svg>`;

  return `data:image/svg+xml;base64,${btoa(unescape(encodeURIComponent(svg)))}`;
}

function placeholders(): Record<string, string> {
  return {
    "医生问诊": generateDataUrl("Medical Care", "hero"),
    "广州塔": generateDataUrl("Guangzhou", "city"),
    "香港维港": generateDataUrl("Hong Kong", "city"),
    "澳门大三巴": generateDataUrl("Macau", "city"),
    "酒店大堂": generateDataUrl("Hotel", "hotel"),
    "餐厅环境": generateDataUrl("Dining", "dining"),
    "景点风光": generateDataUrl("Travel", "attraction"),
    "医生头像": generateDataUrl("Doctor", "doctor"),
    "用户头像": generateDataUrl("User", "avatar"),
  };
}

interface SafeImageProps {
  src: string;
  alt: string;
  type: "doctor" | "hero" | "city" | "hotel" | "dining" | "attraction" | "avatar" | "case";
  className?: string;
  size?: "sm" | "md" | "lg" | "xl" | "full";
}

export default function SafeImage({ src, alt, type, className = "", size = "md" }: SafeImageProps) {
  const [error, setError] = useState(false);
  const [bg, fg] = colorMap[type] || colorMap.doctor;
  const initials = alt
    .replace(/Dr\.\s*/g, "")
    .split(" ")
    .map((w) => w.charAt(0))
    .join("")
    .slice(0, 2)
    .toUpperCase();

  const sizeClasses: Record<string, string> = {
    sm: "w-8 h-8",
    md: "w-16 h-16",
    lg: "w-20 h-20 lg:w-24 lg:h-24",
    xl: "w-full aspect-square",
    full: "w-full h-full",
  };

  if (error || !src || src.startsWith("placeholder:")) {
    return (
      <div
        className={`flex items-center justify-center ${sizeClasses[size]} ${className}`}
        style={{ backgroundColor: bg }}
        role="img"
        aria-label={alt}
      >
        <span
          className="font-bold select-none"
          style={{
            color: fg,
            fontSize: size === "sm" ? "10px" : size === "md" ? "18px" : "24px",
            opacity: 0.7,
          }}
        >
          {initials}
        </span>
      </div>
    );
  }

  return (
    <img
      src={src}
      alt={alt}
      className={`object-cover ${sizeClasses[size]} ${className}`}
      onError={() => setError(true)}
    />
  );
}
