// Versi Inggris: memakai halaman Indonesia apa adanya (data API sama);
// teks antarmuka mengikuti bahasa dari URL. Canonical ke versi Indonesia
// karena isi kontennya sama.
import type { Metadata } from "next";
export { default } from "@/app/karier/page";

export const metadata: Metadata = {
  title: "Careers – Wikimedia Indonesia",
  description: "The latest job openings at Wikimedia Indonesia.",
  alternates: { canonical: "/karier" },
};
