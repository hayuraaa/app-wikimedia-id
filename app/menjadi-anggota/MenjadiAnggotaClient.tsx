"use client";

import { useState } from "react";
import Link from "next/link";
import type { Locale } from "@/lib/i18n";

const BASE = "https://dashboard.wikimedia.or.id/api/v1";

const DAFTAR_URL = "https://wmid.info/anggotabaru2026/";
const PERPANJANG_URL = "http://wmid.info/perpanjanganggota2026/";


// ─── Teks per bahasa ──────────────────────────────────────────────────────────

const TEXT = {
  id: {
    home: "Beranda",
    homeHref: "/",
    title: "Menjadi Anggota",
    lead: "Bergabunglah dengan komunitas sukarelawan yang berdedikasi membebaskan pengetahuan untuk seluruh masyarakat Indonesia.",
    aboutTitle: "Menjadi Anggota",
    about: "Wikimedia Indonesia adalah organisasi independen yang didirikan pada tahun 2008. Di tahun yang sama dengan pendiriannya, Wikimedia Indonesia diakui sebagai mitra lokal Yayasan Wikimedia (Wikimedia Foundation) yang berlokasi di Amerika Serikat. Wikimedia Indonesia memiliki tujuan yang seiring sejalan, tetapi bukanlah cabang dari Yayasan Wikimedia.",
    // Pendaftaran & perpanjangan
    regTag: "◆ Pendaftaran Baru",
    regTitle: "Pendaftaran Anggota Baru",
    regPeriod: "1 Januari – 28 Februari",
    regOpenCard: (y: number) => `Pendaftaran anggota baru ${y} sedang dibuka! Segera daftarkan diri Anda sebelum 28 Februari ${y}.`,
    regClosedCard: "Pendaftaran anggota baru dibuka setiap tahun pada 1 Januari hingga 28 Februari. Pantau terus halaman ini.",
    regNow: "Daftar Sekarang",
    regNotOpen: "Pendaftaran Belum Dibuka",
    renewTag: "Perpanjangan",
    renewTitle: "Perpanjangan Keanggotaan",
    renewPeriod: "1 November – 31 Desember",
    renewOpenCard: (y: number) => `Perpanjangan keanggotaan ${y} sedang dibuka! Segera perpanjang sebelum 31 Desember ${y}.`,
    renewClosedCard: "Perpanjangan keanggotaan dibuka setiap tahun pada 1 November hingga 31 Desember.",
    renewNow: "Perpanjang Sekarang",
    renewButtonLater: "Tombol perpanjangan akan muncul saat periode dibuka.",
    scheduleTitle: "Pendaftaran & Perpanjangan",
    openBadge: (y: number) => `● Dibuka — ${y}`,
    notOpenBadge: "Belum Dibuka",
    openEvery: "Dibuka setiap tahun pada",
    regOpen: (y: number) => `Pendaftaran anggota baru ${y} sedang berlangsung. Segera daftarkan diri Anda sebelum 28 Februari ${y}!`,
    regClosed: (y: number) => `Pendaftaran akan dibuka kembali pada 1 Januari ${y + 1}. Daftarkan surel Anda untuk mendapat pengingat.`,
    renewOpen: (y: number) => `Perpanjangan keanggotaan ${y} sedang berlangsung. Segera perpanjang sebelum 31 Desember ${y}!`,
    renewClosed: (y: number) => `Perpanjangan akan dibuka kembali pada 1 November ${y}. Keanggotaan aktif berlaku hingga 31 Desember setiap tahunnya.`,
    // Keanggotaan
    membershipTitle: "Keanggotaan",
    membershipBasis: "Berdasarkan AD/ART Perkumpulan:",
    membershipPoints: [
      "Anggota Wikimedia Indonesia terbuka bagi Warga Negara Indonesia maupun Warga Negara Asing.",
      "Hak suara, hak memilih, dan hak dipilih sebagai Dewan Pengurus atau Dewan Pengawas hanya dimiliki oleh anggota berusia minimal 21 tahun (dewasa menurut KUH Perdata).",
      "Berdasarkan keputusan Rapat Dewan Pengurus tanggal 27 Januari 2012, usia minimal untuk mendaftar sebagai anggota adalah 17 tahun.",
    ],
    // Biaya
    feeTitle: "Biaya Keanggotaan Tahunan",
    feeOptions: [
      { label: "Opsi 1", title: "Keanggotaan + Suvenir", color: "#0C57A8", umum: "Rp250.000", pelajar: "Rp150.000" },
      { label: "Opsi 2", title: "Keanggotaan", color: "#1e4d7b", umum: "Rp150.000", pelajar: "Rp100.000" },
    ],
    feeGeneral: "UMUM",
    feeStudent: "PELAJAR / MAHASISWA (S1)",
    feeStudentNote: "*lampirkan kartu tanda pelajar/mahasiswa yang masih berlaku",
    // Ringkasan
    summaryTag: "◆ Ringkasan",
    summary: [
      { label: "Usia Minimal", value: "17 tahun" },
      { label: "Hak Suara", value: "≥ 21 tahun" },
      { label: "Periode Daftar", value: "Jan – Feb" },
      { label: "Periode Perpanjang", value: "Nov – Des" },
      { label: "Masa Berlaku", value: "1 tahun" },
    ],
    // Langganan
    subscribeTitle: "Daftarkan surel Anda",
    subscribeDesc: "Daftarkan surel Anda untuk mendapatkan kabar terbaru seputar pendaftaran dan perpanjangan anggota Wikimedia Indonesia langsung ke kotak masuk Anda.",
    subscribePlaceholder: "Masukkan alamat surel Anda...",
    subscribing: "Mendaftarkan...",
    subscribe: "Daftarkan",
    subscribeOk: "Surel berhasil didaftarkan!",
    subscribeFail: "Gagal mendaftarkan surel.",
    subscribeError: "Terjadi kesalahan. Coba lagi.",
    noSpam: "Kami tidak akan mengirim spam. Anda dapat berhenti berlangganan kapan saja.",
  },
  en: {
    home: "Home",
    homeHref: "/en",
    title: "Become a Member",
    lead: "Join a community of volunteers dedicated to setting knowledge free for everyone in Indonesia.",
    aboutTitle: "Become a Member",
    about: "Wikimedia Indonesia is an independent organization founded in 2008. In the same year, Wikimedia Indonesia was recognized as a local affiliate (chapter) of the Wikimedia Foundation, which is based in the United States. Wikimedia Indonesia shares the same goals, but is not a branch of the Wikimedia Foundation.",
    regTag: "◆ New Registration",
    regTitle: "New Member Registration",
    regPeriod: "1 January – 28 February",
    regOpenCard: (y: number) => `New member registration for ${y} is now open! Register before 28 February ${y}.`,
    regClosedCard: "New member registration opens every year from 1 January to 28 February. Keep an eye on this page.",
    regNow: "Register Now",
    regNotOpen: "Registration Not Yet Open",
    renewTag: "Renewal",
    renewTitle: "Membership Renewal",
    renewPeriod: "1 November – 31 December",
    renewOpenCard: (y: number) => `Membership renewal for ${y} is now open! Renew before 31 December ${y}.`,
    renewClosedCard: "Membership renewal opens every year from 1 November to 31 December.",
    renewNow: "Renew Now",
    renewButtonLater: "The renewal button will appear when the period opens.",
    scheduleTitle: "Registration & Renewal",
    openBadge: (y: number) => `● Open — ${y}`,
    notOpenBadge: "Not Yet Open",
    openEvery: "Opens every year from",
    regOpen: (y: number) => `New member registration for ${y} is underway. Register before 28 February ${y}!`,
    regClosed: (y: number) => `Registration will reopen on 1 January ${y + 1}. Sign up with your email to get a reminder.`,
    renewOpen: (y: number) => `Membership renewal for ${y} is underway. Renew before 31 December ${y}!`,
    renewClosed: (y: number) => `Renewal will reopen on 1 November ${y}. Active memberships are valid until 31 December each year.`,
    membershipTitle: "Membership",
    membershipBasis: "Based on the Association's Articles of Association and Bylaws:",
    membershipPoints: [
      "Membership of Wikimedia Indonesia is open to both Indonesian citizens and foreign nationals.",
      "The right to vote, and to elect or be elected to the Board of Trustees or Supervisory Board, is held only by members aged at least 21 (legal adulthood under the Indonesian Civil Code).",
      "Following the Board of Trustees meeting on 27 January 2012, the minimum age to register as a member is 17.",
    ],
    feeTitle: "Annual Membership Fees",
    feeOptions: [
      { label: "Option 1", title: "Membership + Souvenir", color: "#0C57A8", umum: "Rp250,000", pelajar: "Rp150,000" },
      { label: "Option 2", title: "Membership", color: "#1e4d7b", umum: "Rp150,000", pelajar: "Rp100,000" },
    ],
    feeGeneral: "GENERAL",
    feeStudent: "STUDENT (UP TO BACHELOR'S)",
    feeStudentNote: "*attach a valid student ID card",
    summaryTag: "◆ Summary",
    summary: [
      { label: "Minimum Age", value: "17 years" },
      { label: "Voting Rights", value: "≥ 21 years" },
      { label: "Registration", value: "Jan – Feb" },
      { label: "Renewal", value: "Nov – Dec" },
      { label: "Valid For", value: "1 year" },
    ],
    subscribeTitle: "Sign up with your email",
    subscribeDesc: "Sign up with your email to receive the latest news about Wikimedia Indonesia member registration and renewal straight to your inbox.",
    subscribePlaceholder: "Enter your email address...",
    subscribing: "Signing up...",
    subscribe: "Sign Up",
    subscribeOk: "Your email has been registered!",
    subscribeFail: "Failed to register your email.",
    subscribeError: "Something went wrong. Please try again.",
    noSpam: "We won't send spam. You can unsubscribe at any time.",
  },
};

