"use client";

import { useEffect, useState } from "react";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { localeFromPath } from "@/lib/i18n";

// Banner pengumuman ulang tahun ke-14 Wikidata di bawah header, tampil di semua halaman.
// Dipasang di app/layout.tsx, jadi setelah ditutup tetap tersembunyi saat pindah halaman
// dan baru muncul lagi ketika halaman dimuat ulang.

// Masa tampil. Dicek di browser karena sebagian halaman statis dan tidak di-render ulang.
const SHOW_UNTIL = "2026-11-30T23:59:59+07:00";

// Halaman yang tidak menampilkan banner
const HIDDEN_ON = ["/wikidata-14", "/tulis-artikel"];

const BARS: [number, string][] = [
  [4, "#990000"], [2, "#990000"], [6, "#990000"], [2, "#339966"], [4, "#339966"], [2, "#006699"], [6, "#006699"], [2, "#006699"],
];

const TEXT = {
  id: {
    region: "Pengumuman ulang tahun Wikidata",
    long: "Wikidata berulang tahun ke-14!",
    short: "Wikidata 14 tahun!",
    sub: " Rayakan 14 tahun pengetahuan yang saling terhubung.",
    cta: "Lihat perayaannya",
    ctaShort: "Lihat",
    close: "Tutup pengumuman",
  },
  en: {
    region: "Wikidata birthday announcement",
    long: "Wikidata turns 14!",
    short: "Wikidata is 14!",
    sub: " Celebrate 14 years of linked open knowledge.",
    cta: "See the celebration",
    ctaShort: "See",
    close: "Close announcement",
  },
};

export default function Wikidata14Banner() {
  const pathname = usePathname();
  const [closed, setClosed] = useState(false);

  useEffect(() => {
    if (Date.now() < Date.parse(SHOW_UNTIL)) return;
    const t = setTimeout(() => setClosed(true), 0);
    return () => clearTimeout(t);
  }, []);

  const hiddenHere = HIDDEN_ON.some((p) => pathname === p || pathname?.startsWith(`${p}/`));
  if (closed || hiddenHere) return null;
  const t = TEXT[localeFromPath(pathname)];

  return (
    <div className="wd14-banner" role="region" aria-label={t.region}>
      <div className="wd14-banner-inner">
        <Link href="/wikidata-14" className="wd14-banner-link">
          <span aria-hidden className="wd14-banner-bars">
            {BARS.map(([w, c], i) => <span key={i} style={{ width: w, backgroundColor: c }} />)}
          </span>
          <span className="wd14-banner-text">
            <strong className="wd14-banner-long">{t.long}</strong>
            <strong className="wd14-banner-short">{t.short}</strong>
            <span className="wd14-banner-sub">{t.sub}</span>
          </span>
          <span className="wd14-banner-cta">
            <span className="wd14-banner-long">{t.cta}</span>
            <span className="wd14-banner-short">{t.ctaShort}</span>
            <span aria-hidden className="wd14-banner-arrow">→</span>
          </span>
        </Link>
        <button type="button" className="wd14-banner-close" onClick={() => setClosed(true)} aria-label={t.close}>
          <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round" aria-hidden>
            <path d="M18 6L6 18M6 6l12 12" />
          </svg>
        </button>
      </div>

      <style>{`
        .wd14-banner { background: #06213d; color: #fff; }
        .wd14-banner-inner { position: relative; max-width: 1280px; margin: 0 auto; padding: 0 16px 0 24px; display: flex; align-items: center; gap: 12px; }
        .wd14-banner-link { flex: 1; min-width: 0; display: flex; align-items: center; justify-content: center; gap: 14px; padding: 11px 0; color: inherit; text-decoration: none; font-family: var(--font-montserrat), sans-serif; font-size: 13px; }
        .wd14-banner-bars { display: flex; gap: 2px; height: 16px; flex-shrink: 0; }
        .wd14-banner-bars span { display: block; }
        .wd14-banner-text { min-width: 0; overflow: hidden; text-overflow: ellipsis; white-space: nowrap; }
        .wd14-banner-text strong { font-weight: 700; }
        .wd14-banner-sub { color: rgba(255,255,255,0.7); }
        .wd14-banner-cta { flex-shrink: 0; display: inline-flex; align-items: center; gap: 6px; padding: 5px 12px; border-radius: 999px; background: #fff; color: #06213d; font-weight: 700; font-size: 12px; transition: background 0.2s; }
        .wd14-banner-arrow { transition: transform 0.2s; }
        .wd14-banner-short { display: none; }
        .wd14-banner-link:hover .wd14-banner-cta { background: #e8f4fb; }
        .wd14-banner-link:hover .wd14-banner-arrow { transform: translateX(3px); }
        .wd14-banner-link:focus-visible { outline: 2px solid #7cc3e6; outline-offset: 2px; border-radius: 4px; }
        .wd14-banner-close { flex-shrink: 0; width: 30px; height: 30px; border-radius: 50%; border: 0; background: transparent; color: rgba(255,255,255,0.6); display: grid; place-items: center; cursor: pointer; transition: background 0.2s, color 0.2s; }
        .wd14-banner-close:hover { background: rgba(255,255,255,0.12); color: #fff; }
        @media (max-width: 760px) {
          .wd14-banner-sub { display: none; }
          .wd14-banner-link { justify-content: flex-start; gap: 10px; }
          .wd14-banner-inner { padding-left: 16px; }
        }
        @media (max-width: 420px) {
          .wd14-banner-long { display: none; }
          .wd14-banner-short { display: inline; }
          .wd14-banner-cta { padding: 5px 10px; }
        }
      `}</style>
    </div>
  );
}
