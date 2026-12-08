"use client";

import Link from "next/link";
import { useRouter } from "next/navigation";
import { useMemo, type ReactNode } from "react";
import { NavProvider, type NavApi } from "@/lib/nav";
import { AppShell } from "@/components/AppShell";

function NextLink({ href, className, children }: Parameters<NavApi["Link"]>[0]) {
  return (
    <Link href={href} className={className}>
      {children}
    </Link>
  );
}

export function Providers({ children }: { children: ReactNode }) {
  const router = useRouter();
  const nav = useMemo<NavApi>(() => ({ push: (p) => router.push(p), Link: NextLink }), [router]);
  return (
    <NavProvider value={nav}>
      <AppShell>{children}</AppShell>
    </NavProvider>
  );
}
