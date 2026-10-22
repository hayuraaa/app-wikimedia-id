import type { Metadata } from "next";
import MediaClient from "../media/MediaClient";

export const metadata: Metadata = {
  title: "Laporan Tahunan – Wikimedia Indonesia",
  description:
    "Kumpulan laporan tahunan Wikimedia Indonesia yang merangkum program, kegiatan, dan capaian setiap tahunnya.",
};

export default function Page() {
  return (
    <MediaClient
      kategori="laporan_tahunan"
      title="Laporan Tahunan"
      breadcrumb="Laporan Tahunan"
      itemLabel="laporan"
    />
  );
}
