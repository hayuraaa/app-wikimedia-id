"use client";

import { useEffect, useRef, useState } from "react";
import Link from "next/link";
import { type WikidataStats } from "./data";
import { type WishPage } from "./wish-api";
import Wishes from "./Wishes";
import { BLUE, BLUE_LIGHT, GREEN, GREEN_LIGHT, LIGHT_COLORS, NAVY, NAVY_DEEP, RED, RED_LIGHT, WD_COLORS } from "./theme";
import Timeline from "./Timeline";
import CursorGraph from "./CursorGraph";

// ─── Helpers ──────────────────────────────────────────────────────────────────

function formatBig(n: number) {
  if (n >= 1e9) return `${(n / 1e9).toLocaleString("id-ID", { maximumFractionDigits: 2 })} miliar`;
  if (n >= 1e6) return `${(n / 1e6).toLocaleString("id-ID", { maximumFractionDigits: 1 })} juta`;
  return Math.round(n).toLocaleString("id-ID");
}

const formatFull = (n: number) => Math.round(n).toLocaleString("id-ID");

// Garis-garis ala logo Wikidata
const BARCODE: [number, string][] = [
  [6, RED], [3, RED], [9, RED], [3, GREEN], [6, GREEN], [3, BLUE], [9, BLUE], [3, BLUE], [6, BLUE],
];

function Barcode({ height = 18 }: { height?: number }) {
  return (
    <div aria-hidden className="wd14-barcode" style={{ height }}>
      {BARCODE.map(([w, c], i) => (
        <span key={i} style={{ width: w, backgroundColor: c }} />
      ))}
    </div>
  );
}

function SectionLabel({ no, children }: { no: string; children: React.ReactNode }) {
  return (
    <div className="wd14-label-row wd14-reveal">
      <span className="wd14-label-no">{no}</span>
      <span className="wd14-mono wd14-label-text">{children}</span>
      <span className="wd14-label-line" />
    </div>
  );
}

// ─── Hero: angka 14 dari simpul & garis ───────────────────────────────────────

const NODES: Record<string, [number, number, string]> = {
  a: [40, 62, RED], b: [100, 20, RED], m: [100, 110, GREEN], c: [100, 200, RED], d: [56, 200, BLUE], e: [144, 200, BLUE],
  f: [244, 20, GREEN], g: [176, 140, BLUE], j: [244, 140, RED], h: [290, 140, GREEN], i: [244, 200, BLUE],
};
const EDGES = ["ab", "bm", "mc", "dc", "ce", "fg", "gj", "jh", "fj", "ji", "mg"];
const NODE_LABELS: [string, string][] = [["b", "Q14"], ["m", "P31"], ["j", "P571"]];

function GraphFourteen() {
  return (
    <svg viewBox="0 0 330 230" role="img" aria-label="Angka 14 tersusun dari simpul dan garis seperti graf data" className="wd14-fourteen">
      {EDGES.map((e, i) => {
        const [x1, y1] = NODES[e[0]];
        const [x2, y2] = NODES[e[1]];
        const dashed = e === "mg";
        return (
          <path
            key={e}
            d={`M${x1} ${y1} L${x2} ${y2}`}
            pathLength={1}
            className="wd14-edge"
            style={{ animationDelay: `${0.15 + i * 0.12}s` }}
            stroke={dashed ? "rgba(255,255,255,0.3)" : "rgba(255,255,255,0.9)"}
            strokeWidth={dashed ? 1.2 : 4.5}
            strokeLinecap="round"
            fill="none"
          />
        );
      })}
      {Object.entries(NODES).map(([k, [x, y, c]], i) => (
        <g key={k} className="wd14-node" style={{ animationDelay: `${0.3 + i * 0.09}s`, transformOrigin: `${x}px ${y}px` }}>
          <circle cx={x} cy={y} r={11} fill={NAVY_DEEP} stroke={c} strokeWidth={4} />
          <circle cx={x} cy={y} r={4} fill={c} />
        </g>
      ))}
      {NODE_LABELS.map(([k, t]) => {
        const [x, y] = NODES[k];
        return (
          <text key={k} x={x + 16} y={y - 12} fill="rgba(255,255,255,0.55)" fontSize="10" fontFamily="var(--wd-mono)" className="wd14-node-label">
            {t}
          </text>
        );
      })}
    </svg>
  );
}

// ─── Angka berhitung naik ─────────────────────────────────────────────────────

