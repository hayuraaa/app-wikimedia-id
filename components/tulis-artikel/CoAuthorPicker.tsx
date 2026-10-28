"use client";

import { useEffect, useRef, useState } from "react";
import type { CoAuthor } from "@/lib/writer/types";
import { COLOR, alertStyle, blurStyle, focusStyle, inputStyle, labelStyle } from "./styles";

type SearchResult = { id: number; name: string; slug: string; wiki_username: string | null };

const sameAuthor = (a: CoAuthor, b: CoAuthor) =>
  a.id !== null ? a.id === b.id : !!a.wiki_username && a.wiki_username.toLowerCase() === b.wiki_username?.toLowerCase();

/**
 * Penulis lain pada artikel: cari author yang sudah ada (nama, username Wiki, atau email lengkap),
 * atau usulkan rekan lewat username Wikimedia. Usulan diverifikasi tim saat peninjauan.
 */
export default function CoAuthorPicker({ authorName, value, onChange, max, error }: {
  authorName: string;
  value: CoAuthor[];
  onChange: (next: CoAuthor[]) => void;
  /** Jumlah maksimal penulis lain */
  max: number;
  error?: string;
}) {
  const [query, setQuery] = useState("");
  const [results, setResults] = useState<SearchResult[]>([]);
  const [searching, setSearching] = useState(false);
  const [checking, setChecking] = useState(false);
  const [open, setOpen] = useState(false);
  const [message, setMessage] = useState<string | null>(null);
  const boxRef = useRef<HTMLDivElement>(null);

  const full = value.length >= max;
  const q = query.trim();

  // Cari author dengan jeda agar tidak memanggil API di setiap ketukan
  useEffect(() => {
    if (q.length < 2) return;
    const controller = new AbortController();
    const timer = setTimeout(async () => {
      setSearching(true);
      try {
        const res = await fetch(`/api/writer/my/authors?q=${encodeURIComponent(q)}`, { signal: controller.signal, headers: { Accept: "application/json" } });
        const json = await res.json().catch(() => null);
        setResults(res.ok ? (json?.data ?? []) : []);
      } catch {
        // dibatalkan karena query berubah
      }
      setSearching(false);
    }, 300);
    return () => { clearTimeout(timer); controller.abort(); };
  }, [q]);

  // Tutup daftar saran bila klik di luar
  useEffect(() => {
    if (!open) return;
    const onClick = (e: MouseEvent) => { if (!boxRef.current?.contains(e.target as Node)) setOpen(false); };
    document.addEventListener("mousedown", onClick);
    return () => document.removeEventListener("mousedown", onClick);
  }, [open]);

  const add = (author: CoAuthor) => {
    if (value.some((a) => sameAuthor(a, author))) {
      setMessage(`${author.name} sudah ada di daftar penulis.`);
    } else if (!full) {
      onChange([...value, author]);
      setMessage(null);
    }
    setQuery("");
    setOpen(false);
  };

  // Rekan yang belum ada di daftar author: cek username-nya ke Wikimedia lewat dashboard
  const addWikiUser = async () => {
    if (!q || checking || full) return;
    setChecking(true);
    setMessage(null);
    try {
      const res = await fetch(`/api/writer/my/wiki-users?username=${encodeURIComponent(q)}`, { headers: { Accept: "application/json" } });
      const json = await res.json().catch(() => null);
      if (res.ok && json?.data) add(json.data as CoAuthor);
      else setMessage(json?.errors?.username?.[0] ?? json?.message ?? "Nama pengguna tidak dapat diperiksa. Coba lagi.");
    } catch {
      setMessage("Gagal memeriksa nama pengguna. Periksa koneksi internet Anda.");
    }
    setChecking(false);
  };

  const move = (index: number, delta: number) => {
    const next = [...value];
    const [item] = next.splice(index, 1);
    next.splice(index + delta, 0, item);
    onChange(next);
  };

  // Hasil lama diabaikan bila query dipendekkan di bawah 2 huruf
  const suggestions = q.length >= 2 ? results.filter((r) => !value.some((a) => a.id === r.id)) : [];
  // Email tidak mungkin username Wiki; tawarkan usulan hanya untuk teks lain
  const canPropose = q.length >= 2 && !q.includes("@");

  return (
    <div>
      <span style={labelStyle}>Penulis <span style={{ textTransform: "none", fontWeight: 500, letterSpacing: 0 }}>(maks {max + 1})</span></span>

      <ol style={{ listStyle: "none", margin: "0 0 10px", padding: 0, display: "flex", flexDirection: "column", gap: "6px" }}>
        <li style={rowStyle}>
          <span style={numberStyle}>1</span>
          <span style={{ flex: 1, minWidth: 0 }}>
            <strong style={{ fontWeight: 600 }}>{authorName}</strong>
            <span style={{ color: COLOR.subtle }}> · Anda</span>
          </span>
        </li>
        {value.map((a, i) => (
          <li key={a.id ?? `wiki:${a.wiki_username}`} style={rowStyle}>
            <span style={numberStyle}>{i + 2}</span>
            <span style={{ flex: 1, minWidth: 0, overflowWrap: "anywhere" }}>
              <span style={{ fontWeight: 600 }}>{a.name}</span>
              {a.proposed && (
                <span title="Belum terdaftar sebagai penulis. Akan diverifikasi tim saat peninjauan." style={{ display: "inline-block", marginLeft: "6px", padding: "1px 7px", borderRadius: "999px", fontSize: "10.5px", fontWeight: 700, color: "#a16207", backgroundColor: "rgba(234,179,8,0.14)" }}>
                  Usulan
                </span>
              )}
              {a.wiki_username && !a.proposed && a.wiki_username !== a.name && (
                <span style={{ color: COLOR.subtle }}> · {a.wiki_username}</span>
              )}
            </span>
            <span style={{ display: "flex", gap: "2px", flexShrink: 0 }}>
              <button type="button" aria-label={`Naikkan ${a.name}`} disabled={i === 0} onClick={() => move(i, -1)} style={iconButton(i === 0)}>↑</button>
              <button type="button" aria-label={`Turunkan ${a.name}`} disabled={i === value.length - 1} onClick={() => move(i, 1)} style={iconButton(i === value.length - 1)}>↓</button>
              <button type="button" aria-label={`Hapus ${a.name}`} onClick={() => onChange(value.filter((_, j) => j !== i))} style={{ ...iconButton(false), color: COLOR.danger }}>×</button>
            </span>
          </li>
        ))}
      </ol>

      <div ref={boxRef} style={{ position: "relative" }}>
        <input type="text" value={query} disabled={full} aria-label="Tambah penulis lain"
          placeholder={full ? "Batas jumlah penulis tercapai" : "Cari nama, username Wikimedia, atau email"}
          onChange={(e) => { setQuery(e.target.value); setOpen(true); setMessage(null); }}
          onFocus={(e) => { Object.assign(e.target.style, focusStyle); setOpen(true); }}
          onBlur={(e) => Object.assign(e.target.style, blurStyle)}
          onKeyDown={(e) => {
            if (e.key === "Escape") setOpen(false);
            if (e.key === "Enter") {
              e.preventDefault();
              if (suggestions.length === 1) add({ ...suggestions[0], proposed: false });
              else if (suggestions.length === 0 && canPropose) addWikiUser();
            }
          }}
          style={{ ...inputStyle, padding: "8px 12px" }} />

        {open && q.length >= 2 && (
          <div role="listbox" style={{ position: "absolute", zIndex: 20, top: "calc(100% + 4px)", left: 0, right: 0, backgroundColor: "#fff", border: `1px solid ${COLOR.border}`, borderRadius: "4px", boxShadow: "0 8px 24px rgba(0,0,0,0.10)", maxHeight: "260px", overflowY: "auto" }}>
            {searching && suggestions.length === 0 && <div style={hintRow}>Mencari…</div>}
            {suggestions.map((r) => (
              <button key={r.id} type="button" role="option" aria-selected={false} onClick={() => add({ ...r, proposed: false })} style={optionStyle}>
                <span style={{ fontWeight: 600, color: COLOR.text }}>{r.name}</span>
                {r.wiki_username && r.wiki_username !== r.name && <span style={{ color: COLOR.subtle }}> · {r.wiki_username}</span>}
              </button>
            ))}
            {!searching && suggestions.length === 0 && (
              <div style={hintRow}>{q.includes("@") ? "Tidak ada penulis dengan email ini. Pastikan email ditulis lengkap." : "Tidak ditemukan di daftar penulis."}</div>
            )}
            {canPropose && (
              <button type="button" onClick={addWikiUser} disabled={checking} style={{ ...optionStyle, borderTop: `1px solid ${COLOR.border}`, color: COLOR.primary, fontWeight: 600 }}>
                {checking ? "Memeriksa ke Wikimedia…" : <>+ Tambahkan pengguna Wikimedia &ldquo;{q}&rdquo;</>}
              </button>
            )}
          </div>
        )}
      </div>

      {message && <div style={{ ...alertStyle("error"), marginTop: "8px" }}>{message}</div>}
      {error && <p style={{ fontSize: "12px", color: COLOR.danger, fontFamily: "var(--font-montserrat)", margin: "6px 0 0" }}>{error}</p>}

      <p style={{ fontSize: "11px", color: COLOR.subtle, fontFamily: "var(--font-montserrat)", margin: "8px 0 0", lineHeight: 1.55 }}>
        Rekan belum ada di daftar? Ketik <strong style={{ color: COLOR.muted }}>nama pengguna Wikimedia</strong> mereka, bukan nama asli,
        persis seperti di halaman pengguna Wikipedia (mis. <em>Pengguna:Budi_Santoso</em> ditulis <em>Budi Santoso</em>),
        lalu pilih &ldquo;Tambahkan pengguna Wikimedia&rdquo;. Nama ini yang tampil sebagai penulis, dan tim akan memverifikasinya saat peninjauan.
      </p>
    </div>
  );
}

