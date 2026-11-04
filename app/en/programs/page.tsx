import type { Metadata } from "next";
import ProgramClient from "@/app/program/ProgramClient";
import { languageAlternates } from "@/lib/i18n";

export const metadata: Metadata = {
  title: "Programs – Wikimedia Indonesia",
  description:
    "Explore Wikimedia Indonesia's programs: Education; Data, Science and Technology; Culture; and Community, spreading free knowledge across Indonesia.",
  alternates: languageAlternates("/program", "en"),
};

export default function Page() {
  return <ProgramClient locale="en" />;
}
