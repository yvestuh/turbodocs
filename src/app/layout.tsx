import type { Metadata } from "next";
import { Inter } from "next/font/google";
import { Header } from "@/components/layout/Header";
import { Footer } from "@/components/layout/Footer";
import { UsageProvider } from "@/hooks/useUsage";
import "./globals.css";

const inter = Inter({ subsets: ["latin"] });

export const metadata: Metadata = {
  title: "TurboDocs - Powerful Online Document Platform",
  description: "Merge, split, compress, and convert PDF documents in seconds. Fast, affordable, and secure.",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en">
      <body className={`${inter.className} min-h-screen flex flex-col`}>
        <UsageProvider>
          <Header />
          <main className="flex-1">
            {children}
          </main>
          <Footer />
        </UsageProvider>
      </body>
    </html>
  );
}
