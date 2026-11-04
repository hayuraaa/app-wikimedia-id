// Beranda versi Inggris: memakai beranda Indonesia apa adanya (data API sama);
// teks antarmuka tiap bagian mengikuti bahasa dari URL.
import type { Metadata } from "next";
import { languageAlternates } from "@/lib/i18n";
export { default } from "@/app/page";

export const metadata: Metadata = {
  title: "Wikimedia Indonesia",
  description:
    "Wikimedia Indonesia is a non-profit organization dedicated to advancing the open knowledge movement in Indonesia.",
  alternates: languageAlternates("/", "en"),
};
