// Versi Inggris: memakai halaman Indonesia apa adanya (data API sama);
// teks antarmuka mengikuti bahasa dari URL. Canonical ke versi Indonesia
// karena isi kontennya sama.
import type { Metadata } from "next";
export { default } from "@/app/laporan-tahunan/page";

export const metadata: Metadata = {
  title: "Annual Reports – Wikimedia Indonesia",
  description: "Wikimedia Indonesia's annual reports summarizing our programs, activities, and achievements each year.",
  alternates: { canonical: "/laporan-tahunan" },
};
