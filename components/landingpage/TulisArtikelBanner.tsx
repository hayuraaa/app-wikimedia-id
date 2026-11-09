import Link from "next/link";

// Banner ajakan menulis untuk Rubrik Wikimedia, tampil di bawah daftar artikel beranda.
// Gayanya mengikuti components/Wikidata14Banner.tsx.

export default function TulisArtikelBanner() {
  return (
    <div className="tulis-banner" role="region" aria-label="Ajakan menulis artikel">
      <Link href="/tulis-artikel" className="tulis-banner-link">
        <span aria-hidden className="tulis-banner-icon">
          <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
            <path d="M12 20h9" />
            <path d="M16.5 3.5a2.12 2.12 0 0 1 3 3L7 19l-4 1 1-4Z" />
          </svg>
        </span>
        <span className="tulis-banner-text">
          <strong>Punya cerita seputar gerakan Wikimedia?</strong>
          <span className="tulis-banner-sub"> Tulis artikel dan terbitkan di Rubrik Wikimedia Indonesia.</span>
        </span>
        <span className="tulis-banner-cta">
          Klik di sini
          <span aria-hidden className="tulis-banner-arrow">→</span>
        </span>
      </Link>

      <style>{`
        .tulis-banner { margin-top: 40px; border-radius: 4px; background: #06213d; color: #fff; }
        .tulis-banner-link { display: flex; align-items: center; gap: 14px; padding: 16px 24px; border-radius: 4px; color: inherit; text-decoration: none; font-family: var(--font-montserrat), sans-serif; font-size: 14px; line-height: 1.5; }
        .tulis-banner-icon { flex-shrink: 0; display: grid; place-items: center; width: 36px; height: 36px; border-radius: 50%; background: rgba(255,255,255,0.12); }
        .tulis-banner-text { flex: 1; min-width: 0; }
        .tulis-banner-text strong { font-weight: 700; }
        .tulis-banner-sub { color: rgba(255,255,255,0.7); }
        .tulis-banner-cta { flex-shrink: 0; display: inline-flex; align-items: center; gap: 6px; padding: 7px 16px; border-radius: 999px; background: #fff; color: #06213d; font-weight: 700; font-size: 13px; transition: background 0.2s; }
        .tulis-banner-arrow { transition: transform 0.2s; }
        .tulis-banner-link:hover .tulis-banner-cta { background: #e8f4fb; }
        .tulis-banner-link:hover .tulis-banner-arrow { transform: translateX(3px); }
        .tulis-banner-link:focus-visible { outline: 2px solid #7cc3e6; outline-offset: 2px; }
        @media (max-width: 760px) {
          .tulis-banner-link { padding: 14px 16px; gap: 10px; font-size: 13px; }
          .tulis-banner-sub { display: none; }
          .tulis-banner-cta { padding: 6px 12px; font-size: 12px; white-space: nowrap; }
        }
      `}</style>
    </div>
  );
}
