import type { Metadata } from "next";
import { languageAlternates } from "@/lib/i18n";
import MenjadiAnggotaClient from "./MenjadiAnggotaClient";

export const metadata: Metadata = {
  title: "Menjadi Anggota – Wikimedia Indonesia",
  description:
    "Bergabunglah dengan Wikimedia Indonesia. Informasi lengkap tentang syarat, biaya, dan cara pendaftaran keanggotaan Wikimedia Indonesia.",
  alternates: languageAlternates("/menjadi-anggota", "id"),
};

export default function Page() {
  return <MenjadiAnggotaClient />;
}