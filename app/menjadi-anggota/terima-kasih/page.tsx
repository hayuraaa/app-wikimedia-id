import type { Metadata } from "next";
import PembayaranBerhasilClient from "./PembayaranBerhasilClient";

export const metadata: Metadata = {
  title: "Terima Kasih – Pembayaran Keanggotaan Berhasil | Wikimedia Indonesia",
  description:
    "Terima kasih telah membayar iuran keanggotaan Wikimedia Indonesia 2027.",
  robots: { index: false, follow: false },
};

export default function Page() {
  return <PembayaranBerhasilClient />;
}
