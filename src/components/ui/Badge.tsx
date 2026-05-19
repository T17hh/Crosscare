interface BadgeProps {
  children: React.ReactNode;
  variant?: "default" | "gold" | "green";
  className?: string;
}

export default function Badge({ children, variant = "default", className = "" }: BadgeProps) {
  const variants = {
    default: "bg-neutral-gray-50 text-neutral-gray-600",
    gold: "bg-luxury-gold-light text-luxury-gold font-medium",
    green: "bg-health-green-light text-health-green font-medium",
  };

  return (
    <span
      className={`inline-flex items-center px-3 py-1 rounded-full text-caption ${variants[variant]} ${className}`}
    >
      {children}
    </span>
  );
}
