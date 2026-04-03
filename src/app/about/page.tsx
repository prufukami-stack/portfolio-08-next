import type { Metadata } from "next";
import { AboutContent } from "./AboutContent";

export const metadata: Metadata = {
  title: "About",
  description:
    "深見浩士のプロフィール。CFP®認定者、MDRT Lifetime Member。25年以上の業界経験で、保険・資産形成・相続対策をトータルサポート。",
};

export default function AboutPage() {
  return <AboutContent />;
}
