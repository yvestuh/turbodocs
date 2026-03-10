import Link from "next/link";
import { Crown, BarChart3, FileText, Zap, ShieldCheck } from "lucide-react";

export const metadata = {
  title: "Dashboard - TurboDocs",
};

export default function DashboardPage() {
  // In production, check Supabase auth + plan type here.
  // For now, show the premium gate by default since dashboard is premium-only.
  const isPremium = false;

  if (!isPremium) {
    return (
      <div className="flex-1 flex items-center justify-center py-20 px-4">
        <div className="w-full max-w-lg text-center animate-fade-in">
          <div className="w-24 h-24 bg-gradient-to-br from-brand-100 to-accent-100 rounded-full flex items-center justify-center mx-auto mb-8">
            <Crown className="w-12 h-12 text-accent-600" />
          </div>
          <h1 className="text-3xl font-extrabold text-surface-900 mb-3">
            Dashboard is a Premium feature
          </h1>
          <p className="text-surface-500 mb-4 max-w-md mx-auto">
            Upgrade to Premium to unlock your personal dashboard with file history, 
            usage statistics, saved files, and cloud storage.
          </p>
          <div className="flex flex-col sm:flex-row gap-3 justify-center mb-8">
            <div className="flex items-center gap-2 text-sm text-surface-600">
              <BarChart3 className="w-4 h-4 text-brand-500" /> Usage statistics
            </div>
            <div className="flex items-center gap-2 text-sm text-surface-600">
              <FileText className="w-4 h-4 text-brand-500" /> File history
            </div>
            <div className="flex items-center gap-2 text-sm text-surface-600">
              <Zap className="w-4 h-4 text-brand-500" /> Faster processing
            </div>
          </div>
          <Link
            href="/pricing"
            className="inline-flex items-center gap-2 bg-gradient-to-r from-brand-600 to-accent-600 text-white px-8 py-4 rounded-full font-bold text-lg shadow-lg shadow-brand-500/20 hover:scale-105 transition-all"
          >
            <Crown className="w-5 h-5" />
            Upgrade to Premium — $2.99/mo
          </Link>
          <p className="text-sm text-surface-400 mt-4">
            Or continue using our{" "}
            <Link href="/" className="text-brand-600 font-medium hover:underline">
              free tools
            </Link>{" "}
            (10 uses per day, no account needed)
          </p>
        </div>
      </div>
    );
  }

  // Premium dashboard would render here
  return null;
}
