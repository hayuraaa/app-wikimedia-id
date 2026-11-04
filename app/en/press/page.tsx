// Versi Inggris: memakai halaman Indonesia apa adanya (data API sama);
// teks antarmuka mengikuti bahasa dari URL. Canonical ke versi Indonesia
// karena isi kontennya sama.
import type { Metadata } from "next";
export { default } from "@/app/ruang-pers/page";

export const metadata: Metadata = {
  title: "Press Releases – Wikimedia Indonesia",
  description: "Official press releases from Wikimedia Indonesia.",
  alternates: { canonical: "/ruang-pers" },
};
