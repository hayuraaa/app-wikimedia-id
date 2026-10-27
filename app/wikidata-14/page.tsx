import type { Metadata } from "next";
import { Inter, JetBrains_Mono, Space_Grotesk } from "next/font/google";
import Wikidata14Client from "./Wikidata14Client";
import { FALLBACK_STATS, type WikidataStats } from "./data";
import { fetchWishes } from "./wish-api";

// Tipografi khusus halaman perayaan, sengaja berbeda dari situs utama
const display = Space_Grotesk({ subsets: ["latin"], variable: "--wd-display", weight: ["400", "500", "600", "700"] });
const body = Inter({ subsets: ["latin"], variable: "--wd-body", weight: ["400", "500", "600"] });
const mono = JetBrains_Mono({ subsets: ["latin"], variable: "--wd-mono", weight: ["400", "500", "700"] });

export const metadata: Metadata = {
  title: "14 Tahun Wikidata – Wikimedia Indonesia",
  description:
    "Rayakan ulang tahun ke-14 Wikidata pada 29 Oktober 2026 bersama Wikimedia Indonesia. Kenali Wikidata, lihat capaiannya, dan ikut melengkapi data tentang Indonesia.",
  openGraph: {
    title: "14 Tahun Wikidata – Menghubungkan Pengetahuan",
    description: "Rayakan ulang tahun ke-14 Wikidata bersama Wikimedia Indonesia.",
    url: "/wikidata-14",
  },
};

async function getStats(): Promise<WikidataStats> {
  try {
    const res = await fetch(
      "https://www.wikidata.org/w/api.php?action=query&meta=siteinfo&siprop=statistics&format=json",
      {
        headers: { "User-Agent": "WikimediaIndonesia/1.0 (https://wikimedia.or.id)" },
        next: { revalidate: 3600 },
      }
    );
    const s = (await res.json())?.query?.statistics;
    if (!s?.articles) return FALLBACK_STATS;
    return { articles: s.articles, edits: s.edits, users: s.users, activeusers: s.activeusers };
  } catch {
    return FALLBACK_STATS;
  }
}

export default async function Page() {
  const [stats, wishes] = await Promise.all([getStats(), fetchWishes()]);
  return (
    <div className={`${display.variable} ${body.variable} ${mono.variable}`}>
      <Wikidata14Client stats={stats} wishes={wishes} />
    </div>
  );
}
