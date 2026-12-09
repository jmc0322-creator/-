"use client";

import { Package } from "lucide-react";
import { useGripFit } from "@/lib/store";
import { AppLink, type AppPath } from "@/lib/nav";
import { LogoMark, Wordmark } from "./Logo";

export function TopNav() {
  const kit = useGripFit((s) => s.kit);
  const orders = useGripFit((s) => s.orders);
  const diagnosis = useGripFit((s) => s.diagnosis);
  const hydrated = useGripFit((s) => s.hydrated);

  const kitHref: AppPath = kit.length
    ? "/checkout"
    : orders.length
      ? "/feedback"
      : diagnosis
        ? "/result"
        : "/diagnose";

  return (
    <header className="sticky top-0 z-30 border-b border-line/70 bg-bg/80 backdrop-blur-md">
      <div className="mx-auto flex h-14 max-w-5xl items-center justify-between px-4">
        <AppLink href="/" className="flex items-center gap-2.5 rounded-lg" aria-label="SHELLAB 쉘랩 홈">
          <LogoMark className="h-7 w-7 text-white" />
          <Wordmark withTagline />
        </AppLink>
        <AppLink
          href={kitHref}
          className="flex h-9 shrink-0 items-center gap-1.5 whitespace-nowrap rounded-full border border-line bg-surface px-3 text-[13px] font-medium sm:px-3.5 sm:text-sm transition hover:border-volt/50"
        >
          <Package className="h-4 w-4 text-volt" />
          내 체험 키트
          <span className="num rounded-full bg-volt/15 px-1.5 text-xs font-semibold text-volt">
            {hydrated ? kit.length : 0}
          </span>
        </AppLink>
      </div>
    </header>
  );
}
