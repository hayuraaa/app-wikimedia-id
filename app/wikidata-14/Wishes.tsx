"use client";

import { useEffect, useRef, useState } from "react";
import { WikiAvatar } from "./Avatars";
import { ANONYMOUS, MESSAGE_MAX, fetchWishes, submitWish, type Wish, type WishPage } from "./wish-api";

// Bagian ucapan: satu daftar ucapan yang bisa digulir + form kirim ucapan.

// Avatar dipilih dari isi ucapan (lihat Avatars.tsx); sama untuk daftar & pratinjau
function avatarSeedOf(w: Pick<Wish, "name" | "message">) {
  return `${w.name}|${w.message}`;
}

// ─── Baris ucapan ─────────────────────────────────────────────────────────────

function WishRow({ wish, fresh, avatarSeed }: { wish: Wish; fresh?: boolean; avatarSeed?: string }) {
  const textRef = useRef<HTMLParagraphElement>(null);
  const [expanded, setExpanded] = useState(false);
  const [clamped, setClamped] = useState(false);

  // Tampilkan "Selengkapnya" hanya bila teks benar-benar terpotong
  useEffect(() => {
    const el = textRef.current;
    if (!el) return;
    const check = () => { if (!el.classList.contains("is-open")) setClamped(el.scrollHeight > el.clientHeight + 1); };
    check();
    const ro = new ResizeObserver(check);
    ro.observe(el);
    return () => ro.disconnect();
  }, []);

  return (
    <li className={`wd14-row${fresh ? " is-new" : ""}`}>
      <WikiAvatar seed={avatarSeed ?? avatarSeedOf(wish)} size={40} />
      <div>
        <div className="wd14-row-head">
          <strong>{wish.name}</strong>
        </div>
        <p ref={textRef} className={expanded ? "is-open" : ""}>{wish.message}</p>
        {(clamped || expanded) && (
          <button type="button" className="wd14-row-more" onClick={() => setExpanded((v) => !v)} aria-expanded={expanded}>
            {expanded ? "Ringkas" : "Selengkapnya"}
          </button>
        )}
      </div>
    </li>
  );
}

// ─── Dialog dasar (elemen <dialog> bawaan: fokus, Esc, latar) ─────────────────

function Modal({ open, onClose, labelledBy, children }: { open: boolean; onClose: () => void; labelledBy: string; children: React.ReactNode }) {
  const ref = useRef<HTMLDialogElement>(null);

  useEffect(() => {
    const d = ref.current;
    if (!d) return;
    if (open && !d.open) {
      d.showModal();
      document.documentElement.style.overflow = "hidden";
    } else if (!open && d.open) {
      d.close();
    }
    return () => { document.documentElement.style.overflow = ""; };
  }, [open]);

  return (
    <dialog
      ref={ref}
      className="wd14-modal"
      aria-labelledby={labelledBy}
      onClose={onClose}
      onClick={(e) => { if (e.target === ref.current) onClose(); }}
    >
      <div className="wd14-modal-body">
        <button type="button" className="wd14-modal-close" onClick={onClose} aria-label="Tutup">✕</button>
        {children}
      </div>
    </dialog>
  );
}

// ─── Form ucapan ──────────────────────────────────────────────────────────────

