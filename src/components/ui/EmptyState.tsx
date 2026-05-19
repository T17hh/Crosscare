import { PackageOpen } from "lucide-react";

interface EmptyStateProps {
  icon?: React.ReactNode;
  title: string;
  description: string;
  action?: React.ReactNode;
}

export default function EmptyState({ icon, title, description, action }: EmptyStateProps) {
  return (
    <div className="flex flex-col items-center justify-center py-16 px-4 text-center">
      <div className="w-24 h-24 mb-6 text-neutral-gray-200">
        {icon || <PackageOpen className="w-full h-full" />}
      </div>
      <h3 className="text-h2 font-heading text-neutral-gray-800 mb-2">{title}</h3>
      <p className="text-caption text-neutral-gray-600 max-w-md mb-6">{description}</p>
      {action}
    </div>
  );
}
