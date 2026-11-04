import type { Metadata } from "next";
import KontakClient from "@/app/kontak/KontakClient";
import { languageAlternates } from "@/lib/i18n";

export const metadata: Metadata = {
  title: "Contact | Wikimedia Indonesia",
  description: "Contact Wikimedia Indonesia. Have a question, a suggestion, or an idea for collaboration? We'd love to hear from you.",
  alternates: languageAlternates("/kontak", "en"),
};

export default function Page() {
  return <KontakClient locale="en" />;
}
