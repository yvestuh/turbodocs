"use client";

import { createContext, useContext, useState, useEffect, ReactNode } from "react";

interface UsageContextType {
  usageCount: number;
  maxFreeUses: number;
  remaining: number;
  isLimitReached: boolean;
  incrementUsage: () => void;
}

const UsageContext = createContext<UsageContextType | undefined>(undefined);

const MAX_FREE_USES = 10;
const STORAGE_KEY = "turbodocs_usage";

function getStoredUsage(): { count: number; date: string } {
  if (typeof window === "undefined") return { count: 0, date: "" };
  try {
    const raw = localStorage.getItem(STORAGE_KEY);
    if (!raw) return { count: 0, date: new Date().toDateString() };
    return JSON.parse(raw);
  } catch {
    return { count: 0, date: new Date().toDateString() };
  }
}

export function UsageProvider({ children }: { children: ReactNode }) {
  const [usageCount, setUsageCount] = useState(0);
  const [mounted, setMounted] = useState(false);

  useEffect(() => {
    const stored = getStoredUsage();
    // Reset counter daily
    if (stored.date !== new Date().toDateString()) {
      localStorage.setItem(
        STORAGE_KEY,
        JSON.stringify({ count: 0, date: new Date().toDateString() })
      );
      setUsageCount(0);
    } else {
      setUsageCount(stored.count);
    }
    setMounted(true);
  }, []);

  const incrementUsage = () => {
    const newCount = usageCount + 1;
    setUsageCount(newCount);
    localStorage.setItem(
      STORAGE_KEY,
      JSON.stringify({ count: newCount, date: new Date().toDateString() })
    );
  };

  const remaining = Math.max(0, MAX_FREE_USES - usageCount);
  const isLimitReached = usageCount >= MAX_FREE_USES;

  return (
    <UsageContext.Provider
      value={{ usageCount, maxFreeUses: MAX_FREE_USES, remaining, isLimitReached, incrementUsage }}
    >
      {children}
    </UsageContext.Provider>
  );
}

export function useUsage() {
  const ctx = useContext(UsageContext);
  if (!ctx) throw new Error("useUsage must be used within UsageProvider");
  return ctx;
}
