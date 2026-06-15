"use client";

import dynamic from "next/dynamic";
import { motion } from "framer-motion";
import { site } from "@/lib/site";
import { ArrowUpRight, ArrowRight } from "./Icons";

const HeroScene = dynamic(() => import("./three/HeroScene"), {
  ssr: false,
  loading: () => <OrbFallback />,
});

function OrbFallback() {
  return (
    <div className="absolute inset-0 grid place-items-center">
      <div
        className="h-44 w-44 rounded-full"
        style={{
          background: "radial-gradient(circle at 35% 30%, #2fe6ff55, #3b74ff33 40%, transparent 70%)",
          filter: "blur(6px)",
          animation: "pulseGlow 4s ease-in-out infinite",
        }}
      />
    </div>
  );
}

const ease = [0.22, 1, 0.36, 1] as const;
const up = (d: number) => ({
  initial: { opacity: 0, y: 28, filter: "blur(8px)" },
  animate: { opacity: 1, y: 0, filter: "blur(0px)" },
  transition: { duration: 0.85, delay: d, ease },
});

export default function Hero() {
  return (
    <section id="top" className="relative flex min-h-[100svh] flex-col items-center justify-center overflow-hidden px-6 pt-28 pb-16 text-center">
      <div className="grid-bg" />

      <motion.div {...up(0.1)} className="relative z-10">
        <span className="eyebrow">{site.role} · {site.location}</span>
      </motion.div>

      <div className="relative z-10 mt-6 h-[260px] w-full max-w-[460px] sm:h-[320px] sm:max-w-[520px]">
        <HeroScene />
      </div>

      <motion.h1 {...up(0.2)} className="relative z-10 mt-2 h-display font-semibold">
        <span className="gradient-text">{site.name}</span>
      </motion.h1>

      <motion.p
        {...up(0.32)}
        className="relative z-10 mt-4 max-w-[640px] text-balance text-[clamp(17px,2.4vw,24px)] font-medium text-[color:var(--ink)]"
      >
        Frontend Developer
        <span className="text-[color:var(--faint)]"> · </span>
        Web &amp; Telegram Solutions
      </motion.p>

      <motion.p {...up(0.42)} className="lead relative z-10 mt-4 max-w-[560px] text-balance">
        {site.tagline}
      </motion.p>

      <motion.div {...up(0.54)} className="relative z-10 mt-9 flex flex-wrap items-center justify-center gap-3">
        <a href="#work" className="btn btn-primary">
          View projects <ArrowRight width={17} height={17} />
        </a>
        <a href="#contact" className="btn btn-ghost">
          Get in touch <ArrowUpRight width={16} height={16} />
        </a>
      </motion.div>

      <motion.div {...up(0.66)} className="relative z-10 mt-14 grid w-full max-w-[640px] grid-cols-2 gap-px overflow-hidden rounded-2xl glass sm:grid-cols-4">
        {site.stats.map((s) => (
          <div key={s.label} className="bg-transparent px-4 py-5">
            <div className="gradient-text text-2xl font-semibold" style={{ fontFamily: "var(--font-display)" }}>{s.value}</div>
            <div className="mt-1 text-xs text-[color:var(--muted)]">{s.label}</div>
          </div>
        ))}
      </motion.div>

      <motion.div
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ delay: 1.1, duration: 1 }}
        className="absolute bottom-7 left-1/2 z-10 -translate-x-1/2"
      >
        <div className="flex h-9 w-5 items-start justify-center rounded-full border border-[color:var(--line-2)] pt-1.5">
          <span className="h-1.5 w-1.5 rounded-full bg-white/70" style={{ animation: "scrollDot 1.8s ease-in-out infinite" }} />
        </div>
      </motion.div>
    </section>
  );
}
