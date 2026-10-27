// Ucapan ulang tahun Wikidata: tipe data dan sambungan ke API dashboard.
//
// API: https://dashboard.wikimedia.or.id/api/v1/ucapan (tabel ucapan_page)
//   GET  ?url=/wikidata-14&page=1&per_page=50  → { success, data: [...], meta: { current_page, last_page, total } }
//   POST { url, nama, pesan }                   → 201 { success, message, data } | 422/429 { success: false, message }
// Satu tabel dipakai bersama oleh semua halaman perayaan, dibedakan lewat kolom url.
// Ucapan tidak dimoderasi: begitu terkirim, langsung tampil di daftar.

const WISHES_API = "https://dashboard.wikimedia.or.id/api/v1/ucapan";
const PAGE_URL = "/wikidata-14";
const PER_PAGE = 50;

export const MESSAGE_MAX = 280;
export const ANONYMOUS = "Kawan Wiki";

export type Wish = {
  id: string;
  name: string;
  message: string;
  featured?: boolean;
};

export type WishPage = {
  wishes: Wish[];
  page: number;
  lastPage: number;
  total: number;
};

type WishInput = {
  name: string;
  message: string;
  website: string; // honeypot: harus kosong, diisi otomatis oleh bot
};

function toWish(raw: Record<string, unknown>): Wish {
  return {
    id: String(raw.id),
    name: String(raw.nama ?? "").trim() || ANONYMOUS,
    message: String(raw.pesan ?? ""),
    featured: Boolean(raw.unggulan),
  };
}

// Dipakai di server (halaman pertama, cache singkat) dan di browser (halaman berikutnya saat digulir)
export async function fetchWishes(page = 1): Promise<WishPage> {
  const empty: WishPage = { wishes: [], page: 1, lastPage: 1, total: 0 };
  try {
    const qs = new URLSearchParams({ url: PAGE_URL, page: String(page), per_page: String(PER_PAGE) });
    const res = await fetch(`${WISHES_API}?${qs}`, {
      headers: { Accept: "application/json" },
      next: { revalidate: 15 }, // cache singkat agar ucapan pengunjung lain cepat ikut tampil
    });
    const json = await res.json();
    if (!res.ok || !json.success || !Array.isArray(json.data)) return empty;
    return {
      wishes: json.data.map(toWish),
      page: json.meta?.current_page ?? page,
      lastPage: json.meta?.last_page ?? page,
      total: json.meta?.total ?? json.data.length,
    };
  } catch {
    return empty;
  }
}

type SubmitResult = { ok: boolean; message?: string; wish?: Wish };

export async function submitWish(input: WishInput): Promise<SubmitResult> {
  if (input.website) return { ok: true }; // bot: pura-pura berhasil, tapi tidak ditampilkan
  try {
    const res = await fetch(WISHES_API, {
      method: "POST",
      headers: { "Content-Type": "application/json", Accept: "application/json" },
      body: JSON.stringify({ url: PAGE_URL, nama: input.name, pesan: input.message }),
    });
    const json = await res.json().catch(() => ({}));
    const ok = res.ok && json.success !== false;
    const created = json.data && typeof json.data === "object" && !Array.isArray(json.data)
      ? toWish(json.data)
      : { id: `baru-${Date.now()}`, name: input.name, message: input.message };
    return { ok, message: json.message, wish: ok ? created : undefined };
  } catch {
    return { ok: false };
  }
}
