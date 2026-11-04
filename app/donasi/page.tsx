import type { Metadata } from "next";
import { languageAlternates } from "@/lib/i18n";
import DonasiClient from "./DonasiClient";

export const metadata: Metadata = {
  title: "Donasi – Wikimedia Indonesia",
  description:
    "Dukung Wikimedia Indonesia dalam menyebarluaskan pengetahuan terbuka untuk seluruh masyarakat Indonesia. Setiap donasi Anda sangat berarti.",
  alternates: languageAlternates("/donasi", "id"),
};

export default function Page() {
  return <DonasiClient />;
}