import { InputHTMLAttributes } from "react";

interface InputProps extends InputHTMLAttributes<HTMLInputElement> {
  label?: string;
  error?: string;
}

export default function Input({ label, error, className = "", id, ...props }: InputProps) {
  return (
    <div className="w-full">
      {label && (
        <label htmlFor={id} className="block text-caption font-medium text-neutral-gray-800 mb-1">
          {label}
        </label>
      )}
      <input
        id={id}
        className={`input-field ${error ? "border-soft-red" : ""} ${className}`}
        aria-describedby={error ? `${id}-error` : undefined}
        {...props}
      />
      {error && (
        <p id={`${id}-error`} className="mt-1 text-caption text-soft-red">
          {error}
        </p>
      )}
    </div>
  );
}