type Text = (typeof TEXT)["id"];

// ─── Logika Periode ───────────────────────────────────────────────────────────

function getPeriodeStatus() {
  const now = new Date();
  const year = now.getFullYear();
  const month = now.getMonth() + 1;
  const day = now.getDate();

  const isDaftarOpen = (month === 1) || (month === 2 && day <= 28);
  const isPerpanjangOpen = month === 11 || month === 12;

  return { isDaftarOpen, isPerpanjangOpen, year };
}

// ─── Registration Card ────────────────────────────────────────────────────────

function RegistrationCard({ t }: { t: Text }) {
  const { isDaftarOpen, isPerpanjangOpen, year } = getPeriodeStatus();

  return (
    <>
      {/* Pendaftaran */}
      <div style={{ backgroundColor: "#0C57A8", borderRadius: "4px", padding: "20px", position: "relative", overflow: "hidden" }}>
        <div style={{ position: "absolute", top: "-20px", right: "-20px", width: "100px", height: "100px", borderRadius: "50%", background: "radial-gradient(circle, rgba(255,255,255,0.12) 0%, transparent 70%)", pointerEvents: "none" }} />
        <span style={{ fontSize: "10px", fontWeight: "700", letterSpacing: "0.08em", textTransform: "uppercase" as const, color: "rgba(255,255,255,0.6)", fontFamily: "var(--font-montserrat)" }}>{t.regTag}</span>
        <h3 style={{ fontSize: "14px", fontWeight: "700", color: "#fff", fontFamily: "var(--font-montserrat)", margin: "8px 0 6px", lineHeight: "1.3" }}>
          {t.regTitle}
        </h3>
        <p style={{ fontSize: "12px", color: "rgba(255,255,255,0.6)", fontFamily: "var(--font-montserrat)", fontWeight: "600", margin: "0 0 10px" }}>
          {t.regPeriod}
        </p>
        <p style={{ fontSize: "13px", color: "rgba(255,255,255,0.7)", fontFamily: "var(--font-source-serif)", margin: "0 0 14px", lineHeight: "1.7" }}>
          {isDaftarOpen ? t.regOpenCard(year) : t.regClosedCard}
        </p>
        {isDaftarOpen ? (
          <a href={DAFTAR_URL} target="_blank" rel="noopener noreferrer"
            style={{ display: "flex", alignItems: "center", justifyContent: "center", gap: "7px", padding: "10px 16px", backgroundColor: "#fff", color: "#0C57A8", textDecoration: "none", borderRadius: "3px", fontSize: "12px", fontWeight: "700", fontFamily: "var(--font-montserrat)", letterSpacing: "0.04em", transition: "background 0.2s" }}
            onMouseEnter={(e) => ((e.currentTarget as HTMLElement).style.backgroundColor = "#e8f0fb")}
            onMouseLeave={(e) => ((e.currentTarget as HTMLElement).style.backgroundColor = "#fff")}>
            {t.regNow}
            <svg width="12" height="12" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5"><path d="M5 12h14M12 5l7 7-7 7"/></svg>
          </a>
        ) : (
          <div style={{ display: "flex", alignItems: "center", gap: "7px", padding: "10px 16px", backgroundColor: "rgba(255,255,255,0.1)", borderRadius: "3px", fontSize: "12px", fontWeight: "600", fontFamily: "var(--font-montserrat)", color: "rgba(255,255,255,0.4)", cursor: "not-allowed" }}>
            <svg width="12" height="12" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2"><circle cx="12" cy="12" r="10"/><line x1="12" y1="8" x2="12" y2="12"/><line x1="12" y1="16" x2="12.01" y2="16"/></svg>
            {t.regNotOpen}
          </div>
        )}
      </div>

      {/* Perpanjangan */}
      <div style={{ backgroundColor: "#fff", border: "1px solid #e5e2dd", borderRadius: "4px", padding: "18px 20px" }}>
        <span style={{ fontSize: "10px", fontWeight: "700", letterSpacing: "0.08em", textTransform: "uppercase" as const, color: isPerpanjangOpen ? "#92400e" : "#6b6966", fontFamily: "var(--font-montserrat)" }}>
          {isPerpanjangOpen ? `⚠ ${t.renewTag}` : `◆ ${t.renewTag}`}
        </span>
        <h3 style={{ fontSize: "14px", fontWeight: "700", color: "#0d1117", fontFamily: "var(--font-montserrat)", margin: "8px 0 6px", lineHeight: "1.3" }}>
          {t.renewTitle}
        </h3>
        <p style={{ fontSize: "12px", color: "#6b6966", fontFamily: "var(--font-montserrat)", fontWeight: "600", margin: "0 0 10px" }}>
          {t.renewPeriod}
        </p>
        <p style={{ fontSize: "13px", color: "#5c5a57", fontFamily: "var(--font-source-serif)", margin: "0 0 12px", lineHeight: "1.7" }}>
          {isPerpanjangOpen ? t.renewOpenCard(year) : t.renewClosedCard}
        </p>
        {isPerpanjangOpen ? (
          <a href={PERPANJANG_URL} target="_blank" rel="noopener noreferrer"
            style={{ display: "flex", alignItems: "center", justifyContent: "center", gap: "7px", padding: "10px 16px", backgroundColor: "#f59e0b", color: "#fff", textDecoration: "none", borderRadius: "3px", fontSize: "12px", fontWeight: "700", fontFamily: "var(--font-montserrat)", letterSpacing: "0.04em", transition: "background 0.2s" }}
            onMouseEnter={(e) => ((e.currentTarget as HTMLElement).style.backgroundColor = "#d97706")}
            onMouseLeave={(e) => ((e.currentTarget as HTMLElement).style.backgroundColor = "#f59e0b")}>
            {t.renewNow}
            <svg width="12" height="12" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5"><path d="M5 12h14M12 5l7 7-7 7"/></svg>
          </a>
        ) : (
          <p style={{ fontSize: "12px", color: "#6b6966", fontFamily: "var(--font-montserrat)", margin: 0 }}>
            {t.renewButtonLater}
          </p>
        )}
      </div>
    </>
  );
}

