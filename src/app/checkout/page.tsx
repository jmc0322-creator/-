import type { Metadata } from "next";
import { CheckoutView } from "@/views/CheckoutView";

export const metadata: Metadata = { title: "체험 세트 신청 · SHELLAB" };

export default function Page() {
  return <CheckoutView />;
}
