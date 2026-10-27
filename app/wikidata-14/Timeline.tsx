"use client";

import { useEffect, useRef, useState } from "react";
import { TIMELINE } from "./data";
import { LIGHT_COLORS, WD_COLORS } from "./theme";

const AUTOPLAY_MS = 5000;

// Linimasa yang bisa diklik; berputar otomatis sampai pengunjung memilih sendiri
export default function Timeline() {
  const [active, setActive] = useState(0);
  const [auto, setAuto] = useState(true);
  const [inView, setInView] = useState(false);
  const ref = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const el = ref.current;
    if (!el) return;
    const obs = new IntersectionObserver(([e]) => setInView(e.isIntersecting), { threshold: 0.3 });
    obs.observe(el);
    return () => obs.disconnect();
  }, []);

  useEffect(() => {
    if (!auto || !inView || window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;
    const t = setTimeout(() => setActive((a) => (a + 1) % TIMELINE.length), AUTOPLAY_MS);
    return () => clearTimeout(t);
  }, [auto, inView, active]);

  const pick = (i: number) => { setAuto(false); setActive(i); };
  const step = (d: number) => pick((active + d + TIMELINE.length) % TIMELINE.length);
  const onKey = (e: React.KeyboardEvent) => {
    if (e.key === "ArrowRight") { e.preventDefault(); step(1); }
    if (e.key === "ArrowLeft") { e.preventDefault(); step(-1); }
  };

  const item = TIMELINE[active];
  const color = LIGHT_COLORS[active % 3];

  return (
    <div ref={ref}>
      <div className="wd14-tl-stage">
        <div key={active} className="wd14-tl-year wd14-fade" style={{ WebkitTextStrokeColor: color }} aria-hidden>
          {item.year}
        </div>
        <div key={`t-${active}`} className="wd14-tl-text wd14-fade">
          <span className="wd14-mono" style={{ color }}>
            {String(active + 1).padStart(2, "0")} / {String(TIMELINE.length).padStart(2, "0")}
          </span>
          <h3>{item.title}</h3>
          <p>{item.desc}</p>
        </div>
      </div>

      <div className="wd14-tl-bar">
        <div role="tablist" aria-label="Pilih tahun" onKeyDown={onKey} className="wd14-tl-years">
          {TIMELINE.map((t, i) => (
            <button
              key={t.year}
              type="button"
              role="tab"
              aria-selected={i === active}
              tabIndex={i === active ? 0 : -1}
              onClick={() => pick(i)}
              className={`wd14-tl-tab${i === active ? " is-active" : ""}`}
              style={{ "--c": WD_COLORS[i % 3], "--cl": LIGHT_COLORS[i % 3] } as React.CSSProperties}
            >
              <span className="wd14-tl-fill" style={{ animationDuration: `${AUTOPLAY_MS}ms`, animationPlayState: i === active && auto && inView ? "running" : "paused" }} />
              <span className="wd14-mono">{t.year}</span>
            </button>
          ))}
        </div>
        <div style={{ display: "flex", gap: "8px" }}>
          <button type="button" className="wd14-round" aria-label="Sebelumnya" onClick={() => step(-1)}>←</button>
          <button type="button" className="wd14-round" aria-label="Berikutnya" onClick={() => step(1)}>→</button>
        </div>
      </div>
    </div>
  );
}
