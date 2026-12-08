import type { Metadata } from "next";
import { FeedbackView } from "@/views/FeedbackView";

export const metadata: Metadata = { title: "신청 내역 · 그립 평가 · GripFit" };

export default function Page() {
  return <FeedbackView />;
}
