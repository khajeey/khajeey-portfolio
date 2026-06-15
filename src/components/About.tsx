import { site } from "@/lib/site";
import Reveal from "./ui/Reveal";
import SectionHeading from "./ui/SectionHeading";

export default function About() {
  return (
    <section id="about" className="section">
      <div className="container-x">
        <div className="grid gap-14 lg:grid-cols-[0.95fr_1.05fr] lg:gap-20">
          <div>
            <SectionHeading
              eyebrow="About"
              title={<>Designing digital products,<br /><span className="text-[color:var(--muted)]">obsessed with the details.</span></>}
            />
            <Reveal delay={0.2}>
              <p className="lead mt-7 max-w-[460px]">{site.about.intro}</p>
            </Reveal>
            <Reveal delay={0.3}>
              <div className="mt-9 inline-flex items-center gap-3 rounded-full glass px-4 py-2.5">
                <span className="relative flex h-2.5 w-2.5">
                  <span className="absolute inline-flex h-full w-full animate-ping rounded-full bg-emerald-400 opacity-60" />
                  <span className="relative inline-flex h-2.5 w-2.5 rounded-full bg-emerald-400" />
                </span>
                <span className="text-sm text-[color:var(--muted)]">{site.availability}</span>
              </div>
            </Reveal>
          </div>

          <div className="relative">
            <div className="absolute left-[19px] top-2 bottom-2 w-px" style={{ background: "linear-gradient(180deg, var(--blue), var(--cyan) 50%, var(--violet))" }} />
            <ul className="flex flex-col gap-6">
              {site.about.pillars.map((p, i) => (
                <Reveal as="li" key={p.k} delay={i * 0.12}>
                  <div className="group relative flex gap-6">
                    <div className="relative z-10 grid h-10 w-10 shrink-0 place-items-center rounded-full glass-strong text-xs font-semibold" style={{ fontFamily: "var(--font-mono)" }}>
                      <span className="gradient-text">{p.k}</span>
                    </div>
                    <div className="card flex-1 p-6 transition-all duration-400 group-hover:-translate-y-1 group-hover:border-[color:var(--line-2)]">
                      <h3 className="text-xl font-semibold">{p.title}</h3>
                      <p className="mt-2.5 text-[15px] leading-relaxed text-[color:var(--muted)]">{p.body}</p>
                    </div>
                  </div>
                </Reveal>
              ))}
            </ul>
          </div>
        </div>
      </div>
    </section>
  );
}
