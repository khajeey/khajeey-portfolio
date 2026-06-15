import { site } from "@/lib/site";
import { serviceIcons } from "./Icons";
import Reveal from "./ui/Reveal";
import TiltCard from "./ui/TiltCard";
import SectionHeading from "./ui/SectionHeading";

export default function Services() {
  return (
    <section id="services" className="section">
      <div className="container-x">
        <SectionHeading
          eyebrow="What I can offer"
          title={<>Services built to <span className="gradient-text">ship & scale</span></>}
          desc="From a single landing page to a full Telegram ecosystem — end-to-end, designed and engineered to grow your business."
          align="center"
        />

        <div className="mt-16 grid gap-6 md:grid-cols-2">
          {site.services.map((s, i) => {
            const Icon = serviceIcons[s.icon as keyof typeof serviceIcons];
            return (
              <Reveal key={s.title} delay={(i % 2) * 0.1}>
                <TiltCard className="card group h-full p-8 [perspective:900px]">
                  <div
                    className="pointer-events-none absolute -right-16 -top-16 h-44 w-44 rounded-full opacity-0 transition-opacity duration-500 group-hover:opacity-100"
                    style={{ background: "radial-gradient(circle, rgba(47,230,255,0.18), transparent 65%)" }}
                  />
                  <div className="relative z-10 flex items-start justify-between gap-4" style={{ transform: "translateZ(40px)" }}>
                    <div className="grid h-14 w-14 place-items-center rounded-2xl glass-strong">
                      <Icon width={26} height={26} className="text-[color:var(--cyan,#2fe6ff)]" style={{ color: "#bfeaff" }} />
                    </div>
                    <span className="font-mono text-xs text-[color:var(--faint)]" style={{ fontFamily: "var(--font-mono)" }}>
                      0{i + 1}
                    </span>
                  </div>

                  <h3 className="relative z-10 mt-6 text-2xl font-semibold" style={{ transform: "translateZ(30px)" }}>
                    {s.title}
                  </h3>
                  <p className="relative z-10 mt-2 text-[15px] text-[color:var(--muted)]">{s.blurb}</p>

                  <div className="relative z-10 my-6 hairline" />

                  <ul className="relative z-10 flex flex-wrap gap-2">
                    {s.items.map((it) => (
                      <li
                        key={it}
                        className="rounded-full border border-[color:var(--line)] bg-white/[0.025] px-3 py-1.5 text-[13px] text-[color:var(--muted)] transition-colors group-hover:border-[color:var(--line-2)]"
                      >
                        {it}
                      </li>
                    ))}
                  </ul>
                </TiltCard>
              </Reveal>
            );
          })}
        </div>
      </div>
    </section>
  );
}
