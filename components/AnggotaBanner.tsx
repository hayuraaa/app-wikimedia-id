"use client";

import { useEffect, useState } from "react";
import Link from "next/link";
import { usePathname } from "next/navigation";

// Banner pengumuman pendaftaran dan perpanjangan anggota 2027 di bawah header, tampil di semua halaman.
// Dipasang di app/layout.tsx, jadi setelah ditutup tetap tersembunyi saat pindah halaman
// dan baru muncul lagi ketika halaman dimuat ulang.

// Masa tampil. Dicek di browser karena sebagian halaman statis dan tidak di-render ulang.
const SHOW_UNTIL = "2026-12-31T23:59:59+07:00";

// Halaman yang tidak menampilkan banner
const HIDDEN_ON = ["/menjadi-anggota", "/tulis-artikel"];

export default function AnggotaBanner() {
  const pathname = usePathname();
  const [closed, setClosed] = useState(false);

  useEffect(() => {
    if (Date.now() < Date.parse(SHOW_UNTIL)) return;
    const t = setTimeout(() => setClosed(true), 0);
    return () => clearTimeout(t);
  }, []);

  const hiddenHere = HIDDEN_ON.some((p) => pathname === p || pathname?.startsWith(`${p}/`));
  if (closed || hiddenHere) return null;

  return (
    <div className="agt-banner" role="region" aria-label="Pengumuman pendaftaran anggota">
      <div className="agt-banner-inner">
        <Link href="/menjadi-anggota" className="agt-banner-link">
          <span className="agt-banner-text">
            <strong className="agt-banner-long">Pendaftaran &amp; perpanjangan anggota 2027 dibuka!</strong>
            <strong className="agt-banner-short">Daftar anggota 2027</strong>
            <span className="agt-banner-sub"> Berlangsung 1–31 Desember 2026.</span>
          </span>
          <span className="agt-banner-cta">
            <span className="agt-banner-long">Selengkapnya</span>
            <span className="agt-banner-short">Lihat</span>
            <span aria-hidden className="agt-banner-arrow">→</span>
          </span>
        </Link>
        <button type="button" className="agt-banner-close" onClick={() => setClosed(true)} aria-label="Tutup pengumuman">
          <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round" aria-hidden>
            <path d="M18 6L6 18M6 6l12 12" />
          </svg>
        </button>
      </div>

      <style>{`
        .agt-banner { background: #0d1117; color: #fff; }
        .agt-banner-inner { position: relative; max-width: 1280px; margin: 0 auto; padding: 0 16px 0 24px; display: flex; align-items: center; gap: 12px; }
        .agt-banner-link { flex: 1; min-width: 0; display: flex; align-items: center; justify-content: center; gap: 14px; padding: 11px 0; color: inherit; text-decoration: none; font-family: var(--font-montserrat), sans-serif; font-size: 13px; }
        .agt-banner-text { min-width: 0; overflow: hidden; text-overflow: ellipsis; white-space: nowrap; }
        .agt-banner-text strong { font-weight: 700; }
        .agt-banner-sub { color: rgba(255,255,255,0.75); }
        .agt-banner-cta { flex-shrink: 0; display: inline-flex; align-items: center; gap: 6px; padding: 5px 12px; border-radius: 999px; background: #fff; color: #0d1117; font-weight: 700; font-size: 12px; transition: background 0.2s; }
        .agt-banner-arrow { transition: transform 0.2s; }
        .agt-banner-short { display: none; }
        .agt-banner-link:hover .agt-banner-cta { background: #e5e2dd; }
        .agt-banner-link:hover .agt-banner-arrow { transform: translateX(3px); }
        .agt-banner-link:focus-visible { outline: 2px solid #fff; outline-offset: 2px; border-radius: 4px; }
        .agt-banner-close { flex-shrink: 0; width: 30px; height: 30px; border-radius: 50%; border: 0; background: transparent; color: rgba(255,255,255,0.7); display: grid; place-items: center; cursor: pointer; transition: background 0.2s, color 0.2s; }
        .agt-banner-close:hover { background: rgba(255,255,255,0.15); color: #fff; }
        @media (max-width: 760px) {
          .agt-banner-sub { display: none; }
          .agt-banner-link { justify-content: flex-start; gap: 10px; }
          .agt-banner-inner { padding-left: 16px; }
        }
        @media (max-width: 420px) {
          .agt-banner-long { display: none; }
          .agt-banner-short { display: inline; }
          .agt-banner-cta { padding: 5px 10px; }
        }
      `}</style>
    </div>
  );
}
