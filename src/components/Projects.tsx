import { site } from "@/lib/site";
import { ArrowUpRight, Github } from "./Icons";
import Reveal from "./ui/Reveal";
import SectionHeading from "./ui/SectionHeading";

const accents: Record<string, { from: string; to: string; glow: string }> = {
  blue: { from: "#3b74ff", to: "#2fe6ff", glow: "rgba(47,230,255,0.4)" },
  violet: { from: "#a06bff", to: "#3b74ff", glow: "rgba(160,107,255,0.4)" },
};

function Mockup({ accent, label }: { accent: string; label: string }) {
  const a = accents[accent] ?? accents.blue;
  return (
    <div className="relative aspect-[16/10] w-full overflow-hidden rounded-2xl border border-[color:var(--line)]" style={{ background: "linear-gradient(160deg, #0b0e16, #07080d)" }}>
      <div className="absolute inset-0 opacity-70" style={{ background: `radial-gradient(420px circle at 78% 12%, ${a.glow}, transparent 60%)` }} />
      <div className="flex items-center gap-1.5 px-4 py-3">
        <span className="h-2.5 w-2.5 rounded-full bg-white/15" />
        <span className="h-2.5 w-2.5 rounded-full bg-white/15" />
        <span className="h-2.5 w-2.5 rounded-full bg-white/15" />
        <span className="ml-3 h-4 w-40 rounded-md bg-white/[0.04]" />
      </div>
      <div className="grid grid-cols-[64px_1fr] gap-3 px-4 pb-4">
        <div className="space-y-2 rounded-xl bg-white/[0.03] p-2.5">
          {Array.from({ length: 5 }).map((_, i) => (
            <div key={i} className="h-2 rounded-full" style={{ background: i === 1 ? `linear-gradient(90deg, ${a.from}, ${a.to})` : "rgba(255,255,255,0.06)" }} />
          ))}
        </div>
        <div className="space-y-3">
          <div className="grid grid-cols-3 gap-2.5">
            {Array.from({ length: 3 }).map((_, i) => (
              <div key={i} className="rounded-lg border border-[color:var(--line)] bg-white/[0.025] p-2.5">
                <div className="h-1.5 w-8 rounded-full" style={{ background: `linear-gradient(90deg, ${a.from}, ${a.to})`, opacity: 0.8 }} />
                <div className="mt-2 h-3 w-10 rounded bg-white/10" />
              </div>
            ))}
          </div>
          <div className="flex h-20 items-end gap-1.5 rounded-lg border border-[color:var(--line)] bg-white/[0.02] p-3">
            {[40, 65, 35, 80, 55, 92, 48, 70].map((h, i) => (
              <div key={i} className="flex-1 rounded-t" style={{ height: `${h}%`, background: `linear-gradient(180deg, ${a.to}, ${a.from})`, opacity: 0.55 + (h / 300) }} />
            ))}
          </div>
        </div>
      </div>
      <span className="absolute bottom-3 right-4 font-mono text-[11px] tracking-wide text-white/35" style={{ fontFamily: "var(--font-mono)" }}>
        {label}
      </span>
    </div>
  );
}

export default function Projects() {
  return (
    <section id="work" className="section">
      <div className="container-x">
        <div className="flex flex-wrap items-end justify-between gap-6">
          <SectionHeading
            eyebrow="Selected work"
            title={<>Projects that <span className="gradient-text">shipped</span></>}
          />
          <Reveal delay={0.1}>
            <p className="lead max-w-[320px] sm:text-right">Real products, real users — a look at what I&apos;ve been building.</p>
          </Reveal>
        </div>

        <div className="mt-14 flex flex-col gap-7">
          {site.projects.map((p, i) => (
            <Reveal key={p.title} delay={0.05}>
              <article className="card group grid gap-8 p-7 lg:grid-cols-2 lg:items-center lg:p-9">
                <div className={i % 2 === 1 ? "lg:order-2" : ""}>
                  <div className="transition-transform duration-500 group-hover:-translate-y-1.5">
                    <Mockup accent={p.accent} label={p.title} />
                  </div>
                </div>

                <div className={i % 2 === 1 ? "lg:order-1" : ""}>
                  <div className="flex items-center gap-3 font-mono text-xs text-[color:var(--faint)]" style={{ fontFamily: "var(--font-mono)" }}>
                    <span>{p.year}</span>
                    <span className="h-1 w-1 rounded-full bg-white/20" />
                    <span className="uppercase tracking-[0.2em]">{p.kind}</span>
                  </div>

                  <h3 className="mt-4 text-3xl font-semibold sm:text-4xl">{p.title}</h3>
                  <p className="mt-4 max-w-[480px] text-[15px] leading-relaxed text-[color:var(--muted)]">{p.summary}</p>

                  <div className="mt-5 flex flex-wrap gap-2.5">
                    {p.highlights.map((h) => (
                      <span key={h} className="rounded-full border border-[color:var(--line)] bg-white/[0.025] px-3 py-1 text-[12.5px] text-[color:var(--muted)]">
                        {h}
                      </span>
                    ))}
                  </div>

                  <div className="mt-6 flex flex-wrap gap-2">
                    {p.tech.map((t) => (
                      <span key={t} className="chip">{t}</span>
                    ))}
                  </div>

                  <div className="mt-7 flex flex-wrap gap-3">
                    <a href={p.demo} target="_blank" rel="noreferrer" className="btn btn-primary" style={{ fontSize: 14, padding: "11px 20px" }}>
                      Live demo <ArrowUpRight width={16} height={16} />
                    </a>
                    <a href={p.repo} target="_blank" rel="noreferrer" className="btn btn-ghost" style={{ fontSize: 14, padding: "11px 20px" }}>
                      <Github width={16} height={16} /> GitHub
                    </a>
                  </div>
                </div>
              </article>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  );
}
