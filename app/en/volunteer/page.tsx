import type { Metadata } from "next";
import MenjadiSukarelawanClient from "@/app/menjadi-sukarelawan/MenjadiSukarelawanClient";
import { languageAlternates } from "@/lib/i18n";

export const metadata: Metadata = {
  title: "Become a Wikimedia Volunteer – Wikimedia Indonesia",
  description:
    "Join as a Wikimedia volunteer and help set knowledge free for everyone. Find the Wikimedia project that best matches your interests.",
  alternates: languageAlternates("/menjadi-sukarelawan", "en"),
};

export default function Page() {
  return <MenjadiSukarelawanClient locale="en" />;
}
