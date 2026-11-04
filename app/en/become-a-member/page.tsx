import type { Metadata } from "next";
import MenjadiAnggotaClient from "@/app/menjadi-anggota/MenjadiAnggotaClient";
import { languageAlternates } from "@/lib/i18n";

export const metadata: Metadata = {
  title: "Become a Member – Wikimedia Indonesia",
  description:
    "Join Wikimedia Indonesia. Everything you need to know about membership requirements, fees, and how to register.",
  alternates: languageAlternates("/menjadi-anggota", "en"),
};

export default function Page() {
  return <MenjadiAnggotaClient locale="en" />;
}
