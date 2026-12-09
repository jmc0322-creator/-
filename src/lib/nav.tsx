"use client";

import { createContext, useContext, type AnchorHTMLAttributes, type ReactNode } from "react";

export type AppPath = "/" | "/diagnose" | "/result" | "/checkout" | "/feedback";

export interface NavApi {
  push: (path: AppPath) => void;
  /** 렌더러별 링크 구현 (Next.js: next/link, 단일 파일 데모: 해시 링크) */
  Link: (props: { href: AppPath; className?: string; children: ReactNode }) => ReactNode;
}

const NavContext = createContext<NavApi | null>(null);

export const NavProvider = NavContext.Provider;

export function useNav(): NavApi {
  const nav = useContext(NavContext);
  if (!nav) throw new Error("NavProvider가 필요합니다");
  return nav;
}

export function AppLink({
  href,
  className,
  children,
}: { href: AppPath; children: ReactNode } & Pick<AnchorHTMLAttributes<HTMLAnchorElement>, "className">) {
  const { Link } = useNav();
  return <Link href={href} className={className}>{children}</Link>;
}
