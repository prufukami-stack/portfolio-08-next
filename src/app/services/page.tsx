import type { Metadata } from "next";
import { ServicesContent } from "./ServicesContent";

export const metadata: Metadata = {
  title: "Services",
  description:
    "ライフプランニング、保険コンサルティング、相続・事業承継対策、資産運用アドバイスなど、深見浩士が提供するサービス一覧。",
};

export default function ServicesPage() {
  return <ServicesContent />;
}
