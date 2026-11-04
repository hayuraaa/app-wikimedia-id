import type { Metadata } from "next";
import FaqClient from "@/app/faq/FaqClient";
import { languageAlternates } from "@/lib/i18n";

export const metadata: Metadata = {
  title: "FAQ – Wikimedia Indonesia",
  description:
    "Find answers to frequently asked questions about Wikimedia Indonesia, membership, and our programs.",
  alternates: languageAlternates("/faq", "en"),
};

export default function Page() {
  return <FaqClient locale="en" />;
}
