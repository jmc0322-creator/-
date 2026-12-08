"use client";

import { useEffect, type ReactNode } from "react";
import { rehydrateStore } from "@/lib/store";
import { TopNav } from "./TopNav";
import { Toaster } from "./Toast";

export function AppShell({ children }: { children: ReactNode }) {
  useEffect(() => {
    void rehydrateStore();
  }, []);
  return (
    <>
      <TopNav />
      <main>{children}</main>
      <Toaster />
    </>
  );
}