function CountUp({ value, format = formatBig }: { value: number; format?: (n: number) => string }) {
  const ref = useRef<HTMLSpanElement>(null);

  // Animasi langsung ke DOM; teks awal dari server tetap angka akhir
  useEffect(() => {
    const el = ref.current;
    if (!el || window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;
    el.textContent = format(0);
    let raf = 0;
    const obs = new IntersectionObserver(([entry]) => {
      if (!entry.isIntersecting) return;
      obs.disconnect();
      const start = performance.now();
      const step = (now: number) => {
        const p = Math.min(1, (now - start) / 1800);
        el.textContent = format(value * (1 - Math.pow(1 - p, 4)));
        if (p < 1) raf = requestAnimationFrame(step);
      };
      raf = requestAnimationFrame(step);
    }, { threshold: 0.4 });
    obs.observe(el);
    return () => { obs.disconnect(); cancelAnimationFrame(raf); el.textContent = format(value); };
  }, [value, format]);

  return <span ref={ref}>{format(value)}</span>;
}

// ─── Anatomi pernyataan ───────────────────────────────────────────────────────

// Contoh-contoh pernyataan; semua diperiksa ke Wikidata (Okt 2026)
type Example = {
  name: string;
  kind: string;
  item: { id: string; label: string };
  prop: { id: string; label: string };
  value: { id?: string; label: string };
  valueText: string;
  chain: { id: string; label: string }[];
  chainText: string;
};

const EXAMPLES: Example[] = [
  {
    name: "Candi Borobudur",
    kind: "item",
    item: { id: "Q42798", label: "Candi Borobudur" },
    prop: { id: "P131", label: "terletak di" },
    value: { id: "Q10621", label: "Magelang" },
    valueText: "Isi keterangannya. Di sini nilainya adalah item lain, yaitu Magelang, sehingga dua item saling terhubung. Ditambah referensi agar asal datanya bisa diperiksa.",
    chain: [
      { id: "Q42798", label: "Candi Borobudur" },
      { id: "Q10621", label: "Magelang" },
      { id: "Q3557", label: "Jawa Tengah" },
      { id: "Q252", label: "Indonesia" },
    ],
    chainText: "Karena nilainya juga sebuah item, setiap pernyataan menjadi jembatan ke pengetahuan berikutnya. Dari satu candi, kita bisa berjalan ke kabupaten, provinsi, hingga negara, dan terus bercabang tanpa ujung.",
  },
  {
    name: "Rendang",
    kind: "item",
    item: { id: "Q1520293", label: "Rendang" },
    prop: { id: "P495", label: "negara asal" },
    value: { id: "Q252", label: "Indonesia" },
    valueText: "Nilainya adalah item Indonesia (Q252). Item yang sama dirujuk oleh ratusan ribu item lain, dari makanan, tokoh, hingga desa, sehingga semuanya bisa ditemukan lewat satu titik.",
    chain: [
      { id: "Q1520293", label: "Rendang" },
      { id: "Q2772", label: "Sumatera Barat" },
      { id: "Q252", label: "Indonesia" },
    ],
    chainText: "Rendang juga tercatat berasal dari Sumatera Barat. Dengan begitu, mesin bisa menjawab pertanyaan seperti “makanan apa saja yang berasal dari Sumatera Barat?” tanpa membaca satu artikel pun.",
  },
  {
    name: "B. J. Habibie",
    kind: "item",
    item: { id: "Q76156", label: "B. J. Habibie" },
    prop: { id: "P19", label: "tempat lahir" },
    value: { id: "Q14636", label: "Parepare" },
    valueText: "Nilainya adalah item kota Parepare. Karena Parepare punya itemnya sendiri, kita bisa tahu letak, penduduk, dan tokoh lain yang juga lahir di kota itu.",
    chain: [
      { id: "Q76156", label: "B. J. Habibie" },
      { id: "Q14636", label: "Parepare" },
      { id: "Q5078", label: "Sulawesi Selatan" },
      { id: "Q252", label: "Indonesia" },
    ],
    chainText: "Dari seorang tokoh, rantai ini bergerak ke kota kelahirannya, provinsinya, lalu negaranya. Rantai yang sama bisa dipakai untuk mencari semua tokoh yang lahir di Sulawesi Selatan.",
  },
  {
    name: "Kartini",
    kind: "tanggal",
    item: { id: "Q1373764", label: "Kartini" },
    prop: { id: "P569", label: "tanggal lahir" },
    value: { label: "21 April 1879" },
    valueText: "Nilai tidak selalu berupa item. Di sini nilainya sebuah tanggal, lengkap dengan tingkat ketelitiannya: hari, bulan, tahun, atau bahkan hanya abad, jika sumbernya tidak lebih rinci.",
    chain: [
      { id: "Q1373764", label: "Kartini" },
      { id: "Q2662601", label: "Jepara" },
      { id: "Q10615", label: "Kabupaten Jepara" },
      { id: "Q3557", label: "Jawa Tengah" },
      { id: "Q252", label: "Indonesia" },
    ],
    chainText: "Pernyataan lain pada item yang sama, yaitu tempat lahir, membuka jalan dari Kartini ke Jepara hingga Indonesia. Satu item bisa memiliki ratusan pernyataan seperti ini.",
  },
  {
    name: "Gunung Rinjani",
    kind: "angka",
    item: { id: "Q847323", label: "Gunung Rinjani" },
    prop: { id: "P2044", label: "ketinggian" },
    value: { label: "3.726 meter" },
    valueText: "Nilainya berupa angka beserta satuannya. Satuan “meter” pun adalah item (Q11573), sehingga mesin bisa mengonversi dan membandingkan tinggi gunung di seluruh dunia secara otomatis.",
    chain: [
      { id: "Q847323", label: "Gunung Rinjani" },
      { id: "Q14115", label: "Lombok Timur" },
      { id: "Q5062", label: "Nusa Tenggara Barat" },
      { id: "Q252", label: "Indonesia" },
    ],
    chainText: "Lewat pernyataan lokasinya, Rinjani terhubung ke Lombok Timur, Nusa Tenggara Barat, dan Indonesia. Gabungkan dengan data ketinggian, maka daftar gunung tertinggi di setiap provinsi bisa disusun dalam hitungan detik.",
  },
];

const PART_TEXT = {
  item: "Hal yang sedang dibicarakan: benda, tokoh, tempat, atau gagasan. Setiap item punya nomor unik berawalan Q, sama di semua bahasa.",
  prop: "Jenis keterangan atau hubungan yang ingin dicatat. Nomornya berawalan P, misalnya tanggal lahir, ketinggian, atau lokasi.",
};

function Anatomy() {
  const [index, setIndex] = useState(0);
  const [active, setActive] = useState<"item" | "prop" | "value">("item");
  const ex = EXAMPLES[index];

  const parts = [
    { key: "item" as const, tag: "Item", label: ex.item.label, id: ex.item.id, color: RED_LIGHT, text: PART_TEXT.item },
    { key: "prop" as const, tag: "Properti", label: ex.prop.label, id: ex.prop.id, color: GREEN_LIGHT, text: PART_TEXT.prop },
    { key: "value" as const, tag: "Nilai", label: ex.value.label, id: ex.value.id ?? ex.kind, color: BLUE_LIGHT, text: ex.valueText },
  ];

  return (
    <div className="wd14-anatomy wd14-reveal">
      <div className="wd14-mono wd14-anatomy-title">Anatomi sebuah pernyataan</div>

      <div key={index} className="wd14-fade">
        <div className="wd14-anatomy-row">
          {parts.map((a, i) => (
            <div key={a.key} style={{ display: "contents" }}>
              <button
                type="button"
                className={`wd14-part${active === a.key ? " is-active" : ""}`}
                style={{ "--c": a.color } as React.CSSProperties}
                onMouseEnter={() => setActive(a.key)}
                onFocus={() => setActive(a.key)}
                onClick={() => setActive(a.key)}
                aria-pressed={active === a.key}
              >
                <span className="wd14-mono wd14-part-tag">{a.tag}</span>
                <span className="wd14-part-value">{a.label}</span>
                <span className="wd14-mono wd14-part-id">{a.id}</span>
              </button>
              {i < parts.length - 1 && <span aria-hidden className="wd14-part-arrow">→</span>}
            </div>
          ))}
        </div>
        <div className="wd14-anatomy-explain">
          {parts.map((a) => (
            <p key={a.key} className={active === a.key ? "is-active" : ""} style={{ "--c": a.color } as React.CSSProperties}>
              <strong>{a.tag}.</strong> {a.text}
            </p>
          ))}
        </div>

        <div className="wd14-chain">
          <div className="wd14-chain-track">
            {ex.chain.map((c, i) => (
              <div key={c.id} style={{ display: "contents" }}>
                <a href={`https://www.wikidata.org/wiki/${c.id}`} target="_blank" rel="noopener noreferrer" className="wd14-chain-node" style={{ "--c": LIGHT_COLORS[i % 3] } as React.CSSProperties}>
                  <span className="wd14-chain-dot" />
                  <span>{c.label}</span>
                  <span className="wd14-mono">{c.id}</span>
                </a>
                {i < ex.chain.length - 1 && <span aria-hidden className="wd14-chain-link" />}
              </div>
            ))}
          </div>
          <p>{ex.chainText}</p>
        </div>
      </div>

      <div className="wd14-anatomy-nav">
        <span className="wd14-mono" aria-live="polite">Contoh {String(index + 1).padStart(2, "0")} / {String(EXAMPLES.length).padStart(2, "0")} · {ex.name}</span>
        <div style={{ display: "flex", gap: "8px" }}>
          <button type="button" className="wd14-round" aria-label="Contoh sebelumnya" onClick={() => setIndex((index - 1 + EXAMPLES.length) % EXAMPLES.length)}>←</button>
          <button type="button" className="wd14-round" aria-label="Contoh berikutnya" onClick={() => setIndex((index + 1) % EXAMPLES.length)}>→</button>
        </div>
      </div>
    </div>
  );
}

// ─── Ikon pilar ───────────────────────────────────────────────────────────────

function PillarIcon({ kind, color }: { kind: string; color: string }) {
  const common = { width: 40, height: 40, viewBox: "0 0 40 40", fill: "none", stroke: color, strokeWidth: 2, strokeLinecap: "round" as const, strokeLinejoin: "round" as const, "aria-hidden": true };
  if (kind === "free") {
    return (
      <svg {...common}>
        <circle cx="20" cy="20" r="15" />
        <path d="M24.5 15.5a6 6 0 1 0 0 9" />
      </svg>
    );
  }
  if (kind === "lang") {
    return (
      <svg {...common}>
        <path d="M6 10h16M14 6v4M9.5 10c1.2 5 4.3 8.6 8.5 10.5M18.5 10c-1.2 5-4.6 9-9.5 11" />
        <path d="M21 34l6-14 6 14M23.4 28.5h7.2" />
      </svg>
    );
  }
  return (
    <svg {...common}>
      <circle cx="9" cy="28" r="4" />
      <circle cx="20" cy="10" r="4" />
      <circle cx="31" cy="27" r="4" />
      <path d="M11.5 24.7L17.8 13.4M22.4 13.3L28.7 23.8M13 28h14" />
    </svg>
  );
}

const PILLARS = [
  { kind: "free", title: "Bebas untuk siapa saja", text: "Seluruh data Wikidata dirilis dengan lisensi CC0. Boleh disalin, diolah, dan dipakai untuk keperluan apa pun, tanpa perlu meminta izin." },
  { kind: "lang", title: "Satu data, ratusan bahasa", text: "Nomor Q tidak bergantung pada bahasa. Labelnya bisa ditulis dalam bahasa Indonesia, Jawa, Sunda, Bali, dan ratusan bahasa lain, tanpa mengubah datanya." },
  { kind: "link", title: "Dibaca manusia & mesin", text: "Data yang sama dipakai oleh infobox Wikipedia, mesin pencari, asisten suara, aplikasi, hingga peneliti. Sekali diperbaiki, manfaatnya menyebar ke mana-mana." },
];

// ─── Bagikan ──────────────────────────────────────────────────────────────────

const SHARE_TEXT = "Wikidata berulang tahun ke-14! Yuk kenali basis pengetahuan bebas ini bersama Wikimedia Indonesia.";

const SHARE_TARGETS = [
  {
    name: "X",
    color: "#ffffff",
    href: "https://twitter.com/intent/tweet?text={text}&url={url}",
    path: "M18.244 2.25h3.308l-7.227 8.26 8.502 11.24H16.17l-5.214-6.817L4.99 21.75H1.68l7.73-8.835L1.254 2.25H8.08l4.713 6.231zm-1.161 17.52h1.833L7.084 4.126H5.117z",
  },
  {
    name: "Facebook",
    color: "#1877F2",
    href: "https://www.facebook.com/sharer/sharer.php?u={url}",
    path: "M24 12.073C24 5.405 18.627 0 12 0S0 5.405 0 12.073C0 18.1 4.388 23.094 10.125 24v-8.437H7.078v-3.49h3.047V9.43c0-3.007 1.792-4.669 4.533-4.669 1.312 0 2.686.235 2.686.235v2.953H15.83c-1.491 0-1.956.925-1.956 1.874v2.25h3.328l-.532 3.49h-2.796V24C19.612 23.094 24 18.1 24 12.073z",
  },
  {
    name: "WhatsApp",
    color: "#25D366",
    href: "https://wa.me/?text={text}%20{url}",
    path: "M12 2a10 10 0 0 0-8.66 15l-1.3 4.76 4.88-1.28A10 10 0 1 0 12 2zm5.47 13.9c-.23.65-1.35 1.25-1.86 1.3-.48.05-.93.22-3.13-.65-2.64-1.04-4.31-3.74-4.44-3.92-.13-.17-1.06-1.41-1.06-2.69s.67-1.91.91-2.17a.95.95 0 0 1 .69-.32h.5c.16 0 .37-.06.58.44.22.52.74 1.8.8 1.93.07.13.11.28.02.45-.09.17-.13.28-.26.43l-.39.45c-.13.13-.26.27-.11.53.15.26.67 1.1 1.43 1.78.98.88 1.81 1.15 2.07 1.28.26.13.41.11.56-.07.15-.17.65-.76.82-1.02.17-.26.35-.22.58-.13.24.09 1.5.71 1.76.84.26.13.43.19.5.3.06.11.06.63-.17 1.28z",
  },
  {
    name: "Telegram",
    color: "#229ED9",
    href: "https://t.me/share/url?url={url}&text={text}",
    path: "M11.944 0A12 12 0 0 0 0 12a12 12 0 0 0 12 12 12 12 0 0 0 12-12A12 12 0 0 0 12 0a12 12 0 0 0-.056 0zm4.962 7.224c.1-.002.321.023.465.14a.506.506 0 0 1 .171.325c.016.093.036.306.02.472-.18 1.898-.962 6.502-1.36 8.627-.168.9-.499 1.201-.82 1.23-.696.065-1.225-.46-1.9-.902-1.056-.693-1.653-1.124-2.678-1.8-1.185-.78-.417-1.21.258-1.91.177-.184 3.247-2.977 3.307-3.23.007-.032.014-.15-.056-.212s-.174-.041-.249-.024c-.106.024-1.793 1.14-5.061 3.345-.48.33-.913.49-1.302.48-.428-.008-1.252-.241-1.865-.44-.752-.245-1.349-.374-1.297-.789.027-.216.325-.437.893-.663 3.498-1.524 5.83-2.529 6.998-3.014 3.332-1.386 4.025-1.627 4.476-1.635z",
  },
];

function SharePanel() {
  const [copied, setCopied] = useState(false);
  const [display, setDisplay] = useState("wikimedia.or.id/wikidata-14");

  useEffect(() => {
    const t = setTimeout(() => setDisplay(`${window.location.host}${window.location.pathname}`), 0);
    return () => clearTimeout(t);
  }, []);

  const open = (base: string) => {
    const url = encodeURIComponent(window.location.href);
    window.open(base.replace("{url}", url).replace("{text}", encodeURIComponent(SHARE_TEXT)), "_blank", "noopener,noreferrer");
  };

  const copy = () => {
    navigator.clipboard?.writeText(window.location.href).then(() => {
      setCopied(true);
      setTimeout(() => setCopied(false), 2200);
    });
  };

  return (
    <div className="wd14-sharecard">
      <div className="wd14-sharecard-text">
        <h3>Bagikan perayaan ini</h3>
        <p>Ajak teman dan komunitasmu ikut mengenal Wikidata.</p>
      </div>
      <div className="wd14-sharecard-row">
        <div className="wd14-sharelink">
          <svg aria-hidden width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
            <path d="M10 13a5 5 0 0 0 7.54.54l3-3a5 5 0 0 0-7.07-7.07l-1.72 1.71" />
            <path d="M14 11a5 5 0 0 0-7.54-.54l-3 3a5 5 0 0 0 7.07 7.07l1.71-1.71" />
          </svg>
          <span className="wd14-mono">{display}</span>
          <button type="button" onClick={copy} className={copied ? "is-done" : ""} aria-live="polite">
            {copied ? "Tersalin ✓" : "Salin"}
          </button>
        </div>
        <div className="wd14-socials">
          {SHARE_TARGETS.map((t) => (
            <button
              key={t.name}
              type="button"
              onClick={() => open(t.href)}
              className="wd14-social"
              style={{ "--brand": t.color } as React.CSSProperties}
              aria-label={`Bagikan ke ${t.name}`}
              title={t.name}
            >
              <svg aria-hidden width="18" height="18" viewBox="0 0 24 24" fill="currentColor"><path d={t.path} /></svg>
            </button>
          ))}
        </div>
      </div>
    </div>
  );
}

// ─── Halaman ──────────────────────────────────────────────────────────────────

export default function Wikidata14Client({ stats, wishes }: { stats: WikidataStats; wishes: WishPage }) {
  useEffect(() => {
    const els = document.querySelectorAll<HTMLElement>(".wd14-reveal");
    const observer = new IntersectionObserver(
      // Elemen yang sudah terlewat (mis. saat halaman dibuka dengan #anchor) juga ditampilkan
      (entries) => entries.forEach((e) => { if (e.isIntersecting || e.boundingClientRect.top < 0) (e.target as HTMLElement).classList.add("is-in"); }),
      { threshold: 0.12 }
    );
    els.forEach((el) => observer.observe(el));
    return () => observer.disconnect();
  }, []);

  // Rata-rata suntingan per detik sejak peluncuran
  const days = (Date.parse("2026-10-29") - Date.parse("2012-10-29")) / 86400000;
  const perSecond = stats.edits / (days * 86400);

  return (
    <div className="wd14">
      <CursorGraph />

      {/* ── HERO ─────────────────────────────────────────────────────────── */}
      <section className="wd14-hero">
        <div aria-hidden className="wd14-grid-bg" />
        <div aria-hidden className="wd14-glow wd14-glow-a" />
        <div aria-hidden className="wd14-glow wd14-glow-b" />

        <div className="wd14-wrap wd14-hero-inner">
          <div className="wd14-hero-top">
            <Link href="/" className="wd14-logo" aria-label="Wikimedia Indonesia, kembali ke beranda">
              {/* eslint-disable-next-line @next/next/no-img-element */}
              <img src="/Logo_WMID_2018_Mendatar.png" alt="Wikimedia Indonesia" />
            </Link>
            <span className="wd14-mono">Wikidata (Q2013) · 29.10.2012 → 29.10.2026</span>
          </div>

          <div className="wd14-hero-grid">
            <div>
              <Barcode height={20} />
              <h1 className="wd14-h1">
                Empat belas tahun <span className="wd14-h1-accent">menghubungkan</span> pengetahuan.
              </h1>
              <p className="wd14-lead">
                Sejak 29 Oktober 2012, sukarelawan dari seluruh dunia membangun Wikidata: basis pengetahuan bebas yang bisa dibaca manusia dan mesin. Tahun ini Wikidata berusia 14 tahun, dan kita merayakannya bersama.
              </p>
            </div>
            <div>
              <GraphFourteen />
            </div>
          </div>

          <div className="wd14-hero-bottom wd14-mono">
            <span>Basis pengetahuan bebas · CC0</span>
            <a href="#apa-itu" className="wd14-scroll">Kenali Wikidata ↓</a>
          </div>
        </div>
      </section>

      {/* ── 01 APA ITU WIKIDATA ──────────────────────────────────────────── */}
      <section id="apa-itu" className="wd14-sec" style={{ backgroundColor: NAVY }}>
        <div className="wd14-wrap">
          <SectionLabel no="01">Apa itu Wikidata</SectionLabel>

          <h2 className="wd14-statement wd14-reveal">
            Wikipedia menuliskan pengetahuan dalam kalimat. <span>Wikidata mencatatnya sebagai fakta yang saling terhubung.</span>
          </h2>

          <div className="wd14-cols wd14-reveal">
            <p>
              Wikidata adalah proyek saudara Wikipedia di bawah Wikimedia Foundation. Isinya bukan artikel, melainkan <strong>data terstruktur</strong>. Setiap benda, tokoh, tempat, atau gagasan menjadi satu <em>item</em>, lalu dijelaskan lewat pernyataan-pernyataan kecil yang bisa diperiksa sumbernya.
            </p>
            <p>
              Siapa pun bisa ikut menyunting, sama seperti Wikipedia. Data yang terkumpul kemudian dipakai ulang di banyak tempat: dari infobox di ratusan edisi bahasa Wikipedia sampai aplikasi dan penelitian yang tidak pernah kita bayangkan sebelumnya.
            </p>
          </div>

          <Anatomy />

          <div className="wd14-pillars">
            {PILLARS.map((p, i) => (
              <article key={p.title} className="wd14-pillar wd14-reveal" style={{ "--c": WD_COLORS[i], "--cl": LIGHT_COLORS[i], transitionDelay: `${i * 0.08}s` } as React.CSSProperties}>
                <div className="wd14-pillar-head">
                  <PillarIcon kind={p.kind} color={LIGHT_COLORS[i]} />
                  <span className="wd14-mono">0{i + 1}</span>
                </div>
                <h3>{p.title}</h3>
                <p>{p.text}</p>
              </article>
            ))}
          </div>
        </div>

      </section>

      {/* ── 02 DALAM ANGKA ───────────────────────────────────────────────── */}
      <section className="wd14-sec" style={{ backgroundColor: NAVY_DEEP }}>
        <div className="wd14-wrap">
          <SectionLabel no="02">Dalam angka</SectionLabel>

          <div className="wd14-bignum wd14-reveal">
            <div className="wd14-bignum-value">
              <CountUp value={stats.articles} format={formatFull} />
            </div>
            <div className="wd14-bignum-caption">
              <Barcode height={14} />
              <p><strong>entitas data</strong> tersimpan di Wikidata hari ini: item, properti, dan leksem, semuanya bebas dipakai.</p>
            </div>
          </div>

          <div className="wd14-stats wd14-reveal">
            {[
              { v: stats.edits, label: "suntingan", note: "sejak Oktober 2012", c: RED_LIGHT },
              { v: stats.activeusers, label: "penyunting aktif", note: "dalam 30 hari terakhir", c: GREEN_LIGHT },
              { v: stats.users, label: "akun terdaftar", note: "dari seluruh dunia", c: BLUE_LIGHT },
            ].map((s) => (
              <div key={s.label} className="wd14-stat" style={{ "--c": s.c } as React.CSSProperties}>
                <div className="wd14-stat-value"><CountUp value={s.v} /></div>
                <div className="wd14-stat-label">{s.label}</div>
                <div className="wd14-mono wd14-stat-note">{s.note}</div>
              </div>
            ))}
          </div>

          <p className="wd14-fact wd14-reveal">
            <span className="wd14-mono">Tahukah kamu?</span> Rata-rata ada sekitar <strong>{perSecond.toLocaleString("id-ID", { maximumFractionDigits: 1 })} suntingan setiap detik</strong> selama 14 tahun terakhir, siang dan malam.
          </p>
          <p className="wd14-mono wd14-source">Sumber: statistik wikidata.org, diperbarui setiap jam</p>
        </div>
      </section>

      {/* ── 03 LINIMASA ──────────────────────────────────────────────────── */}
      <section className="wd14-sec" style={{ backgroundColor: NAVY }}>
        <div className="wd14-wrap">
          <SectionLabel no="03">Perjalanan</SectionLabel>
          <h2 className="wd14-h2 wd14-reveal">Dari ide di Berlin menjadi basis pengetahuan dunia.</h2>
          <div className="wd14-reveal">
            <Timeline />
          </div>
        </div>
      </section>

      {/* ── 04 UCAPAN ────────────────────────────────────────────────────── */}
      <section className="wd14-sec" style={{ backgroundColor: NAVY_DEEP }}>
        <div className="wd14-wrap">
          <SectionLabel no="04">Ucapan</SectionLabel>
          <Wishes initial={wishes} />
        </div>
      </section>

      {/* ── PENUTUP ──────────────────────────────────────────────────────── */}
      <section className="wd14-final">
        <div aria-hidden className="wd14-grid-bg" />
        <div aria-hidden className="wd14-final-14">14</div>
        <div className="wd14-wrap wd14-final-inner wd14-reveal">
          <Barcode height={16} />
          <h2>Selamat ulang tahun, Wikidata.</h2>
          <p>Pengetahuan tumbuh karena ada yang mau berbagi. Mulai suntingan pertamamu hari ini, lalu ajak teman ikut merayakan.</p>
          <div className="wd14-actions" style={{ justifyContent: "center" }}>
            <a href="https://www.wikidata.org/" target="_blank" rel="noopener noreferrer" className="wd14-btn wd14-btn-primary">Mulai menyunting ↗</a>
            <a href="https://www.wikidata.org/wiki/Wikidata:Introduction/id" target="_blank" rel="noopener noreferrer" className="wd14-btn wd14-btn-ghost">Pelajari dasar-dasarnya ↗</a>
          </div>
          <SharePanel />
        </div>
      </section>

      {/* ── KAKI HALAMAN ──────────────────────────────────────────────────── */}
      <footer className="wd14-foot">
        <div className="wd14-wrap wd14-foot-inner">
          <Link href="/" className="wd14-logo" aria-label="Wikimedia Indonesia, kembali ke beranda">
            {/* eslint-disable-next-line @next/next/no-img-element */}
            <img src="/Logo_WMID_2018_Mendatar.png" alt="Wikimedia Indonesia" />
          </Link>
          <nav className="wd14-mono wd14-foot-links" aria-label="Tautan kaki halaman">
            <Link href="/">Beranda</Link>
            <a href="https://www.wikidata.org" target="_blank" rel="noopener noreferrer">wikidata.org ↗</a>
            <Link href="/kontak">Kontak</Link>
          </nav>
          <p className="wd14-mono wd14-foot-note">
            © {new Date().getFullYear()} Wikimedia Indonesia · Konten dirilis di bawah{" "}
            <a href="https://creativecommons.org/licenses/by-sa/4.0/deed.id" target="_blank" rel="noopener noreferrer">CC BY-SA 4.0</a>
          </p>
        </div>
      </footer>

      <style>{`
        .wd14 { --ink: #eaf1f7; --muted: rgba(234,241,247,0.66); --faint: rgba(234,241,247,0.42); --line: rgba(234,241,247,0.12);
          background: ${NAVY_DEEP}; color: var(--ink); font-family: var(--wd-body), system-ui, sans-serif; overflow-x: clip; }
        .wd14 h1, .wd14 h2, .wd14 h3 { font-family: var(--wd-display), system-ui, sans-serif; letter-spacing: -0.02em; }
        .wd14 ::selection { background: ${RED}; color: #fff; }
        .wd14-mono { font-family: var(--wd-mono), ui-monospace, monospace; font-size: 12px; letter-spacing: 0.02em; }
        .wd14-wrap { max-width: 1200px; margin: 0 auto; padding: 0 24px; position: relative; }
        .wd14-barcode { display: flex; gap: 3px; }
        .wd14-barcode span { flex-shrink: 0; }

        /* Tombol */
        .wd14-actions { display: flex; flex-wrap: wrap; gap: 12px; }
        .wd14-btn { display: inline-flex; align-items: center; gap: 8px; font-family: var(--wd-display), sans-serif; font-weight: 600; font-size: 15px; padding: 14px 24px; border-radius: 999px; text-decoration: none; cursor: pointer; transition: transform 0.2s, background 0.2s, border-color 0.2s, color 0.2s; border: 1px solid transparent; }
        .wd14-btn:hover { transform: translateY(-2px); }
        .wd14-btn-primary { background: ${RED}; color: #fff; }
        .wd14-btn-primary:hover { background: #b30f0f; }
        .wd14-btn-ghost { background: transparent; color: var(--ink); border-color: rgba(234,241,247,0.3); }
        .wd14-btn-ghost:hover { border-color: var(--ink); background: rgba(234,241,247,0.06); }
        .wd14-round { width: 44px; height: 44px; border-radius: 50%; border: 1px solid rgba(234,241,247,0.3); background: transparent; color: var(--ink); font-size: 16px; cursor: pointer; transition: all 0.2s; }
        .wd14-round:hover { background: var(--ink); color: ${NAVY_DEEP}; }

        /* Hero */
        .wd14-hero { position: relative; overflow: hidden; background: ${NAVY_DEEP}; min-height: min(900px, 100vh); display: flex; }
        .wd14-grid-bg { position: absolute; inset: 0; pointer-events: none; background-image: linear-gradient(rgba(234,241,247,0.05) 1px, transparent 1px), linear-gradient(90deg, rgba(234,241,247,0.05) 1px, transparent 1px); background-size: 64px 64px; mask-image: radial-gradient(ellipse at 60% 40%, #000 20%, transparent 75%); }
        .wd14-glow { position: absolute; border-radius: 50%; pointer-events: none; filter: blur(20px); }
        .wd14-glow-a { width: 620px; height: 620px; right: -160px; top: -200px; background: radial-gradient(circle, rgba(0,102,153,0.45), transparent 65%); }
        .wd14-glow-b { width: 520px; height: 520px; left: -220px; bottom: -260px; background: radial-gradient(circle, rgba(153,0,0,0.35), transparent 65%); }
        .wd14-hero-inner { display: flex; flex-direction: column; justify-content: space-between; gap: 40px; padding-top: 28px; padding-bottom: 28px; width: 100%; }
        .wd14-hero-top, .wd14-hero-bottom { display: flex; justify-content: space-between; gap: 16px; color: var(--faint); text-transform: uppercase; }
        .wd14-logo { display: inline-flex; opacity: 0.9; transition: opacity 0.15s; }
        .wd14-logo:hover { opacity: 1; }
        .wd14-logo img { height: 34px; width: auto; filter: brightness(0) invert(1); }
        .wd14-hero-top { align-items: center; }
        .wd14-scroll { color: var(--faint); text-decoration: none; }
        .wd14-scroll:hover { color: var(--ink); }
        .wd14-hero-grid { display: grid; grid-template-columns: 1.15fr 1fr; gap: 48px; align-items: center; }
        .wd14-h1 { font-size: clamp(2.4rem, 5vw, 4.4rem); font-weight: 700; line-height: 1; margin: 24px 0 22px; }
        .wd14-h1-accent { background: linear-gradient(90deg, ${RED_LIGHT}, ${GREEN_LIGHT} 50%, ${BLUE_LIGHT}); -webkit-background-clip: text; background-clip: text; color: transparent; }
        .wd14-lead { font-size: 18px; line-height: 1.7; color: var(--muted); max-width: 540px; margin: 0; }
        .wd14-fourteen { width: 100%; max-width: 520px; height: auto; overflow: visible; display: block; margin: 0 auto; }
        .wd14-scroll { animation: wd14-bob 2s ease-in-out infinite; }

        /* Label bagian */
        .wd14-sec { padding: 120px 0; position: relative; }
        .wd14-label-row { display: flex; align-items: center; gap: 16px; margin-bottom: 40px; }
        .wd14-label-no { font-family: var(--wd-display), sans-serif; font-weight: 700; font-size: 15px; width: 44px; height: 44px; border-radius: 50%; border: 1px solid var(--line); display: grid; place-items: center; color: var(--ink); }
        .wd14-label-text { text-transform: uppercase; color: var(--muted); letter-spacing: 0.12em; }
        .wd14-label-line { flex: 1; height: 1px; background: var(--line); }
        .wd14-h2 { font-size: clamp(1.9rem, 3.6vw, 3rem); font-weight: 600; line-height: 1.1; margin: 0 0 48px; max-width: 820px; }

        /* 01 Apa itu */
        .wd14-statement { font-size: clamp(2rem, 4.4vw, 3.6rem); font-weight: 600; line-height: 1.08; margin: 0 0 48px; max-width: 1000px; }
        .wd14-statement span { color: var(--faint); }
        .wd14-cols { display: grid; grid-template-columns: 1fr 1fr; gap: 40px; margin-bottom: 72px; }
        .wd14-cols p { margin: 0; font-size: 17px; line-height: 1.8; color: var(--muted); }
        .wd14-cols strong, .wd14-cols em { color: var(--ink); }

        .wd14-anatomy { border: 1px solid var(--line); border-radius: 24px; padding: 36px; background: linear-gradient(180deg, rgba(234,241,247,0.04), rgba(234,241,247,0.01)); margin-bottom: 72px; }
        .wd14-anatomy-title { text-transform: uppercase; letter-spacing: 0.12em; color: var(--faint); margin-bottom: 24px; }
        .wd14-anatomy-nav { display: flex; align-items: center; justify-content: space-between; margin-top: 24px; padding-top: 20px; border-top: 1px solid var(--line); color: var(--faint); }
        .wd14-anatomy-row { display: grid; grid-template-columns: 1fr auto 1fr auto 1fr; gap: 14px; align-items: stretch; }
        .wd14-part { --c: #fff; display: flex; flex-direction: column; align-items: flex-start; gap: 6px; text-align: left; padding: 20px 22px; border-radius: 16px; border: 1px solid var(--line); background: rgba(3,22,43,0.6); color: var(--ink); cursor: pointer; transition: border-color 0.2s, background 0.2s, transform 0.2s; }
        .wd14-part:hover, .wd14-part.is-active { border-color: var(--c); background: color-mix(in srgb, var(--c) 10%, transparent); transform: translateY(-2px); }
        .wd14-part-tag { text-transform: uppercase; letter-spacing: 0.12em; color: var(--c); font-size: 11px; }
        .wd14-part-value { font-family: var(--wd-display), sans-serif; font-weight: 600; font-size: clamp(1.2rem, 2vw, 1.6rem); line-height: 1.2; }
        .wd14-part-id { color: var(--faint); font-size: 12px; }
        .wd14-part-arrow { align-self: center; color: var(--faint); font-size: 22px; }
        .wd14-anatomy-explain { position: relative; min-height: 84px; margin-top: 20px; }
        .wd14-anatomy-explain p { position: absolute; inset: 0; margin: 0; font-size: 16px; line-height: 1.75; color: var(--muted); opacity: 0; transform: translateY(6px); transition: opacity 0.25s, transform 0.25s; pointer-events: none; }
        .wd14-anatomy-explain p.is-active { opacity: 1; transform: none; }
        .wd14-anatomy-explain strong { color: var(--c); font-weight: 600; }
        .wd14-chain { border-top: 1px dashed var(--line); margin-top: 20px; padding-top: 28px; }
        .wd14-chain-track { display: flex; align-items: center; flex-wrap: wrap; gap: 10px 0; margin-bottom: 16px; }
        .wd14-chain-node { --c: #fff; display: inline-flex; align-items: center; gap: 8px; padding: 8px 14px; border-radius: 999px; border: 1px solid var(--line); color: var(--ink); text-decoration: none; font-size: 14px; font-weight: 500; transition: border-color 0.2s; }
        .wd14-chain-node .wd14-mono { color: var(--faint); font-size: 11px; }
        .wd14-chain-node:hover { border-color: var(--c); }
        .wd14-chain-dot { width: 8px; height: 8px; border-radius: 50%; background: var(--c); box-shadow: 0 0 0 4px color-mix(in srgb, var(--c) 25%, transparent); }
        .wd14-chain-link { width: 36px; height: 1px; background: repeating-linear-gradient(90deg, var(--faint) 0 4px, transparent 4px 8px); background-size: 16px 1px; animation: wd14-dash 1s linear infinite; }
        .wd14-chain p { min-height: 52px; }
        .wd14-chain p { margin: 0; font-size: 15px; line-height: 1.75; color: var(--muted); max-width: 760px; }

        .wd14-pillars { display: grid; grid-template-columns: repeat(3, 1fr); gap: 20px; }
        .wd14-pillar { padding: 30px; border-radius: 20px; border: 1px solid var(--line); background: rgba(3,22,43,0.35); position: relative; overflow: hidden; transition: border-color 0.3s, transform 0.3s; }
        .wd14-pillar::before { content: ""; position: absolute; left: 0; right: 0; top: 0; height: 3px; background: var(--c); transform: scaleX(0.15); transform-origin: left; transition: transform 0.5s cubic-bezier(0.22, 1, 0.36, 1); }
        .wd14-pillar:hover { border-color: color-mix(in srgb, var(--cl) 45%, transparent); transform: translateY(-4px); }
        .wd14-pillar:hover::before { transform: scaleX(1); }
        .wd14-pillar-head { display: flex; justify-content: space-between; align-items: flex-start; margin-bottom: 28px; color: var(--faint); }
        .wd14-pillar h3 { font-size: 22px; font-weight: 600; margin: 0 0 12px; }
        .wd14-pillar p { margin: 0; font-size: 15px; line-height: 1.75; color: var(--muted); }


        /* 02 Angka */
        .wd14-bignum { display: grid; grid-template-columns: auto 1fr; gap: 40px; align-items: end; margin-bottom: 64px; }
        .wd14-bignum-value { font-family: var(--wd-display), sans-serif; font-weight: 700; font-size: clamp(3.2rem, 11vw, 10rem); line-height: 0.9; letter-spacing: -0.03em; padding: 0 0.06em 0.04em; margin-left: -0.06em; font-variant-numeric: tabular-nums; background: linear-gradient(180deg, #fff 30%, rgba(234,241,247,0.55)); -webkit-background-clip: text; background-clip: text; color: transparent; }
        .wd14-bignum-caption p { margin: 16px 0 0; font-size: 17px; line-height: 1.7; color: var(--muted); max-width: 320px; }
        .wd14-bignum-caption strong { color: var(--ink); }
        .wd14-stats { display: grid; grid-template-columns: repeat(3, 1fr); border-top: 1px solid var(--line); }
        .wd14-stat { padding: 28px 28px 28px 0; position: relative; }
        .wd14-stat + .wd14-stat { padding-left: 28px; border-left: 1px solid var(--line); }
        .wd14-stat::before { content: ""; position: absolute; top: -1px; left: 0; width: 48px; height: 3px; background: var(--c); }
        .wd14-stat + .wd14-stat::before { left: 28px; }
        .wd14-stat-value { font-family: var(--wd-display), sans-serif; font-weight: 600; font-size: clamp(2rem, 4vw, 3.2rem); line-height: 1; letter-spacing: -0.03em; font-variant-numeric: tabular-nums; }
        .wd14-stat-label { font-size: 17px; font-weight: 500; margin-top: 12px; }
        .wd14-stat-note { color: var(--faint); margin-top: 4px; }
        .wd14-fact { margin: 48px 0 0; padding: 22px 26px; border-radius: 16px; background: rgba(234,241,247,0.04); border: 1px solid var(--line); font-size: 17px; line-height: 1.7; color: var(--muted); }
        .wd14-fact .wd14-mono { display: block; text-transform: uppercase; letter-spacing: 0.12em; color: ${GREEN_LIGHT}; margin-bottom: 6px; }
        .wd14-fact strong { color: var(--ink); }
        .wd14-source { color: var(--faint); margin: 16px 0 0; }

        /* 03 Linimasa */
        .wd14-tl-stage { display: grid; grid-template-columns: minmax(0, 1fr) minmax(0, 1fr); gap: 48px; align-items: center; min-height: 260px; }
        .wd14-tl-year { font-family: var(--wd-display), sans-serif; font-weight: 700; font-size: clamp(5rem, 15vw, 12rem); line-height: 0.85; letter-spacing: -0.05em; color: transparent; -webkit-text-stroke: 2px; }
        .wd14-tl-text h3 { font-size: clamp(1.5rem, 2.6vw, 2.2rem); font-weight: 600; margin: 14px 0 14px; }
        .wd14-tl-text p { margin: 0; font-size: 17px; line-height: 1.8; color: var(--muted); }
        .wd14-tl-bar { display: flex; align-items: center; justify-content: space-between; gap: 24px; margin-top: 48px; }
        .wd14-tl-years { display: flex; flex: 1; gap: 8px; overflow-x: auto; scrollbar-width: none; }
        .wd14-tl-tab { --c: #fff; position: relative; flex: 1; min-width: 64px; padding: 16px 0 0; background: none; border: 0; border-top: 2px solid var(--line); color: var(--faint); cursor: pointer; text-align: left; transition: color 0.2s; }
        .wd14-tl-tab:hover { color: var(--ink); }
        .wd14-tl-tab.is-active { color: var(--cl); }
        .wd14-tl-fill { position: absolute; top: -2px; left: 0; height: 2px; width: 0; background: var(--cl); }
        .wd14-tl-tab.is-active .wd14-tl-fill { animation: wd14-fill linear forwards; }

        /* 04 Ucapan */
        .wd14-wishes-head { display: flex; flex-wrap: wrap; align-items: flex-end; justify-content: space-between; gap: 20px 32px; margin-bottom: 32px; }
        .wd14-wishes-head .wd14-h2 { margin: 0; }
        .wd14-wishes-count { margin: 12px 0 0; color: var(--faint); text-transform: uppercase; letter-spacing: 0.1em; font-size: 11px; }
        .wd14-rows { list-style: none; margin: 0; padding: 0; border-top: 1px solid var(--line); }
        .wd14-row { display: grid; grid-template-columns: auto minmax(0, 1fr); gap: 16px; padding: 24px 0; border-bottom: 1px solid var(--line); }
        .wd14-row-head { display: flex; align-items: baseline; gap: 4px 12px; flex-wrap: wrap; margin-bottom: 6px; }
        .wd14-row-head strong { font-size: 15px; font-weight: 600; }
        .wd14-row p { margin: 0; font-size: 16px; line-height: 1.65; color: var(--muted); max-width: 760px; overflow-wrap: anywhere; display: -webkit-box; -webkit-line-clamp: 3; -webkit-box-orient: vertical; overflow: hidden; }
        .wd14-row p.is-open { display: block; -webkit-line-clamp: unset; }
        .wd14-row.is-new { animation: wd14-new-wish 2.4s ease-out; }
        .wd14-row-more { margin-top: 6px; padding: 0; border: 0; background: none; color: ${BLUE_LIGHT}; font-family: var(--wd-body), sans-serif; font-size: 13px; font-weight: 600; cursor: pointer; }
        .wd14-row-more:hover { text-decoration: underline; text-underline-offset: 3px; }
        .wd14-scroll-wrap { position: relative; border-top: 1px solid var(--line); border-bottom: 1px solid var(--line); }
        .wd14-scroll-wrap::before, .wd14-scroll-wrap::after { content: ""; position: absolute; left: 0; right: 12px; height: 56px; pointer-events: none; z-index: 1; opacity: 0; transition: opacity 0.25s; }
        .wd14-scroll-wrap::before { top: 0; background: linear-gradient(${NAVY_DEEP}, transparent); }
        .wd14-scroll-wrap::after { bottom: 0; background: linear-gradient(transparent, ${NAVY_DEEP}); }
        .wd14-scroll-wrap.has-top::before, .wd14-scroll-wrap.has-bottom::after { opacity: 1; }
        .wd14-scroll-list { max-height: 560px; overflow-y: auto; padding-right: 12px; scrollbar-width: thin; scrollbar-color: rgba(234,241,247,0.25) transparent; }
        .wd14-scroll-list:focus-visible { outline: 2px solid ${BLUE_LIGHT}; outline-offset: 4px; }
        .wd14-scroll-list::-webkit-scrollbar { width: 6px; }
        .wd14-scroll-list::-webkit-scrollbar-thumb { background: rgba(234,241,247,0.25); border-radius: 3px; }
        .wd14-scroll-list .wd14-rows { border-top: 0; }
        .wd14-loading { text-align: center; color: var(--faint); padding: 16px 0; margin: 0; }
        .wd14-empty { border-top: 1px solid var(--line); border-bottom: 1px solid var(--line); padding: 56px 0; text-align: center; }
        .wd14-empty p { margin: 0 auto 24px; max-width: 460px; font-size: 17px; line-height: 1.7; color: var(--muted); }
        .wd14-scroll-list .wd14-row:last-child { border-bottom: 0; }

        .wd14-avatar-svg { display: block; flex-shrink: 0; border-radius: 50%; }


        /* Dialog */
        .wd14-modal { margin: auto; width: min(980px, calc(100vw - 32px)); max-height: calc(100vh - 48px); padding: 0; border: 1px solid var(--line); border-radius: 24px; background: ${NAVY}; color: var(--ink); font-family: var(--wd-body), sans-serif; box-shadow: 0 40px 120px rgba(0,0,0,0.5); overflow: hidden; }
        .wd14-modal[open] { animation: wd14-pop-in 0.35s cubic-bezier(0.22, 1, 0.36, 1); }
        .wd14-modal::backdrop { background: rgba(2,12,24,0.75); backdrop-filter: blur(4px); }
        .wd14-modal-body { position: relative; padding: 36px; max-height: calc(100vh - 48px); overflow-y: auto; }
        .wd14-modal h3 { font-family: var(--wd-display), sans-serif; letter-spacing: -0.02em; }
        .wd14-modal-close { position: absolute; top: 18px; right: 18px; width: 40px; height: 40px; border-radius: 50%; border: 1px solid var(--line); background: transparent; color: var(--ink); cursor: pointer; font-size: 14px; transition: background 0.2s; z-index: 1; }
        .wd14-modal-close:hover { background: rgba(234,241,247,0.1); }

        /* Form */
        .wd14-form-grid { display: grid; grid-template-columns: minmax(0, 1.15fr) minmax(0, 1fr); gap: 36px; align-items: start; }
        .wd14-form { display: flex; flex-direction: column; gap: 18px; }
        .wd14-form h3 { font-size: 26px; font-weight: 600; margin: 6px 0 0; padding-right: 40px; }
        .wd14-form-kicker { text-transform: uppercase; letter-spacing: 0.12em; color: ${GREEN_LIGHT}; font-size: 11px; }
        .wd14-field { display: flex; flex-direction: column; gap: 8px; font-size: 14px; font-weight: 500; }
        .wd14-field em { color: ${RED_LIGHT}; font-style: normal; }
        .wd14-field small { color: var(--faint); font-weight: 400; }
        .wd14-field input, .wd14-field textarea { width: 100%; padding: 13px 16px; border-radius: 14px; border: 1px solid var(--line); background: rgba(3,22,43,0.6); color: var(--ink); font: inherit; font-weight: 400; font-size: 15px; outline: none; transition: border-color 0.2s, box-shadow 0.2s; }
        .wd14-field textarea { resize: vertical; min-height: 110px; line-height: 1.6; }
        .wd14-field input:focus, .wd14-field textarea:focus { border-color: ${BLUE_LIGHT}; box-shadow: 0 0 0 3px rgba(91,187,232,0.2); }
        .wd14-field [aria-invalid="true"] { border-color: ${RED_LIGHT}; }
        .wd14-field-foot { display: flex; justify-content: space-between; gap: 12px; }
        .wd14-field-foot .is-low { color: ${RED_LIGHT}; }
        .wd14-err { color: ${RED_LIGHT}; font-size: 13px; font-weight: 400; margin: 0; }
        .wd14-hp { position: absolute; left: -9999px; width: 1px; height: 1px; opacity: 0; }
        .wd14-form .wd14-btn-primary { align-self: flex-start; }
        .wd14-form .wd14-btn:disabled { opacity: 0.6; cursor: wait; transform: none; }
        .wd14-form-preview { position: sticky; top: 0; display: flex; flex-direction: column; gap: 14px; padding-top: 56px; }
        .wd14-form-done { text-align: center; padding: 32px 8px; display: flex; flex-direction: column; align-items: center; }
        .wd14-form-done-icon { width: 64px; height: 64px; border-radius: 50%; background: ${GREEN}; display: grid; place-items: center; font-size: 28px; margin-bottom: 20px; }
        .wd14-form-done h3 { font-size: 28px; margin: 0 0 12px; }
        .wd14-form-done p { color: var(--muted); font-size: 16px; line-height: 1.7; max-width: 440px; margin: 0 0 28px; }


        /* Penutup */
        .wd14-final { position: relative; overflow: hidden; background: ${NAVY}; padding: 140px 0; text-align: center; }
        .wd14-final-14 { position: absolute; left: 50%; top: 50%; transform: translate(-50%, -50%); font-family: var(--wd-display), sans-serif; font-weight: 700; font-size: clamp(16rem, 42vw, 34rem); line-height: 1; letter-spacing: -0.06em; color: transparent; -webkit-text-stroke: 1px rgba(234,241,247,0.08); pointer-events: none; user-select: none; }
        .wd14-final-inner { display: flex; flex-direction: column; align-items: center; }
        .wd14-final h2 { font-size: clamp(2.4rem, 6vw, 4.8rem); font-weight: 700; line-height: 1; margin: 28px 0 20px; }
        .wd14-final p { font-size: 18px; line-height: 1.7; color: var(--muted); max-width: 560px; margin: 0 0 32px; }
        .wd14-sharecard { width: 100%; max-width: 720px; margin-top: 64px; padding: 24px; border-radius: 24px; border: 1px solid var(--line); background: rgba(3,22,43,0.55); backdrop-filter: blur(6px); text-align: left; }
        .wd14-sharecard-text { display: flex; align-items: baseline; justify-content: space-between; gap: 6px 16px; flex-wrap: wrap; margin-bottom: 16px; }
        .wd14-sharecard-text h3 { margin: 0; font-size: 18px; font-weight: 600; }
        .wd14-final .wd14-sharecard-text p { margin: 0; font-size: 14px; color: var(--faint); max-width: none; }
        .wd14-sharecard-row { display: flex; gap: 12px; align-items: center; }
        .wd14-sharelink { flex: 1; min-width: 0; display: flex; align-items: center; gap: 10px; height: 52px; padding: 0 6px 0 16px; border-radius: 999px; border: 1px solid var(--line); background: rgba(234,241,247,0.04); color: var(--faint); }
        .wd14-sharelink .wd14-mono { flex: 1; min-width: 0; overflow: hidden; text-overflow: ellipsis; white-space: nowrap; color: var(--muted); font-size: 13px; }
        .wd14-sharelink button { height: 40px; padding: 0 18px; border-radius: 999px; border: 0; background: var(--ink); color: ${NAVY_DEEP}; font-family: var(--wd-display), sans-serif; font-weight: 600; font-size: 14px; cursor: pointer; transition: background 0.2s, color 0.2s; white-space: nowrap; }
        .wd14-sharelink button:hover { background: #fff; }
        .wd14-sharelink button.is-done { background: ${GREEN}; color: #fff; }
        .wd14-socials { display: flex; gap: 8px; }
        .wd14-social { width: 52px; height: 52px; border-radius: 50%; border: 1px solid var(--line); background: rgba(234,241,247,0.04); color: var(--ink); display: grid; place-items: center; cursor: pointer; transition: background 0.2s, border-color 0.2s, color 0.2s, transform 0.2s; }
        .wd14-social:hover { background: var(--brand); border-color: var(--brand); color: #fff; transform: translateY(-2px); }
        .wd14-social[title="X"]:hover { color: ${NAVY_DEEP}; }

        /* Kaki halaman */
        .wd14-foot { background: ${NAVY_DEEP}; border-top: 1px solid var(--line); padding: 36px 0; }
        .wd14-foot-inner { display: flex; flex-wrap: wrap; align-items: center; justify-content: space-between; gap: 20px 32px; }
        .wd14-foot-inner .wd14-logo img { height: 28px; }
        .wd14-foot-links { display: flex; gap: 24px; }
        .wd14-foot a { color: var(--muted); text-decoration: none; transition: color 0.15s; }
        .wd14-foot a:hover { color: var(--ink); }
        .wd14-foot-note { color: var(--faint); margin: 0; width: 100%; }
        .wd14-foot-note a { text-decoration: underline; text-underline-offset: 3px; }

        /* Animasi kemunculan */
        .wd14-reveal { opacity: 0; transform: translateY(28px); transition: opacity 0.8s cubic-bezier(0.22, 1, 0.36, 1), transform 0.8s cubic-bezier(0.22, 1, 0.36, 1); }
        .wd14-reveal.is-in { opacity: 1; transform: none; }
        .wd14-fade { animation: wd14-fade-in 0.5s cubic-bezier(0.22, 1, 0.36, 1) both; }

        /* Angka 14 tergambar, bertahan, lalu terhapus berurutan; berulang tiap 7 detik */
        .wd14-edge { stroke-dasharray: 1; stroke-dashoffset: 1; animation: wd14-draw-loop 7s ease-in-out infinite both; }
        .wd14-node { opacity: 0; animation: wd14-node-loop 7s infinite both; }
        .wd14-node-label { opacity: 0; animation: wd14-label-loop 7s ease-in-out 1.6s infinite both; }
        @keyframes wd14-draw-loop { 0% { stroke-dashoffset: 1; } 10%, 72% { stroke-dashoffset: 0; } 84%, 100% { stroke-dashoffset: -1; } }
        @keyframes wd14-node-loop {
          0% { opacity: 0; transform: scale(0.4); animation-timing-function: cubic-bezier(0.34, 1.56, 0.64, 1); }
          7% { opacity: 1; transform: scale(1); }
          40% { transform: scale(1); }
          44% { transform: scale(1.18); }
          48%, 76% { opacity: 1; transform: scale(1); }
          84%, 100% { opacity: 0; transform: scale(0.4); }
        }
        @keyframes wd14-label-loop { 0% { opacity: 0; } 6%, 58% { opacity: 1; } 66%, 100% { opacity: 0; } }
        @keyframes wd14-fade-in { from { opacity: 0; transform: translateY(10px); } to { opacity: 1; transform: none; } }
        @keyframes wd14-dash { to { background-position: 16px 0; } }
        @keyframes wd14-fill { to { width: 100%; } }
        @keyframes wd14-new-wish { 0%, 30% { background: rgba(95,209,155,0.12); } 100% { background: transparent; } }
        @keyframes wd14-pop-in { from { opacity: 0; transform: translateY(16px) scale(0.98); } to { opacity: 1; transform: none; } }
        @keyframes wd14-bob { 0%, 100% { transform: translateY(0); } 50% { transform: translateY(4px); } }

        @media (prefers-reduced-motion: reduce) {
          .wd14-edge { animation: none; stroke-dashoffset: 0; }
          .wd14-node, .wd14-node-label { animation: none; opacity: 1; }
          .wd14-reveal { opacity: 1; transform: none; transition: none; }
          .wd14-fade, .wd14-chain-link, .wd14-scroll, .wd14-tl-fill, .wd14-modal[open], .wd14-row.is-new { animation: none; }
        }

        @media (max-width: 960px) {
          .wd14-sec { padding: 88px 0; }
          .wd14-hero-grid { grid-template-columns: 1fr; gap: 32px; }
          .wd14-fourteen { max-width: 380px; }
          .wd14-cols { grid-template-columns: 1fr; gap: 20px; }
          .wd14-anatomy { padding: 24px; }
          .wd14-anatomy-row { grid-template-columns: 1fr; }
          .wd14-part-arrow { transform: rotate(90deg); justify-self: center; }
          .wd14-anatomy-explain { min-height: 130px; }
          .wd14-pillars { grid-template-columns: 1fr; }
          .wd14-form-grid { grid-template-columns: 1fr; }
          .wd14-form-preview { position: static; padding-top: 0; order: -1; }
            .wd14-bignum { grid-template-columns: 1fr; gap: 20px; }
          .wd14-stats { grid-template-columns: 1fr; }
          .wd14-stat, .wd14-stat + .wd14-stat { padding: 24px 0; border-left: 0; border-top: 1px solid var(--line); }
          .wd14-stat + .wd14-stat::before { left: 0; }
          .wd14-tl-stage { grid-template-columns: 1fr; gap: 16px; min-height: 0; }
          .wd14-tl-bar { flex-direction: column; align-items: stretch; }
        }
        @media (max-width: 600px) {
          .wd14-hero-top .wd14-mono { display: none; }
          .wd14-lead { font-size: 16px; }
          .wd14-anatomy-explain { min-height: 170px; }
          .wd14-final { padding: 100px 0; }
          .wd14-scroll-list { max-height: 520px; }
          .wd14-modal-body { padding: 28px 20px; }
            .wd14-form-preview { display: none; }
              .wd14-sharecard { padding: 20px; }
          .wd14-sharecard-row { flex-direction: column; align-items: stretch; }
          .wd14-socials { justify-content: space-between; }
          .wd14-social { width: 100%; max-width: 72px; border-radius: 999px; }
        }
      `}</style>
    </div>
  );
}
