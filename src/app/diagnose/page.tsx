import type { Metadata } from "next";
import { DiagnoseView } from "@/views/DiagnoseView";

export const metadata: Metadata = { title: "핏 진단 · GripFit" };

export default function Page() {
  return <DiagnoseView />;
}
