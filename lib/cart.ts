"use client";

import { create } from "zustand";
import { createJSONStorage, persist } from "zustand/middleware";

export type CartLine = {
  slug: string;
  name: string;
  collection: string;
  price: number;
  image: string;
  size?: string;
  qty: number;
};

type NewLine = Omit<CartLine, "qty"> & { qty?: number };

type CartState = {
  lines: CartLine[];
  isOpen: boolean;
  hydrated: boolean;
  add: (line: NewLine) => void;
  remove: (slug: string, size?: string) => void;
  setQty: (slug: string, size: string | undefined, qty: number) => void;
  clear: () => void;
  open: () => void;
  close: () => void;
  toggle: () => void;
};

const sameLine = (a: CartLine, slug: string, size?: string) =>
  a.slug === slug && (a.size ?? "") === (size ?? "");

export const useCart = create<CartState>()(
  persist(
    (set) => ({
      lines: [],
      isOpen: false,
      hydrated: false,
      add: (line) =>
        set((s) => {
          const qty = line.qty ?? 1;
          const existing = s.lines.find((l) => sameLine(l, line.slug, line.size));
          const lines = existing
            ? s.lines.map((l) =>
                sameLine(l, line.slug, line.size) ? { ...l, qty: l.qty + qty } : l,
              )
            : [...s.lines, { ...line, qty }];
          return { lines, isOpen: true };
        }),
      remove: (slug, size) =>
        set((s) => ({ lines: s.lines.filter((l) => !sameLine(l, slug, size)) })),
      setQty: (slug, size, qty) =>
        set((s) => ({
          lines: s.lines
            .map((l) => (sameLine(l, slug, size) ? { ...l, qty: Math.max(0, qty) } : l))
            .filter((l) => l.qty > 0),
        })),
      clear: () => set({ lines: [] }),
      open: () => set({ isOpen: true }),
      close: () => set({ isOpen: false }),
      toggle: () => set((s) => ({ isOpen: !s.isOpen })),
    }),
    {
      name: "solenne-bag",
      version: 1,
      storage: createJSONStorage(() => localStorage),
      partialize: (s) => ({ lines: s.lines }),
      onRehydrateStorage: () => () => {
        useCart.setState({ hydrated: true });
      },
    },
  ),
);

export const cartCount = (lines: CartLine[]) => lines.reduce((n, l) => n + l.qty, 0);
export const cartSubtotal = (lines: CartLine[]) =>
  lines.reduce((sum, l) => sum + l.price * l.qty, 0);
