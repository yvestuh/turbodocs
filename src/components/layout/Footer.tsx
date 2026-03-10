import Link from "next/link";
import { Zap, Github, Twitter } from "lucide-react";

export function Footer() {
  return (
    <footer className="w-full bg-surface-900 text-surface-300 py-12 mt-auto">
      <div className="container mx-auto px-4 grid grid-cols-1 md:grid-cols-4 gap-8">
        <div className="space-y-4">
          <Link href="/" className="flex items-center gap-2">
            <div className="bg-gradient-to-br from-brand-500 to-accent-500 p-1 rounded-md">
              <Zap className="w-4 h-4 text-white" />
            </div>
            <span className="text-lg font-bold text-white">TurboDocs</span>
          </Link>
          <p className="text-sm text-surface-400 max-w-xs">
            The world's fastest, simplest, and most affordable platform for document processing.
          </p>
          <div className="flex gap-4">
            <a href="#" className="hover:text-white transition-colors"><Twitter className="w-5 h-5" /></a>
            <a href="#" className="hover:text-white transition-colors"><Github className="w-5 h-5" /></a>
          </div>
        </div>
        
        <div>
          <h3 className="font-semibold text-white mb-4">Core Tools</h3>
          <ul className="space-y-2 text-sm">
            <li><Link href="/merge-pdf" className="hover:text-brand-400 transition-colors">Merge PDF</Link></li>
            <li><Link href="/split-pdf" className="hover:text-brand-400 transition-colors">Split PDF</Link></li>
            <li><Link href="/compress-pdf" className="hover:text-brand-400 transition-colors">Compress PDF</Link></li>
            <li><Link href="/pdf-to-word" className="hover:text-brand-400 transition-colors">PDF to Word</Link></li>
          </ul>
        </div>

        <div>
          <h3 className="font-semibold text-white mb-4">Platform</h3>
          <ul className="space-y-2 text-sm">
            <li><Link href="/pricing" className="hover:text-brand-400 transition-colors">Pricing</Link></li>
            <li><Link href="/developer" className="hover:text-brand-400 transition-colors">Developer API</Link></li>
            <li><Link href="/affiliates" className="hover:text-brand-400 transition-colors">Affiliate Program</Link></li>
          </ul>
        </div>

        <div>
          <h3 className="font-semibold text-white mb-4">Legal</h3>
          <ul className="space-y-2 text-sm">
            <li><Link href="/terms" className="hover:text-brand-400 transition-colors">Terms of Service</Link></li>
            <li><Link href="/privacy" className="hover:text-brand-400 transition-colors">Privacy Policy</Link></li>
            <li><Link href="/security" className="hover:text-brand-400 transition-colors">Security</Link></li>
          </ul>
        </div>
      </div>
      <div className="container mx-auto px-4 mt-12 pt-8 border-t border-surface-800 text-sm text-center text-surface-500">
        © {new Date().getFullYear()} TurboDocs. All rights reserved.
      </div>
    </footer>
  );
}