// ─── Pendaftaran & Perpanjangan Section ──────────────────────────────────────

function PendaftaranPerpanjanganSection({ t }: { t: Text }) {
  const { isDaftarOpen, isPerpanjangOpen, year } = getPeriodeStatus();

  return (
    <div style={{ display: "flex", flexDirection: "column", gap: "12px" }}>
      <h2 style={{ fontSize: "18px", fontWeight: "700", color: "#0d1117", fontFamily: "var(--font-montserrat)", margin: "0 0 4px" }}>{t.scheduleTitle}</h2>

      {/* Pendaftaran Anggota Baru */}
      <div style={{
        backgroundColor: "#fff", borderRadius: "4px", padding: "22px 24px",
        border: "1px solid #e5e2dd",
        display: "flex", justifyContent: "space-between", alignItems: "flex-start", gap: "16px", flexWrap: "wrap" as const,
      }}>
        <div style={{ flex: 1, minWidth: "200px" }}>
          <div style={{ display: "flex", alignItems: "center", gap: "8px", marginBottom: "8px" }}>
            <span style={{
              fontSize: "10px", fontWeight: "700", padding: "2px 8px", borderRadius: "100px",
              fontFamily: "var(--font-montserrat)", letterSpacing: "0.05em", textTransform: "uppercase" as const,
              backgroundColor: isDaftarOpen ? "rgba(12,87,168,0.08)" : "#f0eeec",
              color: isDaftarOpen ? "#0C57A8" : "#6b6966",
            }}>
              {isDaftarOpen ? t.openBadge(year) : t.notOpenBadge}
            </span>
          </div>
          <h3 style={{ fontSize: "15px", fontWeight: "700", color: "#0d1117", fontFamily: "var(--font-montserrat)", margin: "0 0 6px" }}>
            {t.regTitle}
          </h3>
          <p style={{ fontSize: "14px", color: "#5c5a57", fontFamily: "var(--font-source-serif)", margin: "0 0 4px", lineHeight: "1.75" }}>
            {t.openEvery} <strong>{t.regPeriod}</strong>.
          </p>
          <p style={{ fontSize: "14px", color: isDaftarOpen ? "#0C57A8" : "#6b6966", fontFamily: "var(--font-source-serif)", margin: 0, lineHeight: "1.75", fontWeight: isDaftarOpen ? "600" : "400" }}>
            {isDaftarOpen ? t.regOpen(year) : t.regClosed(year)}
          </p>
        </div>
        {isDaftarOpen && (
          <a href={DAFTAR_URL} target="_blank" rel="noopener noreferrer"
            style={{ display: "inline-flex", alignItems: "center", gap: "7px", padding: "10px 18px", backgroundColor: "#0C57A8", color: "#fff", textDecoration: "none", borderRadius: "3px", fontSize: "13px", fontWeight: "700", fontFamily: "var(--font-montserrat)", letterSpacing: "0.04em", whiteSpace: "nowrap" as const, flexShrink: 0, alignSelf: "center" as const, transition: "background 0.2s" }}
            onMouseEnter={(e) => ((e.currentTarget as HTMLElement).style.backgroundColor = "#0a4a8f")}
            onMouseLeave={(e) => ((e.currentTarget as HTMLElement).style.backgroundColor = "#0C57A8")}>
            {t.regNow}
            <svg width="12" height="12" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5"><path d="M5 12h14M12 5l7 7-7 7"/></svg>
          </a>
        )}
      </div>

      {/* Perpanjangan */}
      <div style={{
        backgroundColor: "#fff", borderRadius: "4px", padding: "22px 24px",
        border: "1px solid #e5e2dd",
        display: "flex", justifyContent: "space-between", alignItems: "flex-start", gap: "16px", flexWrap: "wrap" as const,
      }}>
        <div style={{ flex: 1, minWidth: "200px" }}>
          <div style={{ display: "flex", alignItems: "center", gap: "8px", marginBottom: "8px" }}>
            <span style={{
              fontSize: "10px", fontWeight: "700", padding: "2px 8px", borderRadius: "100px",
              fontFamily: "var(--font-montserrat)", letterSpacing: "0.05em", textTransform: "uppercase" as const,
              backgroundColor: isPerpanjangOpen ? "rgba(245,158,11,0.1)" : "#f0eeec",
              color: isPerpanjangOpen ? "#92400e" : "#6b6966",
            }}>
              {isPerpanjangOpen ? t.openBadge(year) : t.notOpenBadge}
            </span>
          </div>
          <h3 style={{ fontSize: "15px", fontWeight: "700", color: "#0d1117", fontFamily: "var(--font-montserrat)", margin: "0 0 6px" }}>
            {t.renewTitle}
          </h3>
          <p style={{ fontSize: "14px", color: "#5c5a57", fontFamily: "var(--font-source-serif)", margin: "0 0 4px", lineHeight: "1.75" }}>
            {t.openEvery} <strong>{t.renewPeriod}</strong>.
          </p>
          <p style={{ fontSize: "14px", color: isPerpanjangOpen ? "#92400e" : "#6b6966", fontFamily: "var(--font-source-serif)", margin: 0, lineHeight: "1.75", fontWeight: isPerpanjangOpen ? "600" : "400" }}>
            {isPerpanjangOpen ? t.renewOpen(year) : t.renewClosed(year)}
          </p>
        </div>
        {isPerpanjangOpen && (
          <a href={PERPANJANG_URL} target="_blank" rel="noopener noreferrer"
            style={{ display: "inline-flex", alignItems: "center", gap: "7px", padding: "10px 18px", backgroundColor: "#f59e0b", color: "#fff", textDecoration: "none", borderRadius: "3px", fontSize: "13px", fontWeight: "700", fontFamily: "var(--font-montserrat)", letterSpacing: "0.04em", whiteSpace: "nowrap" as const, flexShrink: 0, alignSelf: "center" as const, transition: "background 0.2s" }}
            onMouseEnter={(e) => ((e.currentTarget as HTMLElement).style.backgroundColor = "#d97706")}
            onMouseLeave={(e) => ((e.currentTarget as HTMLElement).style.backgroundColor = "#f59e0b")}>
            {t.renewNow}
            <svg width="12" height="12" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5"><path d="M5 12h14M12 5l7 7-7 7"/></svg>
          </a>
        )}
      </div>
    </div>
  );
}

