"use client";

import { useEffect } from "react";
import { create } from "zustand";
import { AlertCircle } from "lucide-react";

const useToastStore = create<{ msg: string | null; key: number; show: (m: string) => void; hide: () => void }>(
  (set) => ({
    msg: null,
    key: 0,
    show: (msg) => set((s) => ({ msg, key: s.key + 1 })),
    hide: () => set({ msg: null }),
  }),
);

export const toast = (msg: string) => useToastStore.getState().show(msg);

export function Toaster() {
  const { msg, key, hide } = useToastStore();
  useEffect(() => {
    if (!msg) return;
    const t = setTimeout(hide, 2600);
    return () => clearTimeout(t);
  }, [msg, key, hide]);
  if (!msg) return null;
  return (
    <div
      key={key}
      role="status"
      aria-live="polite"
      className="animate-toast-in fixed bottom-28 left-1/2 z-50 flex w-[min(92vw,380px)] -translate-x-1/2 items-center gap-2 rounded-xl border border-coral/40 bg-[#1d1214] px-4 py-3 text-sm shadow-2xl shadow-black/60"
    >
      <AlertCircle className="h-4 w-4 shrink-0 text-coral" />
      <span>{msg}</span>
    </div>
  );
}
