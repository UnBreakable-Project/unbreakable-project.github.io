import { useEffect, useRef } from "react";

// Ambient snow for the Christmas season (see lib/season.js), mounted on the home
// page only. A single full-screen canvas of drifting flakes, pointer-events
// disabled so it never blocks the page. Under reduced motion it renders nothing.
// Density scales with the viewport.
export default function Snowfall() {
  const canvasRef = useRef(null);

  useEffect(() => {
    const reduced = window.matchMedia?.(
      "(prefers-reduced-motion: reduce)",
    ).matches;
    if (reduced) return;

    const canvas = canvasRef.current;
    const ctx = canvas?.getContext?.("2d");
    if (!ctx) return;

    let width = 0;
    let height = 0;
    let flakes = [];
    let frame = 0;
    let stopped = false;

    const makeFlake = (seeded) => ({
      x: Math.random() * width,
      y: seeded ? Math.random() * height : -10,
      r: 0.8 + Math.random() * 2.6,
      speed: 0.3 + Math.random() * 1.1,
      drift: -0.35 + Math.random() * 0.7,
      sway: Math.random() * Math.PI * 2,
      swaySpeed: 0.004 + Math.random() * 0.018,
      opacity: 0.35 + Math.random() * 0.5,
    });

    const resize = () => {
      width = canvas.width = window.innerWidth;
      height = canvas.height = window.innerHeight;
      const count = Math.min(
        180,
        Math.round((width * height) / 14000),
      );
      flakes = Array.from({ length: count }, () => makeFlake(true));
    };

    const draw = () => {
      if (stopped) return;
      frame = window.requestAnimationFrame(draw);
      ctx.clearRect(0, 0, width, height);
      ctx.fillStyle = "#f4f8ff";
      for (const flake of flakes) {
        flake.y += flake.speed;
        flake.sway += flake.swaySpeed;
        flake.x += flake.drift + Math.sin(flake.sway) * 0.4;
        if (flake.y - flake.r > height) {
          flake.y = -flake.r;
          flake.x = Math.random() * width;
        }
        if (flake.x > width + 6) flake.x = -6;
        else if (flake.x < -6) flake.x = width + 6;
        ctx.globalAlpha = flake.opacity;
        ctx.beginPath();
        ctx.arc(flake.x, flake.y, flake.r, 0, Math.PI * 2);
        ctx.fill();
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

  return <canvas ref={canvasRef} className="snowfall" aria-hidden="true" />;
}