// ─── Subscribe Form ───────────────────────────────────────────────────────────

function SubscribeForm({ t, locale }: { t: Text; locale: Locale }) {
  const [email, setEmail] = useState("");
  const [status, setStatus] = useState<"idle" | "loading" | "success" | "error">("idle");
  const [message, setMessage] = useState("");

  const handleSubmit = async () => {
    if (!email.trim()) return;
    setStatus("loading");
    try {
      const res = await fetch(`${BASE}/subscribe`, {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ email }),
      });
      const json = await res.json();
      if (json.success) {
        setStatus("success");
        setMessage(locale === "en" ? t.subscribeOk : json.message ?? t.subscribeOk);
        setEmail("");
      } else {
        setStatus("error");
        setMessage(locale === "en" ? t.subscribeFail : json.message ?? t.subscribeFail);
      }
    } catch {
      setStatus("error");
      setMessage(t.subscribeError);
    }
  };

  return (
    <div>
      {status === "success" ? (
        <div style={{ display: "flex", alignItems: "center", gap: "12px", padding: "16px 20px", backgroundColor: "rgba(22,163,74,0.08)", border: "1px solid rgba(22,163,74,0.2)", borderRadius: "4px" }}>
          <div style={{ width: "28px", height: "28px", borderRadius: "50%", backgroundColor: "rgba(22,163,74,0.12)", display: "flex", alignItems: "center", justifyContent: "center", flexShrink: 0 }}>
            <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="#16a34a" strokeWidth="2.5"><path d="M20 6L9 17l-5-5"/></svg>
          </div>
          <p style={{ fontSize: "14px", color: "#15803d", fontFamily: "var(--font-source-serif)", margin: 0, fontWeight: "600" }}>{message}</p>
        </div>
      ) : (
        <div>
          <div style={{ display: "flex", borderRadius: "3px", overflow: "hidden", border: "1px solid #e5e2dd", maxWidth: "480px" }}>
            <input
              type="email"
              placeholder={t.subscribePlaceholder}
              value={email}
              onChange={(e) => { setEmail(e.target.value); setStatus("idle"); }}
              onKeyDown={(e) => e.key === "Enter" && handleSubmit()}
              style={{ flex: 1, padding: "12px 16px", fontSize: "14px", border: "none", outline: "none", fontFamily: "var(--font-montserrat)", color: "#0d1117", backgroundColor: "#fff" }}
            />
            <button
              onClick={handleSubmit}
              disabled={status === "loading" || !email.trim()}
              style={{ padding: "12px 20px", backgroundColor: status === "loading" ? "#0a4a8f" : "#0C57A8", color: "#fff", border: "none", cursor: status === "loading" ? "not-allowed" : "pointer", fontSize: "13px", fontWeight: "700", fontFamily: "var(--font-montserrat)", letterSpacing: "0.04em", display: "flex", alignItems: "center", gap: "7px", transition: "background 0.2s", whiteSpace: "nowrap" as const }}
              onMouseEnter={(e) => { if (status !== "loading") (e.currentTarget as HTMLElement).style.backgroundColor = "#0a4a8f"; }}
              onMouseLeave={(e) => { if (status !== "loading") (e.currentTarget as HTMLElement).style.backgroundColor = "#0C57A8"; }}
            >
              {status === "loading" ? (
                <><svg width="13" height="13" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" style={{ animation: "spin 1s linear infinite" }}><path d="M21 12a9 9 0 1 1-6.219-8.56"/></svg>{t.subscribing}</>
              ) : (
                <>{t.subscribe}<svg width="13" height="13" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5"><path d="M5 12h14M12 5l7 7-7 7"/></svg></>
              )}
            </button>
          </div>
          {status === "error" && (
            <p style={{ fontSize: "13px", color: "#dc2626", fontFamily: "var(--font-source-serif)", margin: "8px 0 0" }}>{message}</p>
          )}
          <p style={{ fontSize: "13px", color: "#6b6966", fontFamily: "var(--font-source-serif)", margin: "10px 0 0", lineHeight: "1.7" }}>
            {t.noSpam}
          </p>
        </div>
      )}
    </div>
  );
}

