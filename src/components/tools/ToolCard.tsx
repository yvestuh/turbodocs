
import Link from "next/link";
import { ArrowRight, type LucideIcon } from "lucide-react";
import { cn } from "@/lib/utils";

interface ToolCardProps {
  title: string;
  description: string;
  href: string;
  icon: LucideIcon;
  colorClass?: string;
  isPopular?: boolean;
}

export function ToolCard({
  title,
  description,
  href,
  icon: Icon,
  colorClass = "text-brand-500",
  isPopular,
}: ToolCardProps) {
  return (
    <Link 
      href={href}
      className={cn(
        "group relative flex flex-col items-start p-6 bg-white rounded-2xl border border-surface-200",
        "shadow-sm transition-all duration-300 hover:shadow-xl hover:-translate-y-1 hover:border-brand-300"
      )}
    >
      {isPopular && (
        <span className="absolute -top-3 right-4 bg-gradient-to-r from-accent-500 to-brand-500 text-white text-xs font-bold px-3 py-1 rounded-full shadow-sm">
          Popular
        </span>
      )}
      
      <div className={cn("p-3 rounded-xl mb-4 bg-surface-50 group-hover:bg-brand-50 transition-colors", colorClass)}>
        <Icon className="w-8 h-8" />
      </div>
      
      <h3 className="text-xl font-semibold text-surface-900 mb-2 group-hover:text-brand-600 transition-colors">
        {title}
      </h3>
      
      <p className="text-sm text-surface-500 flex-grow mb-4">
        {description}
      </p>

      <div className="flex items-center text-sm font-medium text-brand-600 mt-auto opacity-0 group-hover:opacity-100 transition-opacity -translate-x-2 group-hover:translate-x-0">
        Try tool <ArrowRight className="w-4 h-4 ml-1" />
      </div>
    </Link>
  );
}
