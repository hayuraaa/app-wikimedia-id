import type { Metadata } from "next";
import TentangClient from "@/app/tentang/TentangClient";
import { languageAlternates } from "@/lib/i18n";

export const metadata: Metadata = {
  title: "About Us – Wikimedia Indonesia",
  description:
    "Wikimedia Indonesia is a non-profit organization and local affiliate of the Wikimedia Foundation, dedicated to spreading free knowledge in Indonesia since 2008.",
  alternates: languageAlternates("/tentang", "en"),
};

export default function Page() {
  return <TentangClient locale="en" />;
}
