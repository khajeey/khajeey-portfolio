"use client";

import { useEffect, useRef } from "react";

export default function Background() {
  const ref = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const el = ref.current;
    if (!el) return;
    let raf = 0;
    function onMove(e: MouseEvent) {
      cancelAnimationFrame(raf);
      raf = requestAnimationFrame(() => {
        el!.style.setProperty("--mx", `${e.clientX}px`);
        el!.style.setProperty("--my", `${e.clientY}px`);
      });
    }
    window.addEventListener("mousemove", onMove, { passive: true });
    return () => {
      window.removeEventListener("mousemove", onMove);
      cancelAnimationFrame(raf);
    };
  }, []);

  return (
    <div aria-hidden className="pointer-events-none fixed inset-0 z-0 overflow-hidden">
      <div
        className="glow-orb"
        style={{
          width: 620,
          height: 620,
          top: "-180px",
          left: "-120px",
          background: "radial-gradient(circle, rgba(59,116,255,0.5), transparent 62%)",
          animation: "pulseGlow 9s ease-in-out infinite",
        }}
      />
      <div
        className="glow-orb"
        style={{
          width: 520,
          height: 520,
          top: "20%",
          right: "-140px",
          background: "radial-gradient(circle, rgba(160,107,255,0.42), transparent 62%)",
          animation: "pulseGlow 11s ease-in-out infinite 1s",
        }}
      />
      <div
        className="glow-orb"
        style={{
          width: 560,
          height: 560,
          bottom: "-200px",
          left: "30%",
          background: "radial-gradient(circle, rgba(47,230,255,0.3), transparent 64%)",
          animation: "pulseGlow 13s ease-in-out infinite 0.5s",
        }}
      />
      <div
        ref={ref}
        className="absolute inset-0"
        style={{
          background:
            "radial-gradient(440px circle at var(--mx, 50%) var(--my, 0%), rgba(47,230,255,0.07), transparent 60%)",
        }}
      />
      <div
        className="absolute inset-0"
        style={{
          background:
            "radial-gradient(ellipse 100% 60% at 50% -10%, rgba(59,116,255,0.10), transparent 60%)",
        }}
      />
    </div>
  );
}
