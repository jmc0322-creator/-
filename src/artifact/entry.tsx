/**
 * 단일 HTML 데모 빌드용 엔트리 (scripts/build-artifact.mjs).
 * Next.js 라우터 대신 해시(#diagnose 등)로 같은 5개 화면을 전환한다.
 */
import { StrictMode, useEffect, useState, type ReactNode } from "react";
import { createRoot } from "react-dom/client";
import { NavProvider, type AppPath, type NavApi } from "@/lib/nav";
import { AppShell } from "@/components/AppShell";
import { LandingView } from "@/views/LandingView";
import { DiagnoseView } from "@/views/DiagnoseView";
import { ResultView } from "@/views/ResultView";
import { CheckoutView } from "@/views/CheckoutView";
import { FeedbackView } from "@/views/FeedbackView";

const ROUTES: Record<AppPath, () => ReactNode> = {
  "/": () => <LandingView />,
  "/diagnose": () => <DiagnoseView />,
  "/result": () => <ResultView />,
  "/checkout": () => <CheckoutView />,
  "/feedback": () => <FeedbackView />,
};

const toHash = (p: AppPath) => (p === "/" ? "#home" : `#${p.slice(1)}`);
const fromHash = (): AppPath => {
  const p = `/${location.hash.replace(/^#/, "")}` as AppPath;
  return p in ROUTES && p !== "/home" ? p : "/";
};

const nav: NavApi = {
  push: (p) => {
    location.hash = toHash(p);
  },
  Link: ({ href, className, children }) => (
    <a href={toHash(href)} className={className}>
      {children}
    </a>
  ),
};

function App() {
  const [path, setPath] = useState<AppPath>(fromHash);
  useEffect(() => {
    const on = () => {
      setPath(fromHash());
      window.scrollTo({ top: 0 });
    };
    window.addEventListener("hashchange", on);
    return () => window.removeEventListener("hashchange", on);
  }, []);
  return (
    <NavProvider value={nav}>
      <AppShell>
        <div key={path}>{ROUTES[path]()}</div>
      </AppShell>
    </NavProvider>
  );
}

createRoot(document.getElementById("root")!).render(
  <StrictMode>
    <App />
  </StrictMode>,
);
