import type { Metadata } from "next";
import { ResultView } from "@/views/ResultView";

export const metadata: Metadata = { title: "추천 결과 · SHELLAB" };

export default function Page() {
  return <ResultView />;
}