function WishForm({ onDone, onSent }: { onDone: () => void; onSent: (wish: Wish) => void }) {
  const [form, setForm] = useState({ name: "", message: "", website: "" });
  const [status, setStatus] = useState<"idle" | "sending" | "sent" | "error">("idle");
  const [errors, setErrors] = useState<Record<string, string>>({});
  const [serverMsg, setServerMsg] = useState("");

  const set = <K extends keyof typeof form>(k: K, v: (typeof form)[K]) => {
    setForm((f) => ({ ...f, [k]: v }));
    setErrors((e) => ({ ...e, [k]: "" }));
  };

  const validate = () => {
    const e: Record<string, string> = {};
    if (form.message.trim().length < 10) e.message = "Ucapan minimal 10 karakter.";
    if (form.message.length > MESSAGE_MAX) e.message = `Ucapan maksimal ${MESSAGE_MAX} karakter.`;
    setErrors(e);
    return !Object.keys(e).length;
  };

  // Nama boleh dikosongkan: ucapan dikirim atas nama "Kawan Wiki"
  const name = form.name.trim() || ANONYMOUS;

  // Avatar pratinjau diperbarui setelah berhenti mengetik, agar tidak berganti di setiap huruf
  const finalSeed = avatarSeedOf({ name, message: form.message.trim() });
  const [previewSeed, setPreviewSeed] = useState(finalSeed);
  useEffect(() => {
    const t = setTimeout(() => setPreviewSeed(finalSeed), 600);
    return () => clearTimeout(t);
  }, [finalSeed]);

  const submit = async (ev: React.FormEvent) => {
    ev.preventDefault();
    if (!validate()) return;
    setStatus("sending");
    const res = await submitWish({ name, message: form.message.trim(), website: form.website });
    setServerMsg(res.message ?? "");
    setStatus(res.ok ? "sent" : "error");
    if (res.wish) onSent(res.wish);
  };

  if (status === "sent") {
    return (
      <div className="wd14-form-done wd14-fade">
        <div className="wd14-form-done-icon" aria-hidden>✓</div>
        <h3 id="wd14-form-title">{form.name.trim() ? `Terima kasih, ${form.name.trim().split(" ")[0]}!` : "Terima kasih!"}</h3>
        <p>{serverMsg || "Ucapanmu sudah tampil di daftar ucapan. Terima kasih sudah ikut merayakan 14 tahun Wikidata!"}</p>
        <button type="button" className="wd14-btn wd14-btn-ghost" onClick={onDone}>Lihat ucapanku</button>
      </div>
    );
  }

  const preview: Wish = {
    id: "preview",
    name,
    message: form.message.trim() || "Ucapanmu akan tampil seperti ini…",
  };
  const left = MESSAGE_MAX - form.message.length;

  return (
    <div className="wd14-form-grid">
      <form onSubmit={submit} noValidate className="wd14-form">
        <div>
          <span className="wd14-mono wd14-form-kicker">Ucapan dan Harapan</span>
          <h3 id="wd14-form-title">Tulis ucapanmu untuk Wikidata</h3>
        </div>

        <label className="wd14-field">
          <span>Nama <small>(opsional)</small></span>
          <input value={form.name} onChange={(e) => set("name", e.target.value)} maxLength={60} autoComplete="name" placeholder={`Kosongkan untuk tampil sebagai “${ANONYMOUS}”`} />
        </label>

        <label className="wd14-field">
          <span>Ucapan <em>*</em></span>
          <textarea
            value={form.message}
            onChange={(e) => set("message", e.target.value.slice(0, MESSAGE_MAX))}
            rows={4}
            placeholder="Apa arti Wikidata bagimu? Atau cukup ucapan selamat ulang tahun."
            aria-invalid={!!errors.message}
            aria-describedby="msg-count"
          />
          <span className="wd14-field-foot">
            {errors.message ? <small className="wd14-err">{errors.message}</small> : <span />}
            <small id="msg-count" className={`wd14-mono${left < 30 ? " is-low" : ""}`}>{left}</small>
          </span>
        </label>

        {/* Honeypot: tersembunyi dari manusia, sering diisi bot */}
        <input type="text" name="website" value={form.website} onChange={(e) => set("website", e.target.value)} tabIndex={-1} autoComplete="off" aria-hidden className="wd14-hp" />

        {status === "error" && (
          <p className="wd14-err" role="alert">{serverMsg || "Ucapan gagal terkirim. Periksa koneksimu lalu coba lagi."}</p>
        )}

        <button type="submit" className="wd14-btn wd14-btn-primary" disabled={status === "sending"}>
          {status === "sending" ? "Mengirim…" : "Kirim ucapan"}
        </button>
      </form>

      <div className="wd14-form-preview" aria-hidden>
        <span className="wd14-mono wd14-form-kicker">Pratinjau</span>
        <ul className="wd14-rows"><WishRow wish={preview} avatarSeed={previewSeed} /></ul>
      </div>
    </div>
  );
}

// ─── Bagian utama ─────────────────────────────────────────────────────────────

