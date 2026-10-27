"use client";

import { useEffect, useRef } from "react";
import { WD_COLORS } from "./theme";

// Efek kursor: gerakan mouse meninggalkan jejak simpul yang saling terhubung
// seperti graf data, lalu memudar. Klik memunculkan "ledakan" simpul baru.
// Hanya aktif di perangkat ber-mouse dan bila pengguna tidak meminta gerak minimal.

type Pt = { x: number; y: number; t: number; c: string; vx: number; vy: number; burst?: boolean };

const LIFE = 1400;
const STEP = 46;
const LINK = 110;

export default function CursorGraph() {
  const canvasRef = useRef<HTMLCanvasElement>(null);

  useEffect(() => {
    if (!window.matchMedia("(pointer: fine)").matches) return;
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;
    const canvas = canvasRef.current!;
    const ctx = canvas.getContext("2d")!;
    const dpr = Math.min(window.devicePixelRatio || 1, 2);

    const pts: Pt[] = [];
    let colorIdx = 0;
    let mouse = { x: -100, y: -100 };
    let last: { x: number; y: number } | null = null;
    let raf = 0;

    const resize = () => {
      canvas.width = window.innerWidth * dpr;
      canvas.height = window.innerHeight * dpr;
      canvas.style.width = `${window.innerWidth}px`;
      canvas.style.height = `${window.innerHeight}px`;
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
    };

    const nextColor = () => WD_COLORS[colorIdx++ % WD_COLORS.length];

    const onMove = (e: PointerEvent) => {
      mouse = { x: e.clientX, y: e.clientY };
      if (!last || Math.hypot(mouse.x - last.x, mouse.y - last.y) > STEP) {
        pts.push({ ...mouse, t: performance.now(), c: nextColor(), vx: 0, vy: 0 });
        last = { ...mouse };
        if (pts.length > 80) pts.shift();
      }
    };

    const onDown = (e: PointerEvent) => {
      const now = performance.now();
      const n = 7;
      for (let i = 0; i < n; i++) {
        const a = (Math.PI * 2 * i) / n + Math.random() * 0.4;
        const sp = 1.6 + Math.random() * 1.4;
        pts.push({ x: e.clientX, y: e.clientY, t: now, c: nextColor(), vx: Math.cos(a) * sp, vy: Math.sin(a) * sp, burst: true });
      }
    };

    const onLeave = () => { last = null; };

    const draw = () => {
      const now = performance.now();
      ctx.clearRect(0, 0, window.innerWidth, window.innerHeight);

      for (let i = pts.length - 1; i >= 0; i--) if (now - pts[i].t > LIFE) pts.splice(i, 1);

      for (const p of pts) {
        if (p.burst) { p.x += p.vx; p.y += p.vy; p.vx *= 0.94; p.vy *= 0.94; }
      }

      // Garis: antar simpul berurutan + ke simpul lain yang berdekatan
      ctx.lineWidth = 1.4;
      for (let i = 0; i < pts.length; i++) {
        const a = pts[i];
        const la = 1 - (now - a.t) / LIFE;
        for (let j = i + 1; j < pts.length; j++) {
          const b = pts[j];
          const d = Math.hypot(a.x - b.x, a.y - b.y);
          const seq = j === i + 1 && !a.burst && !b.burst;
          if (!seq && d > LINK) continue;
          const lb = 1 - (now - b.t) / LIFE;
          const alpha = Math.min(la, lb) * (seq ? 0.55 : 0.35 * (1 - d / LINK));
          if (alpha <= 0.01) continue;
          ctx.strokeStyle = `rgba(120,140,160,${alpha})`;
          ctx.beginPath();
          ctx.moveTo(a.x, a.y);
          ctx.lineTo(b.x, b.y);
          ctx.stroke();
        }
      }

      // Simpul
      for (const p of pts) {
        const life = 1 - (now - p.t) / LIFE;
        const r = 2 + life * 3.5;
        ctx.globalAlpha = Math.max(0, life);
        ctx.fillStyle = p.c;
        ctx.beginPath();
        ctx.arc(p.x, p.y, r, 0, Math.PI * 2);
        ctx.fill();
      }
      ctx.globalAlpha = 1;

      // Garis dari kursor ke simpul terakhir
      const tail = pts[pts.length - 1];
      if (tail && !tail.burst) {
        const la = 1 - (now - tail.t) / LIFE;
        ctx.strokeStyle = `rgba(120,140,160,${la * 0.5})`;
        ctx.beginPath();
        ctx.moveTo(tail.x, tail.y);
        ctx.lineTo(mouse.x, mouse.y);
        ctx.stroke();
      }

      raf = requestAnimationFrame(draw);
    };

    resize();
    window.addEventListener("resize", resize);
    window.addEventListener("pointermove", onMove, { passive: true });
    window.addEventListener("pointerdown", onDown, { passive: true });
    document.documentElement.addEventListener("pointerleave", onLeave);
    raf = requestAnimationFrame(draw);

    return () => {
      cancelAnimationFrame(raf);
      window.removeEventListener("resize", resize);
      window.removeEventListener("pointermove", onMove);
      window.removeEventListener("pointerdown", onDown);
      document.documentElement.removeEventListener("pointerleave", onLeave);
    };
  }, []);

  return <canvas ref={canvasRef} aria-hidden style={{ position: "fixed", inset: 0, pointerEvents: "none", zIndex: 60 }} />;
}
