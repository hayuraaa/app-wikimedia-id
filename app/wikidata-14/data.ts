// Data statis halaman /wikidata-14

export type WikidataStats = {
  articles: number;
  edits: number;
  users: number;
  activeusers: number;
};

// Cadangan bila API Wikidata gagal diakses (siteinfo, 26 Okt 2026)
export const FALLBACK_STATS: WikidataStats = {
  articles: 123758711,
  edits: 2560527600,
  users: 8149252,
  activeusers: 47559,
};

export const TIMELINE: { year: string; title: string; desc: string }[] = [
  {
    year: "2012",
    title: "Wikidata lahir",
    desc: "29 Oktober 2012, Wikimedia Deutschland meluncurkan Wikidata sebagai basis data bebas yang bisa disunting siapa saja.",
  },
  {
    year: "2013",
    title: "Satu pusat pranala antarbahasa",
    desc: "Pranala antarbahasa Wikipedia mulai diambil dari Wikidata, dan pernyataan (statement) mulai bisa ditambahkan pada item.",
  },
  {
    year: "2015",
    title: "Wikidata Query Service",
    desc: "Layanan kueri SPARQL diluncurkan sehingga siapa pun bisa menanyakan apa saja kepada seluruh isi Wikidata.",
  },
  {
    year: "2017",
    title: "WikidataCon pertama",
    desc: "Komunitas berkumpul di Berlin untuk WikidataCon perdana sekaligus merayakan ulang tahun ke-5.",
  },
  {
    year: "2018",
    title: "Data leksikografis",
    desc: "Leksem hadir: kata, bentuk, dan maknanya kini bisa dicatat sebagai data terstruktur, termasuk bahasa daerah.",
  },
  // TODO: tambahkan tonggak Wikimedia Indonesia di sini
  {
    year: "2026",
    title: "14 tahun",
    desc: "Lebih dari 120 juta entitas data, disunting oleh puluhan ribu sukarelawan setiap bulannya.",
  },
];
