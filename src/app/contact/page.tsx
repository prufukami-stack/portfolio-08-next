import type { Metadata } from "next";
import { ContactContent } from "./ContactContent";

export const metadata: Metadata = {
  title: "Contact",
  description:
    "深見浩士へのお問い合わせ。初回相談無料。保険の見直し、資産形成、相続対策など、お気軽にご相談ください。",
};

export default function ContactPage() {
  return <ContactContent />;
}