const rowStyle: React.CSSProperties = {
  display: "flex", alignItems: "center", gap: "8px", padding: "7px 8px", borderRadius: "4px",
  backgroundColor: "#f8f7f5", fontSize: "12.5px", fontFamily: "var(--font-montserrat)", color: COLOR.text,
};

const numberStyle: React.CSSProperties = {
  width: "18px", height: "18px", borderRadius: "50%", backgroundColor: "#fff", border: `1px solid ${COLOR.border}`,
  display: "inline-flex", alignItems: "center", justifyContent: "center", fontSize: "10px", fontWeight: 700, color: COLOR.muted, flexShrink: 0,
};

const iconButton = (disabled: boolean): React.CSSProperties => ({
  width: "22px", height: "22px", border: "none", borderRadius: "3px", background: "none",
  cursor: disabled ? "default" : "pointer", opacity: disabled ? 0.3 : 1, color: COLOR.muted, fontSize: "13px", lineHeight: 1, padding: 0,
});

const optionStyle: React.CSSProperties = {
  display: "block", width: "100%", textAlign: "left", padding: "9px 12px", border: "none", background: "#fff",
  cursor: "pointer", fontSize: "12.5px", fontFamily: "var(--font-montserrat)",
};

const hintRow: React.CSSProperties = {
  padding: "9px 12px", fontSize: "12px", color: COLOR.subtle, fontFamily: "var(--font-montserrat)",
};
