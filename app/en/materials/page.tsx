// Versi Inggris: memakai halaman Indonesia apa adanya (data API sama);
// teks antarmuka mengikuti bahasa dari URL. Canonical ke versi Indonesia
// karena isi kontennya sama.
import type { Metadata } from "next";
export { default } from "@/app/media/page";

export const metadata: Metadata = {
  title: "Materials – Wikimedia Indonesia",
  description: "Modules, training materials, and videos from Wikimedia Indonesia on education, culture, community, and data, science and technology.",
  alternates: { canonical: "/media" },
};
