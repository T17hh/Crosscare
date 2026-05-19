interface CardProps {
  children: React.ReactNode;
  className?: string;
  hover?: boolean;
}

export default function Card({ children, className = "", hover = true }: CardProps) {
  return (
    <div
      className={`bg-white rounded-card shadow-card ${
        hover ? "hover:shadow-card-hover hover:-translate-y-0.5" : ""
      } transition-all duration-200 ${className}`}
    >
      {children}
    </div>
  );
}
