import { ButtonHTMLAttributes } from "react";

interface ButtonProps extends ButtonHTMLAttributes<HTMLButtonElement> {
  variant?: "primary" | "secondary" | "ghost";
  size?: "sm" | "md" | "lg";
  children: React.ReactNode;
}

export default function Button({
  variant = "primary",
  size = "md",
  children,
  className = "",
  ...props
}: ButtonProps) {
  const base =
    "inline-flex items-center justify-center font-semibold rounded-btn transition-all duration-200 focus:outline-none focus:ring-2 focus:ring-trust-blue focus:ring-offset-2";

  const variants = {
    primary:
      "bg-trust-blue text-white hover:bg-trust-blue-deep hover:shadow-card-hover",
    secondary:
      "border-2 border-trust-blue text-trust-blue hover:bg-trust-blue hover:text-white",
    ghost:
      "border border-neutral-gray-200 text-neutral-gray-800 hover:border-trust-blue hover:text-trust-blue",
  };

  const sizes = {
    sm: "px-4 py-2 text-caption",
    md: "px-6 py-3 text-body",
    lg: "px-8 py-4 text-body",
  };

  return (
    <button
      className={`${base} ${variants[variant]} ${sizes[size]} ${className}`}
      {...props}
    >
      {children}
    </button>
  );
}
