"use client";

import { useEffect, useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { site } from "@/lib/site";
import { ArrowUpRight } from "./Icons";

export default function Navbar() {
  const [scrolled, setScrolled] = useState(false);
  const [open, setOpen] = useState(false);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 24);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  return (
    <motion.header
      initial={{ y: -80, opacity: 0 }}
      animate={{ y: 0, opacity: 1 }}
      transition={{ duration: 0.8, delay: 0.2, ease: [0.22, 1, 0.36, 1] }}
      className="fixed inset-x-0 top-0 z-50 flex justify-center px-4 pt-4"
    >
      <nav
        className={`container-x flex items-center justify-between rounded-full px-4 py-2.5 transition-all duration-500 ${
          scrolled ? "glass-strong shadow-[0_8px_40px_-12px_rgba(0,0,0,0.6)]" : "border border-transparent"
        }`}
        style={{ maxWidth: 940 }}
      >
        <a href="#top" className="flex items-center gap-2.5 pl-1">
          <span className="grid h-8 w-8 place-items-center rounded-lg text-sm font-semibold"
            style={{ background: "var(--grad-3)", color: "#060608", fontFamily: "var(--font-display)" }}>
            K
          </span>
          <span className="text-[15px] font-semibold tracking-tight">Khajeey</span>
        </a>

        <ul className="hidden items-center gap-1 md:flex">
          {site.nav.map((n) => (
            <li key={n.href}>
              <a
                href={n.href}
                className="rounded-full px-3.5 py-2 text-[14px] text-[color:var(--muted)] transition-colors hover:text-[color:var(--ink)]"
              >
                {n.label}
              </a>
            </li>
          ))}
        </ul>

        <div className="flex items-center gap-2">
          <a href="#contact" className="btn btn-primary hidden sm:inline-flex" style={{ padding: "9px 18px", fontSize: 14 }}>
            Get in touch <ArrowUpRight width={16} height={16} />
          </a>
          <button
            aria-label="Menu"
            onClick={() => setOpen((v) => !v)}
            className="grid h-9 w-9 place-items-center rounded-full glass md:hidden"
          >
            <div className="flex flex-col gap-[5px]">
              <span className={`h-[1.5px] w-4 bg-white transition-all ${open ? "translate-y-[6.5px] rotate-45" : ""}`} />
              <span className={`h-[1.5px] w-4 bg-white transition-all ${open ? "opacity-0" : ""}`} />
              <span className={`h-[1.5px] w-4 bg-white transition-all ${open ? "-translate-y-[6.5px] -rotate-45" : ""}`} />
            </div>
          </button>
        </div>
      </nav>

      <AnimatePresence>
        {open && (
          <motion.div
            initial={{ opacity: 0, y: -10 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -10 }}
            className="glass-strong absolute left-4 right-4 top-[72px] rounded-3xl p-3 md:hidden"
          >
            <ul className="flex flex-col">
              {site.nav.map((n) => (
                <li key={n.href}>
                  <a
                    href={n.href}
                    onClick={() => setOpen(false)}
                    className="block rounded-2xl px-4 py-3 text-[15px] text-[color:var(--muted)] transition-colors hover:bg-white/5 hover:text-[color:var(--ink)]"
                  >
                    {n.label}
                  </a>
                </li>
              ))}
            </ul>
          </motion.div>
        )}
      </AnimatePresence>
    </motion.header>
  );
}