export default function Wishes({ initial }: { initial: WishPage }) {
  const [formOpen, setFormOpen] = useState(false);
  const [formKey, setFormKey] = useState(0);
  const [edge, setEdge] = useState({ top: true, bottom: false });
  const [added, setAdded] = useState<Wish[]>([]);
  const [loaded, setLoaded] = useState(initial.wishes);
  const [page, setPage] = useState({ current: initial.page, last: initial.lastPage });
  const [loadingMore, setLoadingMore] = useState(false);
  const listRef = useRef<HTMLDivElement>(null);
  const sectionRef = useRef<HTMLDivElement>(null);

  // Ucapan yang baru dikirim dari browser ini di paling atas, lalu urutan dari API (unggulan, lalu terbaru)
  const addedIds = new Set(added.map((w) => w.id));
  const ordered = [...added, ...loaded.filter((w) => !addedIds.has(w.id))];
  const total = initial.total + added.length;
  const hasList = ordered.length > 0;

  const onSent = (wish: Wish) => {
    setAdded((a) => [wish, ...a]);
    listRef.current?.scrollTo({ top: 0, behavior: "smooth" });
  };

  const closeForm = () => {
    setFormOpen(false);
    sectionRef.current?.scrollIntoView({ behavior: "smooth", block: "start" });
  };

  // Muat halaman berikutnya saat daftar digulir mendekati bawah
  const loadMore = async () => {
    if (loadingMore || page.current >= page.last) return;
    setLoadingMore(true);
    const next = await fetchWishes(page.current + 1);
    setLoaded((list) => {
      const seen = new Set(list.map((w) => w.id));
      return [...list, ...next.wishes.filter((w) => !seen.has(w.id))];
    });
    // Bila gagal, jangan coba terus-menerus
    setPage({ current: next.wishes.length ? next.page : page.last, last: next.wishes.length ? next.lastPage : page.last });
    setLoadingMore(false);
  };

  // Bayangan pudar atas/bawah hanya muncul bila masih ada isi yang bisa digulir
  const onScroll = () => {
    const el = listRef.current;
    if (!el) return;
    setEdge({ top: el.scrollTop <= 2, bottom: el.scrollTop + el.clientHeight >= el.scrollHeight - 2 });
    if (el.scrollTop + el.clientHeight >= el.scrollHeight - 240) loadMore();
  };

  useEffect(() => {
    const el = listRef.current;
    if (!el) return;
    const update = () => setEdge({ top: el.scrollTop <= 2, bottom: el.scrollTop + el.clientHeight >= el.scrollHeight - 2 });
    const ro = new ResizeObserver(update);
    ro.observe(el);
    return () => ro.disconnect();
  }, [hasList]); // daftar baru muncul setelah ucapan pertama terkirim

  const openForm = () => { setFormKey((k) => k + 1); setFormOpen(true); };

  return (
    <>
      <div ref={sectionRef} className="wd14-wishes-head wd14-reveal">
        <div>
          <h2 className="wd14-h2">Kata mereka tentang Wikidata.</h2>
          <p className="wd14-mono wd14-wishes-count">{total.toLocaleString("id-ID")} ucapan</p>
        </div>
        <button type="button" className="wd14-btn wd14-btn-primary" onClick={openForm}>Tulis ucapanmu</button>
      </div>

      {/* wd14-reveal dipisah dari kelas bayangan agar class "is-in" tidak tertimpa saat render ulang */}
      <div className="wd14-reveal">
        {!hasList ? (
          <div className="wd14-empty">
            <p>Belum ada ucapan. Jadilah yang pertama mengucapkan selamat ulang tahun untuk Wikidata!</p>
            <button type="button" className="wd14-btn wd14-btn-ghost" onClick={openForm}>Tulis ucapan pertama</button>
          </div>
        ) : (
          <div className={`wd14-scroll-wrap${edge.top ? "" : " has-top"}${edge.bottom ? "" : " has-bottom"}`}>
            <div ref={listRef} className="wd14-scroll-list" onScroll={onScroll} tabIndex={0} role="region" aria-label={`Daftar ${total} ucapan, gulir untuk membaca`} aria-busy={loadingMore}>
              <ul className="wd14-rows">
                {ordered.map((w) => <WishRow key={w.id} wish={w} fresh={addedIds.has(w.id)} />)}
              </ul>
              {loadingMore && <p className="wd14-mono wd14-loading">Memuat ucapan lainnya…</p>}
            </div>
          </div>
        )}
      </div>

      <Modal open={formOpen} onClose={() => setFormOpen(false)} labelledBy="wd14-form-title">
        <WishForm key={formKey} onDone={closeForm} onSent={onSent} />
      </Modal>
    </>
  );
}
