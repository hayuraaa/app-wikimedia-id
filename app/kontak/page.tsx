import type { Metadata } from "next";
import { languageAlternates } from "@/lib/i18n";
import KontakClient from "./KontakClient";

export const metadata: Metadata = {
  title: "Kontak | Wikimedia Indonesia",
  description: "Hubungi Wikimedia Indonesia — ada pertanyaan, saran, atau ingin berkolaborasi? Kami siap mendengar Anda.",
  alternates: languageAlternates("/kontak", "id"),
};

export default function KontakPage() {
  return <KontakClient />;
}
