import type { Metadata } from "next";
import TentangClient from "./TentangClient";
import { languageAlternates } from "@/lib/i18n";

export const metadata: Metadata = {
  title: "Tentang Kami – Wikimedia Indonesia",
  description:
    "Wikimedia Indonesia adalah organisasi nirlaba mitra lokal Wikimedia Foundation yang berdedikasi menyebarluaskan pengetahuan bebas di Indonesia sejak 2008.",
  alternates: languageAlternates("/tentang", "id"),
};

export default function Page() {
  return <TentangClient />;
}
