import type { Metadata } from "next";
import DonasiClient from "@/app/donasi/DonasiClient";
import { languageAlternates } from "@/lib/i18n";

export const metadata: Metadata = {
  title: "Donate – Wikimedia Indonesia",
  description:
    "Support Wikimedia Indonesia in spreading open knowledge to people all across Indonesia. Every donation matters.",
  alternates: languageAlternates("/donasi", "en"),
};

export default function Page() {
  return <DonasiClient locale="en" />;
}
