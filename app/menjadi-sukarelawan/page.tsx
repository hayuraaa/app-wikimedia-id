import type { Metadata } from "next";
import { languageAlternates } from "@/lib/i18n";
import MenjadiSukarelawanClient from "./MenjadiSukarelawanClient";

export const metadata: Metadata = {
  title: "Menjadi Sukarelawan Wikimedia – Wikimedia Indonesia",
  description:
    "Bergabunglah sebagai sukarelawan Wikimedia dan ikut berkontribusi dalam gerakan membebaskan pengetahuan untuk semua orang. Temukan proyek Wikimedia yang paling sesuai dengan minat Anda.",
  alternates: languageAlternates("/menjadi-sukarelawan", "id"),
};

export default function Page() {
  return <MenjadiSukarelawanClient />;
}
