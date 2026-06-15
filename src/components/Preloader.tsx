"use client";

import { AnimatePresence, motion } from "framer-motion";
import { useEffect, useState } from "react";

export default function Preloader() {
  const [count, setCount] = useState(0);
  const [done, setDone] = useState(false);

  useEffect(() => {
    let n = 0;
    const id = setInterval(() => {
      n += Math.floor(Math.random() * 8) + 3;
      if (n >= 100) {
        n = 100;
        clearInterval(id);
        setTimeout(() => setDone(true), 420);
      }
      setCount(n);
    }, 90);
    return () => clearInterval(id);
  }, []);

  useEffect(() => {
    document.body.style.overflow = done ? "" : "hidden";
    return () => {
      document.body.style.overflow = "";
    };
  }, [done]);

  return (
    <AnimatePresence>
      {!done && (
        <motion.div
          className="fixed inset-0 z-[100] flex flex-col items-center justify-center"
          style={{ background: "#050505" }}
          exit={{ opacity: 0, filter: "blur(12px)" }}
          transition={{ duration: 0.7, ease: [0.76, 0, 0.24, 1] }}
        >
          <motion.div
            initial={{ opacity: 0, scale: 0.9 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ duration: 0.6 }}
            className="relative flex h-32 w-32 items-center justify-center"
          >
            <svg className="absolute inset-0 -rotate-90" viewBox="0 0 100 100">
              <circle cx="50" cy="50" r="46" fill="none" stroke="rgba(255,255,255,0.07)" strokeWidth="2" />
              <motion.circle
                cx="50"
                cy="50"
                r="46"
                fill="none"
                stroke="url(#pg)"
                strokeWidth="2.5"
                strokeLinecap="round"
                strokeDasharray={289}
                animate={{ strokeDashoffset: 289 - (289 * count) / 100 }}
                transition={{ ease: "linear" }}
              />
              <defs>
                <linearGradient id="pg" x1="0" y1="0" x2="1" y2="1">
                  <stop offset="0%" stopColor="#5b8bff" />
                  <stop offset="55%" stopColor="#2fe6ff" />
                  <stop offset="100%" stopColor="#a06bff" />
                </linearGradient>
              </defs>
            </svg>
            <span
              className="text-2xl font-semibold"
              style={{ fontFamily: "var(--font-display)" }}
            >
              K
            </span>
          </motion.div>

          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ delay: 0.3 }}
            className="mt-7 flex items-baseline gap-3"
          >
            <span className="text-sm tracking-[0.3em] uppercase" style={{ fontFamily: "var(--font-mono)", color: "var(--faint)" }}>
              Loading
            </span>
            <span className="tabular-nums text-sm" style={{ fontFamily: "var(--font-mono)", color: "var(--ink)" }}>
              {String(count).padStart(3, "0")}%
            </span>
          </motion.div>
        </motion.div>
      )}
    </AnimatePresence>
  );
}
