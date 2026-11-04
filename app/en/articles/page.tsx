// Versi Inggris: memakai halaman Indonesia apa adanya (data API sama);
// teks antarmuka mengikuti bahasa dari URL. Canonical ke versi Indonesia
// karena isi kontennya sama.
import type { Metadata } from "next";
export { default } from "@/app/rubrik/page";

export const metadata: Metadata = {
  title: "Articles – Wikimedia Indonesia",
  description: "The latest articles from Wikimedia Indonesia.",
  alternates: { canonical: "/rubrik" },
};
