"use client";

import { ArrowRight } from "lucide-react";
import { AppLink, type AppPath } from "@/lib/nav";

export function PageLoading() {
  return (
    <div className="mx-auto max-w-5xl px-4 pt-8" aria-busy="true">
      <div className="h-24 animate-pulse rounded-2xl bg-surface" />
      <div className="mt-6 grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
        {[0, 1, 2].map((i) => (
          <div key={i} className="h-96 animate-pulse rounded-2xl bg-surface" />
        ))}
      </div>
    </div>
  );
}

export function EmptyState({ title, desc, cta, href }: { title: string; desc: string; cta: string; href: AppPath }) {
  return (
    <div className="mx-auto flex max-w-md flex-col items-center px-4 pt-24 text-center">
      <h1 className="text-xl font-bold">{title}</h1>
      <p className="mt-2 text-sm text-muted">{desc}</p>
      <AppLink
        href={href}
        className="mt-6 inline-flex h-12 items-center gap-1.5 rounded-2xl bg-volt px-6 text-sm font-bold text-black"
      >
        {cta} <ArrowRight className="h-4 w-4" />
      </AppLink>
    </div>
  );
}
