import { useEffect, useRef } from "react";

// A symmetric bat silhouette centred on the origin, spanning roughly
// x:[-25,25], y:[-10,9].
const BAT_D =
  "M0 -4 L2 -9 L4 -4 C8 -8, 14 -8, 19 -10 C18 -6, 20 -5, 24 -5 " +
  "C21 -2, 22 1, 25 3 C20 2, 17 3, 16 6 C14 3, 11 4, 10 7 C9 4, 6 4, 4 6 " +
  "C4 8, 2 9, 0 8 C-2 9, -4 8, -4 6 C-6 4, -9 4, -10 7 C-11 4, -14 3, -16 6 " +
  "C-17 3, -20 2, -25 3 C-22 1, -21 -2, -24 -5 C-20 -5, -18 -6, -19 -10 " +
  "C-14 -8, -8 -8, -4 -4 L-2 -9 L0 -4 Z";

// Ambient bats for the Halloween season (see lib/season.js), mounted on the home
// page only. A pointer-events-none canvas; bats drift, bob and flap their wings.
// Under reduced motion it renders nothing. Density scales with the viewport.
export default function BatSwarm() {
  const canvasRef = useRef(null);

  useEffect(() => {
    const reduced = window.matchMedia?.(
      "(prefers-reduced-motion: reduce)",
    ).matches;
    if (reduced) return;

    const canvas = canvasRef.current;
    const ctx = canvas?.getContext?.("2d");
    if (!ctx) return;

    const path = new window.Path2D(BAT_D);
    let width = 0;
    let height = 0;
    let bats = [];
    let frame = 0;
    let stopped = false;

    const makeBat = () => {
      const dir = Math.random() < 0.5 ? -1 : 1;
      return {
        x: Math.random() * width,
        y: Math.random() * height * 0.8 + height * 0.05,
        s: 0.5 + Math.random() * 0.7,
        vx: dir * (0.2 + Math.random() * 0.6),
        bob: Math.random() * Math.PI * 2,
        bobSpeed: 0.01 + Math.random() * 0.02,
        bobAmp: 6 + Math.random() * 14,
        phase: Math.random() * Math.PI * 2,
        flapSpeed: 0.12 + Math.random() * 0.1,
        op: 0.28 + Math.random() * 0.3,
      };
    };

    const resize = () => {
      width = canvas.width = window.innerWidth;
      height = canvas.height = window.innerHeight;
      const count = Math.min(
        7,
        Math.max(3, Math.round((width * height) / 230000)),
      );
      bats = Array.from({ length: count }, makeBat);
    };

    const draw = () => {
      if (stopped) return;
      frame = window.requestAnimationFrame(draw);
      ctx.clearRect(0, 0, width, height);
      for (const bat of bats) {
        bat.x += bat.vx;
        bat.bob += bat.bobSpeed;
        bat.phase += bat.flapSpeed;
        const y = bat.y + Math.sin(bat.bob) * bat.bobAmp;
        const flap = 0.45 + 0.55 * Math.abs(Math.cos(bat.phase));
        const margin = 40 * bat.s;
        if (bat.vx > 0 && bat.x - margin > width) bat.x = -margin;
        else if (bat.vx < 0 && bat.x + margin < 0) bat.x = width + margin;
        ctx.save();
        ctx.translate(bat.x, y);
        ctx.scale(bat.s, bat.s * flap);
        ctx.globalAlpha = bat.op;
        ctx.fillStyle = "#7a56a0";
        ctx.fill(path);
        ctx.restore();
      }
      ctx.globalAlpha = 1;
    };

    resize();
    frame = window.requestAnimationFrame(draw);
    window.addEventListener("resize", resize);

    return () => {
      stopped = true;
      window.cancelAnimationFrame(frame);
      window.removeEventListener("resize", resize);
    };
  }, []);

  return <canvas ref={canvasRef} className="batswarm" aria-hidden="true" />;
}
