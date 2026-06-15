"use client";

import dynamic from "next/dynamic";
import { site } from "@/lib/site";
import Reveal from "./ui/Reveal";

const TechSphere = dynamic(() => import("./three/TechSphere"), {
  ssr: false,
  loading: () => (
    <div className="absolute inset-0 grid place-items-center">
      <div className="h-40 w-40 rounded-full" style={{ background: "radial-gradient(circle, #3b74ff44, transparent 70%)", animation: "pulseGlow 4s ease-in-out infinite" }} />
    </div>
  ),
});

export default function TechStack() {
  const chips = site.tech;
  const R = 47;

  return (
    <section id="stack" className="section overflow-hidden">
      <div className="container-x">
        <div className="mx-auto max-w-[640px] text-center">
          <Reveal>
            <span className="eyebrow">Tech universe</span>
          </Reveal>
          <Reveal delay={0.08}>
            <h2 className="section-title mt-5">Everything I orbit <span className="gradient-text">around</span></h2>
          </Reveal>
          <Reveal delay={0.16}>
            <p className="lead mt-5">An interactive constellation of the tools, languages, and platforms in my daily workflow. Move your cursor to spin it.</p>
          </Reveal>
        </div>

        <Reveal delay={0.1}>
          <div className="relative mx-auto mt-14 aspect-square w-full max-w-[520px]">
            <div className="absolute inset-0 z-0">
              <TechSphere />
            </div>

            {chips.map((c, i) => {
              const angle = (i / chips.length) * Math.PI * 2 - Math.PI / 2;
              const left = 50 + Math.cos(angle) * R;
              const top = 50 + Math.sin(angle) * R;
              return (
                <div
                  key={c}
                  className="absolute z-10"
                  style={{ left: `${left}%`, top: `${top}%`, transform: "translate(-50%, -50%)" }}
                >
                  <div
                    className="chip backdrop-blur-md"
                    style={{ animation: `floaty ${4 + (i % 3)}s ease-in-out ${i * 0.3}s infinite` }}
                  >
                    {c}
                  </div>
                </div>
              );
            })}

            <div
              className="pointer-events-none absolute left-1/2 top-1/2 z-[1] h-[60%] w-[60%] -translate-x-1/2 -translate-y-1/2 rounded-full"
              style={{ background: "radial-gradient(circle, rgba(47,230,255,0.12), transparent 65%)" }}
            />
          </div>
        </Reveal>
      </div>
    </section>
  );
}
