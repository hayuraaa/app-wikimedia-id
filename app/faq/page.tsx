import type { Metadata } from "next";
import { languageAlternates } from "@/lib/i18n";
import FaqClient from "./FaqClient";

export const metadata: Metadata = {
  title: "FAQ – Wikimedia Indonesia",
  description:
    "Temukan jawaban atas pertanyaan yang sering ditanyakan seputar Wikimedia Indonesia, keanggotaan, dan program-program kami.",
  alternates: languageAlternates("/faq", "id"),
};

export default function Page() {
  return <FaqClient />;
}