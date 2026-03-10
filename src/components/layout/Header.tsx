"use client";

import Link from "next/link";
import { Zap } from "lucide-react";
import { useUsage } from "@/hooks/useUsage";

export function Header() {
  const { remaining, maxFreeUses } = useUsage();

  return (
    <header className="sticky top-0 z-50 w-full glass">
      <div className="container mx-auto px-4 h-16 flex items-center justify-between">
        <Link href="/" className="flex items-center gap-2 group">
          <div className="bg-gradient-to-br from-brand-500 to-accent-500 p-1.5 rounded-lg shadow-md group-hover:shadow-lg transition-all">
            <Zap className="w-5 h-5 text-white" />
          </div>
          <span className="text-xl font-bold bg-clip-text text-transparent bg-gradient-to-r from-surface-900 to-surface-600">
            TurboDocs
          </span>
        </Link>
        <nav className="hidden md:flex items-center gap-6 text-sm font-medium text-surface-600">
          <Link href="/merge-pdf" className="hover:text-brand-600 transition-colors">Merge PDF</Link>
          <Link href="/split-pdf" className="hover:text-brand-600 transition-colors">Split PDF</Link>
          <Link href="/compress-pdf" className="hover:text-brand-600 transition-colors">Compress</Link>
          <Link href="/pricing" className="hover:text-brand-600 transition-colors">Pricing</Link>
        </nav>
        <div className="flex items-center gap-3">
          {/* Free usage remaining badge */}
          <span className="hidden sm:inline-flex items-center text-xs font-medium text-surface-500 bg-surface-100 px-3 py-1.5 rounded-full">
            {remaining}/{maxFreeUses} free uses
          </span>
          <Link 
            href="/login" 
            className="text-sm font-medium text-surface-700 hover:text-surface-900 transition-colors px-3 py-2"
          >
            Log in
          </Link>
          <Link 
            href="/pricing" 
            className="text-sm font-medium bg-brand-600 text-white px-4 py-2 rounded-full hover:bg-brand-700 transition-all shadow-sm shadow-brand-500/20"
          >
            Go Premium
          </Link>
        </div>
      </div>
    </header>
  );
}
