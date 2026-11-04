import type { Metadata } from "next";
import { languageAlternates } from "@/lib/i18n";
import ProgramClient from "./ProgramClient";

export const metadata: Metadata = {
  title: "Program – Wikimedia Indonesia",
  description:
    "Mengenal program-program Wikimedia Indonesia: Pendidikan, Data, Sains dan Teknologi, Kebudayaan, dan Komunitas untuk menyebarluaskan pengetahuan bebas di Indonesia.",
  alternates: languageAlternates("/program", "id"),
};

export default function Page() {
  return <ProgramClient />;
}