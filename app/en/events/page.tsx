// Versi Inggris: memakai halaman Indonesia apa adanya (data API sama);
// teks antarmuka mengikuti bahasa dari URL. Canonical ke versi Indonesia
// karena isi kontennya sama.
import type { Metadata } from "next";
export { default } from "@/app/acara/page";

export const metadata: Metadata = {
  title: "Events & Activities – Wikimedia Indonesia",
  description: "All Wikimedia Indonesia activities — past, ongoing, and upcoming.",
  alternates: { canonical: "/acara" },
};