// ─── Page ─────────────────────────────────────────────────────────────────────

export default function MenjadiAnggotaPage({ locale = "id" }: { locale?: Locale }) {
  const t = TEXT[locale];
  return (
    <>
      {/* ── HERO ─────────────────────────────────────────────────────────── */}
      <section style={{
        padding: "40px 24px 36px",
        position: "relative", overflow: "hidden",
        backgroundImage: "url('/banner/Mosaik_Budaya_1.png')",
        backgroundSize: "cover", backgroundPosition: "center",
      }}>
        <div style={{ position: "absolute", inset: 0, background: "linear-gradient(135deg, rgba(3,78,159,0.92) 0%, rgba(3,78,159,0.84) 40%, rgba(3,78,159,0.76) 100%)", pointerEvents: "none" }} />
        <div style={{ position: "absolute", inset: 0, backgroundImage: `linear-gradient(rgba(255,255,255,0.03) 1px, transparent 1px), linear-gradient(90deg, rgba(255,255,255,0.03) 1px, transparent 1px)`, backgroundSize: "40px 40px", pointerEvents: "none" }} />
        <div style={{ position: "absolute", top: "-60px", right: "-60px", width: "240px", height: "240px", borderRadius: "50%", background: "radial-gradient(circle, rgba(12,87,168,0.20) 0%, transparent 70%)", pointerEvents: "none" }} />

        <div style={{ maxWidth: "1280px", margin: "0 auto", position: "relative", zIndex: 1 }}>
          <div style={{ display: "flex", alignItems: "center", gap: "6px", marginBottom: "12px" }}>
            <Link href={t.homeHref} style={{ fontSize: "11px", color: "rgba(255,255,255,0.4)", textDecoration: "none", fontFamily: "var(--font-montserrat)", transition: "color 0.15s" }}
              onMouseEnter={(e) => (e.currentTarget.style.color = "rgba(255,255,255,0.8)")}
              onMouseLeave={(e) => (e.currentTarget.style.color = "rgba(255,255,255,0.4)")}>
              {t.home}
            </Link>
            <span style={{ fontSize: "11px", color: "rgba(255,255,255,0.25)", fontFamily: "var(--font-montserrat)" }}>/</span>
            <span style={{ fontSize: "11px", color: "#3b8ed4", fontFamily: "var(--font-montserrat)" }}>{t.title}</span>
          </div>

          <h1 style={{ fontSize: "clamp(1.8rem, 3vw, 2.6rem)", fontWeight: "700", color: "#fff", fontFamily: "var(--font-montserrat)", margin: "6px 0 0", lineHeight: "1.2" }}>
            {t.title}
          </h1>
          <p style={{ fontSize: "14px", color: "rgba(255,255,255,0.55)", fontFamily: "var(--font-source-serif)", margin: "8px 0 0", lineHeight: "1.7" }}>
            {t.lead}
          </p>
        </div>
      </section>

      {/* ── CONTENT ──────────────────────────────────────────────────────── */}
      <section style={{ backgroundColor: "#f8f7f5", padding: "36px 24px 60px" }}>
        <div style={{ maxWidth: "1280px", margin: "0 auto" }}>
          <div className="anggota-layout" style={{ display: "grid", gridTemplateColumns: "1fr 260px", gap: "32px", alignItems: "start" }}>

            {/* ── Main ── */}
            <div style={{ display: "flex", flexDirection: "column", gap: "20px" }}>

              {/* Tentang */}
              <div style={{ backgroundColor: "#fff", border: "1px solid #e5e2dd", borderRadius: "4px", padding: "28px 32px" }}>
                <h2 style={{ fontSize: "18px", fontWeight: "700", color: "#0d1117", fontFamily: "var(--font-montserrat)", margin: "0 0 14px" }}>{t.aboutTitle}</h2>
                <p style={{ fontSize: "14px", color: "#3a3a3a", lineHeight: "1.75", fontFamily: "var(--font-source-serif)", margin: 0 }}>
                  {t.about}
                </p>
              </div>

              {/* Jadwal Pendaftaran & Perpanjangan */}
              <PendaftaranPerpanjanganSection t={t} />

              {/* Keanggotaan */}
              <div style={{ backgroundColor: "#fff", border: "1px solid #e5e2dd", borderRadius: "4px", padding: "28px 32px" }}>
                <h2 style={{ fontSize: "18px", fontWeight: "700", color: "#0d1117", fontFamily: "var(--font-montserrat)", margin: "0 0 6px" }}>{t.membershipTitle}</h2>
                <p style={{ fontSize: "13px", color: "#6b6966", fontFamily: "var(--font-source-serif)", margin: "0 0 16px" }}>{t.membershipBasis}</p>
                <div style={{ display: "flex", flexDirection: "column", gap: "12px" }}>
                  {t.membershipPoints.map((point, i) => (
                    <div key={i} style={{ display: "flex", gap: "12px", alignItems: "flex-start" }}>
                      <span style={{ width: "6px", height: "6px", borderRadius: "50%", backgroundColor: "#0C57A8", flexShrink: 0, marginTop: "9px" }} />
                      <span style={{ fontSize: "13px", color: "#3a3a3a", lineHeight: "1.65", fontFamily: "var(--font-montserrat)" }}>{point}</span>
                    </div>
                  ))}
                </div>
              </div>

              {/* Biaya */}
              <div style={{ backgroundColor: "#fff", border: "1px solid #e5e2dd", borderRadius: "4px", padding: "28px 32px" }}>
                <h2 style={{ fontSize: "18px", fontWeight: "700", color: "#0d1117", fontFamily: "var(--font-montserrat)", margin: "0 0 20px" }}>{t.feeTitle}</h2>
                <div className="biaya-grid" style={{ display: "grid", gridTemplateColumns: "1fr 1fr", gap: "16px" }}>
                  {t.feeOptions.map((opsi) => (
                    <div key={opsi.label} style={{ backgroundColor: "#fff", border: "1px solid #e5e2dd", borderRadius: "4px", padding: "22px" }}>
                      <span style={{ fontSize: "10px", fontWeight: "700", color: opsi.color, fontFamily: "var(--font-montserrat)", letterSpacing: "0.06em", textTransform: "uppercase" as const, display: "block", marginBottom: "4px" }}>{opsi.label}</span>
                      <span style={{ fontSize: "14px", fontWeight: "700", color: "#0d1117", fontFamily: "var(--font-montserrat)", display: "block", marginBottom: "16px" }}>{opsi.title}</span>
                      <div style={{ display: "flex", flexDirection: "column", gap: "8px" }}>
                        <div style={{ padding: "12px 14px", backgroundColor: "#f8f7f5", borderRadius: "3px", border: "1px solid #e5e2dd" }}>
                          <span style={{ fontSize: "10px", fontWeight: "700", color: "#6b6966", fontFamily: "var(--font-montserrat)", letterSpacing: "0.05em", display: "block", marginBottom: "3px" }}>{t.feeGeneral}</span>
                          <span style={{ fontSize: "17px", fontWeight: "700", color: "#0d1117", fontFamily: "var(--font-montserrat)" }}>{opsi.umum}</span>
                        </div>
                        <div style={{ padding: "12px 14px", backgroundColor: "#f8f7f5", borderRadius: "3px", border: "1px solid #e5e2dd" }}>
                          <span style={{ fontSize: "10px", fontWeight: "700", color: "#6b6966", fontFamily: "var(--font-montserrat)", letterSpacing: "0.05em", display: "block", marginBottom: "3px" }}>{t.feeStudent}</span>
                          <span style={{ fontSize: "17px", fontWeight: "700", color: "#0d1117", fontFamily: "var(--font-montserrat)" }}>{opsi.pelajar}</span>
                          <span style={{ fontSize: "11px", color: "#6b6966", fontFamily: "var(--font-source-serif)", display: "block", marginTop: "4px" }}>{t.feeStudentNote}</span>
                        </div>
                      </div>
                    </div>
                  ))}
                </div>
              </div>

            </div>

            {/* ── Sidebar ── */}
            <div className="anggota-sidebar" style={{ position: "sticky", top: "88px", display: "flex", flexDirection: "column", gap: "14px" }}>
              <RegistrationCard t={t} />

              {/* Ringkasan */}
              <div style={{ backgroundColor: "#fff", border: "1px solid #e5e2dd", borderRadius: "4px", padding: "16px 18px" }}>
                <span style={{ fontSize: "10px", fontWeight: "700", letterSpacing: "0.08em", textTransform: "uppercase" as const, color: "#0C57A8", fontFamily: "var(--font-montserrat)", display: "block", marginBottom: "12px" }}>{t.summaryTag}</span>
                <div style={{ display: "flex", flexDirection: "column", gap: "0" }}>
                  {t.summary.map((row, i) => (
                    <div key={i} style={{ display: "flex", justifyContent: "space-between", alignItems: "center", padding: "9px 0", ...(i > 0 ? { borderTop: "1px solid #f0eeec" } : {}) }}>
                      <span style={{ fontSize: "12px", color: "#6b6966", fontFamily: "var(--font-montserrat)" }}>{row.label}</span>
                      <span style={{ fontSize: "12px", fontWeight: "700", color: "#0d1117", fontFamily: "var(--font-montserrat)" }}>{row.value}</span>
                    </div>
                  ))}
                </div>
              </div>
            </div>
          </div>

          {/* ── Subscribe ── */}
          <div style={{ marginTop: "40px", backgroundColor: "#fff", border: "1px solid #e5e2dd", borderRadius: "4px", overflow: "hidden" }}>
            <div className="subscribe-layout" style={{ display: "grid", gridTemplateColumns: "1fr 1fr" }}>
              <div style={{ padding: "36px 40px", borderRight: "1px solid #e5e2dd" }}>
                <h3 style={{ fontSize: "18px", fontWeight: "700", color: "#0d1117", fontFamily: "var(--font-montserrat)", margin: "0 0 12px", lineHeight: "1.3" }}>
                  {t.subscribeTitle}
                </h3>
                <p style={{ fontSize: "14px", color: "#5c5a57", fontFamily: "var(--font-source-serif)", lineHeight: "1.75", margin: 0 }}>
                  {t.subscribeDesc}
                </p>
              </div>
              <div style={{ padding: "36px 40px", backgroundColor: "#fafaf9", display: "flex", alignItems: "center" }}>
                <div style={{ width: "100%" }}><SubscribeForm t={t} locale={locale} /></div>
              </div>
            </div>
          </div>

        </div>
      </section>

      <style>{`
        @keyframes spin { from { transform: rotate(0deg); } to { transform: rotate(360deg); } }
        @media (max-width: 860px) {
          .anggota-layout { grid-template-columns: 1fr !important; }
          .anggota-sidebar { position: static !important; }
        }
        @media (max-width: 600px) {
          .biaya-grid { grid-template-columns: 1fr !important; }
        }
        .subscribe-layout { grid-template-columns: 1fr 1fr; }
        @media (max-width: 680px) {
          .subscribe-layout { grid-template-columns: 1fr !important; }
          .subscribe-layout > div:first-child { border-right: none !important; border-bottom: 1px solid #e5e2dd; }
        }
      `}</style>
    </>
  );
}
