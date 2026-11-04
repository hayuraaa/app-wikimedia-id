// Dukungan dua bahasa (Indonesia & Inggris).
// Bahasa Indonesia tetap di URL utama tanpa awalan, bahasa Inggris di bawah /en.
// Halaman statis diterjemahkan penuh. Halaman berbasis API hanya diterjemahkan
// teks antarmukanya; data dari API (judul, isi artikel, dll.) tetap apa adanya.

import type { Metadata } from "next";

export type Locale = "id" | "en";

export const LOCALES: Locale[] = ["id", "en"];

// Halaman statis yang isinya diterjemahkan penuh: [Indonesia, Inggris].
// Dipakai juga untuk hreflang dan sitemap.
export const ROUTE_PAIRS: [id: string, en: string][] = [
  ["/", "/en"],
  ["/tentang", "/en/about"],
  ["/program", "/en/programs"],
  ["/donasi", "/en/donate"],
  ["/kontak", "/en/contact"],
  ["/faq", "/en/faq"],
  ["/menjadi-anggota", "/en/become-a-member"],
  ["/menjadi-sukarelawan", "/en/volunteer"],
];

// Halaman berbasis API: hanya antarmukanya yang diterjemahkan. Awalan ini juga
// berlaku untuk sub-path (mis. /acara/slug ↔ /en/events/slug). Urutan penting:
// awalan yang lebih panjang harus di atas.
export const CONTENT_PREFIXES: [id: string, en: string][] = [
  ["/rubrik/kategori", "/en/articles/category"],
  ["/rubrik/author", "/en/articles/author"],
  ["/rubrik", "/en/articles"],
  ["/acara", "/en/events"],
  ["/ruang-pers", "/en/press"],
  ["/karier", "/en/careers"],
  ["/media", "/en/materials"],
  ["/laporan-tahunan", "/en/annual-reports"],
  ["/cari", "/en/search"],
];

export function localeFromPath(pathname: string | null | undefined): Locale {
  return pathname === "/en" || pathname?.startsWith("/en/") ? "en" : "id";
}

// Padanan path di bahasa tujuan, atau null jika tidak ada.
function mapPath(path: string, from: Locale, to: Locale): string | null {
  const side = (pair: [string, string], l: Locale) => (l === "id" ? pair[0] : pair[1]);
  const exact = ROUTE_PAIRS.find((p) => side(p, from) === path);
  if (exact) return side(exact, to);
  for (const p of CONTENT_PREFIXES) {
    const prefix = side(p, from);
    if (path === prefix || path.startsWith(`${prefix}/`)) return side(p, to) + path.slice(prefix.length);
  }
  return null;
}

// Path padanan untuk tombol ganti bahasa. Halaman tanpa padanan diarahkan ke beranda bahasa tujuan.
export function translatePath(pathname: string, target: Locale): string {
  const from = localeFromPath(pathname);
  if (from === target) return pathname;
  return mapPath(pathname, from, target) ?? (target === "id" ? "/" : "/en");
}

// Ubah tautan internal Indonesia (mis. "/acara/slug?x=1#a") ke versi bahasa `locale`.
// Tautan tanpa padanan Inggris dibiarkan apa adanya.
export function localizeHref(href: string, locale: Locale): string {
  if (locale === "id" || !href.startsWith("/")) return href;
  const i = href.search(/[?#]/);
  const path = i === -1 ? href : href.slice(0, i);
  const rest = i === -1 ? "" : href.slice(i);
  const mapped = mapPath(path, "id", "en");
  return mapped ? mapped + rest : href;
}

// Path versi Inggris dari sebuah halaman statis Indonesia, atau null jika belum ada.
export function englishPathOf(idPath: string): string | null {
  return ROUTE_PAIRS.find(([id]) => id === idPath)?.[1] ?? null;
}

// Metadata `alternates` (canonical + hreflang) untuk halaman statis yang punya dua versi.
export function languageAlternates(idPath: string, locale: Locale): Metadata["alternates"] {
  const enPath = englishPathOf(idPath);
  if (!enPath) return { canonical: idPath };
  return {
    canonical: locale === "en" ? enPath : idPath,
    languages: { id: idPath, en: enPath, "x-default": idPath },
  };
}

// Format tanggal sesuai bahasa
export const dateLocale = (locale: Locale) => (locale === "en" ? "en-GB" : "id-ID");
