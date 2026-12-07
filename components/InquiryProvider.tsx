"use client";

import {
  createContext,
  useCallback,
  useContext,
  useEffect,
  useMemo,
  useState,
  type ReactNode,
} from "react";
import type { InquiryItem } from "@/lib/inquiry";

const STORAGE_KEY = "oem-inquiry-v1";

type InquiryContextValue = {
  items: InquiryItem[];
  hydrated: boolean;
  addItem: (item: InquiryItem) => void;
  updateSizes: (slug: string, sizes: InquiryItem["sizes"]) => void;
  removeColor: (slug: string, color: string) => void;
  removeItem: (slug: string) => void;
  clear: () => void;
  totalQty: number;
};

const InquiryContext = createContext<InquiryContextValue | null>(null);

export function InquiryProvider({ children }: { children: ReactNode }) {
  const [items, setItems] = useState<InquiryItem[]>([]);
  const [hydrated, setHydrated] = useState(false);

  useEffect(() => {
    try {
      const stored = window.localStorage.getItem(STORAGE_KEY);
      if (stored) setItems(JSON.parse(stored) as InquiryItem[]);
    } catch {
      // ignore corrupted storage
    }
    setHydrated(true);
  }, []);

  useEffect(() => {
    if (!hydrated) return;
    try {
      window.localStorage.setItem(STORAGE_KEY, JSON.stringify(items));
    } catch {
      // storage full or unavailable — keep in-memory state
    }
  }, [items, hydrated]);

  const addItem = useCallback((item: InquiryItem) => {
    setItems((prev) => {
      const existing = prev.find((it) => it.slug === item.slug);
      if (!existing) return [...prev, item];
      return prev.map((it) => {
        if (it.slug !== item.slug) return it;
        const sizes = new Map(it.sizes.map((s) => [s.size, s.qty]));
        for (const s of item.sizes) {
          sizes.set(s.size, (sizes.get(s.size) ?? 0) + s.qty);
        }
        const colors = new Set([...(it.colors ?? []), ...(item.colors ?? [])]);
        return {
          ...it,
          sizes: [...sizes].map(([size, qty]) => ({ size, qty })),
          colors: colors.size ? [...colors] : undefined,
          note: item.note || it.note,
          personalization: item.personalization ?? it.personalization,
          roster: item.roster ?? it.roster,
        };
      });
    });
  }, []);

  const updateSizes = useCallback(
    (slug: string, sizes: InquiryItem["sizes"]) => {
      setItems((prev) =>
        prev.map((it) => (it.slug === slug ? { ...it, sizes } : it)),
      );
    },
    [],
  );

  const removeColor = useCallback((slug: string, color: string) => {
    setItems((prev) =>
      prev.map((it) =>
        it.slug === slug
          ? { ...it, colors: (it.colors ?? []).filter((c) => c !== color) }
          : it,
      ),
    );
  }, []);

  const removeItem = useCallback((slug: string) => {
    setItems((prev) => prev.filter((it) => it.slug !== slug));
  }, []);

  const clear = useCallback(() => setItems([]), []);

  const totalQty = useMemo(
    () =>
      items.reduce(
        (sum, it) =>
          sum + it.sizes.reduce((s, x) => s + (x.qty > 0 ? x.qty : 0), 0),
        0,
      ),
    [items],
  );

  const value = useMemo(
    () => ({
      items,
      hydrated,
      addItem,
      updateSizes,
      removeColor,
      removeItem,
      clear,
      totalQty,
    }),
    [items, hydrated, addItem, updateSizes, removeColor, removeItem, clear, totalQty],
  );

  return (
    <InquiryContext.Provider value={value}>{children}</InquiryContext.Provider>
  );
}

export function useInquiry(): InquiryContextValue {
  const ctx = useContext(InquiryContext);
  if (!ctx) throw new Error("useInquiry must be used inside InquiryProvider");
  return ctx;
}
