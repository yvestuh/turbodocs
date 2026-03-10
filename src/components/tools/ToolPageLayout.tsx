import { ReactNode } from "react";
import { cn } from "@/lib/utils";

interface ToolPageLayoutProps {
  title: string;
  description: string;
  children: ReactNode;
  themeColor?: string;
}

export function ToolPageLayout({
  title,
  description,
  children,
  themeColor = "bg-brand-600"
}: ToolPageLayoutProps) {
  return (
    <div className="flex flex-col flex-1 w-full bg-surface-50">
      <div className="container mx-auto px-4 py-12 md:py-20 flex-1 flex flex-col items-center">
        <div className="text-center max-w-2xl mx-auto mb-10 animate-fade-in">
          <h1 className="text-4xl md:text-5xl font-extrabold text-surface-900 mb-4 tracking-tight">
            {title}
          </h1>
          <p className="text-lg text-surface-600">
            {description}
          </p>
        </div>

        <div className="w-full animate-slide-up">
          {children}
        </div>
      </div>
    </div>
  );
}
