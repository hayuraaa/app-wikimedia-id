"use client";
// Client component agar bisa membaca bahasa dari URL (/en/... → bahasa Inggris)

import Image from "next/image";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { localeFromPath } from "@/lib/i18n";

const TEXT = {
  id: {
    alt: "Ilustrasi halaman tidak ditemukan",
    title: "Halaman ini tidak dapat ditemukan",
    desc: "Tautan yang Anda tuju mungkin sudah pindah atau tidak lagi tersedia.",
    back: "Kembali ke Beranda",
    home: "/",
  },
  en: {
    alt: "Page not found illustration",
    title: "This page could not be found",
    desc: "The link you followed may have moved or is no longer available.",
    back: "Back to Home",
    home: "/en",
  },
};

export default function NotFound() {
  const t = TEXT[localeFromPath(usePathname())];
  return (
    <div
      style={{
        minHeight: "70vh",
        display: "flex",
        alignItems: "center",
        justifyContent: "center",
        padding: "48px 24px",
        backgroundColor: "#f8f7f5",
      }}
    >
      <div style={{ maxWidth: "480px", width: "100%", textAlign: "center" }}>
        <div style={{ position: "relative", width: "100%", maxWidth: "390px", aspectRatio: "2726 / 2884", margin: "0 auto 8px" }}>
          <Image
            src="/404WMID.png"
            alt={t.alt}
            fill
            sizes="(max-width: 480px) 75vw, 390px"
            style={{ objectFit: "contain" }}
            priority
          />
        </div>

        <h1
          style={{
            fontSize: "clamp(1.4rem, 2.5vw, 1.8rem)",
            fontWeight: "700",
            color: "#0d0d0d",
            fontFamily: "var(--font-montserrat)",
            margin: "0 0 10px",
            lineHeight: "1.3",
          }}
        >
          {t.title}
        </h1>

        <p
          style={{
            fontSize: "14px",
            color: "#6b6966",
            fontFamily: "var(--font-source-serif)",
            lineHeight: "1.7",
            margin: "0 0 28px",
          }}
        >
          {t.desc}
        </p>

        <Link
          href={t.home}
          style={{
            display: "inline-flex",
            alignItems: "center",
            gap: "8px",
            padding: "12px 28px",
            backgroundColor: "#0C57A8",
            color: "#fff",
            textDecoration: "none",
            borderRadius: "3px",
            fontSize: "13px",
            fontWeight: "700",
            fontFamily: "var(--font-montserrat)",
            letterSpacing: "0.04em",
            transition: "background 0.2s",
          }}
        >
          {t.back}
          <svg width="13" height="13" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5">
            <path d="M5 12h14M12 5l7 7-7 7" />
          </svg>
        </Link>
      </div>
    </div>
  );
}
