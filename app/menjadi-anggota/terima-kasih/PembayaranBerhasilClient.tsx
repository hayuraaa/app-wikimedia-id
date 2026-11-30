"use client";

import Link from "next/link";

export default function PembayaranBerhasilClient() {
  return (
    <>
      <section style={{ backgroundColor: "#f8f7f5", padding: "48px 24px 72px", position: "relative" }}>
        <div style={{ position: "absolute", inset: 0, backgroundImage: "radial-gradient(rgba(0,0,0,0.03) 1px, transparent 1px)", backgroundSize: "20px 20px", pointerEvents: "none" }} />

        <div style={{ maxWidth: "640px", margin: "0 auto", position: "relative", zIndex: 1 }}>
          <div style={{ backgroundColor: "#fff", border: "1px solid #e5e2dd", borderRadius: "4px", overflow: "hidden", boxShadow: "0 4px 24px rgba(0,0,0,0.06)" }}>
            <div style={{ height: "3px", background: "linear-gradient(90deg, #16a34a, #0C57A8)" }} />

            <div style={{ padding: "40px 36px 32px", textAlign: "center" as const }}>
              <div style={{ width: "64px", height: "64px", borderRadius: "50%", backgroundColor: "rgba(22,163,74,0.1)", border: "2px solid rgba(22,163,74,0.3)", display: "flex", alignItems: "center", justifyContent: "center", margin: "0 auto 20px" }}>
                <svg width="28" height="28" viewBox="0 0 24 24" fill="none" stroke="#16a34a" strokeWidth="2.5">
                  <path d="M20 6L9 17l-5-5" />
                </svg>
              </div>

              <span style={{ fontSize: "10px", fontWeight: "700", letterSpacing: "0.1em", textTransform: "uppercase" as const, color: "#16a34a", fontFamily: "var(--font-montserrat)" }}>
                ◆ Pembayaran Berhasil
              </span>
              <h2 style={{ fontSize: "1.35rem", fontWeight: "700", color: "#0d0d0d", fontFamily: "var(--font-montserrat)", margin: "10px 0 14px", lineHeight: "1.3" }}>
                Terima Kasih, Iuran Keanggotaan Anda Telah Diterima
              </h2>
              <p style={{ fontSize: "14px", color: "#3a3a3a", lineHeight: "1.85", fontFamily: "var(--font-source-serif)", margin: "0 0 28px" }}>
                Terima kasih telah bergabung dan mendukung Wikimedia Indonesia sebagai anggota tahun 2027. Tim kami akan memverifikasi pembayaran dan data Anda, lalu mengabari Anda melalui surel.
              </p>

              <div style={{ display: "flex", gap: "10px", flexWrap: "wrap" as const, justifyContent: "center" }}>
                <Link href="/"
                  style={{ display: "inline-flex", alignItems: "center", gap: "8px", padding: "13px 24px", backgroundColor: "#0C57A8", color: "#fff", textDecoration: "none", borderRadius: "3px", fontSize: "13px", fontWeight: "700", fontFamily: "var(--font-montserrat)", letterSpacing: "0.04em", transition: "background 0.2s" }}
                  onMouseEnter={(e) => (e.currentTarget.style.backgroundColor = "#0a4a8f")}
                  onMouseLeave={(e) => (e.currentTarget.style.backgroundColor = "#0C57A8")}>
                  <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2"><path d="M3 9l9-7 9 7v11a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2z"/><polyline points="9 22 9 12 15 12 15 22"/></svg>
                  Kembali ke Beranda
                </Link>
                <Link href="/menjadi-anggota"
                  style={{ display: "inline-flex", alignItems: "center", gap: "8px", padding: "13px 24px", backgroundColor: "#f0eeec", color: "#3a3a3a", textDecoration: "none", borderRadius: "3px", fontSize: "13px", fontWeight: "600", fontFamily: "var(--font-montserrat)", transition: "background 0.2s" }}
                  onMouseEnter={(e) => (e.currentTarget.style.backgroundColor = "#e5e2dd")}
                  onMouseLeave={(e) => (e.currentTarget.style.backgroundColor = "#f0eeec")}>
                  Info Keanggotaan
                  <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5"><path d="M5 12h14M12 5l7 7-7 7"/></svg>
                </Link>
              </div>
            </div>
          </div>

          <div style={{ marginTop: "20px", textAlign: "center" as const }}>
            <p style={{ fontSize: "13px", color: "#6b6966", fontFamily: "var(--font-source-serif)", margin: "0 0 6px", lineHeight: "1.6" }}>
              Ada pertanyaan terkait keanggotaan Anda?
            </p>
            <Link href="/kontak" style={{ fontSize: "13px", color: "#0C57A8", fontWeight: "600", fontFamily: "var(--font-montserrat)", textDecoration: "underline", textUnderlineOffset: "2px" }}>
              Hubungi kami
            </Link>
          </div>
        </div>
      </section>
    </>
  );
}
