// Avatar karakter bertema wiki untuk pengirim ucapan (SVG inline, tanpa file gambar).

import { BLUE, GREEN, RED } from "./theme";

const W = "#f4f7fa"; // badan karakter
const INK = "#0b1b2b"; // mata & mulut
const CHEEK = "#f28b9a";

// Wajah standar: dua mata, senyum, pipi merona
function Face({ x, y, gap = 8, scale = 1 }: { x: number; y: number; gap?: number; scale?: number }) {
  const r = 1.9 * scale;
  return (
    <g>
      <circle cx={x - gap / 2} cy={y} r={r} fill={INK} />
      <circle cx={x + gap / 2} cy={y} r={r} fill={INK} />
      <circle cx={x - gap / 2 - 2.6 * scale} cy={y + 4 * scale} r={1.8 * scale} fill={CHEEK} opacity={0.75} />
      <circle cx={x + gap / 2 + 2.6 * scale} cy={y + 4 * scale} r={1.8 * scale} fill={CHEEK} opacity={0.75} />
      <path d={`M${x - 3 * scale} ${y + 3.6 * scale} q${3 * scale} ${3 * scale} ${6 * scale} 0`} fill="none" stroke={INK} strokeWidth={1.6 * scale} strokeLinecap="round" />
    </g>
  );
}

const AVATARS: { id: string; name: string; bg: string; art: React.ReactNode }[] = [
  {
    id: "kepingan",
    name: "Kepingan puzzle",
    bg: RED,
    art: (
      <>
        <path d="M18 24h8a5 5 0 1 1 10 0h8v8a5 5 0 1 1 0 10v6H18z" fill={W} />
        <Face x={31} y={35} />
      </>
    ),
  },
  {
    id: "barkode",
    name: "Si Barkode",
    bg: BLUE,
    art: (
      <>
        <rect x="15" y="15" width="34" height="34" rx="8" fill={W} />
        <g>
          {[[19, 3, RED], [24, 2, RED], [28, 4, GREEN], [34, 2, GREEN], [38, 3, BLUE], [43, 2, BLUE]].map(([x, w, c]) => (
            <rect key={x as number} x={x as number} y="19" width={w as number} height="9" rx="0.8" fill={c as string} />
          ))}
        </g>
        <Face x={32} y={36} />
      </>
    ),
  },
  {
    id: "simpul",
    name: "Simpul data",
    bg: GREEN,
    art: (
      <>
        <path d="M32 33L15 17M32 33l17-14M32 33l14 16" stroke={W} strokeWidth="2.5" strokeLinecap="round" />
        <circle cx="15" cy="17" r="4" fill={W} />
        <circle cx="49" cy="19" r="4" fill={W} />
        <circle cx="46" cy="49" r="4" fill={W} />
        <circle cx="31" cy="34" r="13" fill={W} />
        <Face x={31} y={32} />
      </>
    ),
  },
  {
    id: "buku",
    name: "Buku terbuka",
    bg: RED,
    art: (
      <>
        <path d="M12 22q10-5 20 0v24q-10-5-20 0z" fill={W} />
        <path d="M32 22q10-5 20 0v24q-10-5-20 0z" fill="#e3ebf2" />
        <path d="M32 22v24" stroke="#c4d1dc" strokeWidth="1.2" />
        <Face x={32} y={31} gap={14} />
      </>
    ),
  },
  {
    id: "bumi",
    name: "Bola dunia",
    bg: BLUE,
    art: (
      <>
        <circle cx="32" cy="32" r="17" fill={W} />
        <g fill="none" stroke="#c4d1dc" strokeWidth="1.4">
          <ellipse cx="32" cy="32" rx="7.5" ry="17" />
          <path d="M15 32h34M18 23h28M18 41h28" />
        </g>
        <Face x={32} y={31} gap={10} />
      </>
    ),
  },
  {
    id: "pensil",
    name: "Pensil penyunting",
    bg: GREEN,
    art: (
      <g transform="rotate(-30 32 32)">
        <rect x="23" y="9" width="18" height="33" rx="4" fill={W} />
        <rect x="23" y="9" width="18" height="6" rx="2" fill="#f2a7b1" />
        <path d="M23 42h18l-9 13z" fill="#f2c48d" />
        <path d="M29.6 51.5h4.8L32 55z" fill={INK} />
        <Face x={32} y={27} gap={7} scale={0.9} />
      </g>
    ),
  },
  {
    id: "lup",
    name: "Kaca pembesar",
    bg: RED,
    art: (
      <>
        <path d="M38 38l11 11" stroke={W} strokeWidth="6" strokeLinecap="round" />
        <circle cx="28" cy="28" r="14" fill={W} stroke="#d9e3ec" strokeWidth="3" />
        <Face x={28} y={27} gap={8} />
      </>
    ),
  },
  {
    id: "gelembung",
    name: "Gelembung obrolan",
    bg: BLUE,
    art: (
      <>
        <path d="M16 18h32a5 5 0 0 1 5 5v16a5 5 0 0 1-5 5H30l-8 7v-7h-6a5 5 0 0 1-5-5V23a5 5 0 0 1 5-5z" fill={W} />
        <Face x={32} y={29} gap={10} />
      </>
    ),
  },
];

// Avatar tidak disimpan di database. Dipilih dari isi ucapan (nama + pesan) sehingga
// terlihat acak, tetapi selalu sama untuk ucapan yang sama dan sama dengan pratinjau di form.
function pickAvatar(seed: string) {
  let h = 2166136261;
  for (const ch of seed) h = Math.imul(h ^ ch.charCodeAt(0), 16777619) >>> 0;
  return AVATARS[h % AVATARS.length];
}

export function WikiAvatar({ seed, size = 40 }: { seed: string; size?: number }) {
  const a = pickAvatar(seed);
  return (
    <svg width={size} height={size} viewBox="0 0 64 64" role="img" aria-label={a.name} className="wd14-avatar-svg">
      <circle cx="32" cy="32" r="32" fill={a.bg} />
      {a.art}
    </svg>
  );
}
